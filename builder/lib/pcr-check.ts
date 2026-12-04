import { requireFactualPass } from './factual-review.ts';
import { readFileSync } from 'node:fs';
import { parsePcrMarkdownToStructured } from './markdown-projection.ts';
import { pcrBinding, assertBinding, verifyReceiptCommit, writeMachineReceipt, type MachineReceipt } from './pcr-check-receipt.ts';
import { cliFlowReader, verifyFlowIdentities, verifyMaterials, type FlowReader } from './pcr-check-evidence.ts';
import { resolveMaterialsRoot } from './shared-materials.ts';
export interface PcrCheckOptions {
  factualReview?: string; root?: string; pcr?: unknown; workspace?: unknown; strict?: boolean;
  verifyUuids?: boolean; checkMaterials?: boolean; materialsRoot?: string;
  tiangongCli?: string; receiptOut?: string; commitSha?: string; flowReader?: FlowReader;
}
import path from "node:path";
import { resolvePcrWorkspacePaths } from "./pcr-paths.ts";
import { inspectPcrDirectory } from "./lint-rules.ts";

export function checkPcr({
  root = process.cwd(),
  pcr,
  workspace = "current", strict = false, verifyUuids = false, checkMaterials = false,
  materialsRoot, tiangongCli, receiptOut, commitSha, flowReader, factualReview,
}: PcrCheckOptions = {}) {
  if (!pcr)
    throw Object.assign(new Error("--pcr is required."), {
      code: "PCR_CHECK_TARGET_REQUIRED",
    });
  const paths = resolvePcrWorkspacePaths({
    root: path.resolve(root),
    pcr,
    workspace,
  });
  let initialBinding;
  try { initialBinding = pcrBinding(root, pcr, workspace); } catch { /* Preserve existing inspection diagnostics for unsafe/missing files. */ }
  const inspection = inspectPcrDirectory({
    root: path.resolve(root),
    pcrDir: paths.workspaceDir,
    manifestFileName: path.basename(paths.manifestPath),
    checkManifestLifecycle: true,
    checkBilingualRuleAlignment: true,
    measurementPolicy: "enforce",
    strictAuthoring: strict,
  });
  const result = {
    pcr_path: path.relative(root, paths.pcrDir),
    workspace: paths.workspace,
    problems: inspection.problems,
    warnings: inspection.warnings,
    measurement: inspection.measurement ?? null,
  };
  if (inspection.problems.length || inspection.measurement?.status !== "pass") {
    const code =
      inspection.measurementReviewRequired === true
        ? "PCR_MEASUREMENT_REVIEW_REQUIRED"
        : "PCR_CHECK_FAILED";
    throw Object.assign(
      new Error("Target PCR checks did not establish a complete pass."),
      { code, details: result },
    );
  }
  const binding = pcrBinding(root, pcr, workspace);
  if (!initialBinding) throw new Error("PCR_INPUT_CHANGED_DURING_CHECK");
  assertBinding(binding, initialBinding);
  if (inspection.projection) {
    if (verifyUuids) verifyFlowIdentities(inspection.projection,
      parsePcrMarkdownToStructured(readFileSync(path.join(paths.workspaceDir, 'pcr.zh-CN.md'), 'utf8')),
      flowReader ?? cliFlowReader(tiangongCli));
    if (checkMaterials) verifyMaterials(inspection.projection, resolveMaterialsRoot({ cwd: root, root: materialsRoot }));
  }
  if (factualReview) requireFactualPass(JSON.parse(readFileSync(factualReview, "utf8")) as unknown, binding);
  assertBinding(pcrBinding(root, pcr, workspace), binding);
  if (commitSha) verifyReceiptCommit(root, binding, commitSha);
  const receipt: MachineReceipt = { schema_version: 1, kind: 'pcr-machine-check', ...binding,
    options: { strict, verify_uuids: verifyUuids, check_materials: checkMaterials }, ...(commitSha ? { commit_sha: commitSha } : {}) };
  if (receiptOut) writeMachineReceipt(path.resolve(receiptOut), receipt);
  return { ok: true, ...result, receipt };
}
export const PCR_CHECK_HELP = `Check one PCR without modifying its files or shared indexes.

Usage: node builder/cli/index.ts check --pcr <PCR directory> [--root <repository>] [--workspace current|revision] [--format human|json]

Options: --strict (or --strict-authoring), --verify-uuids, --tiangong-cli <executable or JS/TS entrypoint>
  --factual-review <JSON file> validates the independent review and requires pass.
  --check-materials [--materials-root <dir>], --receipt-out <new JSON file> [--commit-sha <40 hex>]
TIANGONG_LCA_CLI configures the UUID CLI. Materials use the existing shared pcr:materials store.
Receipts bind exact bytes and selected options; checks do not approve methodology.

Checks: four-file contracts, lifecycle, bilingual alignment, structured projection freshness and bounded measurement consistency.
A missing conversion is an error; unsupported relationships require manual review. No machine weight is invented.
JSON success reports measurement coverage, findings and warnings. JSON failures have empty stdout and a stable error/details object on stderr.
Next: repair the selected draft or open revision, sync structured.yaml, repeat check, then run npm run validate.
`;
