import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { integrateTask, orderedIntegrationTasks } from './batch-integrator.ts';
import { selectIntegrationTasks, validateIntegrationSelection } from '../batch/commands.ts';
import { assertBuilderContract } from './schema-contracts.ts';
import { git } from '../batch/git.ts';
import type { BatchLedger, BatchManifest, BatchTask } from '../batch/types.ts';
const task: BatchTask = { task_id: 'example', pcr_path: 'library/pcrs/test/group/product', pcr_id: 'test', cpc_codes: ['01111'], action: 'create_new', mapping_type: 'narrower', rationale: 'semantic scope', reuse_search: 'searched existing methods', state: 'queued', reason: '' };
const manifest: BatchManifest = { schema_version: 1, batch_id: 'test', classification_system: 'cpc', classification_version: '3.0', approved_by: 'controller', approved_at_utc: '2026-12-02T00:00:00.000Z', decision: 'Reviewed', tasks: [task] };
test('standalone integrator refuses main, dirty branches, moved baseline and missing stamps before writing', t => {
  const root = mkdtempSync(path.join(tmpdir(), 'batch-integrator-')); t.after(() => rmSync(root, { recursive: true, force: true }));
  git(root, 'init', '-q', '-b', 'main'); git(root, 'config', 'user.name', 'Fixture'); git(root, 'config', 'user.email', 'fixture@example.invalid');
  writeFileSync(path.join(root, 'tracked'), 'original'); git(root, 'add', '.'); git(root, 'commit', '-qm', 'baseline');
  const baseline = git(root, 'rev-parse', 'HEAD');
  const options = { root, task, manifest, baseline, onQualified: () => { assert.fail('must not qualify'); } };
  assert.throws(() => integrateTask(options), /BRANCH_REQUIRED/);
  git(root, 'switch', '-qc', 'codex/integration');
  assert.throws(() => integrateTask({ ...options, baseline: 'a'.repeat(40) }), /BASELINE_MOVED/);
  assert.throws(() => integrateTask(options), /DUAL_STAMPS/);
  writeFileSync(path.join(root, 'tracked'), 'dirty'); assert.throws(() => integrateTask(options), /DIRTY/);
  assert.equal(git(root, 'rev-parse', 'HEAD'), baseline);
});

