import test,{type TestContext}from'node:test';
import assert from'node:assert/strict';
import fs from'node:fs';
import os from'node:os';
import path from'node:path';
import {execFileSync}from'node:child_process';
import {createHash}from'node:crypto';
import {parseRawManifest,readRawManifest,rawManifestBytes,rawManifestEntries,rawManifestRequestPath,rawManifestMediaType,type RawManifestIdentity}from'../lib/raw-manifest.ts';
import {createRawManifest,createRawBinding,verifyRawManifestSources,readCanonicalRawSource,type RawSourceDownload}from'./raw-manifest-export.ts';
const hash=(bytes:Uint8Array)=>createHash('sha256').update(bytes).digest('hex');
function fixture(t:TestContext){
 const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'pcr-raw-source-')));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const bodies=new Map([['library/pcrs/a/manifest.yaml',Buffer.from([0,255,128,10])],['library/pcrs/a/pcr.en-US.md',Buffer.from('Original 中文\n')],['classifications/indexes/coverage.json',Buffer.from('{"a":1}\n')]]);
 for(const[file,body]of bodies){fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});fs.writeFileSync(path.join(root,file),body);}
 const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
 git('init','--quiet');git('add','-A');git('-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','--quiet','-m','originals');
 const identity:RawManifestIdentity={schema:1,version:'0.4.15',tag:'v0.4.15',sourceCommit:git('rev-parse','HEAD'),sourceFingerprint:'sha256:'+'a'.repeat(64)};
 const downloads:RawSourceDownload[]=[...bodies].map(([sourcePath,body])=>({name:path.posix.basename(sourcePath),sourcePath,url:'/generated/raw/'+sourcePath,bytes:body.length,sha256:'sha256:'+hash(body)}));
 return{root,bodies,identity,downloads,manifest:createRawManifest(root,identity,downloads)};
}
test('canonical raw manifest and binding retain all original URLs, opaque bytes and exact production types',t=>{
 const f=fixture(t),bytes=rawManifestBytes(f.manifest),parsed=parseRawManifest(Buffer.from(bytes),f.identity);
 assert.deepEqual(parsed,f.manifest);assert.equal(verifyRawManifestSources(f.root,parsed,f.identity,f.downloads).length,3);
 for(const row of rawManifestEntries(parsed))assert(readCanonicalRawSource(f.root,row.path).equals(f.bodies.get(row.sourcePath)!));
 assert.equal(rawManifestMediaType('a.yaml'),'application/octet-stream');assert.equal(rawManifestMediaType('a.md'),'text/markdown;charset=utf-8');assert.equal(rawManifestMediaType('a.json'),'application/json');
 const binding=createRawBinding(parsed);assert.deepEqual(binding,{schemaVersion:1,sourceCommit:f.identity.sourceCommit,version:'0.4.15',sha256:'sha256:'+hash(bytes),bytes:bytes.length});
 assert(Buffer.from(bytes).equals(Buffer.from(JSON.stringify(parsed)+'\n')));
});
test('canonical bytes, identity, complete cardinality and original hashes reject coherent substitutions',t=>{
 const f=fixture(t),bytes=Buffer.from(rawManifestBytes(f.manifest));
 for(const invalid of [Buffer.from(JSON.stringify(f.manifest)),Buffer.from(JSON.stringify(f.manifest,null,2)+'\n'),Buffer.concat([Buffer.from([239,187,191]),bytes])])assert.throws(()=>parseRawManifest(invalid,f.identity));
 assert.throws(()=>parseRawManifest(bytes,{...f.identity,sourceCommit:'b'.repeat(40)}));
 assert.throws(()=>verifyRawManifestSources(f.root,{...f.manifest,files:f.manifest.files.slice(1)},f.identity,f.downloads),/complete original download inventory/);
 const row=f.manifest.files[0]!;fs.writeFileSync(path.join(f.root,rawManifestEntries(f.manifest)[0]!.sourcePath),Buffer.alloc(row[1],0x78));
 assert.throws(()=>verifyRawManifestSources(f.root,f.manifest,f.identity,f.downloads),/hash differs/);
});
test('malformed shapes, unsafe aliases, wrong types and duplicate ordering fail before source use',t=>{
 const f=fixture(t),row=f.manifest.files[0]!;
 const invalid:unknown[]=[{...f.manifest,extra:true},{...f.manifest,identity:{...f.identity,extra:true}},
  {...f.manifest,files:[...f.manifest.files].reverse()},{...f.manifest,files:[row,row]},
  {...f.manifest,files:[[row[0],'1',row[2],row[3]]]},
  {...f.manifest,files:[[row[0],25_000_000,row[2],row[3]]]},
  {...f.manifest,files:[[row[0],row[1],row[2].toUpperCase(),row[3]]]},
  {...f.manifest,files:[[row[0],row[1],row[2],'text/plain\r\nx-injected:true']]}];
 for(const value of invalid)assert.throws(()=>readRawManifest(value));
 for(const url of ['/generated/raw/library/../x.md','/generated/raw/library/%2e%2e/x.md','/generated/raw/library/a%2Fb.md','/generated/raw/library/a%5Cb.md','/generated/raw/library/%61.md','/generated/raw/library/.env.json','/generated/raw/.git/config.json','/generated/raw/library/a.md?x=1','https://outside.example/a.md'])assert.equal(rawManifestRequestPath(url),undefined);
});
test('source reads reject symlinks and untracked files without copying a raw output tree',t=>{
 const f=fixture(t),row=rawManifestEntries(f.manifest)[0]!,file=path.join(f.root,row.sourcePath),external=path.join(f.root,'outside.json');
 fs.writeFileSync(external,'private');fs.rmSync(file);fs.symlinkSync(external,file,'file');assert.throws(()=>readCanonicalRawSource(f.root,row.path),/symlinks/);
 const untracked='library/pcrs/a/untracked.md';fs.writeFileSync(path.join(f.root,untracked),'private');assert.throws(()=>readCanonicalRawSource(f.root,'/generated/raw/'+untracked),/not a tracked public/);
 assert.equal(fs.existsSync(path.join(f.root,'generated/raw')),false);
});
