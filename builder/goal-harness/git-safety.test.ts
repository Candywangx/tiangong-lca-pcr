import {item,goalError} from "./fixtures/assertions.ts";
import {jsonRecord,records} from "./domain.ts";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, mkdtempSync, realpathSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { createSyntheticBaseline } from "./synthetic-baseline.ts";
import { captureExpectedFiles, captureExpectedFilesFromCommit, landFilesCas } from "./landing.ts";
import { ensureGoalWorktree, ensureWorkspaceDependencies } from "./worktrees.ts";

function git(root:string, args:string[]) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

function fixtureRepo() {
  const root = realpathSync(mkdtempSync(path.join(tmpdir(), "tiangong-goal-git-")));
  git(root, ["init", "-q"]);
  git(root, ["config", "user.name", "Goal Test"]);
  git(root, ["config", "user.email", "goal@example.invalid"]);
  mkdirSync(path.join(root, "library/pcrs/category/item"), { recursive: true });
  writeFileSync(path.join(root, ".gitignore"), ".env\nnode_modules/\nstate/\n.worktrees/\n");
  writeFileSync(path.join(root, "tracked.txt"), "base\n");
  writeFileSync(path.join(root, "library/pcrs/category/item/manifest.yaml"), "content_maturity: empty_scaffold\n");
  git(root, ["add", "."]);
  git(root, ["commit", "-qm", "base"]);
  return root;
}

