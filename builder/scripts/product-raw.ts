import {execFileSync} from 'node:child_process';
import {createHash,randomBytes} from 'node:crypto';
import {constants,closeSync,fstatSync,lstatSync,mkdirSync,openSync,readFileSync,realpathSync,renameSync,rmSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {RAW_MANIFEST_FILE,readRawManifestBytes,rawManifestEntries,type RawManifest} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {verifyRawManifestSources} from '../../packages/pcr-docs/scripts/raw-manifest-export.ts';
import {readProductIdentity,type ProductIdentity} from './product-identity.ts';
import type {WebProbe} from './product-web.ts';
const digest=(bytes:Uint8Array)=>'sha256:'+createHash('sha256').update(bytes).digest('hex');
export const RAW_BINDING_FILE='packages/pcr-docs/.generated/raw-binding.json';
export interface RawBinding {schemaVersion:1;sourceCommit:string;version:string;sha256:string;bytes:number}
export function authenticateRawManifest(bytes:Uint8Array,proof:WebProbe,identity:ProductIdentity):RawManifest{
 if(proof.path!=='/'+RAW_MANIFEST_FILE||bytes.byteLength!==proof.bytes||digest(bytes)!==proof.sha256)throw new Error('Raw manifest differs from its sealed descriptor.');
 return readRawManifestBytes(bytes,identity);
}
/** Source-runtime literal only; no original content is materialized in website assets. */
export function writeRawBinding(root:string,bytes:Uint8Array,proof:WebProbe,identity:ProductIdentity):RawBinding{
 authenticateRawManifest(bytes,proof,identity);root=realpathSync(root);
 const binding:RawBinding={schemaVersion:1,sourceCommit:identity.sourceCommit,version:identity.version,sha256:proof.sha256,bytes:proof.bytes};
 let parent=root;for(const part of RAW_BINDING_FILE.split('/').slice(0,-1)){parent=path.join(parent,part);const stat=lstatSync(parent,{throwIfNoEntry:false});if(stat?.isSymbolicLink()||(stat&&!stat.isDirectory()))throw new Error('Raw binding parent must be a regular directory.');if(!stat)mkdirSync(parent);}
 const target=path.join(root,RAW_BINDING_FILE),stat=lstatSync(target,{throwIfNoEntry:false});if(stat&&(stat.isSymbolicLink()||!stat.isFile()))throw new Error('Raw binding must be a regular file.');
 const stage=target+'.stage-'+randomBytes(12).toString('hex');
 try{writeFileSync(stage,JSON.stringify(binding)+'\n',{flag:'wx',mode:0o644});renameSync(stage,target);}finally{rmSync(stage,{force:true});}
 return binding;
}
export interface QualificationBlobStore {readonly manifestSha256:string;readonly files:number;readonly objects:number;readonly lastModified?:string;read(path:string):Uint8Array|undefined;get(key:string,options:{type:'arrayBuffer';consistency:'strong'}):Promise<ArrayBuffer|null>}
/** Explicit test-only source-backed external store. It never writes into the export. */
export function createQualificationBlobStore(root:string,manifestBytes:Uint8Array,proof:WebProbe,identity:ProductIdentity):QualificationBlobStore{
 const manifest=authenticateRawManifest(manifestBytes,proof,identity);
 const source=readProductIdentity(root,{requireClean:false});if((["schema","version","tag","sourceCommit","sourceFingerprint"] as const).some(key=>source[key]!==identity[key]))throw new Error("Qualification source snapshot differs from sealed product.");
 verifyRawManifestSources(root,manifest,identity);root=realpathSync(root);
 const encoded=new Uint8Array(manifestBytes),manifestDigest=digest(encoded);
 const time=execFileSync('git',['show','-s','--format=%ct',identity.sourceCommit],{cwd:root,encoding:'utf8'}).trim();if(!/^\d{1,11}$/u.test(time))throw new Error('Invalid source timestamp for Blob qualification.');const lastModified=new Date(Number(time)*1000).toUTCString();
 const objects=new Map<string,Buffer>(),paths=new Map<string,string>();
 for(const entry of rawManifestEntries(manifest)){
  let file=root;for(const part of entry.sourcePath.split('/')){file=path.join(file,part);if(lstatSync(file).isSymbolicLink())throw new Error('Blob qualification sources must not contain symlinks.');}
  const fd=openSync(file,constants.O_RDONLY|constants.O_NOFOLLOW|constants.O_NONBLOCK);let bytes:Buffer;
  try{if(!fstatSync(fd).isFile()||fstatSync(fd).size!==entry.bytes)throw new Error('Blob qualification source size differs.');bytes=readFileSync(fd);}finally{closeSync(fd);}
  if(bytes.length!==entry.bytes||digest(bytes)!=='sha256:'+entry.sha256)throw new Error('Blob qualification source hash differs.');
  const existing=objects.get(entry.sha256);if(existing&&!existing.equals(bytes))throw new Error('Blob qualification digest collision.');objects.set(entry.sha256,bytes);paths.set(entry.path,entry.sha256);
 }
 return Object.freeze({manifestSha256:manifestDigest,files:paths.size,objects:objects.size,lastModified,read(key:string){const sha=paths.get(key),bytes=sha===undefined?undefined:objects.get(sha);return bytes===undefined?undefined:new Uint8Array(bytes);},async get(key:string,options:{type:'arrayBuffer';consistency:'strong'}){if(options.type!=='arrayBuffer'||options.consistency!=='strong')throw new Error('Qualification Blob reads require explicit strong byte semantics.');const bytes=key==='manifests/sha256/'+manifestDigest.slice(7)?encoded:key.startsWith('objects/sha256/')?objects.get(key.slice('objects/sha256/'.length)):undefined;return bytes===undefined?null:new Uint8Array(bytes).buffer;}});
}
export const RAW_SOURCE_PATHS=['cloud-functions/api/raw-publish.ts','packages/pcr-docs/server/raw-publication/auth.ts','packages/pcr-docs/server/raw-publication/release.ts','packages/pcr-docs/server/raw-publication/publisher.ts','cloud-functions/generated/raw/[[default]].ts','packages/pcr-docs/lib/raw-blob-route.ts','packages/pcr-docs/lib/raw-manifest.ts','packages/pcr-docs/lib/raw-head.ts','packages/pcr-docs/scripts/raw-http-export.ts','package.json','package-lock.json'] as const;
export interface RawSourceClosure {schemaVersion:1;sourceCommit:string;files:WebProbe[]}
export function readRawSourceClosure(value:unknown,identity:ProductIdentity):RawSourceClosure{
 const v=value as Partial<RawSourceClosure>|null;
 if(!v||v.schemaVersion!==1||v.sourceCommit!==identity.sourceCommit||Object.keys(v).sort().join(',')!=='files,schemaVersion,sourceCommit'||!Array.isArray(v.files)||v.files.length!==RAW_SOURCE_PATHS.length)throw new Error('Missing exact raw function source closure.');
 for(const [i,file]of v.files.entries())if(!file||file.path!==RAW_SOURCE_PATHS[i]||!Number.isSafeInteger(file.bytes)||file.bytes<1||file.bytes>=25_000_000||!/^sha256:[a-f0-9]{64}$/u.test(file.sha256)||Object.keys(file).sort().join(',')!=='bytes,path,sha256')throw new Error('Invalid raw function source closure.');
 return v as RawSourceClosure;
}
export function createRawSourceClosure(root:string,identity:ProductIdentity):RawSourceClosure{
 root=realpathSync(root);
 const packageValue=JSON.parse(readFileSync(path.join(root,'package.json'),'utf8')) as {dependencies?:Record<string,unknown>};
 const lock=JSON.parse(readFileSync(path.join(root,'package-lock.json'),'utf8')) as {packages?:Record<string,{version?:unknown;integrity?:unknown;dependencies?:Record<string,unknown>}>};
 const name='@edgeone/pages-blob',pin=packageValue.dependencies?.[name],installed=lock.packages?.['node_modules/'+name];
 if(typeof pin!=='string'||!/^\d+\.\d+\.\d+$/u.test(pin)||lock.packages?.['']?.dependencies?.[name]!==pin||installed?.version!==pin||typeof installed.integrity!=='string'||!/^sha512-[A-Za-z0-9+/]+={0,2}$/u.test(installed.integrity))throw new Error('Raw function SDK must have an exact integrity-bound lockfile pin.');
 const jose=packageValue.dependencies?.jose,verifier=lock.packages?.['node_modules/jose'];
 if(typeof jose!=='string'||!/^\d+\.\d+\.\d+$/.test(jose)||lock.packages?.['']?.dependencies?.jose!==jose||verifier?.version!==jose
   ||typeof verifier.integrity!=='string'||!/^sha512-[A-Za-z0-9+/]+={0,2}$/.test(verifier.integrity))throw new Error('OIDC verifier needs an exact integrity-bound lockfile pin.');

 const files=RAW_SOURCE_PATHS.map(relative=>{const file=path.join(root,relative);if(!lstatSync(file).isFile()||realpathSync(file)!==file)throw new Error('Raw function source must be a regular tracked file.');const bytes=readFileSync(file);const pinned=execFileSync('git',['show',identity.sourceCommit+':'+relative],{cwd:root,maxBuffer:25_000_000,stdio:['ignore','pipe','pipe']});if(!bytes.equals(pinned))throw new Error('Raw source closure differs from its pinned Git commit.');return {path:relative,bytes:bytes.length,sha256:digest(bytes)};});
 return readRawSourceClosure({schemaVersion:1,sourceCommit:identity.sourceCommit,files},identity);
}
export function verifyRawSourceClosure(root:string,value:unknown,identity:ProductIdentity):RawSourceClosure{
 const expected=readRawSourceClosure(value,identity),actual=createRawSourceClosure(root,identity);
 if(JSON.stringify(expected)!==JSON.stringify(actual))throw new Error('Raw function/SDK pin source closure differs from sealed product.');
 return actual;
}
/** Independent English SQLite snapshot is additional evidence, not a replacement
 * for bilingual/historical source inventory qualification. */
export async function verifyRawManifestSqlite(filename:string,manifest:RawManifest):Promise<{sqliteFiles:number;matchedFiles:number}>{
 const {DatabaseSync}=await import('node:sqlite');const {inflateRawSync}=await import('node:zlib');
 const db=new DatabaseSync(filename,{readOnly:true});
 try{
  const snapshotRow=db.prepare("SELECT value FROM metadata WHERE key = 'snapshot'").get();
  if(!snapshotRow||typeof snapshotRow.value!=='string')throw new Error('SQLite raw proof is missing its snapshot identity.');
  const snapshot:unknown=JSON.parse(snapshotRow.value);if(!snapshot||typeof snapshot!=='object'||!('source_commit'in snapshot)||snapshot.source_commit!==manifest.identity.sourceCommit||!('content_version'in snapshot)||snapshot.content_version!==manifest.identity.version)throw new Error('SQLite raw proof source differs.');
  const expected=new Map(rawManifestEntries(manifest).map(entry=>[entry.sourcePath,entry]));let sqliteFiles=0,matchedFiles=0;const matchedPaths=new Set<string>();
  for(const row of db.prepare('SELECT key,size,sha256,data FROM files ORDER BY key').iterate()){
   sqliteFiles++;if(typeof row.key!=='string')throw new Error('Invalid SQLite original path.');
   const entry=expected.get(row.key);
   if(!entry)continue; // The offline catalog also retains compatibility scaffolds omitted from the website.
   if(typeof row.size!=='number'||!Number.isSafeInteger(row.size)||row.size<0||row.size>=25_000_000||!(row.data instanceof Uint8Array)||row.size!==entry.bytes||row.sha256!=='sha256:'+entry.sha256)throw new Error('SQLite raw descriptor differs: '+row.key);
   const bytes=inflateRawSync(row.data,{maxOutputLength:Math.max(1,row.size)});if(bytes.length!==entry.bytes||digest(bytes)!=='sha256:'+entry.sha256)throw new Error('SQLite raw original bytes differ: '+row.key);matchedPaths.add(row.key);matchedFiles++;
  }
  for(const entry of expected.values())if(entry.sourcePath.startsWith('library/pcrs/')&&!/\/(?:releases|revision)\//u.test(entry.sourcePath)&&/\/(?:manifest\.yaml|structured\.yaml|pcr\.en-US\.md)$/u.test(entry.sourcePath)&&!matchedPaths.has(entry.sourcePath))throw new Error('Website current English original is missing from the independent SQLite snapshot: '+entry.sourcePath);
  if(matchedFiles===0)throw new Error('Raw manifest has no independent SQLite originals.');return {sqliteFiles,matchedFiles};
 }finally{db.close();}
}
export function rawManifestSamples(manifest:RawManifest):WebProbe[]{
 const entries=rawManifestEntries(manifest),selected:WebProbe[]=[];
 for(const historical of [false,true]){
  const name=historical?'manifest.snapshot.yaml':'manifest.yaml';
  const first=entries.find(entry=>entry.sourcePath.startsWith('library/pcrs/')&&entry.sourcePath.endsWith('/'+name)&&entry.sourcePath.includes('/releases/')===historical);
  if(!first)continue;const prefix=first.sourcePath.slice(0,-name.length);
  for(const filename of [name,'structured.yaml','pcr.en-US.md','pcr.zh-CN.md']){
   const row=entries.find(entry=>entry.sourcePath===prefix+filename);if(!row)throw new Error('Raw browser sample record is incomplete.');selected.push({path:row.path,bytes:row.bytes,sha256:'sha256:'+row.sha256});
  }
 }
 return selected;
}
