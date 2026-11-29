import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRawLastMileKernel, readRawLastMileBinding, RAW_LAST_MILE_URL, RAW_LAST_MILE_HOP_HEADER} from './raw-last-mile.ts';
import {createEdgeOneZoneLastMile} from './raw-last-mile-edgeone.ts';
import {createCloudflareRouteLastMile} from './raw-last-mile-cloudflare.ts';
const digest = (bytes: Uint8Array, algorithm = 'sha256') => createHash(algorithm).update(bytes).digest('hex');
function fixture() {
  const bytes = Buffer.from('{"original":"中文😀\\r\\n"}\n');
  const binding = {schemaVersion: 1, sourceCommit: 'a'.repeat(40), manifestSha256: 'sha256:' + 'b'.repeat(64), bytes: bytes.length,
    sha256: 'sha256:' + digest(bytes), etag: '"' + digest(bytes, 'md5') + '"', lastModified: 'Sun, 29 Nov 2026 09:44:27 GMT'};
  const calls: {url: string; init?: RequestInit}[] = [];
  const origin = {kind: 'edgeone-zone-origin' as const, async get(url: string, init?: RequestInit) {
    calls.push({url, ...(init === undefined ? {} : {init})});
    assert.equal(url, RAW_LAST_MILE_URL); assert.equal(init?.method, 'GET'); assert.equal(init?.redirect, 'manual'); assert.equal(init?.credentials, 'omit');
    const headers = new Headers(init?.headers); assert.equal(headers.get('accept-encoding'), 'identity');
    for (const name of ['authorization', 'cookie', 'range', 'if-none-match', 'if-modified-since']) assert.equal(headers.get(name), null);
    return new Response(bytes, {headers: {'content-type': 'application/json', 'content-length': String(bytes.length)}});
  }};
  return {bytes, binding, calls, origin, handler: createRawLastMileKernel(binding), request: (method = 'GET', headers: HeadersInit = {}) => new Request(RAW_LAST_MILE_URL + '?q=a+b&q=%2F', {method, headers})};
}
test('GET and HEAD carry the same complete actual body and metadata, with no raw/credential substitution', async () => {
  const f = fixture();
  for (const ace of ['identity', 'gzip, deflate, br']) {
    const get = (await f.handler(f.request('GET', {'accept-encoding': ace, authorization: 'must-not-forward', cookie: 'must-not-forward'}), f.origin))!;
    const head = (await f.handler(f.request('HEAD', {'accept-encoding': ace}), f.origin))!;
    assert.equal(get.status, 200); assert.equal(head.status, 200); assert.deepEqual(head.headers, get.headers);
    for (const response of [get, head]) {assert.deepEqual(Buffer.from(response.body!), f.bytes); assert.notDeepEqual(Buffer.from(response.body!), Buffer.alloc(f.bytes.length)); assert.equal(response.headers['content-length'], String(f.bytes.length)); assert.equal(response.headers['content-encoding'], undefined); assert.equal(response.headers.etag, f.binding.etag); assert.equal(response.headers['content-type'], 'application/json'); assert.match(response.headers['cache-control']!, /no-transform/u);}
  }
  assert.equal(f.calls.length, 4); assert.equal(new Headers(f.calls[0]!.init?.headers).get(RAW_LAST_MILE_HOP_HEADER), '1');
});
test('real four-byte and suffix ranges, unsatisfiable ranges, If-Range, ETag and modified-since retain HTTP semantics', async () => {
  const f = fixture();
  for (const [range, expected] of [['bytes=0-3', f.bytes.subarray(0, 4)], ['bytes=-4', f.bytes.subarray(-4)]] as const) {
    const result = (await f.handler(f.request('GET', {range}), f.origin))!; assert.equal(result.status, 206); assert.deepEqual(Buffer.from(result.body!), expected); assert.equal(result.headers['content-length'], '4');
  }
  assert.equal((await f.handler(f.request('GET', {range: 'bytes=999999-'}), f.origin))?.status, 416);
  assert.equal((await f.handler(f.request('GET', {range: 'bytes=0-3', 'if-range': '"wrong"'}), f.origin))?.status, 200);
  assert.equal((await f.handler(f.request('GET', {range: 'bytes=0-3', 'if-range': f.binding.etag}), f.origin))?.status, 206);
  assert.equal((await f.handler(f.request('HEAD', {range: 'bytes=0-3'}), f.origin))?.status, 200);
  for (const headers of [{'if-none-match': f.binding.etag}, {'if-none-match': 'W/' + f.binding.etag}, {'if-modified-since': f.binding.lastModified}] as Record<string,string>[]) {const result = (await f.handler(f.request('HEAD', headers), f.origin))!; assert.equal(result.status, 304); assert.equal(result.body, null); assert.equal(result.headers.etag, f.binding.etag);}
  assert.equal((await f.handler(f.request('GET', {'if-none-match': '"wrong"', 'if-modified-since': f.binding.lastModified}), f.origin))?.status, 200);
  for(const range of ['bytes=0-9223372036854775807','bytes=-9223372036854775807']){const result=(await f.handler(f.request('GET',{range}),f.origin))!;assert.equal(result.status,206);assert.deepEqual(Buffer.from(result.body!),f.bytes);assert.equal(result.headers['content-range'],'bytes 0-'+(f.bytes.length-1)+'/'+f.bytes.length);}
  assert.equal((await f.handler(f.request('GET',{range:'bytes=9223372036854775807-'}),f.origin))?.status,416);
});
test('wrong source bytes, length, encoding, status, auth and redirects fail closed before any conditional success', async () => {
  const f = fixture();
  for (const [status, body, headers] of [[200, Buffer.alloc(f.bytes.length), {}], [200, f.bytes.subarray(1), {}], [200, f.bytes, {'content-length': '1'}], [200, f.bytes, {'content-encoding': 'br'}], [302, null, {location: 'https://outside.invalid'}], [401, null, {}], [403, null, {}], [500, null, {}]] as const) {
    const result = (await f.handler(f.request('HEAD', {'if-none-match': f.binding.etag}), {kind: 'edgeone-zone-origin', async get() {return new Response(body, {status, headers: {'content-type': 'application/json', ...headers}});}}))!;
    assert.equal(result.status, 503); assert.equal(result.body, null); assert.equal(result.headers['cache-control'], 'no-store');
  }
});
test('only canonical same-host path activates transport; explicit origin marker bounds accidental recursion', async () => {
  const f = fixture();
  for (const url of [RAW_LAST_MILE_URL.replace('pcr.tiangong.earth', 'pcr-origin.tiangong.earth'), RAW_LAST_MILE_URL.replace('https:', 'http:'), RAW_LAST_MILE_URL + '/extra', RAW_LAST_MILE_URL.replace('coverage.json', 'other.json'), 'https://pcr.tiangong.earth/__next._tree.txt']) assert.equal(await f.handler(new Request(url), f.origin), undefined);
  assert.equal((await f.handler(f.request('POST'), f.origin))?.status, 405); assert.equal((await f.handler(f.request('GET', {'accept-encoding': 'identity;q=0, br'}), f.origin))?.status, 406); assert.equal(f.calls.length, 0);
  let calls = 0;
  const recursive = {kind: 'edgeone-zone-origin' as const, async get(url: string, init: RequestInit) {calls++; const inner = (await f.handler(new Request(url, init), recursive))!; return new Response(inner.body, {status: inner.status, headers: inner.headers});}};
  assert.equal((await f.handler(f.request(), recursive))?.status, 503); assert.equal(calls, 1);
});
test('platform wrappers preserve fixed real HEAD body and explicit per-invocation native transport', async () => {
  const f = fixture();
  for (const create of [createEdgeOneZoneLastMile, createCloudflareRouteLastMile]) {
    const wrapper = create(f.binding), request = f.request('HEAD');
    const pending = wrapper(request, (async(input,init)=>f.origin.get(String(input),init)) as typeof fetch);
    Object.defineProperty(request, 'headers', {get() {throw Error('Expired native request');}});
    const result = (await pending)!; assert.equal(result.status, 200); assert.deepEqual(Buffer.from(await result.arrayBuffer()), f.bytes); assert.equal(result.headers.get('content-length'), String(f.bytes.length));
  }
  for (const value of [{...f.binding, bytes: 25_000_000}, {...f.binding, extra: true}, {...f.binding, sha256: 'sha256:wrong'}, {...f.binding, etag: '"\r\ninjected"'}]) assert.throws(() => readRawLastMileBinding(value));
});
test('bounded source reader supports real provider views and Unicode splits and rejects malformed streams', async () => {
  const f = fixture(), text = f.bytes.toString('utf8'), split = text.indexOf('😀') + 1;
  const padded = new Uint8Array(f.bytes.length + 8); padded.set(f.bytes, 4);
  const variants: unknown[][] = [[new DataView(padded.buffer, 4, f.bytes.length)], [new Uint8Array(padded.buffer, 4, f.bytes.length)], [new Uint8Array(f.bytes).buffer], [text.slice(0, split), new Uint8Array(0), '', text.slice(split)]];
  for (const chunks of [...variants, [null], [{}], [f.bytes.subarray(1)], [Buffer.concat([f.bytes, Buffer.from('extra')])]]) {
    const stream = new ReadableStream({start(controller) {for (const chunk of chunks) controller.enqueue(chunk); controller.close();}});
    const result = (await f.handler(f.request(), {kind: 'edgeone-zone-origin', async get() {return new Response(stream, {headers: {'content-type': 'application/json'}});}}))!;
    if (variants.includes(chunks)) {assert.equal(result.status, 200); assert.deepEqual(Buffer.from(result.body!), f.bytes);} else assert.equal(result.status, 503);
  }
  for (const property of ['url', 'redirected']) {
    const response = new Response(f.bytes, {headers: {'content-type': 'application/json'}});
    Object.defineProperty(response, property, {value: property === 'url' ? 'https://outside.invalid/elsewhere' : true});
    assert.equal((await f.handler(f.request(), {kind: 'edgeone-zone-origin', async get() {return response;}}))?.status, 503);
  }
});
test('bounded current/candidate pins select only complete approved bytes during forward and rollback transitions', async () => {
  const f=fixture(),next=Buffer.from('{"candidate":"different真实data"}\n');
  const nextPin={...f.binding,sourceCommit:'d'.repeat(40),bytes:next.length,sha256:'sha256:'+digest(next),etag:'"'+digest(next,'md5')+'"',lastModified:'Mon, 30 Nov 2026 00:00:00 GMT'};
  const kernel=createRawLastMileKernel({schemaVersion:1,bindings:[f.binding,nextPin]});
  for(const body of [f.bytes,next,f.bytes]){
    const result=(await kernel(f.request('HEAD'),{kind:'cloudflare-route-origin',async get(){return new Response(body,{headers:{'content-type':'application/json'}});}}))!;
    assert.equal(result.status,200);assert.deepEqual(Buffer.from(result.body!),body);assert.equal(result.headers.etag,body===next?nextPin.etag:f.binding.etag);
  }
  assert.equal((await kernel(f.request(),{kind:'cloudflare-route-origin',async get(){return new Response('unapproved',{headers:{'content-type':'application/json'}});}}))?.status,503);
  const ambiguous=createRawLastMileKernel({schemaVersion:1,bindings:[f.binding,{...f.binding,lastModified:nextPin.lastModified,sourceCommit:nextPin.sourceCommit}]});
  assert.equal((await ambiguous(f.request(),f.origin))?.status,503);
  assert.equal((await ambiguous(f.request(),{kind:'cloudflare-route-origin',async get(){return new Response(f.bytes,{headers:{'content-type':'application/json','last-modified':nextPin.lastModified}});}}))?.headers['last-modified'],nextPin.lastModified);
  assert.throws(()=>createRawLastMileKernel({schemaVersion:1,bindings:[f.binding,nextPin,f.binding]}));
  assert.throws(()=>createRawLastMileKernel({schemaVersion:1,bindings:[f.binding,f.binding]}));
});
test('Cloudflare wrapper uses authenticated runtime original Accept-Encoding rather than its normalized header',async()=>{
 const f=fixture(),wrapper=createCloudflareRouteLastMile(f.binding),request=f.request('HEAD',{'accept-encoding':'gzip, br'});
 Object.defineProperty(request,'cf',{value:{clientAcceptEncoding:'br, identity;q=0'}});
 assert.equal((await wrapper(request,(async(input,init)=>f.origin.get(String(input),init)) as typeof fetch))?.status,406);assert.equal(f.calls.length,0);
 const allowed=f.request('HEAD',{'accept-encoding':'gzip, br'});Object.defineProperty(allowed,'cf',{value:{clientAcceptEncoding:'identity'}});
 const pending=wrapper(allowed,(async(input,init)=>f.origin.get(String(input),init)) as typeof fetch);
 Object.defineProperty(allowed,'headers',{get(){throw Error('Expired native headers');}});
 const result=(await pending)!;assert.equal(result.status,200);assert.deepEqual(Buffer.from(await result.arrayBuffer()),f.bytes);assert.equal(f.calls.length,1);
});
