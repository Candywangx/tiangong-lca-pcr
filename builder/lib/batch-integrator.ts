import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { readClassificationCoverage } from '../../packages/pcr-core/src/classification-coverage.ts';
import { parseYaml, renderYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { isUnknownRecord, unknownField } from '../../packages/pcr-core/src/types.ts';
import { assertClassificationMapping } from './schema-contracts.ts';
import { assertBinding, pcrBinding, verifyMachineReceipt } from './pcr-check-receipt.ts';
import { requireFactualPass } from './factual-review.ts';
import { checkPcr } from './pcr-check.ts';
import { assertDraftTarget, clean, controlledPaths, fileTree, git, head, requireTaskIdentity, verifyCommitScope, commitBinding } from '../batch/git.ts';
import type { BatchManifest, BatchTask } from '../batch/types.ts';

export const INTEGRATION_CHECKS = ['aliases:build', 'catalog:build', 'validate'] as const;
export interface IntegrateOptions {
  root: string; task: BatchTask; manifest: BatchManifest; baseline: string;
  onQualified: (tree: string, checks: string[]) => void;
}
/** Independent clean-branch assembler. A failed command retains the owned dirty tree for inspection. */
export function integrateTask({ root, task, manifest, baseline, onQualified }: IntegrateOptions): string {
  root = path.resolve(root);
  clean(root);
  if (head(root) !== baseline) throw new Error('BATCH_BASELINE_MOVED');
  const branch = git(root, 'branch', '--show-current');
  if (!branch || branch === 'main' || branch === 'master') throw new Error('BATCH_INTEGRATION_BRANCH_REQUIRED');
  if (task.state !== 'factual_passed' || !task.author_commit || !task.base_commit || !task.author_id || !task.machine || !task.factual)
    throw new Error('BATCH_DUAL_STAMPS_REQUIRED');
  if (fileTree(root, baseline, task) !== fileTree(root, task.base_commit, task)) throw new Error('BATCH_TARGET_CHANGED_SINCE_ASSIGNMENT');
  verifyCommitScope(root, task, task.author_commit);
  const sourceBinding = commitBinding(root, task, task.author_commit);
  verifyMachineReceipt(task.machine, sourceBinding, true);
  if (task.machine.commit_sha && task.machine.commit_sha !== task.author_commit) throw new Error('BATCH_RECEIPT_COMMIT_MISMATCH');
  requireFactualPass(task.factual, sourceBinding, task.author_id);
  assertDraftTarget(root, task);
  const paths = controlledPaths(task);
  if (task.action !== 'map_existing') git(root, 'restore', '--source', task.author_commit, '--staged', '--worktree', '--', ...paths);
  const binding = pcrBinding(root, task.pcr_path);
  verifyMachineReceipt(task.machine, binding, true);
  requireFactualPass(task.factual, binding, task.author_id);
  requireTaskIdentity(root, task);
  // Re-run local deterministic checks; external checks were independently re-run at batch:verify.
  checkPcr({ root, pcr: task.pcr_path, strict: true });
  const adrPath = `docs/adr/batch-${manifest.batch_id}-${task.task_id}.md`;
  const mappingPath = `classifications/mappings/${manifest.classification_system}-${manifest.classification_version}-to-pcr.yaml`;
  const mapping = parseYaml(readFileSync(path.join(root, mappingPath), 'utf8'));
  assertClassificationMapping(mapping);
  if (!isUnknownRecord(mapping) || mapping.schema_version !== 2 || mapping.status !== 'current' || !Array.isArray(mapping.mappings))
    throw new Error('BATCH_CURRENT_ACCEPTED_MAPPING_REQUIRED');
  const entries = readClassificationCoverage({ root, system: manifest.classification_system, version: manifest.classification_version }).entries;
  for (const code of task.cpc_codes) {
    const leaf: unknown = entries.find((entry: unknown) => unknownField(entry, 'code') === code);
    const label = unknownField(leaf, 'label');
    if (typeof label !== 'string' || !label) throw new Error(`BATCH_UNKNOWN_CODE: ${code}`);
    const existing = mapping.mappings.filter((edge: unknown) => unknownField(edge, 'code') === code);
    if (existing.length) {
      if (existing.length !== 1 || unknownField(existing[0], 'pcr_id') !== task.pcr_id || unknownField(existing[0], 'mapping_type') !== task.mapping_type)
        throw new Error(`BATCH_MAPPING_CONFLICT: ${code}; existing accepted edges cannot be replaced`);
      continue;
    }
    mapping.mappings.push({ code, label, pcr_id: task.pcr_id, mapping_type: task.mapping_type, confidence: 'reviewed',
      acceptance: { status: 'accepted', decided_by: manifest.approved_by, decided_at_utc: manifest.approved_at_utc, decision_ref: adrPath } });
  }
  assertClassificationMapping(mapping);
  mkdirSync(path.join(root, 'docs/adr'), { recursive: true });
  writeFileSync(path.join(root, adrPath), `# Batch ${manifest.batch_id}: ${task.task_id}\n\n` +
    `Decision: ${manifest.decision}\n\nApproved by ${manifest.approved_by} at ${manifest.approved_at_utc}.\n\n` +
    `Reuse search: ${task.reuse_search}\n\nSemantic boundary: ${task.rationale}\n\n` +
    `Accept ${task.mapping_type} from CPC ${manifest.classification_version} ${task.cpc_codes.join(', ')} to ${task.pcr_id} (${task.pcr_path}).\n\n` +
    `Author commit: ${task.author_commit}; author: ${task.author_id}; independent reviewer: ${task.factual.reviewer_id}.\n\n` +
    'Classification acceptance is not methodology/translation approval or publication.\n\n' +
    '```json\n' + JSON.stringify({ machine: task.machine, factual: task.factual }, null, 2) + '\n```\n', { flag: 'wx' });
  writeFileSync(path.join(root, mappingPath), renderYaml(mapping));
  for (const command of INTEGRATION_CHECKS) {
    const result = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', command], { cwd: root, stdio: ['ignore', 2, 2], timeout: 60 * 60 * 1000 });
    if (result.error || result.status !== 0) throw new Error(`BATCH_QUALIFICATION_FAILED: ${command}; inspect retained integration tree`);
  }
  assertBinding(pcrBinding(root, task.pcr_path), binding);
  const allowed = new Set([...paths, mappingPath, adrPath, 'classifications/aliases/pcr-id-aliases.yaml',
    'library/catalog.yaml', 'library/indexes/pcr-index.yaml', ...git(root, 'ls-files', 'classifications/indexes/').split('\n')]);
  const changed = git(root, 'diff', '--name-only', 'HEAD').split('\n').filter(Boolean);
  const untracked = git(root, 'ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
  if ([...changed, ...untracked].some(file => !allowed.has(file))) throw new Error('BATCH_INTEGRATION_SCOPE');
  git(root, 'add', '--', ...changed, ...untracked);
  const tree = git(root, 'write-tree'); onQualified(tree, [...INTEGRATION_CHECKS]);
  git(root, 'commit', '-m', `Integrate PCR batch ${manifest.batch_id}/${task.task_id}`);
  clean(root);
  return head(root);
}
