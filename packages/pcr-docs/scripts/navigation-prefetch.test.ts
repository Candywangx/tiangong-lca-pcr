import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {NavigationBlockStore} from '../lib/navigation-inline.ts';
import {createPrefetchFramesHandler, decodePrefetchBrotli, readNavigationInlineV5, readPrefetchOriginals} from '../lib/navigation-prefetch.ts';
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
 for (const mutation of [(x: any) => {x.extra = true;}, (x: any) => {x.index.extra = true;},
  (x: any) => {x.index.blocks[0][2] = '100';}, (x: any) => {x.blocks[0] += '=';},
  (x: any) => {x.index.entries[1] = x.index.entries[0];}]) {
  const invalid = structuredClone(artifact); mutation(invalid); assert.throws(() => verifyPrefetchFrames(invalid, capture.bytes, source));
 }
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
