/** Source-bound, fetch-free transport for byte-exact Next navigation responses. */
import {
 NAVIGATION_PACK_LIMIT, NAVIGATION_ROWS_LIMIT, PREFETCH_LIMIT, PREFETCH_BUCKETS,
 readNavigationBinding, navigationRequestPath, prefetchRequestPath, prefetchKey,
 navigationBucket, navigationDigest, type NavigationBinding,
} from './navigation-trees.ts';

export const INLINE_BINDING_LIMIT = 4096;
export const INLINE_INDEX_LIMIT = NAVIGATION_PACK_LIMIT;
export const INLINE_BLOCK_ROWS = 32;
export const INLINE_CACHE_BLOCKS = 2;
export const INLINE_PENDING_BLOCKS = 2;
export const INLINE_BLOCK_LIMIT = NAVIGATION_PACK_LIMIT;

export interface InlineDescriptor { bytes: number; sha256: string }
export interface NavigationInlineBinding {
 schemaVersion: 1;
 transport: 'inline-delta-v1';
 sourceCommit: string;
 sourceBinding: InlineDescriptor;
 index: InlineDescriptor;
}
export interface NavigationInlineArtifact {
 binding: NavigationInlineBinding;
 originalBinding: string;
 index: string;
 blocks: string[];
}
/** Expanded bytes include every decoded canonical path and response body. */
export type InlineBlockDescriptor = [bytes: number, sha256: string, rows: number, expandedBytes: number];
export type InlineIndexEntry = [pathSha256: string, block: number, row: number];
export interface NavigationInlineIndex {
 schemaVersion: 1;
 sourceCommit: string;
 sourceBindingSha256: string;
 rows: number;
 blocks: InlineBlockDescriptor[];
 entries: InlineIndexEntry[];
}
export type InlineEncodedRow = [
 pathPrefix: number, pathSuffix: string, bodyPrefix: number, bodySuffix: number,
 middleBase64: string, bytes: number, sha256: string, originalBucket: string,
];
export type InlineEncodedBlock = InlineEncodedRow[];
export interface InlineDecodedRow { path: string; body: Uint8Array; sha256: string; bucket: string }

const encoder = new TextEncoder();
const digestPattern = /^[a-f0-9]{64}$/;
const base64Pattern = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
function requireValid(condition: unknown): asserts condition {
 if (!condition) throw new Error('Invalid inline navigation transport.');
}
function object(value: unknown): Record<string, unknown> {
 requireValid(value !== null && typeof value === 'object' && !Array.isArray(value));
 return value as Record<string, unknown>;
}
function exactFields(value: Record<string, unknown>, expected: string[]): void {
 requireValid(Object.keys(value).sort().join(',') === [...expected].sort().join(','));
}
function integer(value: unknown): value is number {
 return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}
