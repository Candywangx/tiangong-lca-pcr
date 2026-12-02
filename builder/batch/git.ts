import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import type { PcrBinding, FileHashes } from '../lib/pcr-check-receipt.ts';
import { PCR_FILES, pcrBinding } from '../lib/pcr-check-receipt.ts';
import { parseYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { unknownField } from '../../packages/pcr-core/src/types.ts';
import type { BatchTask } from './types.ts';
export function git(root: string, ...args: string[]): string {
  return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}
export function clean(root: string): void {
  if (git(root, 'status', '--porcelain', '--untracked-files=all')) throw new Error(`BATCH_DIRTY_WORKTREE: ${root}`);
}
export function head(root: string): string { return git(root, 'rev-parse', 'HEAD'); }
export function controlledPaths(task: Pick<BatchTask, 'pcr_path'>): string[] {
  if (!/^library\/pcrs\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/u.test(task.pcr_path)) throw new Error('BATCH_CANONICAL_PATH_REQUIRED');
  return PCR_FILES.map(f => `${task.pcr_path}/${f}`);
}
export function ownedWorktree(root: string, branch: string): void {
  if (realpathSync(root) !== root || git(root, 'rev-parse', '--show-toplevel') !== root || git(root, 'branch', '--show-current') !== branch)
    throw new Error('BATCH_WORKTREE_OWNERSHIP: preserve the recorded worktree and branch');
}
export function fileTree(root: string, commit: string, task: Pick<BatchTask, 'pcr_path'>): string {
  return git(root, 'ls-tree', '-r', commit, '--', ...controlledPaths(task));
}
export function requireTaskIdentity(root: string, task: Pick<BatchTask, 'pcr_path' | 'pcr_id'>): void {
  const manifest = parseYaml(readFileSync(path.join(root, task.pcr_path, 'manifest.yaml'), 'utf8'));
  if (unknownField(manifest, 'id') !== task.pcr_id) throw new Error('BATCH_PCR_ID_MISMATCH');
}
export function verifyAuthorScope(root: string, task: BatchTask): string {
  clean(root);
  if (!task.base_commit) throw new Error('BATCH_ASSIGNMENT_REQUIRED');
  const commit = head(root);
  verifyCommitScope(root, task, commit);
  pcrBinding(root, task.pcr_path);
  requireTaskIdentity(root, task);
  return commit;
}
export function verifyCommitScope(root: string, task: BatchTask, commit: string): void {
  if (!task.base_commit) throw new Error("BATCH_ASSIGNMENT_REQUIRED");
  git(root, 'merge-base', '--is-ancestor', task.base_commit, commit);
  const changed = git(root, 'diff', '--name-only', '--no-renames', task.base_commit, commit).split('\n').filter(Boolean);
  const allowed = controlledPaths(task);
  if (changed.some(file => !allowed.includes(file)) || (task.action === 'map_existing' && changed.length) ||
    (task.action !== 'map_existing' && !changed.length)) throw new Error('BATCH_AUTHOR_SCOPE: only the assigned four files may change; map_existing changes none');
  const entries = fileTree(root, commit, task).split('\n');
  if (entries.length !== 4 || entries.some(line => !line.startsWith('100644 blob '))) throw new Error('BATCH_CANONICAL_FILES: four regular non-executable tracked files required');
}
export function commitBinding(root: string, task: BatchTask, commit: string): PcrBinding {
  const files = {} as FileHashes;
  for (const file of PCR_FILES) {
    const bytes = execFileSync("git", ["-C", root, "show", `${commit}:${task.pcr_path}/${file}`], { maxBuffer: 16 * 1024 * 1024 });
    files[file] = createHash("sha256").update(bytes).digest("hex");
  }
  return { pcr_path: task.pcr_path, workspace: "current", files };
}
export function assertDraftTarget(root: string, task: Pick<BatchTask, 'pcr_path' | 'action'>): void {
  root = path.resolve(root); controlledPaths(task);
  const target = path.join(root, task.pcr_path);
  for (let dir = target; dir !== root; dir = path.dirname(dir)) {
    if (existsSync(dir) && lstatSync(dir).isSymbolicLink()) throw new Error('BATCH_UNSAFE_TARGET');
  }
  const exists = existsSync(target);
  if (task.action === 'create_new') { if (exists) throw new Error('BATCH_CREATE_TARGET_EXISTS'); return; }
  if (!exists) throw new Error('BATCH_EXISTING_TARGET_REQUIRED');
  if (task.action === 'map_existing') return;
  const manifest = parseYaml(readFileSync(path.join(target, 'manifest.yaml'), 'utf8'));
  if (['published', 'deprecated'].includes(String(unknownField(manifest, 'status'))) || existsSync(path.join(target, 'release-history.yaml')))
    throw new Error('BATCH_PUBLISHED_CURRENT_IMMUTABLE: use the independent revision workflow');
}
