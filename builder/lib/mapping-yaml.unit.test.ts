import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test, { type TestContext } from 'node:test';
import { parseYaml, renderYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { unknownField } from '../../packages/pcr-core/src/types.ts';
import { insertAcceptedMappingEdges } from './mapping-yaml.ts';

const header = 'schema_version: 2\nclassification_system: "CPC"\nclassification_version: "3.0"\nstatus: "current"\nmappings:\n';
function edge(code: string) {
  return { code, label: 'Quoted "source": 中文', pcr_id: `pcr.fixture.product-${code}`, mapping_type: 'narrower', confidence: 'reviewed',
    acceptance: { status: 'accepted', decided_by: 'controller', decided_at_utc: '2026-12-02T00:00:00.000Z', decision_ref: 'docs/adr/fixture.md' } };
}
function block(code: string) { return renderYaml({ mappings: [edge(code)] }).slice('mappings:\n'.length); }
function codes(source: string) {
  const entries = unknownField(parseYaml(source), 'mappings'); assert.ok(Array.isArray(entries));
  return entries.map(entry => String(unknownField(entry, 'code')));
}
function assertOnlyAddedLines(t: TestContext, before: string, after: string, count: number) {
  const dir = mkdtempSync(path.join(tmpdir(), 'mapping-diff-')); t.after(() => rmSync(dir, { recursive: true, force: true }));
  writeFileSync(path.join(dir, 'before.yaml'), before); writeFileSync(path.join(dir, 'after.yaml'), after);
  const diff = spawnSync('git', ['diff', '--no-index', '--numstat', '--', 'before.yaml', 'after.yaml'], { cwd: dir, encoding: 'utf8' });
  assert.equal(diff.status, 1, diff.stderr); assert.match(diff.stdout, new RegExp(`^${count}\\t0\\t`));
}

test('inserts double-quoted accepted edges in code order without changing existing lines or comments', t => {
  const first = block('01000').replace('decided_by: "controller"', "decided_by: 'original reviewer' # retained");
  const last = block('03000');
  const source = '# original header\n' + header + first + '\n  # belongs to 03000\n' + last + '# original footer\n...\n';
  const result = insertAcceptedMappingEdges(source, [edge('04000'), edge('02000'), edge('00000')]);
  assert.deepEqual(codes(result), ['00000', '01000', '02000', '03000', '04000']);
  assert.ok(result.includes(first)); assert.ok(result.includes('\n  # belongs to 03000\n' + last));
  assert.ok(result.startsWith('# original header\n' + header)); assert.ok(result.endsWith('# original footer\n...\n'));
  for (const code of ['00000', '02000', '04000']) assert.ok(result.includes(block(code)));
  assertOnlyAddedLines(t, source, result, 30);
});

test('real CPC mapping preserves every old entry and historical order with only twenty added lines', t => {
  const file = path.resolve('classifications/mappings/cpc-3.0-to-pcr.yaml');
  const bytes = readFileSync(file), source = bytes.toString('utf8'), existing = codes(source);
  // Keep the regression usable after these real CPCs are eventually accepted in the library.
  const available = ['72111', '72112', ...Array.from({ length: 1000 }, (_, i) => String(i).padStart(5, '0'))]
    .filter(code => !existing.includes(code)).slice(0, 2);
  assert.equal(available.length, 2);
  const result = insertAcceptedMappingEdges(source, available.toReversed().map(edge));
  assert.deepEqual(codes(result).filter(code => !available.includes(code)), existing);
  assert.deepEqual(codes(result).filter(code => available.includes(code)), [...available].sort());
  // Exact byte preservation, including mixed historical quote styles and blank lines.
  let retained = result;
  for (const code of available) { assert.ok(retained.includes(block(code))); retained = retained.replace(block(code), ''); }
  assert.deepEqual(Buffer.from(retained), bytes);
  assertOnlyAddedLines(t, source, result, 20);
  assert.deepEqual(readFileSync(file), bytes);
});

test('keeps CRLF and end markers, supports empty mappings, and leaves no-op bytes untouched', () => {
  const source = (header + block('01000') + '# footer\n...\n').replaceAll('\n', '\r\n');
  const result = insertAcceptedMappingEdges(source, [edge('02000')]);
  assert.equal(result.replace(block('02000').replaceAll('\n', '\r\n'), ''), source);
  assert.equal(insertAcceptedMappingEdges(source, []), source);
  for (const ending of ['\n', '', ' # empty list comment\n...\n']) {
    const empty = header.trimEnd() + ' []' + ending;
    const filled = insertAcceptedMappingEdges(empty, [edge('02000'), edge('01000')]);
    assert.deepEqual(codes(filled), ['01000', '02000']); assert.doesNotMatch(filled, /[ \t]+\n/u);
    if (ending.includes('#')) assert.ok(filled.includes('# empty list comment'));
  }
  const noNewline = (header + block('01000')).trimEnd();
  assert.deepEqual(codes(insertAcceptedMappingEdges(noNewline, [edge('02000')])), ['01000', '02000']);
});

test('rejects duplicate/conflicting codes, unaccepted edges and unsupported layouts without normalization', () => {
  const source = header + block('01000');
  assert.throws(() => insertAcceptedMappingEdges(source, [edge('01000')]), /DUPLICATE_CODE/);
  assert.throws(() => insertAcceptedMappingEdges(source, [edge('02000'), edge('02000')]), /DUPLICATE_CODE/);
  assert.throws(() => insertAcceptedMappingEdges(source, [{ ...edge('02000'), acceptance: { status: 'manual_review' } }]));
  const flow = header.trimEnd() + ' ' + JSON.stringify([edge('01000')]) + '\n';
  assert.throws(() => insertAcceptedMappingEdges(flow, [edge('02000')]), /BLOCK_SEQUENCE_REQUIRED/);
});
