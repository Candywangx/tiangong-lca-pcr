import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { readClassificationCoverage } from '../../packages/pcr-core/src/classification-coverage.ts';
import { parseYaml, renderYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { isUnknownRecord, unknownField } from '../../packages/pcr-core/src/types.ts';
import { assertClassificationMapping } from './schema-contracts.ts';
import { assertBinding, pcrBinding, verifyTaskMachineReceipt } from './pcr-check-receipt.ts';
import { requireFactualPass } from './factual-review.ts';
import { checkPcr } from './pcr-check.ts';
import { insertAcceptedMappingEdges } from './mapping-yaml.ts';
import { assertDraftTarget, clean, controlledPaths, fileTree, git, head, ownedWorktree, requireTaskIdentity, verifyCommitScope, commitBinding } from '../batch/git.ts';
import { attachWorktreeDependencies } from '../batch/dependencies.ts';
import type { BatchManifest, BatchTask, IntegrationCandidate } from '../batch/types.ts';

export const INTEGRATION_CHECKS = ['aliases:build', 'catalog:build', 'validate'] as const;
export function integrationChecks(withDocs = false): string[] {
  return [...INTEGRATION_CHECKS, ...(withDocs ? ['docs:build'] : [])];
}
export interface IntegrateOptions {
  root: string; task: BatchTask; manifest: BatchManifest; baseline: string; withDocs?: boolean;
  onQualified: (tree: string, checks: string[]) => void;
  onCandidate?: (tree: string, candidate: IntegrationCandidate) => void;
  beforeCommit?: () => void;
}
export interface IntegrateTasksOptions extends Omit<IntegrateOptions, 'task'> { tasks: readonly BatchTask[] }

function runIntegrationCheck(root: string, command: string): void {
  const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', command],
    { cwd: root, stdio: ['ignore', 2, 2], timeout: 60 * 60 * 1000 });
  if (result.error || result.status !== 0) throw new Error(`BATCH_QUALIFICATION_FAILED: ${command}; inspect retained tree at ${root}`);
}
function candidatePath(root: string, commit: string): string { return path.join(path.dirname(root), `candidate-${commit}`); }

/** The integration branch stays at baseline until a clean, pinned candidate passes docs:build. */
export function resumeIntegrationCandidate({ root, baseline, tree, candidate, checks, beforeCommit, onQualified }: {
  root: string; baseline: string; tree: string; candidate: IntegrationCandidate; checks: string[];
} & Pick<IntegrateOptions, 'beforeCommit' | 'onQualified'>): string {
  root = path.resolve(root);
  const branch = git(root, 'branch', '--show-current');
  if (!branch || branch === 'main' || branch === 'master') throw new Error('BATCH_INTEGRATION_BRANCH_REQUIRED');
  const qualified = checks.includes('docs:build');
  if (JSON.stringify(checks) !== JSON.stringify(integrationChecks(qualified)) ||
    candidate.worktree !== candidatePath(root, candidate.commit) ||
    git(root, 'rev-parse', `${candidate.commit}^`) !== baseline ||
    git(root, 'rev-parse', `${candidate.commit}^{tree}`) !== tree) throw new Error('BATCH_PENDING_TREE: invalid candidate binding');
  const inspectCandidate = () => {
    ownedWorktree(candidate.worktree, ''); clean(candidate.worktree);
    if (head(candidate.worktree) !== candidate.commit ||
      git(candidate.worktree, 'rev-parse', '--path-format=absolute', '--git-common-dir') !==
      git(root, 'rev-parse', '--path-format=absolute', '--git-common-dir')) throw new Error('BATCH_PENDING_TREE: candidate ownership changed');
  };
  const inspectIntegration = () => {
    if (head(root) !== baseline || git(root, 'branch', '--show-current') !== branch ||
      git(root, 'write-tree') !== tree || git(root, 'diff', '--name-only') || git(root, 'ls-files', '--others', '--exclude-standard'))
      throw new Error('BATCH_PENDING_TREE: retained integration tree changed');
  };
  if (head(root) === candidate.commit) {
    // A crash after the compare-and-swap may leave only the ledger update outstanding.
    if (!qualified) throw new Error('BATCH_PENDING_CHECKS: candidate advanced without docs qualification');
    clean(root);
  } else {
    inspectIntegration(); checkIntegrationEnvironment(root);
    if (!existsSync(candidate.worktree)) {
      git(root, 'worktree', 'add', '--detach', candidate.worktree, candidate.commit);
    }
    inspectCandidate();
    attachWorktreeDependencies(root, candidate.worktree); inspectCandidate();
    if (!qualified) runIntegrationCheck(candidate.worktree, 'docs:build');
    inspectCandidate(); inspectIntegration(); beforeCommit?.();
    onQualified(tree, integrationChecks(true));
    inspectCandidate(); inspectIntegration();
    git(root, 'update-ref', `refs/heads/${branch}`, candidate.commit, baseline);
    clean(root);
  }
  // Never force removal: modified candidate bytes are evidence and must be retained.
  if (existsSync(candidate.worktree)) { inspectCandidate(); git(root, 'worktree', 'remove', candidate.worktree); }
  if (head(root) !== candidate.commit || git(root, 'branch', '--show-current') !== branch)
    throw new Error('BATCH_BASELINE_MOVED');
  return candidate.commit;
}

