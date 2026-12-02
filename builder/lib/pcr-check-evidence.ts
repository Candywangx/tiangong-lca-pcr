import { spawnSync } from 'node:child_process';
import { unknownField as field } from '../../packages/pcr-core/src/types.ts';
import { inventoryRows } from './lint-rules.ts';
import type { PcrMarkdownProjection } from './markdown-projection.ts';
import { queryMaterials, readMaterial } from './shared-materials.ts';

export type FlowReader = (uuid: string) => unknown;
export type FlowCommandRunner = (command: string, args: readonly string[]) => {
  status: number | null; stdout: string; stderr: string; error?: Error;
};
class FlowCliError extends Error {
  readonly code: string;
  constructor(code: string, uuid: string, message: string) {
    super(`PCR_UUID_CLI_ERROR [${code}]: ${uuid}; ${message}`); this.code = code;
  }
}
function cliError(response: unknown, uuid: string): FlowCliError | undefined {
  const error = field(response, 'error'), code = field(error, 'code');
  if (typeof code === 'string') return new FlowCliError(code, uuid, String(field(error, 'message') ?? 'CLI operation failed'));
  if (error || field(response, 'status') === 'failed') return new FlowCliError('CLI_OPERATION_FAILED', uuid, String(field(response, 'outcome') ?? 'CLI operation failed'));
  return undefined;
}
const runFlowCommand: FlowCommandRunner = (command, args) => spawnSync(command, args,
  { encoding: 'utf8', timeout: 30_000, maxBuffer: 4 * 1024 * 1024, windowsHide: true });

/** UUID-only PCRs resolve the latest visible published version, then read that exact version. */
export function cliFlowReader(cli = process.env.TIANGONG_LCA_CLI ?? 'tiangong-lca', run: FlowCommandRunner = runFlowCommand): FlowReader {
  let legacy = false;
  return uuid => {
    const script = /\.(?:[cm]?js|ts)$/u.test(cli);
    const request = (args: string[]): unknown => {
      const result = run(script ? process.execPath : cli, [...(script ? [cli] : []), ...args, '--json']);
      if (result.error) throw new Error(`PCR_UUID_READ_FAILED: ${uuid}; ${result.error.message}`);
      let response: unknown;
      for (const output of [result.stdout, result.stderr]) {
        try { response = JSON.parse(output) as unknown; } catch { continue; }
        const error = cliError(response, uuid); if (error) throw error;
        if (result.status === 0) return response;
      }
      throw new Error(`${result.status === 0 ? 'PCR_UUID_READ_INVALID' : 'PCR_UUID_READ_FAILED'}: ${uuid}; CLI exit ${result.status}`);
    };
    const oldGet = () => request(['flow', 'get', '--id', uuid, '--state-code', '100']);
    if (legacy) return oldGet();
    try {
      let version: string | undefined, cursor: string | undefined;
      const seen = new Set<string>();
      do {
        const page = request(['dataset', 'flow', 'versions', '--id', uuid, '--limit', '100', ...(cursor ? ['--cursor', cursor] : [])]);
        const items = field(field(page, 'data'), 'items'), completeness = field(page, 'completeness');
        if (field(page, 'schemaVersion') !== 1 || field(page, 'operation') !== 'dataset flow versions' || field(page, 'status') !== 'completed' || !Array.isArray(items) ||
          field(completeness, 'truncated') !== false) throw new Error(`PCR_UUID_VERSIONS_INVALID: ${uuid}`);
        for (const item of items) {
          const candidate = field(item, 'version');
          if (field(item, 'type') !== 'flow' || field(item, 'id') !== uuid || typeof candidate !== 'string' || !/^\d{2}\.\d{2}\.\d{3}$/u.test(candidate))
            throw new Error(`PCR_UUID_VERSIONS_INVALID: ${uuid}`);
          if (field(item, 'stateCode') === 100 && (!version || candidate > version)) version = candidate;
        }
        const next = field(completeness, 'nextCursor');
        if (field(completeness, 'hasMore') === false && next === null) break;
        if (field(completeness, 'hasMore') !== true || typeof next !== 'string' || !next || seen.has(next) || seen.size >= 100)
          throw new Error(`PCR_UUID_VERSIONS_INCOMPLETE: ${uuid}`);
        seen.add(next); cursor = next;
      } while (cursor);
      if (!version) throw new Error(`PCR_UUID_PUBLISHED_VERSION_UNAVAILABLE: ${uuid}`);
      const response = request(['dataset', 'flow', 'get', '--id', uuid, '--version', version]);
      if (field(field(field(response, 'data'), 'subject'), 'version') !== version) throw new Error(`PCR_UUID_VERSION_MISMATCH: ${uuid}`);
      return response;
    } catch (error) {
      if (!(error instanceof FlowCliError) || !['UNKNOWN_COMMAND', 'CAPABILITY_UNSUPPORTED'].includes(error.code)) throw error;
      legacy = true; return oldGet();
    }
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
        const error = cliError(response, uuid); if (error) throw error;
        const modern = field(response, 'schemaVersion') !== undefined;
        const data = field(response, 'data'), subject = field(data, 'subject');
        // The dataset CLI maps the database state_code to subject.stateCode; content is the original flow document.
        const flow = modern ? field(data, 'content') : field(response, 'flow');
        const state = modern ? field(subject, 'stateCode') : field(response, 'state_code');
        const info = field(field(field(flow, 'flowDataSet'), 'flowInformation'), 'dataSetInformation');
        if ((modern && (field(response, 'schemaVersion') !== 1 || field(response, 'status') !== 'completed' ||
          field(response, 'operation') !== 'dataset flow get' || field(subject, 'type') !== 'flow' || field(subject, 'id') !== uuid)) ||
          field(response, 'ok') === false || field(response, 'valid') === false || state !== 100 ||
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
