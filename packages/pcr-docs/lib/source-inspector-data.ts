import {parseYaml} from '../../pcr-core/src/yaml-document.ts';
import type {Download} from './types.ts';
import type {InspectorSources} from './inspector-sources.ts';
import {parseRecordData, measureRecordDataPack, MAX_RESTORED_RECORD_DATA_BYTES, type RecordData} from './record-data.ts';

export function decodeInspectorSources(key: string, manifest: Uint8Array, structured: Uint8Array): RecordData {
  if (!key || !manifest.byteLength || !structured.byteLength || manifest.byteLength >= MAX_RESTORED_RECORD_DATA_BYTES - structured.byteLength)
    throw new TypeError('Invalid inspector source pair.');
  const decoder = new TextDecoder('utf-8', {fatal: true});
  const data = parseRecordData({manifest: parseYaml(decoder.decode(manifest)), structured: parseYaml(decoder.decode(structured))});
  if (measureRecordDataPack([[key, data.manifest, data.structured]]).bytes >= MAX_RESTORED_RECORD_DATA_BYTES)
    throw new TypeError('PCR record data restored byte limit exceeded.');
  return data;
}

async function readSource(file: Download, origin: string, signal?: AbortSignal): Promise<Uint8Array> {
  if (!Number.isSafeInteger(file.bytes) || file.bytes <= 0 || file.bytes >= MAX_RESTORED_RECORD_DATA_BYTES)
    throw new Error('Invalid inspector source length.');
  const url = new URL(file.url, origin);
  if (url.origin !== origin || url.pathname !== file.url || !url.pathname.startsWith('/generated/raw/'))
    throw new Error('Invalid inspector source URL.');
  const response = await fetch(url.href, {...(signal ? {signal} : {}), redirect: 'error', credentials: 'same-origin'});
  if (response.status !== 200 || response.url !== url.href || !response.body)
    throw new Error('Inspector source is unavailable.');
  const result = new Uint8Array(file.bytes);
  const reader = response.body.getReader();
  let offset = 0;
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      if (value.byteLength > result.length - offset) throw new Error('Inspector source exceeds declared length.');
      result.set(value, offset);
      offset += value.byteLength;
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  if (offset !== result.length) throw new Error('Truncated inspector source.');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', result));
  if ('sha256:' + Array.from(digest, b => b.toString(16).padStart(2, '0')).join('') !== file.sha256)
    throw new Error('Inspector source digest mismatch.');
  return result;
}

/** Fetch only after an inspector is opened, and publish the result only after both originals verify. */
export async function loadInspectorSources(key: string, sources: InspectorSources, origin: string, signal?: AbortSignal): Promise<RecordData> {
  const [manifest, structured] = await Promise.all([readSource(sources.manifest, origin, signal), readSource(sources.structured, origin, signal)]);
  return decodeInspectorSources(key, manifest, structured);
}
