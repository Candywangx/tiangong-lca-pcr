import { createHash } from 'node:crypto';
import { buildCoverageIndex } from '../scripts/build-catalog.ts';
import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { materialFixture, syncProjection } from '../lib/fixtures/checked-pcr.ts';
import { parseYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { unknownField } from '../../packages/pcr-core/src/types.ts';
import { checkPcr } from '../lib/pcr-check.ts';
import { pcrBinding } from '../lib/pcr-check-receipt.ts';
import { FACTUAL_DIMENSIONS } from '../lib/factual-review.ts';
import { runBatch, batchStatus } from './commands.ts';
import { git } from './git.ts';
import { readLedger, saveLedger } from './store.ts';
function put(root: string, file: string, content: string) { mkdirSync(path.dirname(path.join(root, file)), { recursive: true }); writeFileSync(path.join(root, file), content); }
function commit(root: string) { git(root, 'add', '.'); git(root, 'commit', '-qm', 'fixture'); }
function setup(t: TestContext) {
  const f = materialFixture(t);
  const pcr = path.relative(f.root, f.pcrDir);
  put(f.root, '.gitignore', 'state/\n');
  put(f.root, 'package.json', JSON.stringify({ scripts: { 'aliases:build': 'node -e "process.exit(0)"', 'catalog:build': 'node -e "process.exit(0)"', validate: 'node -e "process.exit(0)"' } }));
  put(f.root, 'classifications/mappings/cpc-3.0-to-pcr.yaml', 'schema_version: 2\nclassification_system: CPC\nclassification_version: "3.0"\nstatus: current\nmappings: []\n');
  const leaves = { classification_system: 'CPC', classification_version: '3.0', leaves: [{ code: '44125', title: 'Balers', path_codes: ['4', '44', '441', '4412', '44125'], path_titles: ['Machines', 'Special', 'Farm', 'Harvest', 'Balers'] }] };
  const leafBytes = JSON.stringify(leaves);
  put(f.root, 'classifications/systems/cpc/3.0/normalized/leaves.json', leafBytes);
  const mapBytes = readFileSync(path.join(f.root, 'classifications/mappings/cpc-3.0-to-pcr.yaml'), 'utf8');
  const digest = (value: string) => 'sha256:' + createHash('sha256').update(value).digest('hex');
  const coverage = buildCoverageIndex({ leavesDocument: leaves, mappingDocument: parseYaml(mapBytes), manifests: [], sourceHashes: { normalizedLeaves: digest(leafBytes), mapping: digest(mapBytes) } });
  put(f.root, 'classifications/indexes/cpc-3.0-coverage.json', JSON.stringify(coverage.index));
  git(f.root, 'init', '-q'); git(f.root, 'config', 'user.name', 'Batch fixture'); git(f.root, 'config', 'user.email', 'fixture@example.invalid'); commit(f.root);
  const manifest = path.join(f.root, 'state/wave.json');
  const pcrId = unknownField(parseYaml(readFileSync(path.join(f.pcrDir, 'manifest.yaml'), 'utf8')), 'id');
  put(f.root, 'state/wave.json', JSON.stringify({ schema_version: 1, batch_id: 'test-wave', classification_system: 'cpc', classification_version: '3.0',
    approved_by: 'controller', approved_at_utc: '2026-12-02T00:00:00.000Z', decision: 'Reviewed semantic baler family', tasks: [{ task_id: 'baler', pcr_path: pcr, pcr_id: pcrId,
      cpc_codes: ['44125'], action: 'promote_legacy', mapping_type: 'narrower', rationale: 'Complete balers only', reuse_search: 'Existing retained baler identity found' }] }));
  const options = { root: f.root, ledger: path.join(f.root, 'state/ledger.json'), manifest, slots: 1 };
  return { ...f, pcr, options };
}
function authored(t: TestContext) {
  const f = setup(t); runBatch('init', f.options);
  const assigned = runBatch('assign', { ...f.options, task: 'baler', slot: 'author-1', author: 'writer' });
  const author = assigned.slots['author-1']!;
  const file = path.join(author, f.pcr, 'pcr.en-US.md'); writeFileSync(file, readFileSync(file, 'utf8') + '\n'); syncProjection(path.dirname(file)); commit(author);
  return { ...f, author };
}
function stamps(f: ReturnType<typeof authored>) {
  const machine = path.join(f.root, 'state/machine.json'), factual = path.join(f.root, 'state/factual.json');
  checkPcr({ root: f.author, pcr: f.pcr, strict: true, receiptOut: machine });
  writeFileSync(factual, JSON.stringify({ ...pcrBinding(f.author, f.pcr), schema_version: 1, kind: 'pcr-factual-review', author_id: 'writer', reviewer_id: 'peer', conclusion: 'pass',
    dimensions: FACTUAL_DIMENSIONS.map(id => ({ id, conclusion: 'pass', finding: 'Fixture reviewed scope', evidence: [{ pcr_pointer: 'measurement', source_ref: 'original', locator: 'page 4', observation: 'Same measured net mass basis' }] })) }));
  return { ...f.options, task: 'baler', machine, factual };
}
test('clean slot assignment, missing dual stamps, independent verify and serial real Git integration', t => {
  const f = authored(t), options = stamps(f);
  assert.throws(() => runBatch('integrate', { ...f.options, task: 'baler' }), /DUAL_STAMPS/);
  assert.throws(() => runBatch('verify', { ...options, factual: '/missing/review.json' }), /ENOENT/);
  assert.equal(readLedger(options.ledger).tasks[0]!.state, 'check_passed');
  assert.throws(() => runBatch('integrate', { ...f.options, task: 'baler' }), /DUAL_STAMPS/);
  const verified = runBatch('verify', options); assert.equal(verified.tasks[0]!.state, 'factual_passed');
  assert.match(batchStatus(verified, options.ledger), /batch:integrate -- --task baler/);
  const integrated = runBatch('integrate', { ...f.options, task: 'baler' });
  assert.equal(integrated.tasks[0]!.state, 'integrated'); assert.equal(git(integrated.integration_worktree, 'status', '--porcelain'), '');
  assert.equal(git(f.root, 'status', '--porcelain'), ''); assert.notEqual(git(f.root, 'rev-parse', 'HEAD'), integrated.baseline);
  assert.match(readFileSync(path.join(integrated.integration_worktree, 'classifications/mappings/cpc-3.0-to-pcr.yaml'), 'utf8'), /accepted/);
  assert.throws(() => runBatch('integrate', options), /DUAL_STAMPS/);
});
test('rejects dirty baseline, scope escape, same-author review and changed fingerprints', t => {
  const dirty = setup(t); put(dirty.root, 'unexpected', 'dirty'); assert.throws(() => runBatch('init', dirty.options), /DIRTY/);
  const f = authored(t), options = stamps(f);
  const review = JSON.parse(readFileSync(options.factual, 'utf8')) as Record<string, unknown>;
  writeFileSync(options.factual, JSON.stringify({ ...review, reviewer_id: 'writer' }));
  assert.throws(() => runBatch('verify', options), /INDEPENDENT/);
  writeFileSync(options.factual, JSON.stringify(review)); runBatch('verify', options);
  put(f.author, `${f.pcr}/pcr.zh-CN.md`, readFileSync(path.join(f.author, f.pcr, 'pcr.zh-CN.md'), 'utf8') + '\n');
  assert.match(batchStatus(readLedger(options.ledger), options.ledger), /STALE/);
  assert.throws(() => runBatch('verify', options), /DIRTY/); assert.equal(readLedger(options.ledger).tasks[0]!.state, 'authoring');
  commit(f.author); assert.throws(() => runBatch('verify', options), /STALE/);
  put(f.author, 'scope-escape.txt', 'outside four files'); commit(f.author); assert.throws(() => runBatch('verify', options), /SCOPE/);
});
test('hold records a blocker and cannot be integrated or reset by assign', t => {
  const f = authored(t);
  const held = runBatch('hold', { ...f.options, task: 'baler', reason: 'Narrower boundary evidence unresolved' });
  assert.equal(held.tasks[0]!.state, 'manual_review'); assert.match(batchStatus(held, f.options.ledger), /boundary evidence unresolved/);
  assert.throws(() => runBatch('assign', { ...f.options, task: 'baler', slot: 'author-1', author: 'writer' }), /NOT_QUEUED/);
  assert.throws(() => runBatch('integrate', { ...f.options, task: 'baler' }), /DUAL_STAMPS/);
});
test('ledger lock fails closed and crash after qualified commit reconciles exact tree', t => {
  const f = authored(t), options = stamps(f); runBatch('verify', options);
  writeFileSync(`${options.ledger}.lock`, 'other writer');
  assert.throws(() => runBatch('hold', { ...options, reason: 'hold' }), /EEXIST/);
  // Remove only this test's simulated lock.
  execFileSync(process.execPath, ['-e', 'require("node:fs").unlinkSync(process.argv[1])', `${options.ledger}.lock`]);
  const before = readLedger(options.ledger);
  const done = runBatch('integrate', options);
  before.pending = { task_id: 'baler', base: before.baseline, tree: git(done.integration_worktree, 'rev-parse', 'HEAD^{tree}'), checks: ['aliases:build', 'catalog:build', 'validate'] };
  saveLedger(options.ledger, before);
  const recovered = runBatch('integrate', options); assert.equal(recovered.baseline, done.baseline); assert.equal(recovered.tasks[0]!.state, 'integrated');
});
test('integration rechecks the author tree and revokes both stamps after an edit', t => {
  const f = authored(t), options = stamps(f); const verified = runBatch('verify', options);
  const baseline = git(verified.integration_worktree, 'rev-parse', 'HEAD');
  put(f.author, `${f.pcr}/pcr.zh-CN.md`, 'changed');
  assert.throws(() => runBatch('integrate', options), /DIRTY/);
  assert.equal(readLedger(options.ledger).tasks[0]!.state, 'authoring');
  assert.equal(git(verified.integration_worktree, 'rev-parse', 'HEAD'), baseline);
  assert.equal(git(verified.integration_worktree, 'status', '--porcelain'), '');
});
test('failed validation retains integration changes and never records an integration commit', t => {
  const f = setup(t);
  put(f.root, 'package.json', JSON.stringify({ scripts: { 'aliases:build': 'node -e "process.exit(0)"', 'catalog:build': 'node -e "process.exit(0)"', validate: 'node -e "process.exit(7)"' } })); commit(f.root);
  runBatch('init', f.options); const assigned = runBatch('assign', { ...f.options, task: 'baler', slot: 'author-1', author: 'writer' });
  const author = assigned.slots['author-1']!;
  const file = path.join(author, f.pcr, 'pcr.en-US.md'); writeFileSync(file, readFileSync(file, 'utf8') + '\n'); syncProjection(path.dirname(file)); commit(author);
  const options = stamps({ ...f, author }); runBatch('verify', options);
  assert.throws(() => runBatch('integrate', options), /QUALIFICATION_FAILED/);
  const failed = readLedger(options.ledger); assert.equal(failed.tasks[0]!.integration_commit, undefined);
  assert.match(failed.tasks[0]!.reason, /validate/); assert.ok(git(failed.integration_worktree, 'status', '--porcelain'));
  assert.equal(git(f.root, 'status', '--porcelain'), '');
});
