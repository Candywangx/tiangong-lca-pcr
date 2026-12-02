import { spawnSync } from 'node:child_process';
import { unknownField as field } from '../../packages/pcr-core/src/types.ts';
import { inventoryRows } from './lint-rules.ts';
import type { PcrMarkdownProjection } from './markdown-projection.ts';
import { queryMaterials, readMaterial } from './shared-materials.ts';

export type FlowReader = (uuid: string) => unknown;
export function cliFlowReader(cli = process.env.TIANGONG_LCA_CLI ?? 'tiangong-lca'): FlowReader {
  return uuid => {
    const script = /\.(?:[cm]?js|ts)$/u.test(cli);
    const result = spawnSync(script ? process.execPath : cli,
      [...(script ? [cli] : []), 'flow', 'get', '--id', uuid, '--state-code', '100', '--json'],
      { encoding: 'utf8', timeout: 30_000, maxBuffer: 4 * 1024 * 1024, windowsHide: true });
    if (result.error || result.status !== 0) throw new Error(`PCR_UUID_READ_FAILED: ${uuid}`);
    try { return JSON.parse(result.stdout) as unknown; } catch { throw new Error(`PCR_UUID_READ_INVALID: ${uuid}`); }
  };
}
export function verifyFlowIdentities(en: PcrMarkdownProjection, zh: PcrMarkdownProjection, read: FlowReader): void {
  const flows = (p: PcrMarkdownProjection) => [...(p.referenceFlowDefinition ? [p.referenceFlowDefinition.product_flow] : p.referenceFlows),
    ...inventoryRows(p.processInventory).map(entry => entry.row)];
  const cache = new Map<string, { en: string; zh: string }>();
  for (const [language, projection] of [['en', en], ['zh', zh]] as const) {
    for (const row of flows(projection)) {
      if (!row.uuid) continue;
      const uuid = row.uuid.toLowerCase();
      let names = cache.get(uuid);
      if (!names) {
        const response = read(uuid);
        const info = field(field(field(field(response, 'flow'), 'flowDataSet'), 'flowInformation'), 'dataSetInformation');
        if (field(response, 'ok') === false || field(response, 'valid') === false || field(response, 'state_code') !== 100 ||
          String(field(info, 'common:UUID') ?? '').toLowerCase() !== uuid) throw new Error(`PCR_UUID_IDENTITY_INVALID: ${uuid}`);
        const raw = field(field(info, 'name'), 'baseName');
        const translations = new Map((Array.isArray(raw) ? raw : [raw]).map(item => [field(item, '@xml:lang'), field(item, '#text')]));
        const english = translations.get('en') ?? translations.get('en-US');
        const chinese = translations.get('zh') ?? translations.get('zh-CN') ?? '';
        if (typeof english !== 'string' || !english.trim() || typeof chinese !== 'string') throw new Error(`PCR_UUID_NAME_UNAVAILABLE: ${uuid}`);
        names = { en: english, zh: chinese || english }; cache.set(uuid, names);
      }
      if (row.name !== names[language]) throw new Error(`PCR_UUID_NAME_MISMATCH: ${uuid} ${language}`);
    }
  }
}
export function verifyMaterials(projection: PcrMarkdownProjection, root: string): void {
  for (const source of projection.dataSources) {
    // Tiangong rows are identity evidence only and are excluded by the existing source contract.
    const urls = source.reference.match(/https?:\/\/[^\s<>"\])]+/gu) ?? [];
    const doi = source.reference.match(/10\.\d{4,9}\/[^\s<>"\])]+/u)?.[0];
    let matched = false;
    for (const request of [...(doi ? [{ doi }] : []), ...urls.map(url => ({ url }))]) {
      let offset: number | null = 0;
      while (offset !== null && !matched) {
        const candidates = queryMaterials({ root, request, limit: 20, offset });
        for (const candidate of candidates.candidates) {
          if (!('source' in candidate)) continue;
          const url = 'url' in request ? new URL(request.url) : null;
          if (url) url.hash = '';
          const identity = 'doi' in request ? candidate.source.doi === request.doi.toLowerCase() : candidate.source.url === url?.href;
          if (identity && readMaterial({ root, id: candidate.id }).reuse_original) matched = true;
        }
        offset = candidates.next_offset;
      }
    }
    if (!matched) throw new Error(`PCR_MATERIAL_UNREGISTERED: ${source.id}; cite an exact registered DOI/public URL with verified original bytes`);
  }
}