/** Inspect the actual executable used by the build commands, not npm's inherited user-agent. */
function checkIntegrationEnvironment(root: string): void {
  const filename = path.join(root, 'package.json');
  if (!existsSync(filename)) return;
  const required = unknownField(JSON.parse(readFileSync(filename, 'utf8')) as unknown, 'packageManager');
  if (required === undefined) return; // Small standalone fixtures need not declare a toolchain contract.
  const expected = typeof required === 'string' ? /^npm@(\d+)\./u.exec(required)?.[1] : undefined;
  if (!expected) throw new Error('BATCH_PACKAGE_MANAGER_INVALID: expected an npm packageManager pin');
  const result = spawnSync('npm', ['--version'], { cwd: root, encoding: 'utf8', timeout: 5_000, windowsHide: true });
  const actual = result.stdout?.trim();
  if (result.error || result.status !== 0 || !/^\d+\.\d+\.\d+$/u.test(actual ?? ''))
    throw new Error(`BATCH_NPM_UNAVAILABLE: cannot read actual npm --version; ${result.error?.message ?? `exit ${result.status}`}`);
  if (actual!.split('.')[0] !== expected)
    throw new Error(`BATCH_NPM_VERSION_MISMATCH: requires npm ${expected} from packageManager ${required}; actual npm ${actual}. Fix PATH before integrating.`);
}

/** Canonical manifest order, not CLI argument order, determines a pack. */
export function orderedIntegrationTasks(manifest: BatchManifest, tasks: readonly BatchTask[]): BatchTask[] {
  if (!tasks.length) throw new Error('BATCH_NO_ELIGIBLE_TASKS');
  for (const key of ['task_id', 'pcr_path', 'pcr_id'] as const) {
    if (new Set(tasks.map(task => task[key])).size !== tasks.length) throw new Error(`BATCH_PACK_CONFLICT: duplicate ${key}`);
  }
  const codes = tasks.flatMap(task => task.cpc_codes);
  if (new Set(codes).size !== codes.length) throw new Error('BATCH_PACK_CONFLICT: overlapping cpc_codes');
  for (const task of tasks) {
    const approved = manifest.tasks.filter(item => item.task_id === task.task_id);
    if (approved.length !== 1 || ['pcr_path', 'pcr_id', 'action', 'mapping_type', 'rationale', 'reuse_search', 'cpc_codes']
      .some(key => JSON.stringify(unknownField(task, key)) !== JSON.stringify(unknownField(approved[0], key))))
      throw new Error(`BATCH_MANIFEST_TASK_MISMATCH: ${task.task_id}`);
  }
  return [...tasks].sort((a, b) => manifest.tasks.findIndex(t => t.task_id === a.task_id) - manifest.tasks.findIndex(t => t.task_id === b.task_id));
}

