import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {
 PREFETCH_NAME, navigationBucket, prefetchKey, readNavigationBinding, readNavigationManifest,
 readNavigationPack, verifyNavigationRow, type DecodedNavigationRow,
} from '../lib/navigation-trees.ts';
import {createInlineNavigationHandler, type NavigationInlineArtifact, type InlineEncodedRow,
 type NavigationInlineIndex} from '../lib/navigation-inline.ts';
import {encodeNavigationInline, verifyNavigationInline} from './navigation-inline-export.ts';

const source = 'a'.repeat(40);
const hash = (bytes: string | Uint8Array): string => createHash('sha256').update(bytes).digest('hex');
const json = (value: unknown): Buffer => Buffer.from(JSON.stringify(value));
const tree = (name: string): string => `/en/docs/pcr/${name}/__next._tree.txt`;
function fixture(inputs: {path: string; body: Uint8Array}[], version: 1 | 2 = 1) {
 const grouped = new Map<string, unknown[]>();
 for (const input of inputs) {
  const bucket = navigationBucket(input.path, hash(input.path)), rows = grouped.get(bucket) ?? [];
  rows.push({path: input.path, bytes: input.body.length, sha256: hash(input.body), data: Buffer.from(input.body).toString('base64')});
  grouped.set(bucket, rows);
 }
 const packs = [...grouped].sort(([a], [b]) => a < b ? -1 : 1).map(([bucket, rows]) => {
  rows.sort((a, b) => (a as {path: string}).path < (b as {path: string}).path ? -1 : 1);
  const bytes = json({schemaVersion: bucket.startsWith('p') ? 2 : 1, sourceCommit: source, bucket, rows});
  return {bytes, descriptor: {bucket, url: `/generated/navigation/pack-${hash(bytes)}.json`, bytes: bytes.length, sha256: hash(bytes), rows: rows.length}};
 });
 const manifestBytes = json({schemaVersion: version, sourceCommit: source, packs: packs.map(pack => pack.descriptor)});
 const prefetchKeys = [...new Set(inputs.filter(input => !input.path.endsWith('/__next._tree.txt'))
  .map(input => prefetchKey(hash(input.path))))].sort().join('');
 const bindingBytes = json({schemaVersion: version, sourceCommit: source,
  manifest: {url: `/generated/navigation/manifest-${hash(manifestBytes)}.json`, bytes: manifestBytes.length, sha256: hash(manifestBytes)},
  ...(version === 2 ? {prefetchKeys} : {}),
 });
 const binding = readNavigationBinding(JSON.parse(bindingBytes.toString()));
 readNavigationManifest(manifestBytes, binding, hash(manifestBytes));
 const rows = new Map<string, DecodedNavigationRow>();
 for (const pack of packs) for (const row of readNavigationPack(pack.bytes, pack.descriptor, source, hash(pack.bytes))) {
  verifyNavigationRow(row, hash(row.body), hash(row.path), pack.descriptor.bucket); rows.set(row.path, row);
 }
 const artifact = encodeNavigationInline(rows, bindingBytes);
 return {artifact, rows, bindingBytes};
}
function request(path: string, method = 'GET', headers?: HeadersInit): Request {
 return new Request('https://example.test' + path, {method, ...(headers === undefined ? {} : {headers})});
}
function rebindBlock(artifact: NavigationInlineArtifact, block: number): void {
 const index = JSON.parse(artifact.index) as NavigationInlineIndex, bytes = Buffer.from(artifact.blocks[block]!);
 index.blocks[block]![0] = bytes.length; index.blocks[block]![1] = hash(bytes);
 artifact.index = JSON.stringify(index); artifact.binding.index = {bytes: Buffer.byteLength(artifact.index), sha256: hash(artifact.index)};
}
test('inline roundtrip preserves arbitrary binary, Unicode and request metadata', async () => {
 const path = tree('binary'), body = Uint8Array.from(Array.from({length: 256}, (_, n) => n));
 const {artifact, rows, bindingBytes} = fixture([{path, body}, {path: tree('unicode'), body: Buffer.from('前😀后\0')}]);
 verifyNavigationInline(artifact, bindingBytes, rows);
 const handler = createInlineNavigationHandler(artifact), response = await handler(request(path));
 assert.equal(response?.status, 200); assert.deepEqual(new Uint8Array(await response!.arrayBuffer()), body);
 const head = await handler(request(path, 'HEAD'));
 assert.equal(head?.headers.get('content-length'), String(body.length)); assert.equal((await head!.arrayBuffer()).byteLength, 0);
 const cached = await handler(request(path, 'GET', {'if-none-match': `"${hash(body)}"`}));
 assert.equal(cached?.status, 304); assert.equal(cached?.headers.get('content-length'), null);
 assert.equal(await handler(request(path, 'POST')), undefined);
 assert.equal(await handler(request(tree('absent'))), undefined);
 assert.equal(await handler(request('/generated/__next._tree.txt')), undefined);
 const changed = new Uint8Array(await (await handler(request(path)))!.arrayBuffer()); changed.fill(0);
 assert.deepEqual(new Uint8Array(await (await handler(request(path)))!.arrayBuffer()), body);
});
test('legacy v1 declines prefetch and v2 supports maximum prefetch-key binding without expansion', async () => {
 const prefetches: {path: string; body: Uint8Array}[] = [], keys = new Set<string>();
 for (let number = 0; prefetches.length < 600; number++) {
  const path = `/en/docs/pcr/item-${number}/${encodeURIComponent(PREFETCH_NAME)}`, key = prefetchKey(hash(path));
  if (!keys.has(key)) {keys.add(key); prefetches.push({path, body: Buffer.from('page:' + number)});}
 }
 const v2 = fixture(prefetches, 2);
 assert(v2.bindingBytes.length > 3900 && v2.bindingBytes.length <= 4096);
 assert(Buffer.byteLength(JSON.stringify(v2.artifact.binding)) < 400);
 const handler = createInlineNavigationHandler(v2.artifact), first = prefetches[0]!;
 for (const row of prefetches) {
  const response = await handler(request(row.path)); assert.equal(response?.status, 200);
  assert.deepEqual(new Uint8Array(await response!.arrayBuffer()), new Uint8Array(row.body));
 }
 const literal = first.path.replace(encodeURIComponent(PREFETCH_NAME), PREFETCH_NAME);
 for (const path of [literal, first.path]) assert.deepEqual(new Uint8Array(await (await handler(request(path)))!.arrayBuffer()), new Uint8Array(first.body));
 assert.equal(await handler(request(`/en/docs/pcr/unselected/${PREFETCH_NAME}`)), undefined);
 const v1 = fixture([{path: tree('only-tree'), body: Buffer.from('tree')}]);
 assert.equal(await createInlineNavigationHandler(v1.artifact)(request(literal)), undefined);
});
test('large binary bodies and paths retain existing transport ranges', async () => {
 const firstPath = tree('x'.repeat(900)), firstBucket = hash(firstPath)[0];
 let secondPath = tree('other');
 while (hash(secondPath)[0] === firstBucket) secondPath = secondPath.replace('other', 'other-x');
 const body = Buffer.alloc(700_000, 255), f = fixture([{path: firstPath, body}, {path: secondPath, body}]);
 const index = JSON.parse(f.artifact.index) as NavigationInlineIndex;
 assert.equal(index.blocks.length, 2, 'Expanded bytes cap splits large rows even when deltas would compress them');
 const handler = createInlineNavigationHandler(f.artifact);
 for (const path of [firstPath, secondPath]) assert(Buffer.from(await (await handler(request(path)))!.arrayBuffer()).equals(body));
});
test('an original pack at its encoded size limit still fits a source-bound inline block', async () => {
 const path = tree('at-original-limit'), bucket = navigationBucket(path, hash(path));
 const packSize = (length: number): number => {
  const body = Buffer.alloc(length, 255);
  return json({schemaVersion: 1, sourceCommit: source, bucket,
   rows: [{path, bytes: body.length, sha256: hash(body), data: body.toString('base64')}]}).length;
 };
 let low = 0, high = 750_001;
 while (low + 1 < high) {const middle = Math.floor((low + high) / 2); if (packSize(middle) <= 1_000_000) low = middle; else high = middle;}
 assert(packSize(low) >= 999_997 && packSize(high) > 1_000_000);
 const body = Buffer.alloc(low, 255), f = fixture([{path, body}]);
 assert(Buffer.byteLength(f.artifact.blocks[0]!) <= 1_000_000);
 const response = await createInlineNavigationHandler(f.artifact)(request(path));
 assert.equal(response?.status, 200); assert(Buffer.from(await response!.arrayBuffer()).equals(body));
});
test('index, source, block and selected-row mismatches fail closed', async () => {
 const path = tree('a'), other = tree('b'), f = fixture([{path, body: Buffer.from('a')}, {path: other, body: Buffer.from('b')}]);
 let bad = structuredClone(f.artifact); bad.index += ' ';
 assert.equal((await createInlineNavigationHandler(bad)(request(path)))?.status, 503);
 bad = structuredClone(f.artifact); bad.originalBinding += ' ';
 assert.equal((await createInlineNavigationHandler(bad)(request(path)))?.status, 503);
 bad = structuredClone(f.artifact); bad.blocks[0] += ' ';
 assert.equal((await createInlineNavigationHandler(bad)(request(path)))?.status, 503);
 for (const field of [6, 7] as const) {
  bad = structuredClone(f.artifact);
  const encoded = JSON.parse(bad.blocks[0]!) as InlineEncodedRow[];
  encoded[0]![field] = field === 6 ? '0'.repeat(64) : 'f';
  if (field === 7 && encoded[0]![field] === navigationBucket(path, hash(path))) encoded[0]![field] = 'e';
  bad.blocks[0] = JSON.stringify(encoded); rebindBlock(bad, 0);
  assert.equal((await createInlineNavigationHandler(bad)(request(path)))?.status, 503);
  assert.throws(() => verifyNavigationInline(bad, f.bindingBytes, f.rows));
 }
});
test('a malformed later row prevents exposing an earlier row from the same block', async () => {
 const path = tree('a'), f = fixture([{path, body: Buffer.from('a')}, {path: tree('b'), body: Buffer.from('b')}]);
 const bad = structuredClone(f.artifact), rows = JSON.parse(bad.blocks[0]!) as InlineEncodedRow[];
 rows[1]![2] = 1_000_001; bad.blocks[0] = JSON.stringify(rows); rebindBlock(bad, 0);
 assert.equal((await createInlineNavigationHandler(bad)(request(path)))?.status, 503);
});
test('independent source import rejects a self-consistent replacement body', () => {
 const path = tree('a'), f = fixture([{path, body: Buffer.from('a')}]), changed = structuredClone(f.artifact);
 const rows = JSON.parse(changed.blocks[0]!) as InlineEncodedRow[];
 rows[0]![4] = Buffer.from('z').toString('base64'); rows[0]![6] = hash('z');
 changed.blocks[0] = JSON.stringify(rows); rebindBlock(changed, 0);
 assert.throws(() => verifyNavigationInline(changed, f.bindingBytes, f.rows));
});
test('many concurrent cold blocks queue without fetches or unbounded authentication', async () => {
 const inputs = Array.from({length: 400}, (_, number) => ({path: tree(String(number).padStart(4, '0')), body: Buffer.from('tree:' + number)}));
 const f = fixture(inputs), handler = createInlineNavigationHandler(f.artifact);
 const previousFetch = globalThis.fetch; let calls = 0;
 globalThis.fetch = async () => {calls++; throw new Error('No network permitted');};
 try {
  const responses = await Promise.all(inputs.filter((_, number) => number % 32 === 0).map(input => handler(request(input.path))));
  assert(responses.every(response => response?.status === 200)); assert.equal(calls, 0);
 } finally {globalThis.fetch = previousFetch;}
});
test('a selected response never hashes every row in its block', async () => {
 const inputs = Array.from({length: 32}, (_, number) => ({path: tree(String(number).padStart(4, '0')), body: Buffer.from('tree:' + number)}));
 const handler = createInlineNavigationHandler(fixture(inputs).artifact);
 const previousDigest = crypto.subtle.digest.bind(crypto.subtle); let calls = 0;
 crypto.subtle.digest = async (...arguments_) => {calls++; return previousDigest(...arguments_);};
 try {
  assert.equal((await handler(request(inputs[31]!.path)))?.status, 200);
  assert(calls <= 5, 'Cold request authenticates the original binding, index, block and selected path/body');
  calls = 0; assert.equal((await handler(request(inputs[30]!.path)))?.status, 200);
  assert(calls <= 2, 'A warm block hashes only the selected path/body');
 } finally {crypto.subtle.digest = previousDigest;}
});
test('path prefix expansion shares the block allocation budget with bodies', async () => {
 const common = 'long-'.repeat(8000);
 const inputs = Array.from({length: 32}, (_, number) => ({path: tree(common + String(number).padStart(2, '0')), body: Buffer.from('x')}));
 const f = fixture(inputs), index = JSON.parse(f.artifact.index) as NavigationInlineIndex;
 assert(index.blocks.length > 1, 'Legal original rows split before repeated path prefixes expand beyond the block budget');
 const handler = createInlineNavigationHandler(f.artifact);
 for (const input of inputs) assert.equal((await handler(request(input.path)))?.status, 200);
 const bad = structuredClone(f.artifact), combined: InlineEncodedRow[] = bad.blocks.flatMap(raw => JSON.parse(raw) as InlineEncodedRow[]);
 const starts = index.blocks.map((_, block) => index.blocks.slice(0, block).reduce((total, reference) => total + reference[2], 0));
 const raw = JSON.stringify(combined);
 index.blocks = [[Buffer.byteLength(raw), hash(raw), combined.length, combined.reduce((total, row) => total + row[5], 0)]];
 index.entries = index.entries.map(([pathHash, block, row]) => [pathHash, 0, starts[block]! + row]);
 bad.blocks = [raw]; bad.index = JSON.stringify(index); bad.binding.index = {bytes: Buffer.byteLength(bad.index), sha256: hash(bad.index)};
 assert.equal((await createInlineNavigationHandler(bad)(request(inputs[0]!.path)))?.status, 503);
 assert.throws(() => verifyNavigationInline(bad, f.bindingBytes, f.rows));
});
test('a failed index authentication remains closed and can retry on the next request', async () => {
 const path = tree('retry'), handler = createInlineNavigationHandler(fixture([{path, body: Buffer.from('ok')}]).artifact);
 const previousDigest = crypto.subtle.digest.bind(crypto.subtle); let failurePending = true;
 crypto.subtle.digest = async (...arguments_) => {
  if (failurePending) {failurePending = false; throw new Error('Transient digest failure');}
  return previousDigest(...arguments_);
 };
 try {
  assert.equal((await handler(request(path)))?.status, 503);
  assert.equal((await handler(request(path)))?.status, 200);
 } finally {crypto.subtle.digest = previousDigest;}
});
test('independent import rejects extra fields and non-string transport fields', () => {
 const f = fixture([{path: tree('types'), body: Buffer.from('x')}]);
 const variants: unknown[] = [
  {...f.artifact, unexpected: true}, {...f.artifact, originalBinding: Buffer.from(f.artifact.originalBinding)},
  {...f.artifact, index: JSON.parse(f.artifact.index)}, {...f.artifact, blocks: [JSON.parse(f.artifact.blocks[0]!)]},
 ];
 for (const value of variants) {
  assert.throws(() => createInlineNavigationHandler(value));
  assert.throws(() => verifyNavigationInline(value, f.bindingBytes, f.rows));
 }
 for (const [field, value] of [[1, 42], [4, {type: 'Buffer', data: [120]}], [6, 42], [7, 1]] as const) {
  const bad = structuredClone(f.artifact), rows = JSON.parse(bad.blocks[0]!) as unknown[][];
  rows[0]![field] = value; bad.blocks[0] = JSON.stringify(rows); rebindBlock(bad, 0);
  assert.throws(() => verifyNavigationInline(bad, f.bindingBytes, f.rows));
 }
});
