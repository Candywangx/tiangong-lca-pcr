import { existsSync, mkdirSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { errorMessage } from '../../packages/pcr-core/src/types.ts';
import { checkPcr } from '../lib/pcr-check.ts';
import { assertBinding, pcrBinding, verifyTaskMachineReceipt } from '../lib/pcr-check-receipt.ts';
import { requireFactualPass } from '../lib/factual-review.ts';
import { integrateTasks, integrationChecks, orderedIntegrationTasks, resumeIntegrationCandidate } from '../lib/batch-integrator.ts';
import { assertDraftTarget, clean, git, head, requireTaskIdentity, verifyAuthorScope, ownedWorktree } from './git.ts';
import { readJson, readLedger, readManifest, saveLedger, withLedger } from './store.ts';
import { attachWorktreeDependencies } from './dependencies.ts';
import type { BatchLedger, BatchTask, TaskState } from './types.ts';

export interface BatchOptions {
  root: string; ledger: string; manifest?: string; baseline?: string; slots?: number;
  task?: string; slot?: string; author?: string; machine?: string; factual?: string; reason?: string;
  tasks?: string[]; maxTasks?: number; withDocs?: boolean;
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
  attachWorktreeDependencies(ledger.root, root); clean(root);
  ledger.slots[name] = root; (ledger.slot_heads ??= {})[name] = ledger.baseline; return root;
}
function expectedSlotHead(ledger: BatchLedger, name: string): string {
  if (ledger.slot_heads?.[name]) return ledger.slot_heads[name];
  // Older ledgers have no slot_heads. Integration ancestry, not manifest order, identifies the last user.
  const previous = ledger.tasks.filter(task => task.slot === name && task.author_commit);
  const latest = git(ledger.root, 'rev-list', '--first-parent', ledger.baseline).split('\n')
    .map(commit => previous.find(task => task.integration_commit === commit)).find(Boolean);
  return latest?.author_commit ?? previous.at(-1)?.author_commit ?? ledger.baseline;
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
  attachWorktreeDependencies(root, integration); clean(integration);
  const ledger: BatchLedger = { schema_version: 1, root, manifest, baseline, integration_worktree: integration,
    slots: {}, slot_heads: {}, tasks: manifest.tasks.map(task => ({ ...task, state: 'queued', reason: '' })) };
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
    const receipt = verifyTaskMachineReceipt(readJson(required(options.machine, 'machine')), binding, task.action);
    if (receipt.commit_sha && receipt.commit_sha !== commit) throw new Error('BATCH_RECEIPT_COMMIT_MISMATCH');
    checkPcr({ root, pcr: task.pcr_path, strict: true, verifyUuids: receipt.options.verify_uuids,
      checkMaterials: receipt.options.check_materials,
      ...(options.tiangongCli ? { tiangongCli: options.tiangongCli } : {}),
      ...(options.materialsRoot ? { materialsRoot: options.materialsRoot } : {}) });
    if (head(root) !== commit) throw new Error('BATCH_AUTHOR_HEAD_CHANGED');
    clean(root); assertBinding(pcrBinding(root, task.pcr_path), binding);
    git(root, 'update-ref', `refs/pcr-batches/${ledger.manifest.batch_id}/${task.task_id}`, commit);
    task.author_commit = commit; task.machine = receipt; task.state = 'check_passed'; task.reason = 'Independent factual stamp required';
    (ledger.slot_heads ??= {})[task.slot] = commit;
    saveLedger(file, ledger);
    task.factual = requireFactualPass(readJson(required(options.factual, 'factual')), binding, task.author_id);
    assertBinding(pcrBinding(root, task.pcr_path), binding);
    task.state = 'factual_passed'; task.reason = '';
  } catch (error) { task.reason = errorMessage(error); saveLedger(file, ledger); throw error; }
}
export function validateIntegrationSelection(options: Pick<BatchOptions, 'task' | 'tasks' | 'maxTasks'>): void {
  if ([options.task, options.tasks, options.maxTasks].filter(value => value !== undefined).length > 1)
    throw new Error('Choose only one of --task, --tasks or --max-tasks');
  if (options.task !== undefined) required(options.task, 'task');
  if (options.tasks !== undefined && (!options.tasks.length || options.tasks.some(id => !id.trim() || id !== id.trim()) || new Set(options.tasks).size !== options.tasks.length))
    throw new Error('--tasks requires distinct, nonempty comma-separated task IDs');
  if (options.maxTasks !== undefined && (!Number.isSafeInteger(options.maxTasks) || options.maxTasks < 1))
    throw new Error('--max-tasks must be a positive integer');
}
export function selectIntegrationTasks(ledger: BatchLedger, options: BatchOptions): BatchTask[] {
  validateIntegrationSelection(options);
  const ids = options.task !== undefined ? [options.task] : options.tasks;
  const selected = ids ? ids.map(id => taskFor(ledger, id))
    : ledger.pending ? ledger.pending.task_ids.map(id => taskFor(ledger, id)) : ledger.tasks.filter(task => task.state === 'factual_passed');
  const ordered = [...selected].sort((a, b) => ledger.manifest.tasks.findIndex(t => t.task_id === a.task_id) - ledger.manifest.tasks.findIndex(t => t.task_id === b.task_id));
  const pack = orderedIntegrationTasks(ledger.manifest, options.maxTasks === undefined ? ordered : ordered.slice(0, options.maxTasks));
  if (ledger.pending && JSON.stringify(pack.map(task => task.task_id)) !== JSON.stringify(ledger.pending.task_ids))
    throw new Error('BATCH_PENDING_INTEGRATION: recover the complete recorded task_ids pack');
  return pack;
}
function finishIntegration(ledger: BatchLedger, tasks: BatchTask[], commit: string, checks: string[]): void {
  // Collect and verify every binding before advancing any task or the shared baseline.
  const bindings = tasks.map(task => {
    const binding = pcrBinding(ledger.integration_worktree, task.pcr_path);
    verifyTaskMachineReceipt(task.machine, binding, task.action); requireFactualPass(task.factual, binding, task.author_id);
    return binding;
  });
  tasks.forEach((task, index) => {
    task.integration_commit = commit; task.integration_checks = [...checks]; task.integrated_binding = bindings[index]!;
    task.state = 'integrated'; task.reason = '';
  });
  ledger.baseline = commit; delete ledger.pending;
}
function integrate(ledger: BatchLedger, file: string, tasks: BatchTask[], options: BatchOptions): void {
  ownedWorktree(ledger.integration_worktree, `codex/batch-${ledger.manifest.batch_id}-integration`);
  if (ledger.pending && !ledger.pending.candidate && options.withDocs && !ledger.pending.checks.includes('docs:build'))
    throw new Error('BATCH_PENDING_CHECKS: recorded pack did not run docs:build');
  if (tasks.some(task => task.state !== 'factual_passed')) throw new Error('BATCH_DUAL_STAMPS_REQUIRED');
  const verifyAuthors = () => {
    for (const task of tasks) {
      const authorRoot = ledger.slots[task.slot ?? ''];
      try {
        if (!authorRoot || verifyAuthorScope(authorRoot, task) !== task.author_commit) throw new Error('BATCH_AUTHOR_HEAD_CHANGED');
        const binding = pcrBinding(authorRoot, task.pcr_path);
        verifyTaskMachineReceipt(task.machine, binding, task.action); requireFactualPass(task.factual, binding, task.author_id);
        if (task.machine?.commit_sha && task.machine.commit_sha !== task.author_commit) throw new Error('BATCH_RECEIPT_COMMIT_MISMATCH');
      } catch (error) { revoke(task, errorMessage(error)); throw error; }
    }
  };
  try {
    verifyAuthors();
    if (ledger.pending) {
      const pending = ledger.pending;
      if (ledger.baseline !== pending.base) throw new Error('BATCH_PENDING_TREE: ledger baseline changed');
      if (pending.candidate) {
        const commit = resumeIntegrationCandidate({ root: ledger.integration_worktree, baseline: pending.base,
          tree: pending.tree, checks: pending.checks, candidate: pending.candidate, beforeCommit: verifyAuthors,
          onQualified: (_tree, checks) => { pending.checks = checks; saveLedger(file, ledger); } });
        finishIntegration(ledger, tasks, commit, pending.checks); return;
      }
      clean(ledger.integration_worktree);
      if (git(ledger.integration_worktree, 'rev-parse', 'HEAD^') !== pending.base ||
        git(ledger.integration_worktree, 'rev-parse', 'HEAD^{tree}') !== pending.tree ||
        JSON.stringify(pending.checks) !== JSON.stringify(integrationChecks(pending.checks.includes('docs:build'))))
        throw new Error('BATCH_PENDING_TREE: inspect retained qualified tree before manual recovery');
      finishIntegration(ledger, tasks, head(ledger.integration_worktree), pending.checks); return;
    }
    const checks = integrationChecks(options.withDocs);
    const commit = integrateTasks({ root: ledger.integration_worktree, tasks, manifest: ledger.manifest, baseline: ledger.baseline,
      withDocs: options.withDocs ?? false, beforeCommit: verifyAuthors,
      onCandidate: (tree, candidate) => { ledger.pending = { task_ids: tasks.map(task => task.task_id), base: ledger.baseline, tree, checks: integrationChecks(), candidate }; saveLedger(file, ledger); },
      onQualified: (tree, checks) => { ledger.pending = { ...ledger.pending, task_ids: tasks.map(task => task.task_id), base: ledger.baseline, tree, checks }; saveLedger(file, ledger); } });
    finishIntegration(ledger, tasks, commit, checks);
  } catch (error) { for (const task of tasks) task.reason = errorMessage(error); saveLedger(file, ledger); throw error; }
}
export function runBatch(command: string, options: BatchOptions): BatchLedger {
  options = { ...options, root: path.resolve(options.root), ledger: path.resolve(options.ledger) };
  if (command === 'integrate') validateIntegrationSelection(options);
  if (command === 'status') return readLedger(options.ledger);
  return withLedger(options.ledger, () => {
    if (command === 'init') return initialize(options);
    const ledger = readLedger(options.ledger);
    if (ledger.pending && command !== 'integrate') throw new Error('BATCH_PENDING_INTEGRATION');
    if (command === 'assign') {
      const task = taskFor(ledger, options.task);
      if (task.state !== 'queued') throw new Error('BATCH_TASK_NOT_QUEUED');
      const name = slotName(required(options.slot, 'slot'));
      if (ledger.tasks.some(t => t.slot === name && t.state !== 'integrated')) throw new Error('BATCH_SLOT_BUSY');
      const author = required(options.author, 'author');
      clean(ledger.integration_worktree);
      if (head(ledger.integration_worktree) !== ledger.baseline) throw new Error('BATCH_BASELINE_MOVED');
      const root = ensureSlot(ledger, options.ledger, name);
      ownedWorktree(root, `codex/batch-${ledger.manifest.batch_id}-${name}`); clean(root);
      if (head(root) !== expectedSlotHead(ledger, name))
        throw new Error(`BATCH_SLOT_UNTRACKED_COMMITS: ${name} HEAD differs from its recorded safe commit; preserve and review the extra commits before reuse`);
      git(root, 'reset', '--hard', ledger.baseline);
      (ledger.slot_heads ??= {})[name] = ledger.baseline;
      task.author_id = author; task.slot = name; task.base_commit = ledger.baseline; task.state = 'authoring'; task.reason = '';
    } else if (command === 'verify') verify(ledger, options.ledger, taskFor(ledger, options.task), options);
    else if (command === 'hold') {
      const task = taskFor(ledger, options.task);
      if (task.state === 'integrated') throw new Error('BATCH_ALREADY_INTEGRATED');
      task.reason = required(options.reason, 'reason'); task.state = 'manual_review'; delete task.machine; delete task.factual;
    } else if (command === 'integrate') {
      integrate(ledger, options.ledger, selectIntegrationTasks(ledger, options), options);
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
        verifyTaskMachineReceipt(task.machine, binding, task.action); requireFactualPass(task.factual, binding, task.author_id);
        if (task.machine?.commit_sha && task.machine.commit_sha !== task.author_commit) throw new Error('Receipt commit changed');
        next = ledger.pending ? 'integrate' : `integrate --task ${task.task_id}`; eligible = true;
      } catch (error) { reason = `STALE: ${errorMessage(error)}; reverify required`; }
    }
    const next_command = ['queued', 'authoring', 'check_passed', 'factual_passed'].includes(task.state)
      ? `npm run batch:${next.replace(/^(\S+)/u, '$1 --')} --ledger ${quote(file)}` : next;
    return { task_id: task.task_id, cpc_codes: task.cpc_codes, state: task.state, slot: task.slot ?? null, eligible, reason, next_command,
      integration_checks: task.integration_checks ?? null };
  });
  const delivery = { frozen_total: ledger.manifest.tasks.length, integrated: counts.integrated!, eligible: tasks.filter(t => t.eligible).length,
    in_progress: counts.authoring! + counts.check_passed!, queued: counts.queued!, held: counts.manual_review! };
  const accounted = delivery.integrated + delivery.eligible + delivery.in_progress + delivery.queued + delivery.held;
  const stale = tasks.filter(t => t.state === 'factual_passed' && !t.eligible).map(t => ({ task_id: t.task_id, reason: t.reason }));
  return { batch_id: ledger.manifest.batch_id, total: ledger.tasks.length, counts, eligible: tasks.filter(t => t.eligible).length,
    delivery: { ...delivery, accounted, unreconciled: delivery.frozen_total - accounted, balanced: accounted === delivery.frozen_total && !stale.length }, stale,
    held: tasks.filter(t => t.state === 'manual_review').map(t => ({ task_id: t.task_id, cpc_codes: t.cpc_codes, reason: t.reason })),
    baseline: ledger.baseline, integration_worktree: ledger.integration_worktree, pending: ledger.pending ?? null, tasks };
}
export function batchStatus(ledger: BatchLedger, file: string): string {
  const report = batchStatusReport(ledger, file);
  const d = report.delivery;
  return [`Batch ${report.batch_id}: ${report.total} tasks; eligible=${report.eligible}`,
    `Delivery: frozen_total=${d.frozen_total} = integrated=${d.integrated} + eligible=${d.eligible} + in_progress=${d.in_progress} + queued=${d.queued} + held=${d.held}`,
    `Reconciliation: ${d.balanced ? 'BALANCED' : `UNBALANCED; unreconciled=${d.unreconciled}; inspect stale evidence and task inventory`}`,
    Object.entries(report.counts).map(([state, count]) => `${state}=${count}`).join(' | '),
    `Baseline: ${report.baseline}`, `Integration: ${report.integration_worktree}`,
    'TASK | STATE | SLOT | BLOCKER | NEXT COMMAND',
    ...report.tasks.map(t => `${t.task_id} | ${t.state} | ${t.slot ?? '-'} | ${t.reason || '-'} | ${t.next_command}`),
    'Held / manual_review (task_id | cpc_codes | reason):',
    ...(report.held.length ? report.held.map(t => `${t.task_id} | ${t.cpc_codes.join(', ')} | ${t.reason}`) : ['None']),
    ...report.tasks.filter(t => t.integration_checks).map(t => `Checks ${t.task_id}: ${t.integration_checks!.join(' -> ')}`),
    ...(report.pending ? [`Pending ${report.pending.candidate && !report.pending.checks.includes('docs:build') ? 'candidate awaiting docs:build' : 'qualified pack'}: ${report.pending.task_ids.join(', ')}; checks=${report.pending.checks.join(' -> ')}; retry integrate with no selector to reconcile the complete recorded tree.`] : []),
  ].join('\n');
}
