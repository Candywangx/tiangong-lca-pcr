import { lstatSync, mkdirSync, readdirSync, statSync, symlinkSync } from 'node:fs';
import path from 'node:path';

/** Keep node_modules/ a real, Git-ignored directory; reuse only its immediate children. */
export function attachWorktreeDependencies(sourceRoot: string, worktree: string): void {
  for (const relative of ['node_modules', 'packages/pcr-docs/node_modules']) attachDirectory(sourceRoot, worktree, relative);
}
function attachDirectory(sourceRoot: string, worktree: string, relative: string): void {
  const source = path.resolve(sourceRoot, relative);
  if (!statSync(source, { throwIfNoEntry: false })?.isDirectory()) return;
  const target = path.resolve(worktree, relative);
  const existing = lstatSync(target, { throwIfNoEntry: false });
  if (existing && !existing.isDirectory()) throw new Error(`BATCH_DEPENDENCY_DIRECTORY_REQUIRED: ${relative} must be a real directory`);
  mkdirSync(target, { recursive: true });
  for (const name of readdirSync(source).sort()) {
    const destination = path.join(target, name);
    if (lstatSync(destination, { throwIfNoEntry: false })) continue;
    const original = path.join(source, name);
    const type = statSync(original).isDirectory() ? (process.platform === 'win32' ? 'junction' : 'dir') : 'file';
    symlinkSync(original, destination, type);
  }
}
