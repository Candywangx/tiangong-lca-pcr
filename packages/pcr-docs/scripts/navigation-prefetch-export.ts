/** Build-time capture and independent verification of the unchanged Next PAGE originals. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {brotliCompressSync, brotliDecompressSync, constants} from 'node:zlib';
import {NAVIGATION_PACK_LIMIT, NAVIGATION_ROWS_LIMIT, NAVIGATION_INLINE_FILE_LIMIT, PREFETCH_LIMIT, navigationBucket, prefetchRequestPath} from '../lib/navigation-trees.ts';
import {PREFETCH_FRAME_ROWS, PREFETCH_ORIGINALS_FILE, decodePrefetchFrame, readPrefetchFrames, readPrefetchOriginals,
 type PrefetchOriginalInventory, type PrefetchFrames, type PrefetchFrameDescriptor, type PrefetchEntry} from '../lib/navigation-prefetch.ts';
const hash = (value: string | Uint8Array): string => createHash('sha256').update(value).digest('hex');
const json = (value: unknown): Buffer => Buffer.from(JSON.stringify(value) + '\n');
export interface CapturedPrefetchOriginals {inventory: PrefetchOriginalInventory; bytes: Buffer; readOriginal: (path: string) => Buffer}
/** The caller reads regular files with no-follow and binds the returned bytes into its CAS baseline. */
export function capturePrefetchOriginals(sourceCommit: string, expectedPaths: readonly string[],
 readOriginal: (url: string) => Buffer): CapturedPrefetchOriginals {
 assert(new Set(expectedPaths).size === expectedPaths.length);
 const rows = [...expectedPaths].sort().map(url => {
  assert.equal(prefetchRequestPath(url), url); const body = readOriginal(url);
  return [url, body.length, hash(body)];
 });
 const inventory = readPrefetchOriginals({schemaVersion: 1, sourceCommit, rows});
 const bytes=json(inventory);assert(bytes.length<NAVIGATION_INLINE_FILE_LIMIT,'Original PAGE ledger exceeds the existing static file bound');
 return {inventory, bytes, readOriginal};
}
function frame(rows: readonly {path: string; body: Buffer; sha256: string}[]): Buffer {
 const metadata = json(rows.map(row => [row.path, row.body.length, row.sha256, navigationBucket(row.path, hash(row.path))]));
 const prefix = Buffer.alloc(4); prefix.writeUInt32LE(metadata.length);
 return Buffer.concat([prefix, metadata, ...rows.map(row => row.body)]);
}
/** Preserve the original per-bucket admission, then take only the required deterministic prefix. */
export function selectPrefetchOriginals(capture: CapturedPrefetchOriginals, requiredRows: number): string[] {
 assert(Number.isSafeInteger(requiredRows) && requiredRows >= 0 && requiredRows <= PREFETCH_LIMIT,
  'Required prefetch savings exceed the existing row limit');
 if (requiredRows === 0) return [];
 const selected: string[] = [], buckets = new Map<string, {bytes: number; rows: number}>();
 const candidates = [...capture.inventory.rows].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));
 for (const [path, bytes, sha256] of candidates) {
  const bucket = navigationBucket(path, hash(path));
  const current = buckets.get(bucket) ?? {bytes: json({schemaVersion: 2, sourceCommit: capture.inventory.sourceCommit, bucket, rows: []}).length, rows: 0};
  const nextBytes = current.bytes + json({path, bytes, sha256, data: ''}).length - 1 + 4 * Math.ceil(bytes / 3) + Number(current.rows > 0);
  if (nextBytes > NAVIGATION_PACK_LIMIT || current.rows >= NAVIGATION_ROWS_LIMIT) continue;
  if (4 + json([[path, bytes, sha256, bucket]]).length + bytes > NAVIGATION_PACK_LIMIT || path.length + bytes > NAVIGATION_PACK_LIMIT) continue;
  buckets.set(bucket, {bytes: nextBytes, rows: current.rows + 1}); selected.push(path);
  if (selected.length === requiredRows) break;
 }
 assert.equal(selected.length, requiredRows, 'Bounded prefetch selection cannot meet the required physical file saving');
 return selected;
}
export function encodePrefetchFrames(capture: CapturedPrefetchOriginals, selected: readonly string[]): PrefetchFrames {
 assert(selected.length > 0 && selected.length <= PREFETCH_LIMIT && new Set(selected).size === selected.length);
 const originals = new Map(capture.inventory.rows.map(row => [row[0], row]));
 const blocks: string[] = [], references: PrefetchFrameDescriptor[] = [], entries: PrefetchEntry[] = [];
 let current: {path: string; body: Buffer; sha256: string}[] = [];
 const expanded = (rows: typeof current): number => rows.reduce((total, row) => total + row.path.length + row.body.length, 0);
 const flush = (): void => {
  if (!current.length) return;
  const raw = frame(current), compressed = brotliCompressSync(raw, {params: {[constants.BROTLI_PARAM_QUALITY]: 9, [constants.BROTLI_PARAM_LGWIN]: 20}});
  assert(raw.length <= NAVIGATION_PACK_LIMIT && compressed.length <= NAVIGATION_PACK_LIMIT && expanded(current) <= NAVIGATION_PACK_LIMIT);
  references.push([compressed.length, hash(compressed), raw.length, hash(raw), current.length, expanded(current)]);
  for (const [row, item] of current.entries()) entries.push([hash(item.path), blocks.length, row]);
  blocks.push(compressed.toString('base64')); current = [];
 };
 for (const path of [...selected].sort()) {
  const original = originals.get(path), saved = capture.readOriginal(path); assert(original && saved);
  assert.equal(saved.length, original[1]); assert.equal(hash(saved), original[2]);
  const row = {path, body: Buffer.from(saved), sha256: original[2]}, proposed = [...current, row];
  if (current.length && (proposed.length > PREFETCH_FRAME_ROWS || expanded(proposed) > NAVIGATION_PACK_LIMIT || frame(proposed).length > NAVIGATION_PACK_LIMIT)) flush();
  current.push(row);
 } flush();
 entries.sort(([a], [b]) => a < b ? -1 : 1);
 const artifact = readPrefetchFrames({schemaVersion: 1, sourceCommit: capture.inventory.sourceCommit, encoding: 'br-frame-v1',
  originals: {bytes: capture.bytes.length, sha256: hash(capture.bytes)}, index: {rows: selected.length, blocks: references, entries}, blocks}, capture.inventory.sourceCommit);
 const decoded = verifyPrefetchFrames(artifact, capture.bytes, capture.inventory.sourceCommit);
 for (const [path, body] of decoded) assert(body.equals(capture.readOriginal(path)), 'PAGE differs from pre-mutation original');
 return artifact;
}
/** Import never trusts codec-provided row hashes as proof of the original exporter bytes. */
export function verifyPrefetchFrames(value: unknown, inventoryBytes: Uint8Array, sourceCommit: string,
 expectedSelected?: ReadonlyMap<string, Uint8Array>): Map<string, Buffer> {
 const inventory = readPrefetchOriginals(JSON.parse(Buffer.from(inventoryBytes).toString('utf8')));
 assert.equal(inventory.sourceCommit, sourceCommit); assert(Buffer.from(inventoryBytes).equals(json(inventory)), 'Noncanonical original PAGE inventory');
 const artifact = readPrefetchFrames(value, sourceCommit);
 assert.equal(artifact.originals.bytes, inventoryBytes.length); assert.equal(artifact.originals.sha256, hash(inventoryBytes));
 const originals = new Map(inventory.rows.map(row => [row[0], row])), decoded = new Map<string, Buffer>();
 for (const [block, text] of artifact.blocks.entries()) {
  const reference = artifact.index.blocks[block]!, compressed = Buffer.from(text, 'base64');
  assert.equal(compressed.toString('base64'), text); assert.equal(compressed.length, reference[0]); assert.equal(hash(compressed), reference[1]);
  const raw = brotliDecompressSync(compressed, {maxOutputLength: reference[2]});
  assert.equal(raw.length, reference[2]); assert.equal(hash(raw), reference[3]);
  for (const [position, row] of decodePrefetchFrame(raw, reference).entries()) {
   const original = originals.get(row.path); assert(original && !decoded.has(row.path));
   assert.equal(row.body.length, original[1]); assert.equal(row.sha256, original[2]); assert.equal(hash(row.body), original[2]);
   assert.equal(row.bucket, navigationBucket(row.path, hash(row.path)));
   assert(artifact.index.entries.some(entry => entry[0] === hash(row.path) && entry[1] === block && entry[2] === position), 'PAGE index slot differs');
   if (expectedSelected) {const expected = expectedSelected.get(row.path); assert(expected && Buffer.from(expected).equals(Buffer.from(row.body)), 'PAGE payload differs from captured original');}
   decoded.set(row.path, Buffer.from(row.body));
  }
 }
 assert.equal(decoded.size, artifact.index.rows);
 if (expectedSelected) assert.deepEqual([...decoded.keys()].sort(), [...expectedSelected.keys()].sort());
 return decoded;
}
export {PREFETCH_ORIGINALS_FILE};
