import { setTimeout as delay } from 'node:timers/promises';
import path from 'node:path';
import { parseRawManifest } from '../../packages/pcr-docs/lib/raw-manifest.ts';
import { rawHash, rawLedgerKey, rawObjectKey, type RawObjectReader } from '../../packages/pcr-docs/lib/raw-blob-route.ts';
import { readCanonicalRawSource } from '../../packages/pcr-docs/scripts/raw-manifest-export.ts';
import { readProductArchive } from './product-release.ts';
import type { ProductManifest } from './release-types.ts';

export interface RawStorage extends RawObjectReader {
  set(key: string, data: ArrayBuffer): Promise<void>;
}
interface Proof {path: string; bytes: number; sha256: string}

function fail(message: string): never {
  throw Object.assign(new Error(message), {code:'PCR_PRODUCT_RAW_BLOB_INVALID'});
}
const requireDigest = (body: Uint8Array, size: number, digest: string): void => {
  if (body.byteLength !== size || rawHash(body) !== digest) fail('Raw object bytes differ from their sealed digest');
};

/** A lost write response is retried by reading the key first. Only missing immutable keys can be written. */
async function ensureStored(store: RawStorage, key: string, data: Uint8Array, digest: string,
  verifyOnly: boolean, pause: (ms: number) => Promise<unknown>): Promise<boolean> {
  requireDigest(data, data.length, digest);
  let written = false;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const existing = await store.get(key, {type:'arrayBuffer', consistency:'strong'});
      if (existing !== null) { requireDigest(new Uint8Array(existing), data.length, digest); return written; }
      if (verifyOnly) fail('A required immutable raw Blob is missing');
      written = true;
      await store.set(key, new Uint8Array(data).buffer);
      const confirmed = await store.get(key, {type:'arrayBuffer', consistency:'strong'});
      if (confirmed === null) throw Error('Object has not become readable');
      requireDigest(new Uint8Array(confirmed), data.length, digest);
      return written;
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'PCR_PRODUCT_RAW_BLOB_INVALID') throw error;
      if (attempt === 2) throw Object.assign(new Error('Makers Blob did not confirm the operation; retry the same release'), {
        code:'PCR_PRODUCT_RAW_BLOB_UNAVAILABLE', retryable:true,
      });
      await pause(300 * (attempt + 1));
    }
  }
  return fail('Raw Blob readback did not complete');
}

export const DEFAULT_RAW_BLOB_CONCURRENCY = 16;
export const MAX_RAW_BLOB_CONCURRENCY = 32;

export function parseRawBlobConcurrency(raw: string | undefined): number {
  if (raw === undefined || raw === '') return DEFAULT_RAW_BLOB_CONCURRENCY;
  if (!/^\d+$/u.test(raw)) fail('PCR_RAW_BLOB_CONCURRENCY must be an integer between 1 and ' + MAX_RAW_BLOB_CONCURRENCY);
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > MAX_RAW_BLOB_CONCURRENCY) {
    fail('PCR_RAW_BLOB_CONCURRENCY must be an integer between 1 and ' + MAX_RAW_BLOB_CONCURRENCY);
  }
  return value;
}

export async function stageRawManifest(store: RawStorage, manifestBytes: Uint8Array, proof: Proof,
  identity: ProductManifest['identity'], readOriginal: (url: string) => Uint8Array,
  {verifyOnly = false, pause = delay, concurrency = parseRawBlobConcurrency(process.env.PCR_RAW_BLOB_CONCURRENCY)}: {verifyOnly?: boolean; pause?: (ms: number) => Promise<unknown>; concurrency?: number} = {}) {
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > MAX_RAW_BLOB_CONCURRENCY) {
    fail('Raw Blob staging concurrency must be an integer between 1 and ' + MAX_RAW_BLOB_CONCURRENCY);
  }
  if (proof.path !== '/generated/raw-manifest.json' || !/^sha256:[0-9a-f]{64}$/.test(proof.sha256)) fail('Invalid sealed raw manifest proof');
  requireDigest(manifestBytes, proof.bytes, proof.sha256.slice(7));
  const manifest = parseRawManifest(manifestBytes, identity);
  const objects = new Map<string, {url: string; size: number}>();
  // Check every path, including duplicate-content aliases, before performing any write.
  for (const [url, size, digest] of manifest.files) {
    requireDigest(readOriginal(url), size, digest);
    if (!objects.has(digest)) objects.set(digest, {url, size});
  }
  let uploaded = 0, reused = 0, stopped = false;
  const entries = objects.entries();
  async function worker() {
    try {
      for (const [digest, {url, size}] of entries) {
        if (stopped) break;
        const original = readOriginal(url);
        requireDigest(original, size, digest);
        const changed = await ensureStored(store, rawObjectKey(digest), original, digest, verifyOnly, pause);
        if (changed) uploaded++; else reused++;
      }
    } catch (error) {stopped = true; throw error;}
  }
  const results = await Promise.allSettled(Array.from({length:Math.min(concurrency, objects.size)}, worker));
  for (const r of results) if (r.status === 'rejected') throw r.reason;
  // An existing deployment continues referencing its own manifest throughout staging.
  // The new manifest becomes readable only after all unique object bytes have been confirmed.
  const manifestUploaded = await ensureStored(store, rawLedgerKey(proof.sha256.slice(7)), manifestBytes, proof.sha256.slice(7), verifyOnly, pause);
  return {sourceCommit:identity.sourceCommit, version:identity.version, manifestSha256:proof.sha256,
    paths:manifest.files.length, uniqueObjects:objects.size, uploaded, reused, manifestUploaded};
}

export async function qualifiedRawAsset(directory:string,manifest:ProductManifest){
  const proof=manifest.web.probes.rawManifest;
  if(!proof)fail('The sealed product has no raw manifest proof');
  const name='generated/raw-manifest.json';
  const archive=await readProductArchive(path.join(directory,manifest.web.filename),{collect:[name]});
  const bytes=archive.contents.get(name);
  if(!bytes||archive.treeSha256!==manifest.web.treeSha256||archive.files.some(file=>file.path.startsWith('generated/raw/')))
    fail('Raw delivery requires its qualified site without static originals');
  parseRawManifest(bytes,manifest.identity);
  requireDigest(bytes,proof.bytes,proof.sha256.slice(7));
  return {bytes,size:bytes.length,sha256:rawHash(bytes)};
}
export {readCanonicalRawSource};
