import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {lastMilePinFromRelease,buildLastMileWorker} from './product-last-mile.ts';
import {rawManifestBytes} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {RAW_SOURCE_PATHS} from './product-raw.ts';
const sha=(b:Uint8Array)=>createHash('sha256').update(b).digest('hex');
function releaseFixture(cas=false){
 const raw=Buffer.from('{"unique":"source-data-must-not-be-in-worker-🧪"}\n'),identity={schema:1 as const,version:'0.3.0',tag:'v0.3.0',sourceCommit:'a'.repeat(40),sourceFingerprint:'sha256:'+'b'.repeat(64)};
 const proof=(filename:string)=>({filename,bytes:1,sha256:'c'.repeat(64)});
 const packages=Object.fromEntries([['tool','@tiangong-lca/pcr'],['library','@tiangong-lca/pcr-library']].map(([kind,name])=>[kind,{...proof((name+'-0.3.0.tgz').replace(/^@/u,'').replaceAll('/','-')),name,version:identity.version,tag:identity.tag,sourceCommit:identity.sourceCommit,integrity:'sha512-'+'A'.repeat(86)+'=='}]));
 const rawProbe={path:'/generated/raw/classifications/indexes/cpc-3.0-coverage.json',bytes:raw.length,sha256:'sha256:'+sha(raw)};
 const manifest=cas?rawManifestBytes({schemaVersion:1,identity,files:[[rawProbe.path,raw.length,sha(raw),'application/json']]}):undefined;
 const web={...proof('pcr-web-0.3.0.tar.gz'),files:3,uncompressedBytes:3,treeSha256:'sha256:'+'c'.repeat(64),origin:'https://pcr.tiangong.earth',probes:{identity,counts:{pcrs:0,pages:0,languages:2,sourceBytes:raw.length},routes:['/zh/docs/pcr/','/en/docs/pcr/'].map(path=>({path,bytes:1,sha256:'sha256:'+'c'.repeat(64)})),rawDownload:rawProbe,...(manifest?{rawManifest:{path:'/generated/raw-manifest.json',bytes:manifest.length,sha256:'sha256:'+sha(manifest)},rawSamples:[],rawClosure:{schemaVersion:1,sourceCommit:identity.sourceCommit,files:RAW_SOURCE_PATHS.map(path=>({path,bytes:1,sha256:'sha256:'+'c'.repeat(64)}))}}:{})}};
 const releaseBytes=Buffer.from(JSON.stringify({schema:1,kind:'pcr-product-release',identity,toolchain:{node:'24.19.0',npm:'12.2.0'},packages,web,artifacts:[packages.tool,packages.library,proof('library.sqlite'),proof('library.sqlite.json'),proof(web.filename)]}));
 const input={releaseBytes,releaseSha256:sha(releaseBytes),sourceCommit:identity.sourceCommit,original:raw,lastModified:'Sat, 28 Nov 2026 16:27:40 GMT',...(manifest?{rawManifestBytes:manifest}:{})};
 return{raw,identity,manifest,input};
}
test('pins derive only from exact authenticated release.json rawDownload and canonical CAS row when declared',()=>{
 for(const cas of [false,true]){
  const f=releaseFixture(cas),pin=lastMilePinFromRelease(f.input);assert.equal(pin.bytes,f.raw.length);assert.equal(pin.sha256,'sha256:'+sha(f.raw));assert.equal(pin.sourceCommit,f.identity.sourceCommit);assert.equal(pin.manifestSha256,f.manifest?'sha256:'+sha(f.manifest):undefined);
  assert.throws(()=>lastMilePinFromRelease({...f.input,releaseSha256:'0'.repeat(64)}));assert.throws(()=>lastMilePinFromRelease({...f.input,sourceCommit:'d'.repeat(40)}));assert.throws(()=>lastMilePinFromRelease({...f.input,original:Buffer.alloc(f.raw.length)}));
  if(f.manifest)assert.throws(()=>lastMilePinFromRelease({...f.input,rawManifestBytes:Buffer.from('{}')}));
 }
});
test('offline bundler yields a closed deployable same-host module with disabled public alternate URLs and separate proxy approval',async t=>{
 const owned=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'pcr-last-mile-bundle-'))),root=path.join(owned,'source');fs.mkdirSync(root);t.after(()=>fs.rmSync(owned,{recursive:true,force:true}));
 let repository=path.dirname(fileURLToPath(import.meta.url));
 while(!fs.existsSync(path.join(repository,'packages/pcr-docs/lib/raw-last-mile.ts'))){const parent=path.dirname(repository);assert.notEqual(parent,repository,'Source checkout is required for emitted fixture replay');repository=parent;}
 for(const file of ['packages/pcr-docs/lib/raw-last-mile.ts','packages/pcr-docs/lib/raw-last-mile-cloudflare.ts','builder/scripts/product-last-mile.ts']){fs.mkdirSync(path.dirname(path.join(root,file)),{recursive:true});fs.copyFileSync(path.join(repository,file),path.join(root,file));}
 const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe']});git('init','--quiet');git('add','-A');git('-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','--quiet','-m','kernel');
 const f=releaseFixture(),releaseFile=path.join(owned,'release.json'),originalFile=path.join(owned,'original.json');fs.writeFileSync(releaseFile,f.input.releaseBytes);fs.writeFileSync(originalFile,f.raw);
 const pins=[{releaseFile,originalFile,releaseSha256:f.input.releaseSha256,sourceCommit:f.identity.sourceCommit,lastModified:f.input.lastModified}],input={pins,expectedCname:'pcr.tiangong.earth.pages.dnsoe7.com'},output=path.join(owned,'bundle');
 const result=buildLastMileWorker(root,input,output);assert.equal(result.worker.workers_dev,false);assert.equal(result.worker.preview_urls,false);assert.equal(result.separateApprovalRequired.authorized,false);assert(result.worker.routes[0]!.pattern.endsWith('.json*'));
 const bundle=fs.readFileSync(path.join(output,'worker.mjs'));assert.equal(sha(bundle),result.workerSha256);assert(!bundle.includes(f.raw));assert.equal(/\bimport\s/u.test(bundle.toString('utf8')),false);
 const entry=await import(pathToFileURL(path.join(output,'worker.mjs')).href);let calls=0;const old=globalThis.fetch;t.after(()=>{globalThis.fetch=old;});
 globalThis.fetch=(async(input,init)=>{calls++;assert.equal(String(input),'https://pcr.tiangong.earth/generated/raw/classifications/indexes/cpc-3.0-coverage.json');assert.equal(init?.method,'GET');return new Response(f.raw,{headers:{'content-type':'application/json'}});}) as typeof fetch;
 const head:Response=await entry.default.fetch(new Request('https://pcr.tiangong.earth/generated/raw/classifications/indexes/cpc-3.0-coverage.json?q=1',{method:'HEAD'}));assert.equal(head.status,200);assert.deepEqual(Buffer.from(await head.arrayBuffer()),f.raw);assert.equal(calls,1);
 assert.equal((await entry.default.fetch(new Request('https://other.workers.dev/'))).status,404);assert.equal(calls,1);
 assert.throws(()=>buildLastMileWorker(root,input,path.join(root,'forbidden-output')));assert.throws(()=>buildLastMileWorker(root,{...input,pins:[pins[0]!,pins[0]!,pins[0]!] },path.join(owned,'too-many')));
 fs.appendFileSync(path.join(root,'packages/pcr-docs/lib/raw-last-mile.ts'),'\n// dirty\n');assert.throws(()=>buildLastMileWorker(root,input,path.join(owned,'dirty')));assert.equal(fs.existsSync(path.join(owned,'dirty')),false);
});
