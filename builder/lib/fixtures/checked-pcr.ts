import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import type { TestContext } from 'node:test';
import { parsePcrMarkdownToStructured, structuredProjectionYaml } from '../markdown-projection.ts';
const sourceFixture = fileURLToPath(new URL('../../fixtures/measurement-44125/', import.meta.url));
const relativePcr = "library/pcrs/metal-products-machinery-and-equipment/special-purpose-machinery/straw-or-fodder-balers-including-pickup-balers";
const canonicalFiles = ["manifest.yaml", "pcr.en-US.md", "pcr.zh-CN.md", "structured.yaml"];
function positiveMarkdown(language: string) {
  const zh = language === "zh-CN";
  const definition = zh
    ? "M = 同一配置的一台完整打捆机的验收净质量，单位 kg；采用 cp_reference_mass 采集。"
    : "M = accepted net mass of one complete baler of the same configuration in kg; collect using cp_reference_mass.";
  const method = zh
    ? "使用经校准的秤称量已验收的完整打捆机，排除运输包装；核对同一配置和验收记录。"
    : "Weigh the accepted complete baler on a calibrated scale, excluding transport packaging; reconcile the same configuration and acceptance record.";
  let markdown = readFileSync(path.join(sourceFixture, "pcr." + language + ".md"), "utf8")
    .replace(/\| (Reference amount|参考数量) \| 1 \|/u, "| $1 | M |")
    .replace(/^- (Normalization basis|归一化基准)[:：].*$/gmu, zh ? "- 归一化基准：每台验收成品打捆机" : "- Normalization basis: per one accepted finished baler")
    .replace(/^(- (?:Amount rule|数量规则)[:：])(?: One accepted finished baler with declared net mass and configuration\.|一台具有所声明净质量和配置的验收成品打捆机。)$/gmu, "$1 M kg");
  markdown = markdown.split("\n").map((line) => {
    if (!line.startsWith("|")) return line;
    const cells = line.split("|");
    const id = cells[1]?.trim().replaceAll("`", "");
    if (id === "reference_mass") cells[5] = " " + definition + " ";
    if (id?.startsWith("cp_")) cells[11] = zh ? " 数量 / 验收打捆机数 " : " quantity / accepted balers ";
    return cells.join("|");
  }).join("\n");
  const protocol = "| cp_reference_mass | final_assembly_acceptance | accepted reference product | acceptance weighing record | " +
    (zh ? "配置；验收净质量 M" : "configuration; accepted net mass M") + " | " + method +
    " | kg | each accepted machine | declared period | reporting facility | accepted net mass per machine | calibrated scale and acceptance record |";
  const calculationHeading = zh ? "### 计算规则" : "### Calculation Rules";
  assert.ok(markdown.includes("\n\n" + calculationHeading));
  return markdown.replace("\n\n" + calculationHeading, "\n" + protocol + "\n\n" + calculationHeading);
}

export function syncProjection(directory: string) {
  const markdown = readFileSync(path.join(directory, "pcr.en-US.md"), "utf8");
  writeFileSync(path.join(directory, "structured.yaml"), structuredProjectionYaml(parsePcrMarkdownToStructured(markdown), { sourceMarkdown: markdown }));
}

export function materialFixture(t: TestContext, { workspace = "current" } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), "pcr-check-cli-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const pcrDir = path.join(root, relativePcr);
  mkdirSync(pcrDir, { recursive: true });
  for (const name of canonicalFiles) cpSync(path.join(sourceFixture, name), path.join(pcrDir, name));
  const directory = workspace === "revision" ? path.join(pcrDir, "revision") : pcrDir;
  if (workspace === "revision") {
    mkdirSync(directory);
    for (const name of canonicalFiles) cpSync(path.join(pcrDir, name), path.join(directory, name));
    renameSync(path.join(directory, "manifest.yaml"), path.join(directory, "manifest.next.yaml"));
  }
  for (const language of ["en-US", "zh-CN"]) writeFileSync(path.join(directory, "pcr." + language + ".md"), positiveMarkdown(language));
  syncProjection(directory);
  return { root, pcrDir, directory, workspace };
}

