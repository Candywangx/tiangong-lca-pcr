import {isUnknownRecord,unknownField,type UnknownRecord} from "../../packages/pcr-core/src/types.ts";
function jsonObject(text:string):UnknownRecord {const raw:unknown=JSON.parse(text);assert.ok(isUnknownRecord(raw));return raw;}
function recordField(raw:unknown,key:string):UnknownRecord {const value=unknownField(raw,key);assert.ok(isUnknownRecord(value));return value;}
function stringsField(raw:unknown,key:string):string[] {const value=unknownField(raw,key);assert.ok(Array.isArray(value)&&value.every(item=>typeof item==="string"));return value;}
function recordsField(raw:unknown,key:string):UnknownRecord[] {const value=unknownField(raw,key);assert.ok(Array.isArray(value)&&value.every(isUnknownRecord));return value;}
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, renameSync, readFileSync, readdirSync, readlinkSync, symlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { materialFixture, syncProjection } from "../lib/fixtures/checked-pcr.ts";


const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
const cli = path.join(repoRoot, "builder/cli/index.ts");
const relativePcr = "library/pcrs/metal-products-machinery-and-equipment/special-purpose-machinery/straw-or-fodder-balers-including-pickup-balers";
const run = (args: string[], cwd = repoRoot) => spawnSync(process.execPath, [cli, "check", ...args], {
  cwd, encoding: "utf8", maxBuffer: 4 * 1024 * 1024, timeout: 15_000,
});

// Include directories and symlink targets as well as exact bytes, so the command
// cannot silently create builder state/catalog files or mutate another workspace.
function snapshot(root: string) {
  return Object.fromEntries(readdirSync(root, { recursive: true, encoding:"utf8" }).sort().map((relative) => {
    const absolute = path.join(root, relative);
    const stat = lstatSync(absolute);
    return [relative, stat.isSymbolicLink() ? { symlink: readlinkSync(absolute) }
      : stat.isDirectory() ? { directory: true } : { bytes: readFileSync(absolute).toString("base64") }];
  }));
}

function inspectReadOnly(fixture: ReturnType<typeof materialFixture>, extraArgs: string[] = []) {
  const before = snapshot(fixture.root);
  const result = run(["--root", fixture.root, "--pcr", relativePcr, "--workspace", fixture.workspace, "--format", "json", ...extraArgs], fixture.root);
  assert.ifError(result.error);
  assert.deepEqual(snapshot(fixture.root), before, "target check must preserve every file and directory");
  return result;
}

function failure(result: ReturnType<typeof run>, code: string) {
  assert.equal(result.status, 1, result.stdout);
  assert.equal(result.stdout, "");
  const parsed = jsonObject(result.stderr);
  assert.equal(parsed.ok, false);
  assert.equal(recordField(parsed,"error").code, code, result.stderr);
  return recordField(parsed,"error").details;
}

function replaceBoth(fixture: ReturnType<typeof materialFixture>, transform:(text:string,language:string)=>string) {
  for (const language of ["en-US", "zh-CN"]) {
    const target = path.join(fixture.directory, "pcr." + language + ".md");
    writeFileSync(target, transform(readFileSync(target, "utf8"), language));
  }
  syncProjection(fixture.directory);
}

test("single PCR check has command-specific help", () => {
  const result = run(["--help"]);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /--workspace/u);
  assert.match(result.stdout, /measurement|计量/iu);
});

test("JSON target-check failures keep stdout empty and return structured errors", () => {
  const result = run(["--pcr", "library/pcrs/missing/category/item", "--format", "json"]);
  assert.notEqual(result.status, 0);
  assert.equal(result.stdout, "");
  const parsed = jsonObject(result.stderr);
  assert.equal(parsed.ok, false);
  assert.ok(recordField(parsed,"error").code);
});

test("target-check rejects unsupported workspace and format", () => {
  for (const args of [["--workspace", "releases"], ["--format", "yaml"]]) {
    assert.notEqual(run(["--pcr", "library/pcrs/missing/category/item", ...args]).status, 0);
  }
});

test("current material four-file check passes without catalog or shared indexes and is read-only", (t) => {
  const fixture = materialFixture(t);
  assert.equal(existsSync(path.join(fixture.root, "library/catalog.yaml")), false);
  assert.equal(existsSync(path.join(fixture.root, "classifications")), false);
  const result = inspectReadOnly(fixture);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, "");
  const parsed = jsonObject(result.stdout);
  assert.equal(parsed.ok, true);
  assert.equal(parsed.workspace, "current");
  assert.equal(parsed.pcr_path, relativePcr);
  assert.deepEqual(parsed.problems, []);
  assert.equal(recordField(parsed,"measurement").status, "pass");
  assert.equal(recordField(parsed,"measurement").check_version, 1);
  assert.equal(recordField(recordField(parsed,"measurement"),"coverage").complete, true);
  const inventoryRows=recordField(recordField(recordField(parsed,"measurement"),"coverage"),"counts").inventory_rows;
  assert.ok(typeof inventoryRows === "number" && inventoryRows > 40);
});

