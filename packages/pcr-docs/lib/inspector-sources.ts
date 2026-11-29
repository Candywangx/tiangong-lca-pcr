import type {Download, PcrRecord} from './types.ts';
import {MAX_RESTORED_RECORD_DATA_BYTES} from './record-data.ts';

export interface InspectorSources {
  manifest: Download;
  structured: Download;
}

/** Match only the physical downloads belonging to this exact current or historical record. */
export function inspectorSources(record: Pick<PcrRecord, 'sourcePath' | 'downloads'>): InspectorSources | undefined {
  const directory = '/generated/raw/' + record.sourcePath + '/';
  if (!record.sourcePath || /[%?#\\]/u.test(directory)
      || record.sourcePath.split('/').some(part => !part || part === '.' || part === '..')) return;
  const manifests = record.downloads.filter(file => file.name === 'manifest.yaml' || file.name === 'manifest.snapshot.yaml');
  const structures = record.downloads.filter(file => file.name === 'structured.yaml');
  const manifestName = /\/releases\/[^/]+$/u.test(record.sourcePath) ? 'manifest.snapshot.yaml' : 'manifest.yaml';
  if (manifests.length !== 1 || manifests[0]!.name !== manifestName || structures.length !== 1) return;
  const manifest = manifests[0]!, structured = structures[0]!;
  for (const file of [manifest, structured]) {
    if (file.url !== directory + file.name || !/^sha256:[a-f0-9]{64}$/u.test(file.sha256)
        || !Number.isSafeInteger(file.bytes) || file.bytes <= 0 || file.bytes >= MAX_RESTORED_RECORD_DATA_BYTES) return;
  }
  if (manifest.bytes >= MAX_RESTORED_RECORD_DATA_BYTES - structured.bytes) return;
  return {manifest, structured};
}

export function boundInspectorSources(record: PcrRecord): InspectorSources | undefined {
  if (record.inspectorTransport !== 'source-yaml-v1') return;
  const sources = inspectorSources(record);
  if (!sources || record.dataKey !== record.dataPath || record.dataUrl !== sources.manifest.url)
    throw new Error('Unbound inspector originals for ' + record.id);
  return sources;
}
