import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { createAuthoringPcr } from "../../../builder/lib/pcr-authoring-fixture.ts";
import { lifecycle, syncStructured } from "../../../builder/lib/manifest-lifecycle.ts";
import { renderYaml } from "../../pcr-core/src/yaml-lite.ts";
import { createCiPlan } from "../../../scripts/engineering/ci-plan.ts";
import { verifyChangedPcrs } from "./verify-changed-pcrs.ts";

const sha = (bytes: string | Uint8Array) => "sha256:" + createHash("sha256").update(bytes).digest("hex");

function buildRepoFixture(t: import("node:test").TestContext) {
  const root = realpathSync(mkdtempSync(path.join(tmpdir(), "pcr-inc-web-test-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  const fixture = createAuthoringPcr(root, {
    schemaVersion: 2,
    languages: ["en-US", "zh-CN"],
    titles: {
      "en-US": "Synthetic incremental wheat seed",
      "zh-CN": "合成增量测试小麦种子",
    },
  });
  lifecycle({
    root,
    pcr: fixture.libraryPath,
    status: "active",
    "content-maturity": "reviewed_methodology",
    translation: "zh-CN=reviewed",
  });
  const registryPath = "classifications/aliases/pcr-id-aliases.yaml";
  const registry = renderYaml({
    schema_version: 1,
    registry_kind: "legacy-pcr-id-aliases",
    status: "current",
    aliases: [],
  });
  mkdirSync(path.dirname(path.join(root, registryPath)), { recursive: true });
  writeFileSync(path.join(root, registryPath), registry);
  writeFileSync(
    path.join(root, "library/catalog.yaml"),
    renderYaml({
      schema_version: 1,
      catalog_status: "current",
      pcr_index: "library/indexes/pcr-index.yaml",
      classification_mappings: [],
      pcr_id_aliases: {
        path: registryPath,
        hash_mode: "exact_bytes",
        sha256: sha(registry),
        entry_count: 0,
      },
    }),
  );
  mkdirSync(path.join(root, "library/indexes"), { recursive: true });
  writeFileSync(
    path.join(root, "library/indexes/pcr-index.yaml"),
    renderYaml({
      schema_version: 1,
      index_kind: "tiangong-pcr-material-catalog",
      status: "current",
      summary: { total: 1 },
      pcrs: [{ id: "pcr.agriculture.crops.wheat-seed", path: fixture.libraryPath }],
    }),
  );
  git("init", "-q");
  git("config", "user.name", "Incremental Test");
  git("config", "user.email", "incremental@example.invalid");
  git("add", ".");
  git("commit", "-qm", "base");
  const base = git("rev-parse", "HEAD");

  const enPath = path.join(root, fixture.libraryPath, "pcr.en-US.md");
  writeFileSync(enPath, `${readFileSync(enPath, "utf8")}\n`);
  syncStructured({ root, pcr: fixture.libraryPath });
  git("add", ".");
  git("commit", "-qm", "touch pcr");
  const head = git("rev-parse", "HEAD");
  return { root, base, head, git, sampleDir: fixture.libraryPath };
}

test("verifyChangedPcrs incrementally renders and verifies changed PCRs and rejects invalid inputs", async (t) => {
  const f = buildRepoFixture(t);
  const plan = createCiPlan(f.root, { event: "pull_request", reusable: false, base: f.base, head: f.head });
  assert.equal(plan.mode, "pr-data");

  const result = await verifyChangedPcrs(f.root, plan);
  assert.equal(result.status, "passed");
  assert.deepEqual(result.verifiedPcrs, [f.sampleDir]);
  assert.deepEqual(result.removedPcrs, []);
  assert.ok(result.pages >= 2);
  assert.ok(result.documents >= 2);
  assert.ok(result.downloads >= 1);

  await assert.rejects(
    verifyChangedPcrs(f.root, { ...plan, changedPcrs: ["../outside"] }),
    /Invalid selected PCR directory/u,
  );
  await assert.rejects(
    verifyChangedPcrs(f.root, { ...plan, changedPcrs: [f.sampleDir, f.sampleDir] }),
    /Invalid selected PCR directory/u,
  );

  // Linked directory must fail closed
  const linked = "library/pcrs/agriculture/crops/linked-sample";
  mkdirSync(path.dirname(path.join(f.root, linked)), { recursive: true });
  symlinkSync(path.join(f.root, f.sampleDir), path.join(f.root, linked), process.platform === "win32" ? "junction" : "dir");
  await assert.rejects(
    verifyChangedPcrs(f.root, { ...plan, changedPcrs: [linked] }),
    /must be regular/u,
  );

  // Uncataloged regular directory must fail closed
  const uncataloged = "library/pcrs/agriculture/crops/uncataloged-sample";
  mkdirSync(path.join(f.root, uncataloged), { recursive: true });
  await assert.rejects(
    verifyChangedPcrs(f.root, { ...plan, changedPcrs: [uncataloged] }),
    /absent from material catalog/u,
  );

  // Removed PCR is recorded cleanly without failing
  const missing = "library/pcrs/agriculture/crops/removed-sample";
  const removed = await verifyChangedPcrs(f.root, { ...plan, changedPcrs: [missing] });
  assert.deepEqual(removed.removedPcrs, [missing]);
  assert.deepEqual(removed.verifiedPcrs, []);
});

test("verifyChangedPcrs fails closed on unresolved relative links and supports CLI invocation", async (t) => {
  const f = buildRepoFixture(t);
  const planPath = path.join(f.root, "ci.json");
  const outPath = path.join(f.root, "incremental-web.json");
  const plan = createCiPlan(f.root, { event: "pull_request", reusable: false, base: f.base, head: f.head });
  writeFileSync(planPath, `${JSON.stringify(plan)}\n`);

  const script = fileURLToPath(
    new URL(import.meta.url.endsWith(".js") ? "./verify-changed-pcrs.js" : "./verify-changed-pcrs.ts", import.meta.url),
  );
  const env = {
    ...process.env,
    CI_EVENT_NAME: "pull_request",
    CI_WORKFLOW_INPUTS: "{}",
    CI_FORCE_FULL: "false",
    CI_BASE_SHA: f.base,
    CI_HEAD_SHA: f.head,
  };
  const cli = spawnSync(process.execPath, [script, planPath, outPath], {
    cwd: f.root,
    env,
    encoding: "utf8",
  });
  assert.equal(cli.status, 0, cli.stderr);
  const parsed = JSON.parse(readFileSync(outPath, "utf8")) as { status: string; verifiedPcrs: string[] };
  assert.equal(parsed.status, "passed");
  assert.deepEqual(parsed.verifiedPcrs, [f.sampleDir]);

  const fullEnv = { ...env, CI_FORCE_FULL: "true" };
  const fullOutPath = path.join(f.root, "full-incremental-web.json");
  const mismatch = spawnSync(process.execPath, [script, planPath, fullOutPath], {
    cwd: f.root, env: fullEnv, encoding: "utf8",
  });
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /CI plan changed/u);
  const fullPlanPath = path.join(f.root, "full-ci.json");
  const fullPlan = createCiPlan(f.root, {
    event: "pull_request", reusable: false, base: f.base, head: f.head, forceFull: true,
  });
  writeFileSync(fullPlanPath, `${JSON.stringify(fullPlan)}\n`);
  const fullCli = spawnSync(process.execPath, [script, fullPlanPath, fullOutPath], {
    cwd: f.root, env: fullEnv, encoding: "utf8",
  });
  assert.equal(fullCli.status, 0, fullCli.stderr);
  const fullParsed = JSON.parse(readFileSync(fullOutPath, "utf8")) as { status: string; mode: string };
  assert.equal(fullParsed.status, "passed");
  assert.equal(fullParsed.mode, "full");

  // Usage error returns non-zero
  const badCli = spawnSync(process.execPath, [script], { cwd: f.root, encoding: "utf8" });
  assert.equal(badCli.status, 1);

  // Broken relative link inside changed PCR must fail closed
  const enPath = path.join(f.root, f.sampleDir, "pcr.en-US.md");
  writeFileSync(enPath, `${readFileSync(enPath, "utf8")}\nSee [broken](./does-not-exist.md).\n`);
  syncStructured({ root: f.root, pcr: f.sampleDir });
  f.git("add", ".");
  f.git("commit", "-qm", "add broken relative link");
  const brokenHead = f.git("rev-parse", "HEAD");
  const brokenPlan = createCiPlan(f.root, {
    event: "pull_request",
    reusable: false,
    base: f.head,
    head: brokenHead,
  });
  await assert.rejects(verifyChangedPcrs(f.root, brokenPlan), /unresolved relative source link/u);
});
