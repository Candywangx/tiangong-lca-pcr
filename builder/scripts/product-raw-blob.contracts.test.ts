import assert from 'node:assert/strict';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { stageRawManifest, type RawStorage } from './product-raw-blob.ts';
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
