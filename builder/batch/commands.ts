import { existsSync, mkdirSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { errorMessage } from '../../packages/pcr-core/src/types.ts';
import { checkPcr } from '../lib/pcr-check.ts';
import { assertBinding, pcrBinding, verifyMachineReceipt } from '../lib/pcr-check-receipt.ts';
import { requireFactualPass } from '../lib/factual-review.ts';
import { integrateTask, INTEGRATION_CHECKS } from '../lib/batch-integrator.ts';
import { assertDraftTarget, clean, git, head, requireTaskIdentity, verifyAuthorScope, ownedWorktree } from './git.ts';
import { readJson, readLedger, readManifest, saveLedger, withLedger } from './store.ts';
import type { BatchLedger, BatchTask, TaskState } from './types.ts';

export interface BatchOptions {
  root: string; ledger: string; manifest?: string; baseline?: string; slots?: number;
  task?: string; slot?: string; author?: string; machine?: string; factual?: string; reason?: string;
  tiangongCli?: string; materialsRoot?: string;
}
function required(value: string | undefined, name: string): string {
  if (!value?.trim()) throw new Error(`--${name} is required`); return value;
}
function taskFor(ledger: BatchLedger, id: string | undefined): BatchTask {
  const task = ledger.tasks.find(t => t.task_id === required(id, 'task'));
  if (!task) throw new Error('BATCH_TASK_NOT_FOUND'); return task;
}
function slotName(value: string): string {
  if (!/^author-[1-9][0-9]*$/u.test(value)) throw new Error('Slot must be author-N'); return value;
}
function ensureSlot(ledger: BatchLedger, file: string, name: string): string {
  slotName(name);
  const existing = ledger.slots[name]; if (existing) return existing;
  const root = path.join(path.dirname(file), 'worktrees', name);
  mkdirSync(path.dirname(root), { recursive: true });
  git(ledger.root, 'worktree', 'add', '-b', `codex/batch-${ledger.manifest.batch_id}-${name}`, root, ledger.baseline);
  ledger.slots[name] = root; return root;
}
function revoke(task: BatchTask, reason: string): void {
  delete task.machine; delete task.factual; delete task.author_commit;
  task.state = 'authoring'; task.reason = reason;
}
function initialize(options: BatchOptions): BatchLedger {
  const root = realpathSync(options.root); clean(root);
  git(root, "var", "GIT_AUTHOR_IDENT");
  const baseline = head(root);
  if (options.baseline && git(root, 'rev-parse', `${options.baseline}^{commit}`) !== baseline) throw new Error('BATCH_INIT_REQUIRES_CURRENT_CLEAN_BASELINE');
  if (existsSync(options.ledger)) throw new Error('BATCH_LEDGER_EXISTS');
  const manifest = readManifest(required(options.manifest, 'manifest'));
  for (const task of manifest.tasks) {
    assertDraftTarget(root, task);
    if (task.action !== 'create_new') requireTaskIdentity(root, task);
  }
  const directory = path.dirname(options.ledger);
  const relative = path.relative(root, directory);
  if (!relative.startsWith('..') && !git(root, 'check-ignore', relative)) throw new Error('Ledger must be ignored or outside the source tree');
  const integration = path.join(directory, 'worktrees', 'integration');
  mkdirSync(path.dirname(integration), { recursive: true });
  git(root, 'worktree', 'add', '-b', `codex/batch-${manifest.batch_id}-integration`, integration, baseline);
  const ledger: BatchLedger = { schema_version: 1, root, manifest, baseline, integration_worktree: integration,
    slots: {}, tasks: manifest.tasks.map(task => ({ ...task, state: 'queued', reason: '' })) };
  saveLedger(options.ledger, ledger);
  // Persist each completed allocation; interruptions never require deleting an existing worktree.
  for (let i = 1; i <= (options.slots ?? 0); i++) {
    ensureSlot(ledger, options.ledger, `author-${i}`); saveLedger(options.ledger, ledger);
  }
  return ledger;
}
function verify(ledger: BatchLedger, file: string, task: BatchTask, options: BatchOptions): void {
  if (!['authoring', 'check_passed', 'factual_passed'].includes(task.state) || !task.slot || !task.author_id)
    throw new Error('BATCH_AUTHORING_TASK_REQUIRED');
  const root = ledger.slots[task.slot]; if (!root) throw new Error('BATCH_SLOT_MISSING');
  revoke(task, 'Verification in progress; no prior stamp remains eligible'); saveLedger(file, ledger);
  try {
    const commit = verifyAuthorScope(root, task);
    const binding = pcrBinding(root, task.pcr_path);
    const receipt = verifyMachineReceipt(readJson(required(options.machine, 'machine')), binding, true);
    if (receipt.commit_sha && receipt.commit_sha !== commit) throw new Error('BATCH_RECEIPT_COMMIT_MISMATCH');
    checkPcr({ root, pcr: task.pcr_path, strict: true, verifyUuids: receipt.options.verify_uuids,
      checkMaterials: receipt.options.check_materials,
      ...(options.tiangongCli ? { tiangongCli: options.tiangongCli } : {}),
      ...(options.materialsRoot ? { materialsRoot: options.materialsRoot } : {}) });
    if (head(root) !== commit) throw new Error('BATCH_AUTHOR_HEAD_CHANGED');
    clean(root); assertBinding(pcrBinding(root, task.pcr_path), binding);
    git(root, 'update-ref', `refs/pcr-batches/${ledger.manifest.batch_id}/${task.task_id}`, commit);
    task.author_commit = commit; task.machine = receipt; task.state = 'check_passed'; task.reason = 'Independent factual stamp required';
    saveLedger(file, ledger);
    task.factual = requireFactualPass(readJson(required(options.factual, 'factual')), binding, task.author_id);
    assertBinding(pcrBinding(root, task.pcr_path), binding);
    task.state = 'factual_passed'; task.reason = '';
  } catch (error) { task.reason = errorMessage(error); saveLedger(file, ledger); throw error; }
}
function finishIntegration(ledger: BatchLedger, task: BatchTask, commit: string): void {
  task.integration_commit = commit; task.integrated_binding = pcrBinding(ledger.integration_worktree, task.pcr_path);
  task.state = 'integrated'; task.reason = ''; ledger.baseline = commit; delete ledger.pending;
}
function integrate(ledger: BatchLedger, file: string, task: BatchTask): void {
  ownedWorktree(ledger.integration_worktree, `codex/batch-${ledger.manifest.batch_id}-integration`);
  if (ledger.pending) {
    const pending = ledger.pending;
    if (pending.task_id !== task.task_id) throw new Error('BATCH_PENDING_INTEGRATION: recover the recorded task first');
    clean(ledger.integration_worktree);
    const commit = head(ledger.integration_worktree);
    if (git(ledger.integration_worktree, 'rev-parse', 'HEAD^') !== pending.base ||
      git(ledger.integration_worktree, 'rev-parse', 'HEAD^{tree}') !== pending.tree ||
      JSON.stringify(pending.checks) !== JSON.stringify(INTEGRATION_CHECKS)) throw new Error('BATCH_PENDING_TREE: inspect retained qualified tree before manual recovery');
    const binding = pcrBinding(ledger.integration_worktree, task.pcr_path);
    verifyMachineReceipt(task.machine, binding, true); requireFactualPass(task.factual, binding, task.author_id);
    finishIntegration(ledger, task, commit); return;
  }
  try {
    if (task.state !== 'factual_passed' || !task.slot) throw new Error('BATCH_DUAL_STAMPS_REQUIRED');
    const authorRoot = ledger.slots[task.slot];
    try {
      if (!authorRoot || verifyAuthorScope(authorRoot, task) !== task.author_commit) throw new Error('BATCH_AUTHOR_HEAD_CHANGED');
      const binding = pcrBinding(authorRoot, task.pcr_path);
      verifyMachineReceipt(task.machine, binding, true); requireFactualPass(task.factual, binding, task.author_id);
    } catch (error) { revoke(task, errorMessage(error)); throw error; }
    const commit = integrateTask({ root: ledger.integration_worktree, task, manifest: ledger.manifest, baseline: ledger.baseline,
      onQualified: (tree, checks) => { ledger.pending = { task_id: task.task_id, base: ledger.baseline, tree, checks }; saveLedger(file, ledger); } });
    finishIntegration(ledger, task, commit);
  } catch (error) { task.reason = errorMessage(error); saveLedger(file, ledger); throw error; }
}
export function runBatch(command: string, options: BatchOptions): BatchLedger {
  options = { ...options, root: path.resolve(options.root), ledger: path.resolve(options.ledger) };
  if (command === 'status') return readLedger(options.ledger);
  return withLedger(options.ledger, () => {
    if (command === 'init') return initialize(options);
    const ledger = readLedger(options.ledger);
    if (command === 'assign') {
      if (ledger.pending) throw new Error('BATCH_PENDING_INTEGRATION');
      const task = taskFor(ledger, options.task);
      if (task.state !== 'queued') throw new Error('BATCH_TASK_NOT_QUEUED');
      const name = slotName(required(options.slot, 'slot'));
      if (ledger.tasks.some(t => t.slot === name && t.state !== 'integrated')) throw new Error('BATCH_SLOT_BUSY');
      const author = required(options.author, 'author');
      clean(ledger.integration_worktree);
      if (head(ledger.integration_worktree) !== ledger.baseline) throw new Error('BATCH_BASELINE_MOVED');
      const root = ensureSlot(ledger, options.ledger, name);
      ownedWorktree(root, `codex/batch-${ledger.manifest.batch_id}-${name}`); clean(root);
      // Only a clean, ledger-owned slot may be reset; prior accepted commits have durable task refs.
      git(root, 'reset', '--hard', ledger.baseline);
      task.author_id = author; task.slot = name; task.base_commit = ledger.baseline; task.state = 'authoring'; task.reason = '';
    } else if (command === 'verify') verify(ledger, options.ledger, taskFor(ledger, options.task), options);
    else if (command === 'hold') {
      if (ledger.pending) throw new Error('BATCH_PENDING_INTEGRATION');
      const task = taskFor(ledger, options.task);
      if (task.state === 'integrated') throw new Error('BATCH_ALREADY_INTEGRATED');
      task.reason = required(options.reason, 'reason'); task.state = 'manual_review'; delete task.machine; delete task.factual;
    } else if (command === 'integrate') {
      const selected = options.task ? [taskFor(ledger, options.task)] : ledger.tasks.filter(t => t.state === 'factual_passed');
      if (!selected.length) throw new Error('BATCH_NO_ELIGIBLE_TASKS');
      for (const task of selected) { integrate(ledger, options.ledger, task); saveLedger(options.ledger, ledger); }
    } else throw new Error(`Unknown batch command: ${command}`);
    saveLedger(options.ledger, ledger); return ledger;
  });
}
export function batchStatusReport(ledger: BatchLedger, file: string) {
  const states: TaskState[] = ['queued', 'authoring', 'check_passed', 'factual_passed', 'manual_review', 'integrated'];
  const counts = Object.fromEntries(states.map(state => [state, ledger.tasks.filter(t => t.state === state).length]));
  const quote = (text: string) => "'" + text.replaceAll("'", "'\\''") + "'";
  const tasks = ledger.tasks.map(task => {
    let next = task.state === 'queued' ? `assign --task ${task.task_id} --slot author-N --author <identity>`
      : ['authoring', 'check_passed', 'factual_passed'].includes(task.state) ? `verify --task ${task.task_id} --machine <receipt.json> --factual <review.json>`
      : task.state === 'manual_review' ? 'Independent manual review required; preserve evidence and use a new reviewed batch after resolution'
      : `commit ${task.integration_commit}`;
    let reason = task.reason, eligible = false;
    if (task.state === 'factual_passed') {
      try {
        const root = ledger.slots[task.slot ?? '']; if (!root) throw new Error('Missing slot');
        const binding = pcrBinding(root, task.pcr_path); clean(root);
        if (head(root) !== task.author_commit) throw new Error('Author head changed');
        verifyMachineReceipt(task.machine, binding, true); requireFactualPass(task.factual, binding, task.author_id);
        next = `integrate --task ${task.task_id}`; eligible = true;
      } catch (error) { reason = `STALE: ${errorMessage(error)}; reverify required`; }
    }
    const next_command = ['queued', 'authoring', 'check_passed', 'factual_passed'].includes(task.state)
      ? `npm run batch:${next} --ledger ${quote(file)}`.replace(' --task', ' -- --task') : next;
    return { task_id: task.task_id, state: task.state, slot: task.slot ?? null, eligible, reason, next_command };
  });
  return { batch_id: ledger.manifest.batch_id, total: ledger.tasks.length, counts, eligible: tasks.filter(t => t.eligible).length,
    baseline: ledger.baseline, integration_worktree: ledger.integration_worktree, pending: ledger.pending ?? null, tasks };
}
export function batchStatus(ledger: BatchLedger, file: string): string {
  const report = batchStatusReport(ledger, file);
  return [`Batch ${report.batch_id}: ${report.total} tasks; eligible=${report.eligible}`,
    Object.entries(report.counts).map(([state, count]) => `${state}=${count}`).join(' | '),
    `Baseline: ${report.baseline}`, `Integration: ${report.integration_worktree}`,
    'TASK | STATE | SLOT | BLOCKER | NEXT COMMAND',
    ...report.tasks.map(t => `${t.task_id} | ${t.state} | ${t.slot ?? '-'} | ${t.reason || '-'} | ${t.next_command}`),
    ...(report.pending ? [`Pending qualified commit: ${report.pending.task_id}; retry that exact integrate command to reconcile its tree.`] : []),
  ].join('\n');
}
