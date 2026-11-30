import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { DEFAULT_RAW_BLOB_CONCURRENCY, parseRawBlobConcurrency, stageRawManifest, type RawStorage } from './product-raw-blob.ts';
import { createRawDownloadHandler, rawHash, rawLedgerKey, rawObjectKey } from '../../packages/pcr-docs/lib/raw-blob-route.ts';

const urls = ['/generated/raw/library/pcrs/domain/category/first/manifest.yaml',
  '/generated/raw/library/pcrs/domain/category/second/manifest.yaml'];
const data = new TextEncoder().encode('source: exact\r\n');
const sha = rawHash(data);
function snapshot(version: string, sourceCommit: string) {
  const identity = {schema:1 as const, version, tag:'v' + version, sourceCommit, sourceFingerprint:'sha256:' + 'c'.repeat(64)};
  const bytes = Buffer.from(JSON.stringify({schemaVersion:1, identity, files:urls.map(url => [url, data.length, sha, 'application/octet-stream'])}) + '\n');
  const proof = {path:'/generated/raw-manifest.json', bytes:bytes.length, sha256:'sha256:' + rawHash(bytes)};
  return {identity, bytes, proof, binding:{schemaVersion:1, version, sourceCommit, bytes:bytes.length, sha256:proof.sha256}};
}
const v1 = snapshot('0.4.15', '1'.repeat(40)), v2 = snapshot('0.4.16','2'.repeat(40));
class Memory implements RawStorage {
  readonly objects = new Map<string, ArrayBuffer>();
  writes: string[] = [];
  async get(key: string, options: {type:'arrayBuffer'; consistency:'strong'}) {
    assert.deepEqual(options, {type:'arrayBuffer',consistency:'strong'});
    return this.objects.get(key)?.slice(0) ?? null;
  }
  async set(key: string, bytes: ArrayBuffer) {this.writes.push(key); this.objects.set(key,bytes.slice(0));}
}
const options = {pause:async () => {}};
test('raw CAS reuses content across aliases, releases and retries, including an ambiguous successful write', async () => {
  const store = new Memory(), set=store.set.bind(store);
  let lost = true;
  store.set = async (key, body) => {await set(key,body); if(lost){lost=false;throw Error('Response lost');}};
  const stage = (v: typeof v1) => stageRawManifest(store,v.bytes,v.proof,v.identity,()=>data,options);
  assert.equal((await stage(v1)).uniqueObjects,1);
  assert.equal((await stage(v1)).uploaded,0);
  assert.equal((await stage(v2)).uploaded,0);
  assert.equal(parseRawBlobConcurrency(undefined), DEFAULT_RAW_BLOB_CONCURRENCY);
  assert.equal(parseRawBlobConcurrency(''), DEFAULT_RAW_BLOB_CONCURRENCY);
  assert.equal(parseRawBlobConcurrency('1'), 1);
  assert.equal(parseRawBlobConcurrency('32'), 32);
  for (const invalid of ['0', '33', '-1', '1.5', 'fast']) {
    assert.throws(() => parseRawBlobConcurrency(invalid), /PCR_RAW_BLOB_CONCURRENCY/);
  }
  await assert.rejects(stageRawManifest(store, v1.bytes, v1.proof, v1.identity, () => data, { ...options, concurrency: 0 }), /concurrency/);
  assert.equal((await stageRawManifest(store, v1.bytes, v1.proof, v1.identity, () => data, { ...options, concurrency: 4 })).uniqueObjects, 1);
  assert.deepEqual(store.writes,[rawObjectKey(sha),rawLedgerKey(rawHash(v1.bytes)),rawLedgerKey(rawHash(v2.bytes))]);
  for(const v of [v2,v1]){
    const serve=createRawDownloadHandler(v.binding,store);
    for(const url of urls){
      const req=(method:string, headers?:Record<string,string>)=>new Request('https://pcr.test'+url+'?download=1',{method,...(headers?{headers}:{})});
      const res=await serve(req('GET'));
      assert.equal(res.status,200);assert.deepEqual(new Uint8Array(await res.arrayBuffer()),data);
      assert.equal(res.headers.get('content-disposition'),'attachment');assert.equal(res.headers.get('content-type'),'application/octet-stream');
      assert.equal(res.headers.get('cache-control'),'public, max-age=0, must-revalidate');
      assert.equal(res.headers.get('x-content-type-options'),'nosniff');assert.equal(res.headers.get('x-robots-tag'),'noindex');
      const head=await serve(req('HEAD'));assert.equal(head.headers.get('content-length'),String(data.length));assert.equal((await head.arrayBuffer()).byteLength,0);
      const validator='"'+createHash('md5').update(data).digest('hex')+'"';
      assert.equal(res.headers.get('etag'),validator);
      const unchanged=await serve(req('GET',{'if-none-match':'W/'+validator}));assert.equal(unchanged.status,304);
      const partial=await serve(req('GET',{range:'bytes=1-4','if-range':validator}));
      assert.equal(partial.status,206);assert.equal(partial.headers.get('content-range'),`bytes 1-4/${data.length}`);
      assert.deepEqual(new Uint8Array(await partial.arrayBuffer()),data.slice(1,5));
      const suffix=await serve(req('GET',{range:'bytes=-2'}));assert.equal(suffix.status,206);
      assert.deepEqual(new Uint8Array(await suffix.arrayBuffer()),data.slice(-2));
      assert.equal((await serve(req('GET',{range:'bytes=99999-'}))).status,416);
      assert.equal((await serve(req('GET',{range:'bytes=1-4','if-range':'"old"'}))).status,200);
      assert.equal((await serve(req('POST'))).status,405);
    }
    assert.equal((await serve(new Request('https://pcr.test/generated/raw/undefined.yaml'))).status,404);
  }
});
test('missing or corrupt Blob prevents release activation and cannot overwrite existing content', async () => {
  const store=new Memory();
  const run=(verifyOnly:boolean)=>stageRawManifest(store,v1.bytes,v1.proof,v1.identity,()=>data,{...options,verifyOnly});
  await assert.rejects(run(true),/missing/);assert.equal(store.objects.size,0);
  store.objects.set(rawObjectKey(sha),new Uint8Array([1,2,3]).buffer);
  await assert.rejects(run(false),/differ/);assert.equal(store.writes.length,0);
  assert(!store.objects.has(rawLedgerKey(rawHash(v1.bytes))));
  await assert.rejects(stageRawManifest(store,v1.bytes,v1.proof,v1.identity,()=>new Uint8Array([9]),options),/differ/);
  const serve=createRawDownloadHandler(v1.binding,store);
  const req=new Request('https://pcr.test'+urls[0]);
  assert.equal((await serve(req)).status,503);
  store.objects.set(rawLedgerKey(rawHash(v1.bytes)),Uint8Array.from(v1.bytes).buffer);
  assert.equal((await serve(req)).status,503);
  store.objects.set(rawObjectKey(sha),data.buffer);assert.equal((await serve(req)).status,200);
});

