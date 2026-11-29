/** Repository-original capture and independent CAS inventory verification; no Blob/network I/O. */
import fs from'node:fs';
import path from'node:path';
import assert from'node:assert/strict';
import {createHash}from'node:crypto';
import {execFileSync}from'node:child_process';
import {RAW_FILE_LIMIT,readRawManifest,readRawManifestBytes,rawManifestBytes,rawManifestEntries,rawManifestSourcePath,rawManifestMediaType,
 type RawManifest,type RawManifestIdentity,type RawManifestEntry,type RawBinding}from'../lib/raw-manifest.ts';
export interface RawSourceDownload {name?:string;url:string;sourcePath:string;bytes:number;sha256:string}
const hash=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
const trackedRoots=new Map<string,Set<string>>();
const identity=(stat:fs.Stats)=>[stat.dev,stat.ino,stat.size,stat.mode,stat.mtimeMs,stat.ctimeMs,stat.nlink].join(':');
/** Path is validated by the shared contract, must be tracked, and every component refuses aliases. */
export function readCanonicalRawSource(root:string,rawPath:string):Buffer{
 root=fs.realpathSync(root);const relative=rawManifestSourcePath(rawPath);
 let tracked=trackedRoots.get(root);
 if(!tracked){
  tracked=new Set(execFileSync('git',['ls-files','-z','--','library','classifications'],{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024}).split('\0').filter(Boolean));
  trackedRoots.set(root,tracked);
 }
 assert(tracked.has(relative),'Raw source is not a tracked public repository original');
 let cursor=root;
 for(const part of relative.split('/')){cursor=path.join(cursor,part);assert(!fs.lstatSync(cursor).isSymbolicLink(),'Raw source refuses symlinks');}
 assert.equal(fs.realpathSync(cursor),cursor);const before=fs.lstatSync(cursor);assert(before.isFile()&&before.size<RAW_FILE_LIMIT,'Raw source exceeds its existing file bound');
 const fd=fs.openSync(cursor,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW);
 try{
  assert.equal(identity(fs.fstatSync(fd)),identity(before));const body=fs.readFileSync(fd);
  assert.equal(body.length,before.size);assert.equal(identity(fs.fstatSync(fd)),identity(before));assert.equal(identity(fs.lstatSync(cursor)),identity(before));assert.equal(fs.realpathSync(cursor),cursor);
  return body;
 }finally{fs.closeSync(fd);}
}
export function createRawManifest(root:string,release:RawManifestIdentity,downloads:readonly RawSourceDownload[]):RawManifest{
 const files=downloads.map(download=>{
  assert.equal(rawManifestSourcePath(download.url),download.sourcePath,'Raw URL and original source differ');
  if(download.name!==undefined)assert.equal(path.posix.basename(download.sourcePath),download.name);
  const body=readCanonicalRawSource(root,download.url),digest=hash(body);
  assert.equal(body.length,download.bytes);assert.equal('sha256:'+digest,'sha256:'+download.sha256.replace(/^sha256:/,''),'Raw download differs from repository original');
  return[download.url,body.length,digest,rawManifestMediaType(download.url)];
 }).sort((a,b)=>String(a[0])<String(b[0])?-1:1);
 const manifest=readRawManifest({schemaVersion:1,identity:release,files},release);
 verifyRawManifestSources(root,manifest,release,downloads);return manifest;
}
/** Complete cardinality requires the independently collected generation download inventory. */
export function verifyRawManifestSources(root:string,value:RawManifest,release:RawManifestIdentity,
 expectedDownloads?:readonly RawSourceDownload[]):RawManifestEntry[]{
 const manifest=readRawManifest(value,release),entries=rawManifestEntries(manifest);
 if(expectedDownloads){
  const expected=new Map(expectedDownloads.map(download=>[download.url,download]));assert.equal(expected.size,expectedDownloads.length,'Duplicate original raw download');
  assert.deepEqual(entries.map(entry=>entry.path),[...expected.keys()].sort(),'Raw manifest differs from complete original download inventory');
  for(const entry of entries){const download=expected.get(entry.path)!;assert.equal(entry.sourcePath,download.sourcePath);assert.equal(entry.bytes,download.bytes);assert.equal(entry.sha256,download.sha256.replace(/^sha256:/,''));}
 }
 for(const entry of entries){const body=readCanonicalRawSource(root,entry.path);assert.equal(body.length,entry.bytes,'Raw source byte length differs');assert.equal(hash(body),entry.sha256,'Raw source hash differs');}
 return entries;
}
export function createRawBinding(manifest:RawManifest,bytes:Uint8Array=rawManifestBytes(manifest)):RawBinding{
 readRawManifestBytes(bytes,manifest.identity);
 return{schemaVersion:1,sourceCommit:manifest.identity.sourceCommit,version:manifest.identity.version,sha256:'sha256:'+hash(bytes),bytes:bytes.length};
}