test("revision check uses its actual four-file snapshot without reading current content as the target", (t) => {
  const fixture = materialFixture(t, { workspace: "revision" });
  // Current retains the exact known-conflicting 44125 source; only revision was
  // adapted to M kg. This test exercises workspace selection, not publication.
  const current = failure(inspectReadOnly({ ...fixture, workspace: "current" }), "PCR_CHECK_FAILED");
  assert.equal(recordField(current,"measurement").status, "error");
  const result = inspectReadOnly(fixture);
  assert.equal(result.status, 0, result.stderr);
  const parsed = jsonObject(result.stdout);
  assert.equal(parsed.workspace, "revision");
  assert.equal(recordField(parsed,"measurement").status, "pass");
  assert.deepEqual(parsed.problems, []);
});

test("stale generated projection fails even when measurement semantics pass", (t) => {
  const fixture = materialFixture(t);
  const markdownPath = path.join(fixture.directory, "pcr.en-US.md");
  writeFileSync(markdownPath, readFileSync(markdownPath, "utf8") + "\nAn additional dataset disclosure is required.\n");
  const details = failure(inspectReadOnly(fixture), "PCR_CHECK_FAILED");
  assert.equal(recordField(details,"measurement").status, "pass");
  assert.ok(stringsField(details,"problems").some((problem) => problem.includes("stale structured projection")));
});

test("explicit measurement inconsistency fails with fresh structured projection", (t) => {
  const fixture = materialFixture(t);
  replaceBoth(fixture, (markdown) => markdown.replace(/\| (Reference amount|参考数量) \| M \|/u, "| $1 | 1 |"));
  const details = failure(inspectReadOnly(fixture), "PCR_CHECK_FAILED");
  assert.equal(recordField(details,"measurement").status, "error");
  assert.ok(recordsField(recordField(details,"measurement"),"findings").some((finding) => finding.code === "MEASUREMENT_CONVERSION_MISSING"));
  assert.ok(stringsField(details,"problems").every((problem) => !problem.includes("stale structured projection")));
});

test("unsupported measurement basis fails as manual review with fresh projection", (t) => {
  const fixture = materialFixture(t);
  replaceBoth(fixture, (markdown) => markdown.replace(/^- (Normalization basis|归一化基准)[:：].*$/mu, "- Normalization basis: apply the context-dependent reporting convention"));
  const details = failure(inspectReadOnly(fixture), "PCR_MEASUREMENT_REVIEW_REQUIRED");
  assert.equal(recordField(details,"measurement").status, "manual_review");
  assert.equal(recordField(recordField(details,"measurement"),"coverage").complete, false);
  assert.ok(recordsField(recordField(details,"measurement"),"findings").some((finding) => finding.code === "MEASUREMENT_BASIS_UNSUPPORTED"));
  assert.ok(stringsField(details,"problems").every((problem) => !problem.includes("stale structured projection")));
});

test("unsafe symlinked canonical Markdown fails before inspecting managed input", (t) => {
  const fixture = materialFixture(t);
  const markdown = path.join(fixture.directory, "pcr.en-US.md");
  const outside = path.join(fixture.root, "outside-content.md");
  renameSync(markdown, outside);
  symlinkSync(outside, markdown);
  const details = failure(inspectReadOnly(fixture), "PCR_CHECK_FAILED");
  assert.equal(unknownField(details,"measurement"), null);
  assert.ok(stringsField(details,"problems").some((problem) => /symbolic link|symlink/iu.test(problem)));
});

test("malformed managed UTF-8 fails without modifying the target or creating shared state", (t) => {
  const fixture = materialFixture(t);
  writeFileSync(path.join(fixture.directory, "pcr.zh-CN.md"), Buffer.from([0xc3, 0x28]));
  const details = failure(inspectReadOnly(fixture), "PCR_CHECK_FAILED");
  assert.equal(unknownField(details,"measurement"), null);
  assert.ok(stringsField(details,"problems").some((problem) => /UTF-8/u.test(problem)));
});

test("stale projection takes precedence over pending measurement review", t => {
  const fixture = materialFixture(t);
  replaceBoth(fixture, markdown => markdown.replace(/^- (Normalization basis|归一化基准)[:：].*$/mu, "- Normalization basis: apply the context-dependent reporting convention"));
  const english = path.join(fixture.directory, "pcr.en-US.md");
  writeFileSync(english, readFileSync(english, "utf8") + "\nAdditional author disclosure.\n");
  const details = failure(inspectReadOnly(fixture), "PCR_CHECK_FAILED");
  assert.equal(recordField(details,"measurement").status, "manual_review");
  assert.ok(stringsField(details,"problems").some(problem => problem.includes("stale structured projection")));
});
