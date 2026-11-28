/** Build/import verification for the generated inline artifact. Never commit its output. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {
 readNavigationBinding, navigationRequestPath, navigationBucket, PREFETCH_BUCKETS, type DecodedNavigationRow,
} from '../lib/navigation-trees.ts';
import {
 INLINE_BINDING_LIMIT, INLINE_BLOCK_LIMIT, INLINE_BLOCK_ROWS, INLINE_INDEX_LIMIT,
 readNavigationInlineArtifact, readNavigationInlineIndex, type NavigationInlineArtifact, type NavigationInlineBinding,
 type NavigationInlineIndex, type InlineEncodedRow, type InlineIndexEntry, type InlineBlockDescriptor,
} from '../lib/navigation-inline.ts';

const hash = (bytes: string | Uint8Array): string => createHash('sha256').update(bytes).digest('hex');
const json = (value: unknown): string => JSON.stringify(value);
const integer = (value: unknown): value is number => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
function commonPrefix(left: ArrayLike<number> | string, right: ArrayLike<number> | string): number {
 let length = 0;
 while (length < left.length && length < right.length && left[length] === right[length]) length++;
 return length;
}
function encodeRow(row: DecodedNavigationRow, previousPath: string, previousBody: Buffer): InlineEncodedRow {
 const body = Buffer.from(row.body), pathPrefix = commonPrefix(previousPath, row.path);
 const bodyPrefix = commonPrefix(previousBody, body);
 let bodySuffix = 0;
 while (bodySuffix < previousBody.length - bodyPrefix && bodySuffix < body.length - bodyPrefix
  && previousBody[previousBody.length - bodySuffix - 1] === body[body.length - bodySuffix - 1]) bodySuffix++;
 return [pathPrefix, row.path.slice(pathPrefix), bodyPrefix, bodySuffix,
  body.subarray(bodyPrefix, body.length - bodySuffix).toString('base64'), body.length,
  row.sha256, navigationBucket(row.path, hash(row.path))];
}
/** Input rows must come from independently verified original packs, never a generated latest URL. */
export function encodeNavigationInline(expectedRows: ReadonlyMap<string, DecodedNavigationRow>,
 originalBindingBytes: Uint8Array): NavigationInlineArtifact {
 assert(originalBindingBytes.length > 0 && originalBindingBytes.length <= INLINE_BINDING_LIMIT);
 const originalBinding = new TextDecoder('utf-8', {fatal: true}).decode(originalBindingBytes);
 const original = readNavigationBinding(JSON.parse(originalBinding));
 const sourceBinding = {bytes: originalBindingBytes.length, sha256: hash(originalBindingBytes)};
 const blocks: string[] = [], references: InlineBlockDescriptor[] = [], entries: InlineIndexEntry[] = [];
 const ordered = [...expectedRows.values()].sort((left, right) => left.path < right.path ? -1 : 1);
 assert(ordered.length > 0);
 let current: InlineEncodedRow[] = [], currentPaths: string[] = [];
 let previousPath = '', previousBody = Buffer.alloc(0), expandedBytes = 0, serializedBytes = 2;
 const flush = (): void => {
  if (current.length === 0) return;
  const block = json(current);
  assert.equal(Buffer.byteLength(block), serializedBytes);
  assert(serializedBytes <= INLINE_BLOCK_LIMIT && expandedBytes <= INLINE_BLOCK_LIMIT);
  for (const [row, pathname] of currentPaths.entries()) entries.push([hash(pathname), blocks.length, row]);
  blocks.push(block); references.push([serializedBytes, hash(block), current.length, expandedBytes]);
  current = []; currentPaths = []; previousPath = ''; previousBody = Buffer.alloc(0);
  expandedBytes = 0; serializedBytes = 2;
 };
 for (const row of ordered) {
  assert.equal(navigationRequestPath(row.path), row.path);
  assert.equal(expectedRows.get(row.path), row, 'Duplicate or inconsistent original row identity');
  const body = Buffer.from(row.body);
  assert.equal(body.length, row.bytes); assert.equal(hash(body), row.sha256);
  const expandedRowBytes = Buffer.byteLength(row.path) + body.length;
  assert(expandedRowBytes <= INLINE_BLOCK_LIMIT);
  let encoded = encodeRow(row, previousPath, previousBody);
  let addedBytes = Buffer.byteLength(json(encoded)) + Number(current.length > 0);
  if (current.length === INLINE_BLOCK_ROWS || expandedBytes + expandedRowBytes > INLINE_BLOCK_LIMIT
   || serializedBytes + addedBytes > INLINE_BLOCK_LIMIT) {
   flush(); encoded = encodeRow(row, previousPath, previousBody); addedBytes = Buffer.byteLength(json(encoded));
  }
  assert(serializedBytes + addedBytes <= INLINE_BLOCK_LIMIT, 'Inline row exceeds the original encoded pack limit');
  current.push(encoded); currentPaths.push(row.path); expandedBytes += expandedRowBytes; serializedBytes += addedBytes;
  previousPath = row.path; previousBody = body;
 }
 flush(); entries.sort(([left], [right]) => left < right ? -1 : 1);
 for (let position = 1; position < entries.length; position++) assert(entries[position - 1]![0] < entries[position]![0]);
 const indexValue: NavigationInlineIndex = {
  schemaVersion: 1, sourceCommit: original.sourceCommit, sourceBindingSha256: sourceBinding.sha256,
  rows: ordered.length, blocks: references, entries,
 };
 const index = json(indexValue); assert(Buffer.byteLength(index) <= INLINE_INDEX_LIMIT);
 const binding: NavigationInlineBinding = {
  schemaVersion: 1, transport: 'inline-delta-v1', sourceCommit: original.sourceCommit, sourceBinding,
  index: {bytes: Buffer.byteLength(index), sha256: hash(index)},
 };
 assert(Buffer.byteLength(json(binding)) <= INLINE_BINDING_LIMIT);
 const artifact = {binding, originalBinding, index, blocks};
 verifyNavigationInline(artifact, originalBindingBytes, expectedRows);
 return artifact;
}