test('native raw HEAD metadata matches real body validators without a Blob read',async()=>{
  const {mkdtempSync,mkdirSync,readFileSync,rmSync,writeFileSync}=await import('node:fs');
  const {tmpdir}=await import('node:os'), path=await import('node:path');
  const {execFileSync}=await import('node:child_process');
  const {parseRawManifest}=await import('../../packages/pcr-docs/lib/raw-manifest.ts');
  const {createRawHeadHandler}=await import('../../packages/pcr-docs/lib/raw-head.ts');
  const {writeRawHttpIndex}=await import('../../packages/pcr-docs/scripts/raw-http-export.ts');
  const root=mkdtempSync(path.join(tmpdir(),'pcr-raw-meta-'));
  try{
    for(const url of urls){
      const file=path.join(root,url.slice('/generated/raw/'.length));
      mkdirSync(path.dirname(file),{recursive:true});writeFileSync(file,data);
    }
    const git=(...args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
    git('init','-q');git('add','library');
    git('-c','user.name=Test','-c','user.email=fixture@example.invalid','-c','commit.gpgSign=false','commit','-qm','Raw fixtures');
    const s=snapshot('0.4.15',git('rev-parse','HEAD')), manifest=parseRawManifest(s.bytes);
    const date=writeRawHttpIndex(root,manifest);
    const filename=path.join(root,'packages/pcr-docs/.generated/raw-http.json');
    const input=JSON.parse(readFileSync(filename,'utf8')) as Record<string,unknown>;
    const handler=createRawHeadHandler(input,s.binding), req=(url:string,headers?:Record<string,string>)=>new Request('https://fixture.test'+url,{method:'HEAD',...(headers?{headers}:{})});
    for(const url of urls){
      const r=await handler(req(url+'?x=1'));assert(r);
      assert.equal(r.status,200);assert.equal(r.headers.get('content-length'),String(data.length));assert.equal(r.headers.get('last-modified'),date);
      assert.equal(r.headers.get('etag'),'"'+createHash('md5').update(data).digest('hex')+'"');
      // At the provider boundary a representation-sized placeholder is required; TLS strips it for HEAD.
      assert.deepEqual(new Uint8Array(await r.arrayBuffer()),new Uint8Array(data.length));
      assert.equal((await handler(req(url,{'if-modified-since':date})))?.status,304);
      assert.equal((await handler(req(url,{'if-none-match':'"mismatch"','if-modified-since':date})))?.status,200);
    }
    assert.equal(await handler(req('/generated/raw/library/missing.yaml')),undefined);
    assert.equal(await handler(new Request('https://fixture.test'+urls[0])),undefined);
    assert.throws(()=>createRawHeadHandler({...input,sourceCommit:'f'.repeat(40)},s.binding));
    assert.throws(()=>createRawHeadHandler({...input,lastModified:'Invalid Date'},s.binding));
    writeFileSync(path.join(root,urls[0]!.slice('/generated/raw/'.length)),'corrupt');
    assert.throws(()=>writeRawHttpIndex(root,manifest),/differs/);
  }finally{rmSync(root,{recursive:true,force:true});}
});

test('raw coverage JSON uses the original representation for browser HEAD, GET and Range',async()=>{
  const {createRawHeadHandler,RAW_HEAD_ROW_BYTES}=await import('../../packages/pcr-docs/lib/raw-head.ts');
  const {rawManifestBytes}=await import('../../packages/pcr-docs/lib/raw-manifest.ts');
  const url='/generated/raw/classifications/indexes/cpc-3.0-coverage.json', json=Buffer.from('{"rows":[]}\n');
  const digest=rawHash(json),key=rawHash(new TextEncoder().encode(url));
  const ledger=rawManifestBytes({schemaVersion:1,identity:v1.identity,files:[[url,json.length,digest,'application/json']]});
  const binding={...v1.binding,bytes:ledger.length,sha256:'sha256:'+rawHash(ledger)},store=new Memory();
  store.objects.set(rawLedgerKey(rawHash(ledger)),Uint8Array.from(ledger).buffer);store.objects.set(rawObjectKey(digest),Uint8Array.from(json).buffer);
  const get=createRawDownloadHandler(binding,store), row=Buffer.alloc(RAW_HEAD_ROW_BYTES);
  Buffer.from(key,'hex').copy(row);row.writeUInt32BE(json.length,32);createHash('md5').update(json).digest().copy(row,36);row[52]=2;
  const head=createRawHeadHandler({schemaVersion:1,sourceCommit:binding.sourceCommit,manifestSha256:binding.sha256,
    lastModified:'Sun, 29 Nov 2026 08:00:00 GMT',table:row.toString('base64')},binding);
  for(const accept of ['gzip, deflate, br','br','gzip','identity']){
    const headers={'accept-encoding':accept};
    const g=await get(new Request('https://fixture.test'+url,{headers}));
    const h=await head(new Request('https://fixture.test'+url,{headers,method:'HEAD'}));assert(h);
    for(const response of [g,h]){
      assert.equal(response.headers.get('cache-control'),'public, max-age=0, must-revalidate, no-transform');
      assert.equal(response.headers.get('content-encoding'),null);
      assert.equal(response.headers.get('content-length'),String(json.length));
      assert.equal(response.headers.get('content-type'),'application/json');
    }
    assert(Buffer.from(await g.arrayBuffer()).equals(json));
    const part=await get(new Request('https://fixture.test'+url,{headers:{...headers,range:'bytes=1-4'}}));
    assert.equal(part.status,206);assert.equal(part.headers.get('content-encoding'),null);
    assert(Buffer.from(await part.arrayBuffer()).equals(json.subarray(1,5)));
  }
});