function mappingAdr(manifest: BatchManifest, task: BatchTask): string {
  const header = renderYaml({ title: `Accept batch ${manifest.batch_id} ${task.task_id} CPC mapping`, docType: 'decision',
    scope: 'repo', status: 'accepted', authoritative: true, owner: 'tiangong-lca-pcr', language: 'en',
    lastReviewedAt: manifest.approved_at_utc.slice(0, 10) });
  return `---\n${header.trimEnd()}\n---\n\n# Batch ${manifest.batch_id}: ${task.task_id}\n\n` +
    `Decision: ${manifest.decision}\n\nApproved by ${manifest.approved_by} at ${manifest.approved_at_utc}.\n\n` +
    `Reuse search: ${task.reuse_search}\n\nSemantic boundary: ${task.rationale}\n\n` +
    `Accept ${task.mapping_type} from CPC ${manifest.classification_version} ${task.cpc_codes.join(', ')} to ${task.pcr_id} (${task.pcr_path}).\n\n` +
    `Author commit (author_commit): ${task.author_commit}; author: ${task.author_id}; independent reviewer: ${task.factual?.reviewer_id}.\n\n` +
    'The author_commit is a local isolated author-worktree source record and is not separately pushed to the remote. ' +
    'Public review uses the four-file exact-byte SHA-256 hashes, machine check receipt and independent factual review ' +
    'embedded in this ADR, together with the actual integrated file bytes. The local author SHA need not resolve on GitHub.\n\n' +
    'Classification acceptance is not methodology/translation approval or publication.\n\n' +
    '```json\n' + JSON.stringify({ machine: task.machine, factual: task.factual }, null, 2) + '\n```\n';
}