function digest(value: unknown): value is string {
 return typeof value === 'string' && digestPattern.test(value);
}
function descriptor(value: unknown, limit: number): InlineDescriptor {
 const record = object(value);
 exactFields(record, ['bytes', 'sha256']);
 requireValid(integer(record.bytes) && record.bytes > 0 && record.bytes <= limit && digest(record.sha256));
 return {bytes: record.bytes, sha256: record.sha256};
}
export function readNavigationInlineBinding(value: unknown): NavigationInlineBinding {
 const record = object(value);
 exactFields(record, ['schemaVersion', 'transport', 'sourceCommit', 'sourceBinding', 'index']);
 requireValid(record.schemaVersion === 1 && record.transport === 'inline-delta-v1'
  && typeof record.sourceCommit === 'string' && /^[a-f0-9]{40}$/.test(record.sourceCommit));
 return {
  schemaVersion: 1, transport: 'inline-delta-v1', sourceCommit: record.sourceCommit,
  sourceBinding: descriptor(record.sourceBinding, INLINE_BINDING_LIMIT),
  index: descriptor(record.index, INLINE_INDEX_LIMIT),
 };
}
/** Shared shape gate prevents offline import accepting values the live constructor rejects. */
export function readNavigationInlineArtifact(value: unknown): NavigationInlineArtifact {
 const artifact = object(value);
 exactFields(artifact, ['binding', 'originalBinding', 'index', 'blocks']);
 const binding = readNavigationInlineBinding(artifact.binding);
 requireValid(typeof artifact.originalBinding === 'string' && artifact.originalBinding.length <= INLINE_BINDING_LIMIT
  && typeof artifact.index === 'string' && artifact.index.length <= INLINE_INDEX_LIMIT
  && Array.isArray(artifact.blocks) && artifact.blocks.length > 0
  && artifact.blocks.length <= 16 * NAVIGATION_ROWS_LIMIT + PREFETCH_LIMIT);
 const blocks = artifact.blocks.map(raw => {
  requireValid(typeof raw === 'string' && raw.length > 0 && raw.length <= INLINE_BLOCK_LIMIT); return raw;
 });
 return {binding, originalBinding: artifact.originalBinding, index: artifact.index, blocks};
}
function boundedText(value: unknown, expected: InlineDescriptor): Uint8Array {
 requireValid(typeof value === 'string' && value.length <= expected.bytes);
 const bytes = encoder.encode(value);
 requireValid(bytes.length === expected.bytes);
 return bytes;
}
export function readNavigationInlineIndex(value: unknown, binding: NavigationInlineBinding, original: NavigationBinding,
 blockCount: number): NavigationInlineIndex {
 const index = object(value);
 exactFields(index, ['schemaVersion', 'sourceCommit', 'sourceBindingSha256', 'rows', 'blocks', 'entries']);
 const maximumRows = 16 * NAVIGATION_ROWS_LIMIT + (original.schemaVersion === 2 ? PREFETCH_LIMIT : 0);
 requireValid(index.schemaVersion === 1 && index.sourceCommit === binding.sourceCommit
  && index.sourceBindingSha256 === binding.sourceBinding.sha256
  && integer(index.rows) && index.rows > 0 && index.rows <= maximumRows
  && Array.isArray(index.blocks) && index.blocks.length > 0 && index.blocks.length <= index.rows
  && index.blocks.length === blockCount && Array.isArray(index.entries) && index.entries.length === index.rows);
 const blocks: InlineBlockDescriptor[] = [];
 let rowCount = 0;
 for (const raw of index.blocks) {
  requireValid(Array.isArray(raw) && raw.length === 4);
  const [bytes, sha256, rows, expanded] = raw;
  requireValid(integer(bytes) && bytes > 0 && bytes <= INLINE_BLOCK_LIMIT && digest(sha256)
   && integer(rows) && rows > 0 && rows <= INLINE_BLOCK_ROWS
   && integer(expanded) && expanded <= INLINE_BLOCK_LIMIT);
  blocks.push([bytes, sha256, rows, expanded]); rowCount += rows;
 }
 requireValid(rowCount === index.rows);
 const entries: InlineIndexEntry[] = [], slots = new Set<string>();
 let previousDigest = '';
 for (const raw of index.entries) {
  requireValid(Array.isArray(raw) && raw.length === 3);
  const [pathDigest, block, row] = raw;
  requireValid(digest(pathDigest) && pathDigest > previousDigest && integer(block) && block < blocks.length
   && integer(row) && row < blocks[block]![2]);
  const slot = `${block}:${row}`; requireValid(!slots.has(slot)); slots.add(slot);
  entries.push([pathDigest, block, row]); previousDigest = pathDigest;
 }
 return {schemaVersion: 1, sourceCommit: binding.sourceCommit, sourceBindingSha256: binding.sourceBinding.sha256,
  rows: index.rows, blocks, entries};
}
function validBucket(value: unknown, original: NavigationBinding): value is string {
 return typeof value === 'string' && (/^[a-f0-9]$/.test(value)
  || (original.schemaVersion === 2 && /^p[a-f0-9]{2}$/.test(value)
   && Number.parseInt(value.slice(1), 16) < PREFETCH_BUCKETS));
}
/** Decode and validate every row before any row of the authenticated block becomes visible. */
export function decodeNavigationInlineBlock(value: unknown, reference: InlineBlockDescriptor,
 binding: NavigationInlineBinding, original: NavigationBinding): InlineDecodedRow[] {
 // The authenticated index binds the block digest to sourceCommit and the original binding.
 requireValid(integer(reference[2]) && reference[2] > 0 && reference[2] <= INLINE_BLOCK_ROWS
  && integer(reference[3]) && reference[3] <= INLINE_BLOCK_LIMIT
  && binding.sourceCommit === original.sourceCommit && Array.isArray(value) && value.length === reference[2]);
 const result: InlineDecodedRow[] = [];
 let previousPath = '', previousBody = new Uint8Array(), expanded = 0;
 for (const raw of value) {
  requireValid(Array.isArray(raw) && raw.length === 8);
  const [pathPrefix, pathSuffix, bodyPrefix, bodySuffix, data, bytes, sha256, bucket] = raw;
  requireValid(integer(pathPrefix) && pathPrefix <= previousPath.length && typeof pathSuffix === 'string'
   && /^[\x21-\x7e]*$/.test(pathSuffix) && integer(bytes) && bytes <= INLINE_BLOCK_LIMIT - expanded);
  // Canonical URL paths are ASCII. Check prefix expansion before allocating the joined path.
  const pathBytes = pathPrefix + pathSuffix.length;
  requireValid(pathBytes <= INLINE_BLOCK_LIMIT - expanded - bytes);
  const path = previousPath.slice(0, pathPrefix) + pathSuffix;
  requireValid(navigationRequestPath(path) === path && path > previousPath
   && integer(bodyPrefix) && integer(bodySuffix) && bodyPrefix + bodySuffix <= previousBody.length
   && integer(bytes) && bytes <= INLINE_BLOCK_LIMIT && bodyPrefix + bodySuffix <= bytes
   && typeof data === 'string' && data.length === 4 * Math.ceil((bytes - bodyPrefix - bodySuffix) / 3)
   && base64Pattern.test(data) && digest(sha256) && validBucket(bucket, original));
  expanded += pathBytes + bytes;
  const middle = atob(data);
  requireValid(btoa(middle) === data && bodyPrefix + middle.length + bodySuffix === bytes);
  const body = new Uint8Array(bytes);
  body.set(previousBody.subarray(0, bodyPrefix));
  for (let position = 0; position < middle.length; position++) body[bodyPrefix + position] = middle.charCodeAt(position);
  if (bodySuffix) body.set(previousBody.subarray(previousBody.length - bodySuffix), bodyPrefix + middle.length);
  result.push({path, body, sha256, bucket}); previousPath = path; previousBody = body;
 }
 requireValid(expanded === reference[3]);
 return result;
}
function findEntry(entries: readonly InlineIndexEntry[], pathDigest: string): InlineIndexEntry | undefined {
 let low = 0, high = entries.length;
 while (low < high) {
  const middle = (low + high) >>> 1;
  if (entries[middle]![0] < pathDigest) low = middle + 1; else high = middle;
 }
 const entry = entries[low]; return entry?.[0] === pathDigest ? entry : undefined;
}
interface AuthenticatedIndex { index: NavigationInlineIndex; original: NavigationBinding; prefetchKeys: Set<string> }
/** One bounded queue/cache is shared by every transport in a v5 provider instance. */
export class NavigationBlockStore {
 private readonly cache = new Map<string, InlineDecodedRow[]>();
 private readonly pending = new Map<string, Promise<InlineDecodedRow[]>>();
 async load(key: string, decode: () => Promise<InlineDecodedRow[]>): Promise<InlineDecodedRow[]> {
  for (;;) {
   const ready = this.cache.get(key); if (ready) return ready;
   const running = this.pending.get(key); if (running) return running;
   if (this.pending.size < INLINE_PENDING_BLOCKS) break;
   await Promise.race([...this.pending.values()].map(job => job.catch(() => undefined)));
  }
  const job = decode().then(rows => {
   if (this.cache.size >= INLINE_CACHE_BLOCKS) this.cache.delete(this.cache.keys().next().value!);
   this.cache.set(key, rows); return rows;
  }).finally(() => this.pending.delete(key));
  this.pending.set(key, job); return job;
 }
}
/** The generated module is authenticated from its compact immutable binding. It performs no I/O. */
export function createInlineNavigationHandler(value: unknown, sharedStore = new NavigationBlockStore()): (request: Request) => Promise<Response | undefined> {
 const artifact = readNavigationInlineArtifact(value), binding = artifact.binding;
 const blockTexts = artifact.blocks;
 let indexPromise: Promise<AuthenticatedIndex> | undefined;
 const authenticateIndex = (): Promise<AuthenticatedIndex> => indexPromise ??= (async () => {
  const sourceBytes = boundedText(artifact.originalBinding, binding.sourceBinding);
  requireValid(await navigationDigest(sourceBytes) === binding.sourceBinding.sha256);
  const original = readNavigationBinding(JSON.parse(artifact.originalBinding));
  requireValid(original.sourceCommit === binding.sourceCommit);
  const indexBytes = boundedText(artifact.index, binding.index);
  requireValid(await navigationDigest(indexBytes) === binding.index.sha256);
  const index = readNavigationInlineIndex(JSON.parse(artifact.index), binding, original, blockTexts.length);
  return {index, original, prefetchKeys: new Set(original.schemaVersion === 2 ? original.prefetchKeys.match(/.{6}/g) : [])};
 })().catch(error => {indexPromise = undefined; throw error;});
 const authenticateBlock = (state: AuthenticatedIndex, block: number): Promise<InlineDecodedRow[]> =>
  sharedStore.load(`tree:${binding.sourceCommit}:${binding.index.sha256}:${block}`, async () => {
   const reference = state.index.blocks[block]!;
   const bytes = boundedText(blockTexts[block], {bytes: reference[0], sha256: reference[1]});
   requireValid(await navigationDigest(bytes) === reference[1]);
   const decoded = decodeNavigationInlineBlock(JSON.parse(blockTexts[block] as string), reference, binding, state.original);
   return decoded;
  });
 return async request => {
  const target = new URL(request.url), path = navigationRequestPath(target.pathname);
  if (!path || !['GET', 'HEAD'].includes(request.method) || !['http:', 'https:'].includes(target.protocol)) return;
  try {
   const state = await authenticateIndex(), pathDigest = await navigationDigest(encoder.encode(path));
   if (prefetchRequestPath(path) && !state.prefetchKeys.has(prefetchKey(pathDigest))) return;
   const entry = findEntry(state.index.entries, pathDigest); if (!entry) return;
   const row = (await authenticateBlock(state, entry[1]))[entry[2]]!;
   requireValid(row.path === path && row.bucket === navigationBucket(path, pathDigest)
    && await navigationDigest(row.body) === row.sha256);
   const headers: Record<string, string> = {
    'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate',
    'x-content-type-options': 'nosniff', etag: `"${row.sha256}"`,
   };
   if (request.headers.get('if-none-match') === headers.etag) return new Response(null, {status: 304, headers});
   headers['content-length'] = String(row.body.length);
   return new Response(request.method === 'HEAD' ? null : new Uint8Array(row.body), {status: 200, headers});
  } catch {
   return new Response('Navigation data unavailable', {status: 503, headers: {
    'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff',
   }});
  }
 };
}
