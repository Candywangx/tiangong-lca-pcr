/** Bounded opaque PAGE frames. The provider binds the complete canonical companion. */
import {navigationDigest, navigationBucket, prefetchRequestPath, PREFETCH_LIMIT, NAVIGATION_PACK_LIMIT, NAVIGATION_INLINE_FILE_LIMIT} from './navigation-trees.ts';
import {NavigationBlockStore, readNavigationInlineArtifact, type NavigationInlineArtifact, type InlineDecodedRow, type InlineDescriptor} from './navigation-inline.ts';

export const PREFETCH_ORIGINALS_FILE = 'generated/navigation-prefetch-originals.json';
export const PREFETCH_FRAME_ROWS = 32;
export const PREFETCH_ORIGINAL_ROWS = 8192;
export type PrefetchOriginalRow = [path: string, bytes: number, sha256: string];
export interface PrefetchOriginalInventory {schemaVersion: 1; sourceCommit: string; rows: PrefetchOriginalRow[]}
export type PrefetchFrameDescriptor = [compressedBytes: number, compressedSha256: string, decodedBytes: number, decodedSha256: string, rows: number, expandedBytes: number];
export type PrefetchEntry = [pathSha256: string, block: number, row: number];
export interface PrefetchFrames {
 schemaVersion: 1;
 sourceCommit: string;
 encoding: 'br-frame-v1';
 originals: InlineDescriptor;
 index: {rows: number; blocks: PrefetchFrameDescriptor[]; entries: PrefetchEntry[]};
 blocks: string[];
}
export interface NavigationInlineV5 {schemaVersion: 5; tree: NavigationInlineArtifact; prefetch: PrefetchFrames | null}
const encoder = new TextEncoder(), decoder = new TextDecoder('utf-8', {fatal: true});
const digest = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const integer = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
function valid(condition: unknown): asserts condition {if (!condition) throw new Error('Invalid compressed prefetch transport.');}
function record(value: unknown): Record<string, unknown> {
 valid(value !== null && typeof value === 'object' && !Array.isArray(value)); return value as Record<string, unknown>;
}
function exact(value: Record<string, unknown>, fields: string[]): void {
 valid(Object.keys(value).sort().join(',') === [...fields].sort().join(','));
}
function source(value: unknown): value is string {return typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);}
export function readPrefetchOriginals(value: unknown): PrefetchOriginalInventory {
 const inventory = record(value); exact(inventory, ['schemaVersion', 'sourceCommit', 'rows']);
 valid(inventory.schemaVersion === 1 && source(inventory.sourceCommit) && Array.isArray(inventory.rows)
  && inventory.rows.length > 0 && inventory.rows.length <= PREFETCH_ORIGINAL_ROWS);
 let previous = '';
 const rows: PrefetchOriginalRow[] = inventory.rows.map(raw => {
  valid(Array.isArray(raw) && raw.length === 3); const [path, bytes, sha256] = raw;
  valid(typeof path === 'string' && prefetchRequestPath(path) === path && path > previous
   && integer(bytes) && bytes < NAVIGATION_INLINE_FILE_LIMIT && digest(sha256));
  previous = path; return [path, bytes, sha256];
 });
 return {schemaVersion: 1, sourceCommit: inventory.sourceCommit, rows};
}
export function readPrefetchFrames(value: unknown, sourceCommit: string): PrefetchFrames {
 const artifact = record(value); exact(artifact, ['schemaVersion', 'sourceCommit', 'encoding', 'originals', 'index', 'blocks']);
 valid(artifact.schemaVersion === 1 && artifact.sourceCommit === sourceCommit && artifact.encoding === 'br-frame-v1');
 const originals = record(artifact.originals); exact(originals, ['bytes', 'sha256']);
 valid(integer(originals.bytes) && originals.bytes > 0 && originals.bytes < NAVIGATION_INLINE_FILE_LIMIT && digest(originals.sha256));
 const index = record(artifact.index); exact(index, ['rows', 'blocks', 'entries']);
 valid(integer(index.rows) && index.rows > 0 && index.rows <= PREFETCH_LIMIT
  && Array.isArray(index.blocks) && index.blocks.length > 0 && index.blocks.length <= index.rows
  && Array.isArray(index.entries) && index.entries.length === index.rows
  && Array.isArray(artifact.blocks) && artifact.blocks.length === index.blocks.length);
 const blocks: PrefetchFrameDescriptor[] = index.blocks.map(raw => {
  valid(Array.isArray(raw) && raw.length === 6);
  const [compressedBytes, compressedSha256, decodedBytes, decodedSha256, rows, expandedBytes] = raw;
  valid(integer(compressedBytes) && compressedBytes > 0 && compressedBytes <= NAVIGATION_PACK_LIMIT && digest(compressedSha256)
   && integer(decodedBytes) && decodedBytes > 0 && decodedBytes <= NAVIGATION_PACK_LIMIT && digest(decodedSha256)
   && integer(rows) && rows > 0 && rows <= PREFETCH_FRAME_ROWS && integer(expandedBytes) && expandedBytes <= NAVIGATION_PACK_LIMIT);
  return [compressedBytes, compressedSha256, decodedBytes, decodedSha256, rows, expandedBytes];
 });
 valid(blocks.reduce((count, block) => count + block[4], 0) === index.rows);
 let previous = ''; const slots = new Set<string>();
 const entries: PrefetchEntry[] = index.entries.map(raw => {
  valid(Array.isArray(raw) && raw.length === 3); const [sha256, block, row] = raw;
  valid(digest(sha256) && sha256 > previous && integer(block) && block < blocks.length
   && integer(row) && row < blocks[block]![4]);
  const slot = `${block}:${row}`; valid(!slots.has(slot)); slots.add(slot); previous = sha256;
  return [sha256, block, row];
 });
 const texts = artifact.blocks.map((text, position) => {
  valid(typeof text === 'string' && text.length === 4 * Math.ceil(blocks[position]![0] / 3)
   && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(text)); return text;
 });
 return {schemaVersion: 1, sourceCommit, encoding: 'br-frame-v1', originals: {bytes: originals.bytes, sha256: originals.sha256}, index: {rows: index.rows, blocks, entries}, blocks: texts};
}
export function readNavigationInlineV5(value: unknown): NavigationInlineV5 {
 const artifact = record(value); exact(artifact, ['schemaVersion', 'tree', 'prefetch']); valid(artifact.schemaVersion === 5);
 const tree = readNavigationInlineArtifact(artifact.tree);
 return {schemaVersion: 5, tree, prefetch: artifact.prefetch === null ? null : readPrefetchFrames(artifact.prefetch, tree.binding.sourceCommit)};
}
export type DecodePrefetchFrame = (compressed: Uint8Array, expectedBytes: number) => Promise<Uint8Array>;
/** Manual BufferSource I/O is verified in Node 24 and the native provider; no Blob or format fallback. */
export async function decodePrefetchBrotli(compressed: Uint8Array, expectedBytes: number): Promise<Uint8Array> {
 valid(integer(expectedBytes) && expectedBytes > 0 && expectedBytes <= NAVIGATION_PACK_LIMIT
  && compressed.length > 0 && compressed.length <= NAVIGATION_PACK_LIMIT);
 const transform = new DecompressionStream('brotli' as CompressionFormat);
 const reader = transform.readable.getReader(), writer = transform.writable.getWriter();
 const output = new Uint8Array(expectedBytes); let offset = 0;
 const writing = (async () => {await writer.write(new Uint8Array(compressed).buffer); await writer.close();})();
 const reading = (async () => {
  for (;;) {
   const {done, value} = await reader.read(); if (done) break;
   let chunk: Uint8Array;
   if (value instanceof ArrayBuffer) chunk = new Uint8Array(value);
   else {valid(ArrayBuffer.isView(value)); chunk = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);}
   valid(chunk.byteLength <= expectedBytes - offset); output.set(chunk, offset); offset += chunk.byteLength;
  }
  valid(offset === expectedBytes); return output;
 })();
 try {const [, result] = await Promise.all([writing, reading]); return result;}
 finally {await Promise.allSettled([reader.cancel(), writer.abort()]);}
}
/** Complete frame structure is checked before caching; each served opaque row is hashed again. */
export function decodePrefetchFrame(raw: Uint8Array, reference: PrefetchFrameDescriptor): InlineDecodedRow[] {
 valid(raw.byteLength === reference[2] && raw.byteLength >= 4);
 const headerBytes = new DataView(raw.buffer, raw.byteOffset, raw.byteLength).getUint32(0, true);
 valid(headerBytes > 0 && headerBytes <= raw.length - 4);
 const header = raw.subarray(4, 4 + headerBytes), metadata: unknown = JSON.parse(decoder.decode(header));
 valid(encoder.encode(JSON.stringify(metadata) + '\n').length === headerBytes
  && decoder.decode(header) === JSON.stringify(metadata) + '\n' && Array.isArray(metadata) && metadata.length === reference[4]);
 let offset = 4 + headerBytes, expanded = 0, previous = ''; const rows: InlineDecodedRow[] = [];
 for (const item of metadata) {
  valid(Array.isArray(item) && item.length === 3); const [path, bytes, sha256] = item;
  valid(typeof path === 'string' && prefetchRequestPath(path) === path && path > previous
   && integer(bytes) && bytes <= raw.length - offset && digest(sha256));
  valid(path.length <= NAVIGATION_PACK_LIMIT - expanded - bytes);
  expanded += path.length + bytes;
  rows.push({path, sha256, bucket: '', body: new Uint8Array(raw.subarray(offset, offset + bytes))});
  offset += bytes; previous = path;
 }
 valid(offset === raw.length && expanded === reference[5]); return rows;
}
export function createPrefetchFramesHandler(artifact: PrefetchFrames, store: NavigationBlockStore,
 decode: DecodePrefetchFrame = decodePrefetchBrotli): (request: Request) => Promise<Response | undefined> {
 const state = readPrefetchFrames(artifact, artifact.sourceCommit);
 return async request => {
  const target = new URL(request.url), path = prefetchRequestPath(target.pathname);
  if (!path || !['GET', 'HEAD'].includes(request.method) || !['http:', 'https:'].includes(target.protocol)) return;
  try {
   const sha256 = await navigationDigest(encoder.encode(path)), entries = state.index.entries;
   let low = 0, high = entries.length;
   while (low < high) {const middle = (low + high) >>> 1; if (entries[middle]![0] < sha256) low = middle + 1; else high = middle;}
   const entry = entries[low]; if (!entry || entry[0] !== sha256) return;
   const reference = state.index.blocks[entry[1]]!;
   const rows = await store.load(`page:${state.sourceCommit}:${state.originals.sha256}:${reference[1]}`, async () => {
    const text = state.blocks[entry[1]]!, binary = atob(text); valid(binary.length === reference[0] && btoa(binary) === text);
    const compressed = Uint8Array.from(binary, character => character.charCodeAt(0));
    valid(await navigationDigest(compressed) === reference[1]); const raw = await decode(compressed, reference[2]);
    valid(raw.length === reference[2] && await navigationDigest(raw) === reference[3]);
    const decoded = decodePrefetchFrame(raw, reference);
    // Every metadata row is independently owned by its full path digest/index slot.
    for (let row = 0; row < decoded.length; row++) {
     const item = decoded[row]!, pathDigest = await navigationDigest(encoder.encode(item.path));
     valid(entries.some(candidate => candidate[0] === pathDigest && candidate[1] === entry[1] && candidate[2] === row));
     item.bucket = navigationBucket(item.path, pathDigest);
    }
    return decoded;
   });
   const row = rows[entry[2]]!;
   valid(row.path === path && row.bucket === navigationBucket(path, sha256) && await navigationDigest(row.body) === row.sha256);
   const headers: Record<string, string> = {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate', 'x-content-type-options': 'nosniff', etag: `"${row.sha256}"`};
   if (request.headers.get('if-none-match') === headers.etag) return new Response(null, {status: 304, headers});
   headers['content-length'] = String(row.body.length);
   return new Response(request.method === 'HEAD' ? null : new Uint8Array(row.body), {status: 200, headers});
  } catch {return new Response('Navigation data unavailable', {status: 503, headers: {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff'}});}
 };
}
