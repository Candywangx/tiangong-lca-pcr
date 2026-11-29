import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {createInlineProviderMiddleware} from '../../../middleware.ts';
import {navigationFiles, planNavigationTrees, applyNavigationPlan, verifyNavigationTrees, navigationWebProof, navigationProbeFiles,encodeCapturedPrefetch} from './navigation-tree-export.ts';
import {PROVIDER_RUNTIME_PATHS,NAVIGATION_RUNTIME_PATHS,INLINE_NAVIGATION_RUNTIME_PATHS,PREFETCH_NAVIGATION_RUNTIME_PATHS,createProviderRuntime,providerRuntimeSourceRoot} from './provider-runtime.ts';
import {NavigationBlockStore} from '../lib/navigation-inline.ts';
import {createPrefetchFramesHandler, decodePrefetchBrotli, decodePrefetchFrame, readNavigationInlineV5, readPrefetchOriginals} from '../lib/navigation-prefetch.ts';
import {projectedSealedStaticFileCount} from './static-route-aliases.ts';
import {capturePrefetchOriginals, selectPrefetchOriginals, encodePrefetchFrames, verifyPrefetchFrames} from './navigation-prefetch-export.ts';
const source = '1'.repeat(40), name = '__next.%24d%24lang.docs.%24oc%24slug.__PAGE__.txt';
const url = (index: number): string => `/en/docs/pcr/record-${String(index).padStart(4, '0')}/${name}`;
const hash = (value: Uint8Array): string => createHash('sha256').update(value).digest('hex');
function fixture(count = 70) {
 const bodies = new Map(Array.from({length: count}, (_, index) => [url(index), Buffer.from([index, 0, 255, 128, 10])]));
 const capture = capturePrefetchOriginals(source, [...bodies.keys()], path => bodies.get(path)!);
 const selected = selectPrefetchOriginals(capture, count), artifact = encodePrefetchFrames(capture, selected);
 return {bodies, capture, selected, artifact};
}
test('opaque originals survive all selected frames, native Brotli, query, HEAD and ETag', async () => {
 const {capture, selected, artifact, bodies} = fixture();
 assert.equal(verifyPrefetchFrames(artifact, capture.bytes, source, bodies).size, bodies.size);
 const handler = createPrefetchFramesHandler(artifact, new NavigationBlockStore());
 await Promise.all(selected.map(async path => {
  const response = await handler(new Request('https://example.test' + path + '?_rsc=abc'));
  assert.equal(response?.status, 200); assert.deepEqual(Buffer.from(await response!.arrayBuffer()), bodies.get(path));
  const head = await handler(new Request('https://example.test' + path, {method: 'HEAD'}));
  assert.equal(head?.status, 200); assert.equal((await head!.arrayBuffer()).byteLength, 0);
  const unchanged = await handler(new Request('https://example.test' + path, {headers: {'if-none-match': `"${hash(bodies.get(path)!)}"`}}));
  assert.equal(unchanged?.status, 304); assert.equal(unchanged?.headers.has('content-length'), false);
 }));
 assert.equal(await handler(new Request('https://example.test' + url(1000))), undefined);
 assert.equal(await handler(new Request('https://example.test' + selected[0]!, {method: 'POST'})), undefined);
});
test('selection takes exact minimum with deterministic ties, without changing captures', () => {
 const {capture} = fixture();
 assert.deepEqual(selectPrefetchOriginals(capture, 3), [url(0), url(1), url(2)]);
 assert.deepEqual(selectPrefetchOriginals(capture, 0), []);
 assert.throws(() => selectPrefetchOriginals(capture, 601));
 assert.throws(() => selectPrefetchOriginals(capture, 71));
 const before = Buffer.from(capture.bytes); encodePrefetchFrames(capture, [url(2)]); assert(capture.bytes.equals(before));
});
test('offline verification rejects self-declared provenance and malformed shapes', () => {
 const {capture, artifact} = fixture(3), changed = structuredClone(artifact);
 changed.originals.sha256 = '0'.repeat(64); assert.throws(() => verifyPrefetchFrames(changed, capture.bytes, source));
 const invalidShapes:unknown[]=[
  {...artifact,extra:true},
  {...artifact,index:{...artifact.index,extra:true}},
  {...artifact,index:{...artifact.index,blocks:artifact.index.blocks.map((reference,index)=>index===0
   ?[reference[0],reference[1],'100',reference[3],reference[4],reference[5]]:reference)}},
  {...artifact,blocks:[artifact.blocks[0]+'=',...artifact.blocks.slice(1)]},
  {...artifact,index:{...artifact.index,entries:[artifact.index.entries[0],artifact.index.entries[0],...artifact.index.entries.slice(2)]}},
 ];
 for(const invalid of invalidShapes)assert.throws(()=>verifyPrefetchFrames(invalid,capture.bytes,source));
 assert.throws(() => readPrefetchOriginals({...capture.inventory, extra: true}));
 assert.throws(() => readNavigationInlineV5({schemaVersion: 5, tree: {}, prefetch: null}));
});
test('frame corruption fails closed and decoder output lengths are exact', async () => {
 const {artifact} = fixture(2), corrupt = structuredClone(artifact);
 const compressed = Buffer.from(corrupt.blocks[0]!, 'base64'); compressed[0] = compressed[0]! ^ 1; corrupt.blocks[0] = compressed.toString('base64');
 const response = await createPrefetchFramesHandler(corrupt, new NavigationBlockStore())(new Request('https://example.test' + url(0)));
 assert.equal(response?.status, 503);
 const original = Buffer.from(artifact.blocks[0]!, 'base64'), expected = artifact.index.blocks[0]![2];
 assert.equal((await decodePrefetchBrotli(original, expected)).length, expected);
 await assert.rejects(decodePrefetchBrotli(original, expected - 1));
 await assert.rejects(decodePrefetchBrotli(original, expected + 1));
});
test('large legal originals stay physical and near-limit admitted rows split bounded frames', () => {
 const bodies = new Map([[url(0), Buffer.alloc(1_400_000)], [url(1), Buffer.alloc(700_000, 3)], [url(2), Buffer.alloc(700_000, 4)]]);
 const capture = capturePrefetchOriginals(source, [...bodies.keys()], path => bodies.get(path)!);
 const selected = selectPrefetchOriginals(capture, 2); assert.deepEqual(selected, [url(1), url(2)]);
 const artifact = encodePrefetchFrames(capture, selected); assert.equal(artifact.index.blocks.length, 2);
 assert.equal(verifyPrefetchFrames(artifact, capture.bytes, source).size, 2);
 assert.throws(() => selectPrefetchOriginals(capture, 3));
});
test('shared store limits tree and PAGE decoding together and retries rejection', async () => {
 const store = new NavigationBlockStore(); let active = 0, maximum = 0, calls = 0;
 const jobs = Array.from({length: 8}, (_, index) => store.load(String(index), async () => {
  active++; maximum = Math.max(maximum, active); await new Promise(resolve => setTimeout(resolve, 1)); active--; return [];
 }));
 await Promise.all(jobs); assert.equal(maximum, 2);
 await assert.rejects(store.load('failure', async () => {calls++; throw new Error('retry');}));
 await store.load('failure', async () => {calls++; return [];}); assert.equal(calls, 2);
});
test('v5 export independently binds every original owner and serves exact rows without fetching', async () => {
 const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'pcr-v5-originals-')));
 const put=(name:string,body:string|Buffer):void=>{const target=path.join(root,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,body);};
 const prefixes=['','en/docs/pcr/','zh/docs/pcr/','en/docs/pcr/other/'];
 const pageName=decodeURIComponent(name),profile={schemaVersion:5,sourceCommit:source,navigationBinding:null,navigationInline:null,navigationPrefetchOriginals:null};
 try{
  put('generated/provider-runtime.json',JSON.stringify(profile));
  for(const prefix of prefixes){put(prefix+'index.txt','index');put(prefix+'__next._tree.txt','tree:'+prefix);if(prefix)put(prefix+pageName,Buffer.from('page:'+prefix));}
  const first=planNavigationTrees(root,source,navigationFiles(root))!;
  assert.equal(first.added.some(file=>file.path.endsWith('navigation-prefetch-originals.json')),false);
  const plan=planNavigationTrees(root,source,navigationFiles(root),2)!;
  assert.equal(plan.binding.schemaVersion,1);assert.equal(plan.removed.filter(file=>file.endsWith(pageName)).length,2);
  assert.equal(plan.baseline.filter(row=>row.path.endsWith(pageName)).length,3,'unselected physical originals also enter the baseline');
  applyNavigationPlan(root,plan);
  const verified=verifyNavigationTrees(root,source,true,true)!,proof=navigationWebProof(verified);
  assert(verified.originals);assert(navigationProbeFiles(proof).includes('generated/navigation-prefetch-originals.json'));
  const artifact=JSON.parse(fs.readFileSync(path.join(root,'generated/navigation-inline.json'),'utf8'));
  const provider=JSON.parse(plan.provider.toString('utf8'));
  const handler=await createInlineProviderMiddleware(provider,artifact);
  let fallback=0;
  for(const row of verified.rows.values()){
   const response=await handler({request:new Request('https://example.test'+row.path+'?_rsc=exact'),next(){fallback++;return new Response('physical');},rewrite(){throw Error('unexpected rewrite');}},async()=>{throw Error('no fetch');});
   assert.equal(response.status,200);assert.deepEqual(Buffer.from(await response.arrayBuffer()),Buffer.from(row.body));
  }
  assert.equal(fallback,0);
  await assert.rejects(createInlineProviderMiddleware({...provider,navigationPrefetchOriginals:{...provider.navigationPrefetchOriginals,sha256:'sha256:'+'0'.repeat(64)}},artifact));
  const physical=navigationFiles(root).find(file=>file.path.endsWith(pageName));assert(physical);
  put(physical.path,'replacement');assert.throws(()=>verifyNavigationTrees(root,source,true,true),/Physical original PAGE differs/);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
test('any captured physical original changing prevents mutation, even when unselected',()=>{
 const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'pcr-v5-cas-')));
 const put=(file:string,body:string):void=>{const target=path.join(root,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,body);};
 try{
  put('generated/provider-runtime.json',JSON.stringify({schemaVersion:5,sourceCommit:source,navigationBinding:null,navigationInline:null,navigationPrefetchOriginals:null}));
  for(const prefix of ['en/docs/pcr/','zh/docs/pcr/']){put(prefix+'index.txt','index');put(prefix+'__next._tree.txt','tree');put(prefix+decodeURIComponent(name),prefix);}
  const plan=planNavigationTrees(root,source,navigationFiles(root),1)!;
  const physical=plan.baseline.find(row=>row.path.endsWith(decodeURIComponent(name))&&!plan.removed.includes(row.path));assert(physical);
  put(physical.path,'changed');assert.throws(()=>applyNavigationPlan(root,plan),/original changed/);
  assert.equal(fs.existsSync(path.join(root,'generated/navigation-inline.json')),false);
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
test('real v5 lazy native entry shares authenticated binary data and preserves HEAD fallback context',async()=>{
 const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'pcr-v5-entry-'))),sourceRoot=providerRuntimeSourceRoot(import.meta.url),oldFetch=globalThis.fetch;
 const put=(name:string,body:string|Buffer):void=>{const target=path.join(root,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,body);};
 try{
  for(const relative of [...PROVIDER_RUNTIME_PATHS,...NAVIGATION_RUNTIME_PATHS,...INLINE_NAVIGATION_RUNTIME_PATHS,...PREFETCH_NAVIGATION_RUNTIME_PATHS])put(relative,fs.readFileSync(path.join(sourceRoot,relative)));
  const out=path.join(root,'packages/pcr-docs/out');
  put('packages/pcr-docs/out/generated/provider-runtime.json',JSON.stringify(createProviderRuntime(root,source)));
  const body=Buffer.from([0,255,128,3,10]),prefix='en/docs/pcr/record/';
  for(const parent of ['',prefix]){
   put('packages/pcr-docs/out/'+parent+'index.txt','index');put('packages/pcr-docs/out/'+parent+'__next._tree.txt','tree');
  }
  put('packages/pcr-docs/out/'+prefix+decodeURIComponent(name),body);
  const plan=planNavigationTrees(out,source,navigationFiles(out),1)!;applyNavigationPlan(out,plan);
  const entry:typeof import('../../../middleware.ts')=await import(pathToFileURL(path.join(root,'middleware.ts')).href);
  globalThis.fetch=async()=>{throw Error('Native v5 must not fetch');};
  const pathName='/'+prefix+name,request=async(method:string,path=pathName):Promise<Response>=>entry.middleware({request:new Request('https://example.test'+path,{method}),next(){return new Response(this.request.method);},rewrite(){throw Error('Unexpected rewrite');}});
  const responses=await Promise.all(Array.from({length:6},()=>request('GET')));
  for(const response of responses){assert.equal(response.status,200);assert.deepEqual(Buffer.from(await response.arrayBuffer()),body);}
  const head=await request('HEAD');assert.equal(head.headers.get('content-length'),String(body.length));
  assert.deepEqual(Buffer.from(await head.arrayBuffer()),body,'native adapter uses GET representation for platform HEAD framing');
  assert.equal(await(await request('HEAD','/en/docs/pcr/absent/'+name)).text(),'HEAD','fallback retains the original request');
 }finally{globalThis.fetch=oldFetch;fs.rmSync(root,{recursive:true,force:true});}
});
test('the explicit Next Edge adapter fails closed instead of loading the native constructor',()=>{
 const adapter=pathToFileURL(path.resolve(providerRuntimeSourceRoot(import.meta.url),'packages/pcr-docs/lib/navigation-platform/index.ts')).href;
 const result=spawnSync(process.execPath,['--conditions=edge-light','--input-type=module','-e',
  `import assert from 'node:assert/strict';import {decodePrefetchBrotli} from ${JSON.stringify(adapter)};await assert.rejects(decodePrefetchBrotli(new Uint8Array([1]),1),/requires the verified native provider codec/);`],{encoding:'utf8'});
 assert.equal(result.status,0,result.stderr);
});
test('physical path projection counts one ledger, existing config and only the selected plan',()=>{
 const files=['index.txt','__next._full.txt','__next._tree.txt','edgeone.json','generated/navigation-inline.json','page-a','page-b'];
 const tree={removed:['__next._tree.txt'],added:[{path:'generated/navigation-inline.json',body:Buffer.alloc(1)}]};
 assert.equal(projectedSealedStaticFileCount(files,['__next._full.txt'],tree),6);
 const page={removed:[...tree.removed,'page-a','page-b'],added:[...tree.added,{path:'generated/navigation-prefetch-originals.json',body:Buffer.alloc(1)}]};
 assert.equal(projectedSealedStaticFileCount(files,['__next._full.txt'],page),5);
 const withoutConfig=files.filter(file=>file!=='edgeone.json');
 assert.equal(projectedSealedStaticFileCount(withoutConfig,['__next._full.txt'],page),5);
 const padded=[...files,...Array.from({length:19994},(_,index)=>'asset-'+index)];
 const required=projectedSealedStaticFileCount(padded,['__next._full.txt'],tree)+1-19999;
 assert.equal(required,2);assert.equal(projectedSealedStaticFileCount(padded,['__next._full.txt'],page),19999);
});
test('a malformed later metadata row prevents exposing an earlier row of its frame',()=>{
 const metadata=Buffer.from(JSON.stringify([[url(0),1,'0'.repeat(64),'p00'],[{},1,'0'.repeat(64),'p00']])+'\n'),prefix=Buffer.alloc(4);
 prefix.writeUInt32LE(metadata.length);const raw=Buffer.concat([prefix,metadata,Buffer.from([1,2])]);
 assert.throws(()=>decodePrefetchFrame(raw,[1,'0'.repeat(64),raw.length,hash(raw),2,url(0).length+2]));
});
test('private pre-encoder originals survive a working accessor mutating shared capture evidence',()=>{
 const original=Buffer.from('actual!!'),changed=Buffer.from('changed!'),path=url(0);
 const capture=capturePrefetchOriginals(source,[path],()=>Buffer.from(original)),master=Buffer.from(capture.bytes);
 const baseline=encodePrefetchFrames(capture,[path]),bound=encodeCapturedPrefetch(capture,[path]);
 assert.deepEqual(bound.artifact,baseline,'Normal encoded bytes remain unchanged');assert(bound.originalLedger.equals(master));
 capture.readOriginal=()=>{
  capture.inventory.rows[0]![2]=hash(changed);
  const replacement=Buffer.from(JSON.stringify(capture.inventory)+'\n');assert.equal(replacement.length,capture.bytes.length);
  replacement.copy(capture.bytes);return Buffer.from(changed);
 };
 assert.throws(()=>encodeCapturedPrefetch(capture,[path]),/strictly equal|Captured original|differs/);
 assert(bound.originalLedger.equals(master),'The private evidence is never handed to the mutable codec view');
 assert.equal(verifyPrefetchFrames(bound.artifact,bound.originalLedger,source).get(path)?.equals(original),true);
});
