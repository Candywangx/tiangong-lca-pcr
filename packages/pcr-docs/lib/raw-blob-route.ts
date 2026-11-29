import {etagMatches,modifiedSinceMatches,rawCacheControl} from './raw-head.ts';
import { createHash } from 'node:crypto';
import { parseRawManifest, rawManifestRequestPath, RAW_MANIFEST_LIMIT, type RawBinding } from './raw-manifest.ts';

export const RAW_STORE_NAME = 'pcr-raw-v1';
export interface RawObjectReader {
  get(key: string, options: {type: 'arrayBuffer'; consistency: 'strong'}): Promise<ArrayBuffer | null>;
}
export const rawObjectKey = (hex: string): string => 'objects/sha256/' + hex;
export const rawLedgerKey = (hex: string): string => 'manifests/sha256/' + hex;
export const rawHash = (bytes: Uint8Array): string => createHash('sha256').update(bytes).digest('hex');

function validatedBinding(input: unknown): RawBinding {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw Error('Missing raw download binding');
  const b = input as Record<string, unknown>;
  if (b.schemaVersion !== 1 || typeof b.sourceCommit !== 'string' || !/^[a-f0-9]{40}$/.test(b.sourceCommit)
      || typeof b.version !== 'string' || typeof b.sha256 !== 'string' || !/^sha256:[a-f0-9]{64}$/.test(b.sha256)
      || typeof b.bytes !== 'number' || !Number.isSafeInteger(b.bytes) || b.bytes <= 0 || b.bytes >= RAW_MANIFEST_LIMIT)
    throw Error('Invalid raw download binding');
  return {schemaVersion: 1, sourceCommit: b.sourceCommit, version: b.version, sha256: b.sha256, bytes: b.bytes};
}

export async function readVerifiedObject(store: RawObjectReader, key: string, bytes: number, digest: string): Promise<Uint8Array | null> {
  const buffer = await store.get(key, {type: 'arrayBuffer', consistency: 'strong'});
  if (buffer === null) return null;
  const data = new Uint8Array(buffer);
  if (data.byteLength !== bytes || rawHash(data) !== digest) throw Error('Raw Blob content does not match the release');
  return data;
}

function failure(status: number, message: string, head: boolean): Response {
  return new Response(head ? null : message, {status, headers: {
    'cache-control':'no-store', 'content-type':'text/plain; charset=utf-8', 'x-content-type-options':'nosniff',
    ...(status === 405 ? {allow:'GET, HEAD'} : {}),
  }});
}

/** Unsupported multipart or unfamiliar units receive the full representation. */
function byteRange(value: string | null, size: number): [number, number] | 'unsatisfiable' | undefined {
  const match = value?.match(/^bytes=(\d*)-(\d*)$/i);
  if (!match || (!match[1] && !match[2])) return;
  if (!match[1]) {
    const suffix = Number(match[2]);
    return suffix > 0 && size > 0 ? [Math.max(0, size - suffix), size - 1] : 'unsatisfiable';
  }
  const start = Number(match[1]), end = match[2] ? Number(match[2]) : size - 1;
  if (start >= size || end < start) return 'unsatisfiable';
  return [start, Math.min(end, size - 1)];
}

export function createRawDownloadHandler(input: unknown, store: RawObjectReader, lastModified?: string) {
  const binding = validatedBinding(input);
  async function load() {
    const digest = binding.sha256.slice(7);
    const bytes = await readVerifiedObject(store, rawLedgerKey(digest), binding.bytes, digest);
    if (bytes === null) throw Error('Release raw manifest has not been verified and staged');
    const manifest = parseRawManifest(bytes);
    if (manifest.identity.sourceCommit !== binding.sourceCommit || manifest.identity.version !== binding.version)
      throw Error('Raw manifest belongs to another release');
    return new Map(manifest.files.map(row => [row[0], row]));
  }
  let loading: ReturnType<typeof load> | undefined;
  return async (request: Request): Promise<Response> => {
    const head = request.method === 'HEAD';
    if (!head && request.method !== 'GET') return failure(405, 'Method not allowed', false);
    try {
      const path = new URL(request.url).pathname;
      if (!rawManifestRequestPath(path)) return failure(404, 'Not found', head);
      loading ??= load().catch(error => { loading = undefined; throw error; });
      const row = (await loading).get(path);
      if (!row) return failure(404, 'Not found', head);
      const [, bytes, digest, type] = row;
      const data = await readVerifiedObject(store, rawObjectKey(digest), bytes, digest);
      if (data === null) return failure(503, 'Download temporarily unavailable', head);
      // Match the original static server's HTTP validator. Integrity always uses the sealed SHA-256 above.
      const etag = '"' + createHash('md5').update(data).digest('hex') + '"';
      const headers = new Headers({'content-type':type, 'content-disposition':'attachment', 'x-robots-tag':'noindex',
        'x-content-type-options':'nosniff', 'cache-control':rawCacheControl(type), etag});
      if(lastModified)headers.set('last-modified',lastModified);
      if (etagMatches(request.headers.get('if-none-match'),etag)||modifiedSinceMatches(request,lastModified))
        return new Response(null, {status:304, headers});
      headers.set('accept-ranges','bytes');
      const ifRange = request.headers.get('if-range');
      const range = head || (ifRange && ifRange !== etag && !(lastModified && Date.parse(ifRange)>=Date.parse(lastModified))) ? undefined : byteRange(request.headers.get('range'),bytes);
      if (range === 'unsatisfiable') {
        headers.set('content-range','bytes */' + bytes);
        return new Response(null,{status:416,headers});
      }
      if (range) {
        const [start,end] = range;
        headers.set('content-range',`bytes ${start}-${end}/${bytes}`);
        headers.set('content-length',String(end - start + 1));
        return new Response(new Uint8Array(data.subarray(start,end + 1)),{status:206,headers});
      }
      headers.set('content-length', String(bytes));
      return new Response(head ? null : new Uint8Array(data), {status:200, headers});
    } catch {
      return failure(503, 'Download temporarily unavailable', head);
    }
  };
}