/** Independent import/sealer implementation compares the complete decoded inventory to source bytes. */
export function verifyNavigationInline(value: unknown, originalBindingBytes: Uint8Array,
 expectedRows: ReadonlyMap<string, DecodedNavigationRow>): void {
 const artifact = readNavigationInlineArtifact(value), binding = artifact.binding;
 assert.equal(binding.sourceBinding.bytes, originalBindingBytes.length);
 assert.equal(binding.sourceBinding.sha256, hash(originalBindingBytes));
 assert(Buffer.from(artifact.originalBinding).equals(Buffer.from(originalBindingBytes)));
 const original = readNavigationBinding(JSON.parse(artifact.originalBinding));
 assert.equal(binding.sourceCommit, original.sourceCommit);
 assert.equal(Buffer.byteLength(artifact.index), binding.index.bytes);
 assert.equal(hash(artifact.index), binding.index.sha256);
 const index = readNavigationInlineIndex(JSON.parse(artifact.index), binding, original, artifact.blocks.length);
 assert.equal(index.schemaVersion, 1); assert.equal(index.sourceCommit, original.sourceCommit);
 assert.equal(index.sourceBindingSha256, binding.sourceBinding.sha256);
 assert.equal(index.rows, expectedRows.size); assert.equal(index.entries.length, expectedRows.size);
 assert.equal(index.blocks.length, artifact.blocks.length);
 const found = new Map<string, {body: Buffer; sha256: string}>(), slots = new Map<string, string>();
 for (const [blockId, raw] of artifact.blocks.entries()) {
  const reference = index.blocks[blockId]!;
  assert.equal(Buffer.byteLength(raw), reference[0]); assert.equal(hash(raw), reference[1]);
  assert(reference[0] > 0 && reference[0] <= INLINE_BLOCK_LIMIT);
  const rows: unknown = JSON.parse(raw); assert(Array.isArray(rows));
  assert.equal(rows.length, reference[2]); assert(rows.length > 0 && rows.length <= INLINE_BLOCK_ROWS);
  let previousPath = '', previousBody = Buffer.alloc(0), expanded = 0;
  for (const [rowId, encoded] of rows.entries()) {
   assert(Array.isArray(encoded) && encoded.length === 8);
   const [pathPrefix, pathSuffix, bodyPrefix, bodySuffix, data, bytes, sha256, bucket] = encoded as unknown[];
   assert(integer(pathPrefix) && integer(bodyPrefix) && integer(bodySuffix) && integer(bytes));
   assert(typeof pathSuffix === 'string' && /^[\x21-\x7e]*$/.test(pathSuffix)
    && typeof data === 'string' && typeof sha256 === 'string' && /^[a-f0-9]{64}$/.test(sha256)
    && typeof bucket === 'string' && (/^[a-f0-9]$/.test(bucket) || (original.schemaVersion === 2
     && /^p[a-f0-9]{2}$/.test(bucket) && Number.parseInt(bucket.slice(1), 16) < PREFETCH_BUCKETS)));
   assert(pathPrefix <= previousPath.length && bodyPrefix + bodySuffix <= previousBody.length);
   assert(bytes <= INLINE_BLOCK_LIMIT && bodyPrefix + bodySuffix <= bytes);
   const pathBytes = pathPrefix + pathSuffix.length;
   assert(bytes <= INLINE_BLOCK_LIMIT - expanded && pathBytes <= INLINE_BLOCK_LIMIT - expanded - bytes);
   expanded += pathBytes + bytes;
   assert.equal(data.length, 4 * Math.ceil((bytes - bodyPrefix - bodySuffix) / 3));
   const pathname = previousPath.substring(0, pathPrefix) + pathSuffix;
   assert(pathname > previousPath); assert.equal(navigationRequestPath(pathname), pathname);
   const middle = Buffer.from(data, 'base64'); assert.equal(middle.toString('base64'), data);
   const body = Buffer.concat([previousBody.subarray(0, bodyPrefix), middle,
    bodySuffix ? previousBody.subarray(-bodySuffix) : Buffer.alloc(0)]);
   assert.equal(body.length, bytes); assert(bytes <= INLINE_BLOCK_LIMIT);
   assert.equal(hash(body), sha256); assert.equal(navigationBucket(pathname, hash(pathname)), bucket);
   assert(!found.has(pathname)); found.set(pathname, {body, sha256}); slots.set(`${blockId}:${rowId}`, hash(pathname));
   previousPath = pathname; previousBody = body;
  }
  assert.equal(expanded, reference[3]); assert(expanded <= INLINE_BLOCK_LIMIT);
 }
 assert.equal(found.size, expectedRows.size);
 let previousDigest = ''; const seen = new Set<string>();
 for (const [pathDigest, block, row] of index.entries) {
  assert(/^[a-f0-9]{64}$/.test(pathDigest) && pathDigest > previousDigest);
  const slot = `${block}:${row}`; assert(!seen.has(slot)); seen.add(slot);
  assert.equal(slots.get(slot), pathDigest); previousDigest = pathDigest;
 }
 assert.equal(seen.size, found.size);
 for (const sourceRow of expectedRows.values()) {
  const actual = found.get(sourceRow.path); assert(actual, 'Inline inventory is missing an original source row');
  assert(actual.body.equals(Buffer.from(sourceRow.body)), 'Inline bytes differ from the verified original');
  assert.equal(actual.sha256, sourceRow.sha256); assert.equal(actual.body.length, sourceRow.bytes);
 }
}
