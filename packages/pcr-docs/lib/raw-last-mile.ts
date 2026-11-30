/** Single-host, exact-path HTTP representation kernel. No storage SDK, routing, globals or credentials. */
export const RAW_LAST_MILE_HOST = 'pcr.tiangong.earth';
export const RAW_LAST_MILE_PATH = '/generated/raw/classifications/indexes/cpc-3.0-coverage.json';
export const RAW_LAST_MILE_URL = 'https://' + RAW_LAST_MILE_HOST + RAW_LAST_MILE_PATH;
export const RAW_LAST_MILE_HOP_HEADER = 'x-pcr-last-mile-origin';
export const RAW_LAST_MILE_LIMIT = 25_000_000;

/** Trusted release-derived metadata, authenticated before it is compiled into a last-mile function. */
export interface RawLastMileBinding {
  schemaVersion: 1;
  sourceCommit: string;
  manifestSha256?: string;
  bytes: number;
  sha256: string;
  etag: string;
  lastModified: string;
}
export interface RawLastMileResult {status: number; headers: Record<string, string>; body: Uint8Array<ArrayBuffer> | null}
/** Only a platform's documented origin-pull transport belongs here, never an application dispatch callback. */
export interface RawLastMileOrigin {
  readonly kind: 'edgeone-zone-origin' | 'cloudflare-route-origin';
  get(url: string, init: RequestInit): Promise<Response>;
}
const hex = (bytes: Uint8Array) => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
const sha256 = async (bytes: Uint8Array) => 'sha256:' + hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new Uint8Array(bytes))));
const encoder = new TextEncoder();
function requireThat(condition: unknown): asserts condition {if (!condition) throw Error('Invalid last-mile representation');}
export function readRawLastMileBinding(value: unknown): RawLastMileBinding {
  requireThat(value !== null && typeof value === 'object' && !Array.isArray(value));
  const v = value as Record<string, unknown>;
  const fields = Object.keys(v).sort().join(',');
  requireThat(fields === 'bytes,etag,lastModified,schemaVersion,sha256,sourceCommit'
    || fields === 'bytes,etag,lastModified,manifestSha256,schemaVersion,sha256,sourceCommit');
  requireThat(v.schemaVersion === 1 && typeof v.sourceCommit === 'string' && /^[a-f0-9]{40}$/u.test(v.sourceCommit)
    && typeof v.bytes === 'number' && Number.isSafeInteger(v.bytes) && v.bytes > 0 && v.bytes < RAW_LAST_MILE_LIMIT
    && typeof v.sha256 === 'string' && /^sha256:[a-f0-9]{64}$/u.test(v.sha256)
    && typeof v.etag === 'string' && /^"[a-f0-9]{32}"$/u.test(v.etag)
    && typeof v.lastModified === 'string' && Number.isFinite(Date.parse(v.lastModified))
    && new Date(v.lastModified).toUTCString() === v.lastModified
    && (v.manifestSha256 === undefined || typeof v.manifestSha256 === 'string' && /^sha256:[a-f0-9]{64}$/u.test(v.manifestSha256)));
  return Object.freeze({schemaVersion: 1, sourceCommit: v.sourceCommit, bytes: v.bytes, sha256: v.sha256,
    etag: v.etag, lastModified: v.lastModified, ...(v.manifestSha256 === undefined ? {} : {manifestSha256: v.manifestSha256 as string})});
}
/** At most current and candidate pins permit an explicit rolling cutover and rollback. */
export function readRawLastMileBindings(value: unknown): readonly RawLastMileBinding[] {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'bindings' in value) {
    const v=value as Record<string,unknown>;
    requireThat(Object.keys(v).sort().join(',')==='bindings,schemaVersion'&&v.schemaVersion===1&&Array.isArray(v.bindings)&&v.bindings.length>=1&&v.bindings.length<=2);
    const bindings=v.bindings.map(readRawLastMileBinding);
    requireThat(new Set(bindings.map(binding=>JSON.stringify(binding))).size===bindings.length);
    return Object.freeze(bindings);
  }
  return Object.freeze([readRawLastMileBinding(value)]);
}
async function readBoundedBody(stream: ReadableStream<unknown>, length: number): Promise<Uint8Array<ArrayBuffer>> {
  const output = new Uint8Array(length), reader = stream.getReader();
  let used = 0, surrogate = '';
  const append = (bytes: Uint8Array) => {requireThat(bytes.byteLength <= length - used); output.set(bytes, used); used += bytes.byteLength;};
  try {
    for (;;) {
      const {done, value} = await reader.read(); if (done) break;
      if (typeof value === 'string') {
        requireThat(value.length <= length - used + 1);
        const joined = surrogate + value, last = joined.charCodeAt(joined.length - 1), high = last >= 0xd800 && last <= 0xdbff;
        surrogate = high ? joined.slice(-1) : '';
        append(encoder.encode(high ? joined.slice(0, -1) : joined));
        continue;
      }
      let bytes: Uint8Array;
      if (value instanceof ArrayBuffer) bytes = new Uint8Array(value);
      else {requireThat(ArrayBuffer.isView(value)); bytes = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);}
      if (bytes.byteLength === 0) continue;
      if (surrogate) {append(encoder.encode(surrogate)); surrogate = '';}
      append(bytes);
    }
    if (surrogate) append(encoder.encode(surrogate));
    return used===length?output:output.slice(0,used);
  } finally {await reader.cancel().catch(() => {});}
}
const matchesEtag = (value: string | null, expected: string) => value?.split(',').some(item => item.trim() === '*' || item.trim().replace(/^W\//u, '') === expected) ?? false;
function identityAllowed(value: string | null): boolean {
  const qualities = new Map<string, number>();
  for (const part of (value ?? '').toLowerCase().split(',')) {
    const [name, ...parameters] = part.trim().split(';'); if (!name) continue;
    let q = 1;
    for (const parameter of parameters) {const match = parameter.trim().match(/^q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/u); q = match ? Number(match[1]) : 0;}
    qualities.set(name, q);
  }
  return (qualities.get('identity') ?? (qualities.get('*') === 0 ? 0 : 1)) > 0;
}
function rangeOf(value: string | null, size: number): [number, number] | 'unsatisfiable' | undefined {
  const match = value?.match(/^bytes=(\d*)-(\d*)$/iu);
  if (!match || !match[1] && !match[2]) return; // Preserve existing full-body behavior for multipart/unknown ranges.
  if (!match[1]) {
    const suffix = Number(match[2]);
    return suffix > 0 ? [Math.max(0, size - suffix), size - 1] : 'unsatisfiable';
  }
  const start = Number(match[1]), end = match[2] ? Math.min(Number(match[2]),size-1) : size - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= size || end < start) return 'unsatisfiable';
  return [start, Math.min(end, size - 1)];
}
const failure = (status: number, extra: Record<string, string> = {}): RawLastMileResult => ({status, body: null,
  headers: {'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...extra}});

export function createRawLastMileKernel(value: unknown) {
  const bindings = readRawLastMileBindings(value),maximum=Math.max(...bindings.map(binding=>binding.bytes));
  return async (request: Request, origin: RawLastMileOrigin): Promise<RawLastMileResult | undefined> => {
    const url = new URL(request.url), method = request.method;
    if (url.protocol !== 'https:' || url.hostname !== RAW_LAST_MILE_HOST || url.port || url.username || url.password || url.pathname !== RAW_LAST_MILE_PATH) return;
    if (method !== 'GET' && method !== 'HEAD') return failure(405, {allow: 'GET, HEAD'});
    if(request.headers.get(RAW_LAST_MILE_HOP_HEADER)==='1')return failure(503); // A miswired application re-dispatch must stop, never recurse.
    // Native request/header objects may expire across awaits. Read only primitives before origin I/O.
    const inm = request.headers.get('if-none-match'), ims = request.headers.get('if-modified-since');
    const range = request.headers.get('range'), ifRange = request.headers.get('if-range');
    const encoding = request.headers.get('accept-encoding');
    if (!identityAllowed(encoding)) return failure(406, {vary: 'Accept-Encoding'});
    if (!origin || !['edgeone-zone-origin', 'cloudflare-route-origin'].includes(origin.kind) || typeof origin.get !== 'function') return failure(503);
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 10_000);
    let response: Response | undefined;
    try {
      response = await origin.get(RAW_LAST_MILE_URL, {method: 'GET', redirect: 'manual', credentials: 'omit', signal: controller.signal,
        headers: {[RAW_LAST_MILE_HOP_HEADER]:'1',accept: 'application/json', 'accept-encoding': 'identity', 'cache-control': 'no-cache'}});
      // No client cookies/auth, conditional or Range headers reach the origin GET; cold integrity always covers the complete body.
      const status = response.status, actualUrl = response.url, redirected = response.redirected;
      const type = response.headers.get('content-type')?.split(';', 1)[0]?.trim().toLowerCase();
      const coded = response.headers.get('content-encoding'), declared = response.headers.get('content-length'),originDate=response.headers.get('last-modified'),originEtag=response.headers.get('etag');
      requireThat(status === 200 && !redirected && (!actualUrl || actualUrl === RAW_LAST_MILE_URL)
        && type === 'application/json' && (!coded || coded === 'identity')
        && (declared===null || /^\d+$/u.test(declared) && bindings.some(binding=>Number(declared)===binding.bytes)) && response.body);
      const body = await readBoundedBody(response.body,declared===null?maximum:Number(declared)),digest=await sha256(body);
      requireThat(declared===null||body.length===Number(declared));
      const matches=bindings.filter(binding=>binding.bytes===body.length&&binding.sha256===digest);
      requireThat(matches.length>0);
      const binding=matches.length===1?matches[0]!:matches.find(binding=>binding.lastModified===originDate);
      requireThat(binding&&(!originDate||originDate===binding.lastModified)&&(!originEtag||originEtag.replace(/^W\//u,'')===binding.etag)); // Identical bodies with differing approved dates need exact origin metadata, never a version guess.
      const headers: Record<string, string> = {'content-type': 'application/json', 'content-disposition': 'attachment',
        'x-robots-tag': 'noindex', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=0, must-revalidate, no-transform',
        etag: binding.etag, 'last-modified': binding.lastModified, 'accept-ranges': 'bytes', vary: 'Accept-Encoding'};
      if (matchesEtag(inm, binding.etag) || !inm && ims && Date.parse(ims) >= Date.parse(binding.lastModified))
        return {status: 304, headers, body: null};
      const rangeAllowed = method === 'GET' && (!ifRange || ifRange === binding.etag || Date.parse(ifRange) >= Date.parse(binding.lastModified));
      const selected = rangeAllowed ? rangeOf(range, body.length) : undefined;
      if (selected === 'unsatisfiable') return {status: 416, headers: {...headers, 'content-range': 'bytes */' + body.length}, body: null};
      if (selected) {
        const [start, end] = selected;
        return {status: 206, headers: {...headers, 'content-range': `bytes ${start}-${end}/${body.length}`, 'content-length': String(end - start + 1)}, body: new Uint8Array(body.subarray(start, end + 1))};
      }
      // Both logical methods contain the ACTUAL complete representation. Only native HTTP egress suppresses HEAD bytes.
      return {status: 200, headers: {...headers, 'content-length': String(body.length)}, body};
    } catch {return failure(503);} finally {
      clearTimeout(timer); controller.abort();
      if (response?.body && !response.body.locked) await response.body.cancel().catch(() => {});
    }
  };
}