function wave() {
  const tasks: BatchTask[] = [1, 2, 3].map(i => ({ ...task, task_id: `task-${i}`, pcr_path: `library/pcrs/test/group/product-${i}`, pcr_id: `pcr-${i}`, cpc_codes: [`0111${i}`], state: 'factual_passed' }));
  const approved = tasks.map(({ state: _state, reason: _reason, ...task }) => task);
  const ledger: BatchLedger = { schema_version: 1, root: '/fixture', manifest: { ...manifest, tasks: approved }, baseline: 'a'.repeat(40), integration_worktree: '/fixture/integration', slots: {}, tasks };
  return ledger;
}
test('pack conflicts and changed approved task boundaries fail before integration', () => {
  const ledger = wave();
  for (const key of ['task_id', 'pcr_path', 'pcr_id', 'cpc_codes'] as const) {
    const duplicate = { ...ledger.tasks[1]!, [key]: ledger.tasks[0]![key] };
    assert.throws(() => orderedIntegrationTasks(ledger.manifest, [ledger.tasks[0]!, duplicate]), /PACK_CONFLICT/);
  }
  assert.throws(() => orderedIntegrationTasks(ledger.manifest, [{ ...ledger.tasks[0]!, rationale: 'Unapproved broader scope' }]), /MANIFEST_TASK_MISMATCH/);
  assert.throws(() => orderedIntegrationTasks(ledger.manifest, []), /NO_ELIGIBLE_TASKS/);
});
test('selection enforces exclusive selectors, positive limits and manifest order including a smaller final pack', () => {
  const ledger = wave(), options = { root: ledger.root, ledger: '/fixture/ledger.json' };
  ledger.tasks = [...ledger.tasks].reverse();
  const ids = (tasks: BatchTask[]) => tasks.map(task => task.task_id);
  assert.deepEqual(ids(selectIntegrationTasks(ledger, options)), ['task-1', 'task-2', 'task-3']);
  assert.deepEqual(ids(selectIntegrationTasks(ledger, { ...options, tasks: ['task-3', 'task-1'] })), ['task-1', 'task-3']);
  assert.deepEqual(ids(selectIntegrationTasks(ledger, { ...options, maxTasks: 2 })), ['task-1', 'task-2']);
  assert.deepEqual(ids(selectIntegrationTasks(ledger, { ...options, maxTasks: 12 })), ['task-1', 'task-2', 'task-3']);
  assert.deepEqual(ids(selectIntegrationTasks(ledger, { ...options, task: 'task-2' })), ['task-2']);
  for (const invalid of [{ task: 'task-1', tasks: ['task-2'] }, { task: 'task-1', maxTasks: 2 }, { tasks: ['task-1'], maxTasks: 2 },
    { tasks: [] }, { tasks: ['task-1', 'task-1'] }, { tasks: [''] }, { task: '' }, ...[0, -1, 1.5, NaN, Infinity].map(maxTasks => ({ maxTasks }))])
    assert.throws(() => validateIntegrationSelection(invalid));
  assert.throws(() => selectIntegrationTasks(ledger, { ...options, tasks: ['missing'] }), /TASK_NOT_FOUND/);
  ledger.pending = { task_ids: ['task-1', 'task-2'], base: ledger.baseline, tree: 'b'.repeat(40), checks: ['aliases:build', 'catalog:build', 'validate'] };
  assert.deepEqual(ids(selectIntegrationTasks(ledger, options)), ['task-1', 'task-2']);
  assert.throws(() => selectIntegrationTasks(ledger, { ...options, tasks: ['task-1', 'task-2', 'task-3'] }), /PENDING_INTEGRATION/);
});
test('ledger contract binds pending task_ids and the exact ordered integration checks', () => {
  const ledger = wave();
  ledger.pending = { task_ids: ['task-1', 'task-2'], base: ledger.baseline, tree: 'b'.repeat(40), checks: ['aliases:build', 'catalog:build', 'validate'] };
  assert.doesNotThrow(() => assertBuilderContract('batch-ledger.schema.json', ledger));
  ledger.pending.checks.push('docs:build');
  assert.doesNotThrow(() => assertBuilderContract('batch-ledger.schema.json', ledger));
  for (const change of [{ task_ids: [] }, { task_ids: ['task-1', 'task-1'] }, { checks: ['validate'] }, { checks: ['aliases:build', 'catalog:build', 'docs:build', 'validate'] }, { task_id: 'task-1' }])
    assert.throws(() => assertBuilderContract('batch-ledger.schema.json', { ...ledger, pending: { ...ledger.pending, ...change } }));
});
test('ledger permits legacy slots and validates safe slot HEADs and pinned docs candidates', () => {
  const ledger = wave();
  assertBuilderContract('batch-ledger.schema.json', ledger);
  ledger.slot_heads = { 'author-1': 'c'.repeat(40) };
  ledger.pending = { task_ids: ['task-1'], base: ledger.baseline, tree: 'b'.repeat(40), checks: ['aliases:build', 'catalog:build', 'validate'],
    candidate: { commit: 'd'.repeat(40), worktree: '/fixture/candidate' } };
  assertBuilderContract('batch-ledger.schema.json', ledger);
  for (const slot_heads of [{ 'author-1': 'unknown' }, { other: 'a'.repeat(40) }])
    assert.throws(() => assertBuilderContract('batch-ledger.schema.json', { ...ledger, slot_heads }));
  for (const candidate of [{ commit: 'bad', worktree: '/fixture' }, { commit: 'd'.repeat(40) }, { ...ledger.pending.candidate, extra: true }])
    assert.throws(() => assertBuilderContract('batch-ledger.schema.json', { ...ledger, pending: { ...ledger.pending, candidate } }));
});
