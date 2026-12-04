import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { parsePcrMarkdownToStructured } from './markdown-projection.ts';
import { validateStrictAuthoring } from './lint-rules.ts';
import { parseYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { pcrBinding, verifyMachineReceipt, verifyTaskMachineReceipt, writeMachineReceipt, type MachineReceipt } from './pcr-check-receipt.ts';
import { verifyFlowIdentities, verifyMaterials, cliFlowReader } from './pcr-check-evidence.ts';
import { registerMaterial } from './shared-materials.ts';
const fixture = new URL('../fixtures/measurement-44125/', import.meta.url);
function inputs() {
  return { en: parsePcrMarkdownToStructured(readFileSync(new URL('pcr.en-US.md', fixture), 'utf8')),
    zh: parsePcrMarkdownToStructured(readFileSync(new URL('pcr.zh-CN.md', fixture), 'utf8')),
    manifest: parseYaml(readFileSync(new URL('manifest.yaml', fixture), 'utf8')) };
}
test('strict deltas catch reference drift, invented ranges, untranslated prose and unresolved accounting', () => {
  const { en, zh, manifest } = inputs();
  assert.ok(en.referenceFlowDefinition && zh.referenceFlowDefinition);
  zh.referenceFlowDefinition.product_flow.uuid = 'wrong';
  const row = en.processInventory[0]!.inputs.product[0]!;
  row.amount.ranges = [{ lower: '2', upper: '1', role: 'x', unit: 'kg', basis: '', basis_kind: '', evidence_kind: 'reasoned_estimate', source_ids: ['invented'] }];
  row.uuid = 'now-resolved';
  const chinese = zh.processInventory[0]!.inputs.product[0]!; chinese.description = 'Untranslated inventory prose';
  const errors: string[] = []; validateStrictAuthoring(en, zh, manifest, errors, []);
  for (const code of ['REFERENCE_PRODUCT_ALIGNMENT_MISMATCH', 'MANIFEST_UNRESOLVED_MISMATCH', 'RANGE_BOUNDS_INVALID', 'REASONED_ESTIMATE_MISREPRESENTED', 'ZH_INVENTORY_TEXT_NOT_LOCALIZED']) assert.ok(errors.some(error => error.startsWith(code)), code);
  row.amount.ranges[0]!.evidence_kind = 'external_source'; row.amount.ranges[0]!.upper = '3';
  const next: string[] = []; validateStrictAuthoring(en, zh, manifest, next, []); assert.ok(next.some(error => error.startsWith('RANGE_SOURCE_UNTRACEABLE')));
  en.processInventory = Array.from({ length: 260 }, () => en.processInventory[0]!);
  const warnings: string[] = []; validateStrictAuthoring(en, zh, manifest, next, warnings);
  assert.ok(next.some(error => error.startsWith('INVENTORY_ROW_LIMIT_EXCEEDED'))); assert.ok(warnings.length);
});
test('machine receipts bind exact bytes and refuse overwriting evidence', t => {
  const root = mkdtempSync(path.join(tmpdir(), 'check-binding-')); t.after(() => rmSync(root, { recursive: true, force: true }));
  const pcr = 'library/pcrs/test/group/product'; mkdirSync(path.join(root, pcr), { recursive: true }); cpSync(fixture, path.join(root, pcr), { recursive: true });
  const binding = pcrBinding(root, pcr);
  const receipt: MachineReceipt = { schema_version: 1, kind: 'pcr-machine-check', ...binding, options: { strict: true, verify_uuids: true, check_materials: true } };
  verifyMachineReceipt(receipt, binding, true);
  for (const action of ['create_new', 'promote_legacy', 'map_existing'] as const) {
    verifyTaskMachineReceipt(receipt, binding, action);
    assert.throws(() => verifyTaskMachineReceipt({ ...receipt, options: { ...receipt.options, strict: false } }, binding, action), /STRICT_RECEIPT_REQUIRED/);
    for (const missing of ['verify_uuids', 'check_materials'] as const) {
      const reduced = { ...receipt, options: { ...receipt.options, [missing]: false } };
      if (action === 'map_existing') verifyTaskMachineReceipt(reduced, binding, action);
      else assert.throws(() => verifyTaskMachineReceipt(reduced, binding, action), /PCR_EXTERNAL_EVIDENCE_CHECKS_REQUIRED/);
    }
  }
  const file = path.join(root, 'receipt.json'); writeMachineReceipt(file, receipt); assert.throws(() => writeMachineReceipt(file, receipt), /EEXIST/);
  writeFileSync(path.join(root, pcr, 'pcr.zh-CN.md'), 'changed one byte');
  assert.throws(() => verifyMachineReceipt(receipt, pcrBinding(root, pcr)), /STALE/);
  assert.throws(() => verifyMachineReceipt({ ...receipt, options: { ...receipt.options, strict: false } }, binding, true), /STRICT/);
});
test('UUID verification reads each identity once and rejects unpublished, substituted and misnamed flows', () => {
  const { en, zh } = inputs(); en.processInventory = []; zh.processInventory = [];
  assert.ok(en.referenceFlowDefinition && zh.referenceFlowDefinition);
  const uuid = '12345678-1234-4234-8234-123456789abc';
  en.referenceFlowDefinition.product_flow = { uuid, name: 'Milk' }; zh.referenceFlowDefinition.product_flow = { uuid, name: '牛奶' };
  const response = { state_code: 100, flow: { flowDataSet: { flowInformation: { dataSetInformation: { 'common:UUID': uuid, name: { baseName: [{ '@xml:lang': 'en', '#text': 'Milk' }, { '@xml:lang': 'zh', '#text': '牛奶' }] } } } } } };
  let calls = 0; verifyFlowIdentities(en, zh, () => { calls++; return response; }); assert.equal(calls, 1);
  assert.throws(() => verifyFlowIdentities(en, zh, () => ({ ...response, state_code: 20 })), /IDENTITY/);
  response.flow.flowDataSet.flowInformation.dataSetInformation['common:UUID'] = 'different';
  assert.throws(() => verifyFlowIdentities(en, zh, () => response), /IDENTITY/);
  response.flow.flowDataSet.flowInformation.dataSetInformation['common:UUID'] = uuid;
  zh.referenceFlowDefinition.product_flow.name = '奶粉'; assert.throws(() => verifyFlowIdentities(en, zh, () => response), /NAME_MISMATCH/);
  assert.throws(() => cliFlowReader('/absent/tiangong-lca')(uuid), /READ_FAILED/);
});
test('materials checks demand exact registered source identity and intact original bytes', t => {
  const root = mkdtempSync(path.join(tmpdir(), 'check-material-')); t.after(() => rmSync(root, { recursive: true, force: true }));
  const { en } = inputs(); en.dataSources = [{ id: 'study', type: 'study', reference: 'https://example.org/study', used_for: 'boundary' }];
  assert.throws(() => verifyMaterials(en, root), /UNREGISTERED/);
  registerMaterial({ root, input: { source: { title: 'Study', version: '1', url: 'https://example.org/study' }, tags: [], fragments: [] } });
  assert.throws(() => verifyMaterials(en, root), /UNREGISTERED/, 'metadata alone is not original literature');
  const original = path.join(root, 'original.txt'); writeFileSync(original, 'Published original evidence');
  const registered = registerMaterial({ root, input: { source: { title: 'Study', version: '1', url: 'https://example.org/study' },
    original: { path: original, media_type: 'text/plain', acquired_at: '2026-12-02T00:00:00Z' } } });
  verifyMaterials(en, root);
  writeFileSync(registered.record.original!.path, 'corrupted original');
  assert.throws(() => verifyMaterials(en, root), /UNREGISTERED/);
});