/** Independent clean-branch pack assembler. Failure retains the whole dirty tree for inspection. */
export function integrateTasks({ root, tasks: requested, manifest, baseline, withDocs = false, onQualified, onCandidate, beforeCommit }: IntegrateTasksOptions): string {
  root = path.resolve(root);
  clean(root);
  if (head(root) !== baseline) throw new Error('BATCH_BASELINE_MOVED');
  const branch = git(root, 'branch', '--show-current');
  if (!branch || branch === 'main' || branch === 'master') throw new Error('BATCH_INTEGRATION_BRANCH_REQUIRED');
  checkIntegrationEnvironment(root);
  const tasks = orderedIntegrationTasks(manifest, requested);
  // Finish every task's source/target/stamp preflight before restoring any file.
  const prepared = tasks.map(task => {
    if (task.state !== 'factual_passed' || !task.author_commit || !task.base_commit || !task.author_id || !task.machine || !task.factual)
      throw new Error('BATCH_DUAL_STAMPS_REQUIRED');
    git(root, 'merge-base', '--is-ancestor', task.base_commit, baseline);
    if (fileTree(root, baseline, task) !== fileTree(root, task.base_commit, task)) throw new Error('BATCH_TARGET_CHANGED_SINCE_ASSIGNMENT');
    verifyCommitScope(root, task, task.author_commit);
    const binding = commitBinding(root, task, task.author_commit);
    verifyTaskMachineReceipt(task.machine, binding, task.action);
    if (task.machine.commit_sha && task.machine.commit_sha !== task.author_commit) throw new Error('BATCH_RECEIPT_COMMIT_MISMATCH');
    requireFactualPass(task.factual, binding, task.author_id);
    assertDraftTarget(root, task);
    const adrPath = `docs/adr/batch-${manifest.batch_id}-${task.task_id}.md`;
    if (existsSync(path.join(root, adrPath))) throw new Error(`BATCH_ADR_EXISTS: ${adrPath}`);
    return { task, authorCommit: task.author_commit, binding, adrPath, paths: controlledPaths(task) };
  });
  const mappingPath = `classifications/mappings/${manifest.classification_system}-${manifest.classification_version}-to-pcr.yaml`;
  const mappingSource = readFileSync(path.join(root, mappingPath), 'utf8');
  const mapping = parseYaml(mappingSource);
  assertClassificationMapping(mapping);
  if (!isUnknownRecord(mapping) || mapping.schema_version !== 2 || mapping.status !== 'current' || !Array.isArray(mapping.mappings))
    throw new Error('BATCH_CURRENT_ACCEPTED_MAPPING_REQUIRED');
  // One verified read of the pre-integration coverage; later writes must not read a stale index.
  const entries = readClassificationCoverage({ root, system: manifest.classification_system, version: manifest.classification_version }).entries;
  const additions: unknown[] = [];
  for (const { task, adrPath } of prepared) {
    for (const code of task.cpc_codes) {
      const label = entries.find(entry => entry.code === code)?.label;
      if (!label) throw new Error(`BATCH_UNKNOWN_CODE: ${code}`);
      const existing = mapping.mappings.filter((edge: unknown) => unknownField(edge, 'code') === code);
      if (existing.length) {
        if (existing.length !== 1 || unknownField(existing[0], 'pcr_id') !== task.pcr_id || unknownField(existing[0], 'mapping_type') !== task.mapping_type)
          throw new Error(`BATCH_MAPPING_CONFLICT: ${code}; existing accepted edges cannot be replaced`);
        continue;
      }
      additions.push({ code, label, pcr_id: task.pcr_id, mapping_type: task.mapping_type, confidence: 'reviewed',
        acceptance: { status: 'accepted', decided_by: manifest.approved_by, decided_at_utc: manifest.approved_at_utc, decision_ref: adrPath } });
    }
  }
  const mappingBytes = insertAcceptedMappingEdges(mappingSource, additions);
  for (const { task, authorCommit, binding, adrPath, paths } of prepared) {
    if (task.action !== 'map_existing') git(root, 'restore', '--source', authorCommit, '--staged', '--worktree', '--', ...paths);
    const actual = pcrBinding(root, task.pcr_path); assertBinding(actual, binding);
    verifyTaskMachineReceipt(task.machine, actual, task.action); requireFactualPass(task.factual, actual, task.author_id);
    requireTaskIdentity(root, task);
    checkPcr({ root, pcr: task.pcr_path, strict: true });
    mkdirSync(path.join(root, 'docs/adr'), { recursive: true });
    writeFileSync(path.join(root, adrPath), mappingAdr(manifest, task), { flag: 'wx' });
  }
  if (mappingBytes !== mappingSource) writeFileSync(path.join(root, mappingPath), mappingBytes);
  const allowed = new Set([...prepared.flatMap(item => [...item.paths, item.adrPath]), mappingPath,
    'classifications/aliases/pcr-id-aliases.yaml', 'library/catalog.yaml', 'library/indexes/pcr-index.yaml',
    ...git(root, 'ls-files', 'classifications/indexes/').split('\n')]);
  const snapshotTree = () => {
    if (head(root) !== baseline || git(root, 'branch', '--show-current') !== branch) throw new Error('BATCH_BASELINE_MOVED');
    for (const { task, binding } of prepared) assertBinding(pcrBinding(root, task.pcr_path), binding);
    const changed = git(root, 'diff', '--name-only', 'HEAD').split('\n').filter(Boolean);
    const untracked = git(root, 'ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
    if ([...changed, ...untracked].some(file => !allowed.has(file))) throw new Error('BATCH_INTEGRATION_SCOPE');
    git(root, 'add', '--', ...changed, ...untracked);
    return git(root, 'write-tree');
  };
  const checks = integrationChecks();
  for (const command of checks) {
    // Builders may update controlled derivatives; qualification must inspect a stable whole tree.
    const before = command === 'validate' ? snapshotTree() : null;
    runIntegrationCheck(root, command);
    if (before && snapshotTree() !== before) throw new Error('BATCH_QUALIFIED_TREE_CHANGED');
  }
  const tree = snapshotTree(); beforeCommit?.();
  const message = `Integrate PCR batch ${manifest.batch_id}: ${tasks.map(t => t.task_id).join(', ')}`;
  if (withDocs) {
    const commit = git(root, 'commit-tree', tree, '-p', baseline, '-m', message);
    const candidate = { commit, worktree: candidatePath(root, commit) };
    // Persist before worktree creation or docs execution, so interruption can always resume.
    onCandidate?.(tree, candidate);
    if (snapshotTree() !== tree) throw new Error('BATCH_QUALIFIED_TREE_CHANGED');
    return resumeIntegrationCandidate({ root, baseline, tree, candidate, checks, ...(beforeCommit ? { beforeCommit } : {}), onQualified });
  }
  onQualified(tree, checks);
  if (snapshotTree() !== tree) throw new Error('BATCH_QUALIFIED_TREE_CHANGED');
  git(root, 'commit', '-m', message);
  clean(root);
  if (git(root, 'rev-parse', 'HEAD^{tree}') !== tree || git(root, 'rev-parse', 'HEAD^') !== baseline) throw new Error('BATCH_COMMIT_TREE_MISMATCH');
  return head(root);
}

/** Single-task callers use the same pack gate. */
export function integrateTask({ task, ...options }: IntegrateOptions): string {
  return integrateTasks({ ...options, tasks: [task] });
}