test("synthetic baseline captures explicit dirty files without changing the real index, HEAD, or working tree", () => {
  const root = fixtureRepo();
  try {
    writeFileSync(path.join(root, "tracked.txt"), "dirty allowed\n");
    writeFileSync(path.join(root, "allowed-adr.md"), "allowed untracked\n");
    writeFileSync(path.join(root, ".env"), "secret=value\n");
    writeFileSync(path.join(root, "not-allowed.txt"), "must stay out\n");
    const before = {
      head: git(root, ["rev-parse", "HEAD"]),
      index: git(root, ["write-tree"]),
      status: git(root, ["status", "--short", "--untracked-files=all"]),
    };
    const result = createSyntheticBaseline({
      projectRoot: root,
      goalId: "fixture-goal",
      trackedRoots: ["tracked.txt", "library"],
      untrackedAllowlist: ["allowed-adr.md"],
      stateDir: path.join(root, "state/fixture-goal"),
    });
    assert.equal(git(root, ["show", `${result.commit}:tracked.txt`]), "dirty allowed");
    assert.equal(git(root, ["show", `${result.commit}:allowed-adr.md`]), "allowed untracked");
    assert.throws(() => git(root, ["show", `${result.commit}:.env`]));
    assert.throws(() => git(root, ["show", `${result.commit}:not-allowed.txt`]));
    assert.equal(git(root, ["rev-parse", "HEAD"]), before.head);
    assert.equal(git(root, ["write-tree"]), before.index);
    assert.equal(git(root, ["status", "--short", "--untracked-files=all"]), before.status);
    assert.equal(result.ref, "refs/tiangong-goals/fixture-goal/baseline");
    assert.equal(item(result.files["tracked.txt"]).kind, "file");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("synthetic baseline rejects sensitive and escaping allowlist paths", () => {
  const root = fixtureRepo();
  try {
    writeFileSync(path.join(root, ".env"), "secret=value\n");
    assert.throws(
      () => createSyntheticBaseline({
        projectRoot: root,
        goalId: "bad",
        trackedRoots: ["tracked.txt"],
        untrackedAllowlist: [".env"],
        stateDir: path.join(root, "state/bad"),
      }),
      (error) => goalError(error).code === "GOAL_BASELINE_SENSITIVE_PATH",
    );
    assert.throws(
      () => createSyntheticBaseline({
        projectRoot: root,
        goalId: "bad-escape",
        trackedRoots: ["tracked.txt"],
        untrackedAllowlist: ["../outside"],
        stateDir: path.join(root, "state/bad-escape"),
      }),
      (error) => goalError(error).code === "GOAL_PATH_INVALID",
    );
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("worktree creation is idempotent and isolated from the dirty primary tree", () => {
  const root = fixtureRepo();
  try {
    mkdirSync(path.join(root, "node_modules/ajv"), { recursive: true });
    writeFileSync(path.join(root, "node_modules/ajv/package.json"), "{}\n");
    writeFileSync(path.join(root, "tracked.txt"), "dirty\n");
    const baseline = createSyntheticBaseline({
      projectRoot: root,
      goalId: "worktree-fixture",
      trackedRoots: ["tracked.txt", "library"],
      untrackedAllowlist: [],
      stateDir: path.join(root, "state/worktree-fixture"),
    });
    const worktreePath = path.join(root, ".worktrees/author-one");
    const first = ensureGoalWorktree({ projectRoot: root, worktreePath, commit: item(baseline.commit), branch: "goal/author-one" });
    const second = ensureGoalWorktree({ projectRoot: root, worktreePath, commit: item(baseline.commit), branch: "goal/author-one" });
    assert.equal(first.created, true);
    assert.equal(second.created, false);
    assert.equal(git(worktreePath, ["rev-parse", "HEAD"]), baseline.commit);
    assert.equal(readFileSync(path.join(worktreePath, "tracked.txt"), "utf8"), "dirty\n");
    assert.equal(lstatSync(path.join(worktreePath, "node_modules")).isDirectory(), true);
    assert.equal(lstatSync(path.join(worktreePath, "node_modules/ajv")).isSymbolicLink(), true);
    assert.equal(git(worktreePath, ["status", "--short", "--untracked-files=all"]), "");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("CAS landing is idempotent and fails closed on a dirty-main conflict", () => {
  const root = fixtureRepo();
  const source = realpathSync(mkdtempSync(path.join(tmpdir(), "tiangong-goal-source-")));
  try {
    const relative = "library/pcrs/category/item/manifest.yaml";
    mkdirSync(path.dirname(path.join(source, relative)), { recursive: true });
    writeFileSync(path.join(source, relative), "content_maturity: authored_methodology\n");
    const expected = captureExpectedFiles(root, [relative]);
    const stateDir = path.join(root, "state/landing");
    const landed = landFilesCas({ projectRoot: root, sourceRoot: source, paths: [relative], expected, stateDir, snapshotId: "snapshot-1" });
    assert.equal(landed.status, "landed");
    assert.equal(readFileSync(path.join(root, relative), "utf8"), "content_maturity: authored_methodology\n");
    assert.equal(landFilesCas({ projectRoot: root, sourceRoot: source, paths: [relative], expected, stateDir, snapshotId: "snapshot-1" }).status, "already_landed");

    writeFileSync(path.join(source, relative), "version: second\n");
    const secondExpected = captureExpectedFiles(root, [relative]);
    writeFileSync(path.join(root, relative), "user edit\n");
    assert.throws(
      () => landFilesCas({ projectRoot: root, sourceRoot: source, paths: [relative], expected: secondExpected, stateDir, snapshotId: "snapshot-2" }),
      (error) => goalError(error).code === "GOAL_LAND_CAS_CONFLICT" && item(records(goalError(error).details.conflicts)[0]).path === relative,
    );
    assert.equal(readFileSync(path.join(root, relative), "utf8"), "user edit\n");
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(source, { recursive: true, force: true });
  }
});

test("CAS landing uses validated commit bytes after the integration worktree is edited", () => {
  const root = fixtureRepo();
  try {
    const relative = "library/pcrs/category/item/manifest.yaml";
    const baseline = git(root, ["rev-parse", "HEAD"]);
    const source = path.join(root, ".worktrees/integration");
    git(root, ["worktree", "add", "--detach", source, baseline]);
    writeFileSync(path.join(source, relative), "validated methodology\n");
    git(source, ["add", "--", relative]);
    git(source, ["commit", "-qm", "validated integration"]);
    const integrationCommit = git(source, ["rev-parse", "HEAD"]);
    const stateDir = path.join(root, "state/commit-landing");
    const expected = captureExpectedFiles(root, [relative]);
    writeFileSync(path.join(source, relative), "unvalidated post-review edit\n");

    const result = landFilesCas({ projectRoot: root, sourceRoot: source, sourceCommit: integrationCommit,
      paths: [relative], expected, stateDir, snapshotId: "snapshot-pinned" });

    assert.equal(readFileSync(path.join(root, relative), "utf8"), "validated methodology\n");
    assert.equal(readFileSync(path.join(source, relative), "utf8"), "unvalidated post-review edit\n");
    assert.equal(result.status, "landed");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("baseline fingerprints support generated files larger than Node's default child-process buffer", () => {
  const root = fixtureRepo();
  try {
    const relative = "library/catalog.yaml";
    const content = `catalog:\n${"  - pcr: generated-entry\n".repeat(60_000)}`;
    writeFileSync(path.join(root, relative), content);
    git(root, ["add", relative]);
    git(root, ["commit", "-qm", "large generated catalog"]);
    const commit = git(root, ["rev-parse", "HEAD"]);

    const expected = captureExpectedFilesFromCommit(root, commit, [relative]);
    assert.equal(item(expected[relative]).kind, "file");
    assert.equal(item(expected[relative]).size, Buffer.byteLength(content));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("CAS landing resumes an interrupted prepared journal without overwriting a newer user edit", () => {
  const root = fixtureRepo();
  const source = realpathSync(mkdtempSync(path.join(tmpdir(), "tiangong-goal-source-")));
  try {
    const relative = "library/pcrs/category/item/manifest.yaml";
    const stateDir = path.join(root, "state/landing-recovery");
    const operationDir = path.join(stateDir, "landings/snapshot-recover");
    const staged = path.join(operationDir, "stage", relative);
    mkdirSync(path.dirname(path.join(source, relative)), { recursive: true });
    mkdirSync(path.dirname(staged), { recursive: true });
    writeFileSync(path.join(source, relative), "content_maturity: authored_methodology\n");
    writeFileSync(staged, "content_maturity: authored_methodology\n");
    const expected = captureExpectedFiles(root, [relative]);
    const sourceFingerprint = captureExpectedFiles(source, [relative])[relative];
    mkdirSync(operationDir, { recursive: true });
    writeFileSync(path.join(operationDir, "journal.json"), `${JSON.stringify({
      schema_version: 1,
      snapshot_id: "snapshot-recover",
      status: "applying",
      paths: [relative],
      expected,
      sources: [{ repoPath: relative, absolutePath: path.join(source, relative), fingerprint: sourceFingerprint }],
    }, null, 2)}\n`);

    const journalPath = path.join(operationDir, "journal.json");
    for (const status of ["prepared", "applying"]) {
      const journal = jsonRecord(readFileSync(journalPath, "utf8"));
      writeFileSync(journalPath, `${JSON.stringify({ ...journal, status }, null, 2)}\n`);
      const beforeJournal = readFileSync(journalPath);
      const beforeDestination = readFileSync(path.join(root, relative));
      const preview = landFilesCas({ projectRoot: root, sourceRoot: source, paths: [relative], expected, stateDir, snapshotId: "snapshot-recover", dryRun: true });
      assert.deepEqual(readFileSync(path.join(root, relative)), beforeDestination);
      assert.deepEqual(readFileSync(journalPath), beforeJournal);
      assert.equal(preview.status, "dry_run");
    }

    const recovered = landFilesCas({ projectRoot: root, sourceRoot: source, paths: [relative], expected, stateDir, snapshotId: "snapshot-recover" });
    assert.equal(recovered.status, "recovered_landing");
    assert.equal(readFileSync(path.join(root, relative), "utf8"), "content_maturity: authored_methodology\n");

    const conflictState = path.join(root, "state/landing-recovery-conflict");
    const conflictOperation = path.join(conflictState, "landings/snapshot-conflict");
    mkdirSync(path.join(conflictOperation, "stage", path.dirname(relative)), { recursive: true });
    writeFileSync(path.join(conflictOperation, "stage", relative), "content_maturity: authored_methodology\n");
    const landedExpected = captureExpectedFiles(root, [relative]);
    writeFileSync(path.join(conflictOperation, "journal.json"), `${JSON.stringify({
      schema_version: 1,
      snapshot_id: "snapshot-conflict",
      status: "applying",
      paths: [relative],
      expected: landedExpected,
      sources: [{ repoPath: relative, absolutePath: path.join(source, relative), fingerprint: sourceFingerprint }],
    }, null, 2)}\n`);
    writeFileSync(path.join(root, relative), "newer user edit\n");
    assert.throws(
      () => landFilesCas({ projectRoot: root, sourceRoot: source, paths: [relative], expected: landedExpected, stateDir: conflictState, snapshotId: "snapshot-conflict" }),
      (error) => goalError(error).code === "GOAL_LAND_RECOVERY_CONFLICT" && item(records(goalError(error).details.conflicts)[0]).path === relative,
    );
    assert.equal(readFileSync(path.join(root, relative), "utf8"), "newer user edit\n");
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(source, { recursive: true, force: true });
  }
});

test("CAS landing detects dangling symlinks in destination/source and unlinks expected dangling symlinks on delete", { skip: process.platform === "win32" ? "Creating symbolic links requires host privileges" : false }, () => {
  const root = fixtureRepo();
  const source = realpathSync(mkdtempSync(path.join(tmpdir(), "tiangong-goal-dangling-source-")));
  try {
    const relative = "library/pcrs/category/item/dangling.txt";
    const destination = path.join(root, relative);
    const missingTarget = path.join(root, "does-not-exist-target");

    // 1. Dangling symlink at destination is classified as symlink (not missing) and triggers CAS conflict against expected missing.
    const expectedMissing = captureExpectedFiles(root, [relative]);
    assert.equal(item(expectedMissing[relative]).kind, "missing");
    symlinkSync(missingTarget, destination);
    const actualDangling = captureExpectedFiles(root, [relative]);
    assert.equal(item(actualDangling[relative]).kind, "symlink");
    mkdirSync(path.dirname(path.join(source, relative)), { recursive: true });
    writeFileSync(path.join(source, relative), "fresh content\n");
    assert.throws(
      () => landFilesCas({
        projectRoot: root,
        sourceRoot: source,
        paths: [relative],
        expected: expectedMissing,
        stateDir: path.join(root, "state/dangling-conflict"),
        snapshotId: "snapshot-dangling-conflict",
      }),
      (error) => goalError(error).code === "GOAL_LAND_CAS_CONFLICT",
    );

    // 2. Dangling symlink in sourceRoot is rejected as GOAL_LAND_SOURCE_INVALID instead of silently treated as missing.
    rmSync(path.join(source, relative));
    symlinkSync(path.join(source, "absent-source-target"), path.join(source, relative));
    assert.throws(
      () => landFilesCas({
        projectRoot: root,
        sourceRoot: source,
        paths: [relative],
        expected: actualDangling,
        stateDir: path.join(root, "state/dangling-source"),
        snapshotId: "snapshot-dangling-source",
      }),
      (error) => goalError(error).code === "GOAL_LAND_SOURCE_INVALID",
    );
    rmSync(path.join(source, relative));

    // 3. When source deletes the path and destination is an expected dangling symlink, landFilesCas unlinks it.
    const deleted = landFilesCas({
      projectRoot: root,
      sourceRoot: source,
      paths: [relative],
      expected: actualDangling,
      stateDir: path.join(root, "state/dangling-delete"),
      snapshotId: "snapshot-dangling-delete",
    });
    assert.equal(deleted.status, "landed");
    assert.equal(item(captureExpectedFiles(root, [relative])[relative]).kind, "missing");

    // 4. Recovery journal deletion also unlinks an expected dangling symlink.
    symlinkSync(missingTarget, destination);
    const recoverExpected = captureExpectedFiles(root, [relative]);
    const recoverState = path.join(root, "state/dangling-recover");
    const operationDir = path.join(recoverState, "landings/snapshot-dangling-recover");
    mkdirSync(operationDir, { recursive: true });
    writeFileSync(path.join(operationDir, "journal.json"), `${JSON.stringify({
      schema_version: 1,
      snapshot_id: "snapshot-dangling-recover",
      status: "applying",
      paths: [relative],
      expected: recoverExpected,
      sources: [{ repoPath: relative, absolutePath: path.join(source, relative), fingerprint: { kind: "missing", sha256: null, size: 0 } }],
    }, null, 2)}\n`);
    const recovered = landFilesCas({
      projectRoot: root,
      sourceRoot: source,
      paths: [relative],
      expected: recoverExpected,
      stateDir: recoverState,
      snapshotId: "snapshot-dangling-recover",
    });
    assert.equal(recovered.status, "recovered_landing");
    assert.equal(item(captureExpectedFiles(root, [relative])[relative]).kind, "missing");
  } finally {
    rmSync(root, { recursive: true, force: true });
    rmSync(source, { recursive: true, force: true });
  }
});

test("worktree containment handles symlinked parent roots (macOS /tmp pattern), rejects escapes, and catches dangling node_modules symlinks", { skip: process.platform === "win32" ? "Creating symbolic links requires host privileges" : false }, () => {
  const outer = realpathSync(mkdtempSync(path.join(tmpdir(), "tiangong-goal-worktree-alias-")));
  const realRoot = path.join(outer, "real-repo");
  const aliasParent = path.join(outer, "alias-parent");
  const aliasRoot = path.join(aliasParent, "repo");
  try {
    mkdirSync(realRoot, { recursive: true });
    git(realRoot, ["init", "-q"]);
    git(realRoot, ["config", "user.name", "Goal Test"]);
    git(realRoot, ["config", "user.email", "goal@example.invalid"]);
    writeFileSync(path.join(realRoot, "tracked.txt"), "base\n");
    writeFileSync(path.join(realRoot, ".gitignore"), "node_modules/\n.worktrees/\n");
    git(realRoot, ["add", "."]);
    git(realRoot, ["commit", "-qm", "base"]);
    const commit = git(realRoot, ["rev-parse", "HEAD"]);
    mkdirSync(path.join(realRoot, "node_modules/ajv"), { recursive: true });
    writeFileSync(path.join(realRoot, "node_modules/ajv/package.json"), "{}\n");

    mkdirSync(aliasParent, { recursive: true });
    symlinkSync(realRoot, aliasRoot);

    // Valid worktree path via symlinked parent root succeeds even before .worktrees exists.
    const created = ensureGoalWorktree({
      projectRoot: aliasRoot,
      worktreePath: path.join(aliasRoot, ".worktrees/author-alias"),
      commit,
      branch: "goal/author-alias",
    });
    assert.equal(created.created, true);
    assert.equal(created.path, path.join(realRoot, ".worktrees/author-alias"));

    // Rejects parent directory (relative === "..") and paths outside projectRoot.
    assert.throws(
      () => ensureGoalWorktree({ projectRoot: aliasRoot, worktreePath: outer, commit, branch: "goal/parent-dir" }),
      (error) => goalError(error).code === "GOAL_WORKTREE_PATH_INVALID",
    );
    assert.throws(
      () => ensureGoalWorktree({ projectRoot: aliasRoot, worktreePath: path.join(outer, "outside-wt"), commit, branch: "goal/outside" }),
      (error) => goalError(error).code === "GOAL_WORKTREE_PATH_INVALID",
    );

    // Rejects symlinked worktree parent that escapes projectRoot.
    const outsideDir = path.join(outer, "escape-target");
    mkdirSync(outsideDir);
    symlinkSync(outsideDir, path.join(realRoot, ".worktrees/escape-link"));
    assert.throws(
      () => ensureGoalWorktree({ projectRoot: aliasRoot, worktreePath: path.join(aliasRoot, ".worktrees/escape-link/child"), commit, branch: "goal/escape" }),
      (error) => goalError(error).code === "GOAL_WORKTREE_PATH_INVALID",
    );

    // Dangling symlink in worktree/node_modules/<pkg> throws GOAL_WORKTREE_DEPENDENCY_CONFLICT instead of EEXIST.
    rmSync(path.join(created.path, "node_modules/ajv"));
    symlinkSync(path.join(outer, "nonexistent-pkg"), path.join(created.path, "node_modules/ajv"));
    assert.throws(
      () => ensureWorkspaceDependencies({ projectRoot: realRoot, worktreePath: created.path }),
      (error) => goalError(error).code === "GOAL_WORKTREE_DEPENDENCY_CONFLICT",
    );

    // Dangling symlink as worktree/node_modules throws GOAL_WORKTREE_DEPENDENCY_PATH_INVALID.
    rmSync(path.join(created.path, "node_modules"), { recursive: true, force: true });
    symlinkSync(path.join(outer, "nonexistent-nm"), path.join(created.path, "node_modules"));
    assert.throws(
      () => ensureWorkspaceDependencies({ projectRoot: realRoot, worktreePath: created.path }),
      (error) => goalError(error).code === "GOAL_WORKTREE_DEPENDENCY_PATH_INVALID",
    );
  } finally {
    rmSync(outer, { recursive: true, force: true });
  }
});
