import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readdirSync, realpathSync, symlinkSync, type Stats } from "node:fs";
import path from "node:path";

import { errorCode } from "./domain.ts";
import { GoalHarnessError } from "./errors.ts";

interface WorktreeOptions { projectRoot: string; worktreePath: string; commit: string; branch: string }
export interface GoalWorktree { created: boolean; path: string; commit: string; branch: string }
export function ensureGoalWorktree({ projectRoot, worktreePath, commit, branch }: WorktreeOptions): GoalWorktree {
  const resolvedRoot = realpathSync(projectRoot);
  const resolvedPath = resolvePathWithRealAncestor(worktreePath);
  const relative = path.relative(resolvedRoot, resolvedPath);
  if (relative === "" || relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new GoalHarnessError("GOAL_WORKTREE_PATH_INVALID", `Worktree must be inside project root: ${resolvedPath}`);
  }
  if (existsSync(resolvedPath)) {
    const actualCommit = git(resolvedPath, ["rev-parse", "HEAD"]);
    const actualBranch = git(resolvedPath, ["branch", "--show-current"]);
    if (actualCommit !== commit || actualBranch !== branch) {
      throw new GoalHarnessError("GOAL_WORKTREE_CONFLICT", `Existing worktree does not match requested baseline: ${resolvedPath}`, {
        expected_commit: commit,
        actual_commit: actualCommit,
        expected_branch: branch,
        actual_branch: actualBranch,
      });
    }
    ensureWorkspaceDependencies({ projectRoot: resolvedRoot, worktreePath: resolvedPath });
    return { created: false, path: resolvedPath, commit: actualCommit, branch: actualBranch };
  }
  mkdirSync(path.dirname(resolvedPath), { recursive: true });
  try {
    execFileSync("git", ["worktree", "add", "-b", branch, resolvedPath, commit], {
      cwd: resolvedRoot,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
  } catch (error) {
    throw new GoalHarnessError("GOAL_WORKTREE_CREATE_FAILED", `Cannot create worktree ${resolvedPath}: ${errorDetail(error)}`);
  }
  ensureWorkspaceDependencies({ projectRoot: resolvedRoot, worktreePath: resolvedPath });
  return { created: true, path: resolvedPath, commit: git(resolvedPath, ["rev-parse", "HEAD"]), branch };
}

export function ensureWorkspaceDependencies({ projectRoot, worktreePath }: Pick<WorktreeOptions, "projectRoot" | "worktreePath">): { available: boolean; linked: string[] } {
  const sourceRoot = path.join(projectRoot, "node_modules");
  const sourceStat = lstatOrNull(sourceRoot);
  if (sourceStat === null) return { available: false, linked: [] };
  if (!sourceStat.isDirectory() || sourceStat.isSymbolicLink()) {
    throw new GoalHarnessError("GOAL_WORKTREE_DEPENDENCY_SOURCE_INVALID", `Project dependency root must be a real directory: ${sourceRoot}`);
  }
  const targetRoot = path.join(worktreePath, "node_modules");
  let targetStat = lstatOrNull(targetRoot);
  if (targetStat === null) {
    mkdirSync(targetRoot, { mode: 0o755 });
    targetStat = lstatSync(targetRoot);
  }
  if (!targetStat.isDirectory() || targetStat.isSymbolicLink()) {
    throw new GoalHarnessError("GOAL_WORKTREE_DEPENDENCY_PATH_INVALID", `Worktree dependency root must be a real directory: ${targetRoot}`);
  }
  const linked: string[] = [];
  for (const entry of readdirSync(sourceRoot, { withFileTypes: true })) {
    const source = path.join(sourceRoot, entry.name);
    const target = path.join(targetRoot, entry.name);
    const entryStat = lstatOrNull(target);
    if (entryStat !== null) {
      if (!entryStat.isSymbolicLink()) {
        throw new GoalHarnessError("GOAL_WORKTREE_DEPENDENCY_CONFLICT", `Dependency mirror entry is not the expected link: ${target}`);
      }
      let targetRealPath: string;
      try {
        targetRealPath = realpathSync(target);
      } catch {
        throw new GoalHarnessError("GOAL_WORKTREE_DEPENDENCY_CONFLICT", `Dependency mirror entry is not the expected link: ${target}`);
      }
      if (targetRealPath !== realpathSync(source)) {
        throw new GoalHarnessError("GOAL_WORKTREE_DEPENDENCY_CONFLICT", `Dependency mirror entry is not the expected link: ${target}`);
      }
      continue;
    }
    symlinkSync(source, target, process.platform === "win32" && entry.isDirectory() ? "junction" : undefined);
    linked.push(entry.name);
  }
  return { available: true, linked };
}

function lstatOrNull(targetPath: string): Stats | null {
  try {
    return lstatSync(targetPath);
  } catch (error) {
    if (errorCode(error) === "ENOENT") return null;
    throw error;
  }
}

function resolvePathWithRealAncestor(inputPath: string): string {
  const segments: string[] = [];
  let current = path.resolve(inputPath);
  for (;;) {
    try {
      return path.join(realpathSync(current), ...segments);
    } catch (error) {
      if (errorCode(error) !== "ENOENT") throw error;
      const parent = path.dirname(current);
      if (parent === current) {
        throw new GoalHarnessError("GOAL_WORKTREE_PATH_INVALID", `Worktree path has no existing ancestor: ${inputPath}`);
      }
      segments.unshift(path.basename(current));
      current = parent;
    }
  }
}

function git(root: string, args: readonly string[]): string {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function errorDetail(error: unknown): string {
  const stderr: unknown = error !== null && typeof error === "object" ? Reflect.get(error, "stderr") : undefined;
  return stderr ? String(stderr) : error instanceof Error ? error.message : String(error);
}
