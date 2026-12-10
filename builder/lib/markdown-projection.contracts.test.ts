import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { NormativeProjectionError } from "../../packages/pcr-core/src/compiler/normative-projection.ts";
import { parsePcrMarkdownToStructured } from "./markdown-projection.ts";
import { normalizeHeader, parseTable, tableCell } from "./markdown-table.ts";

test("Chinese functional-unit labels preserve canonical keys beside the reference definition", () => {
  const source = [
    "## 3. 参考流", "",
    "| 字段 | 值 |", "| --- | --- |",
    "| What | 原封小麦零售服务 |",
    "| How much | 净重 1 kg 小麦对应的服务 |",
    "| How well | 原封且符合声明等级 |",
    "| How long or cycle | 门店接收到买方交付 |",
    "| reference_flow_link | retail_service |", "",
    "| 字段 | 值 |", "| --- | --- |",
    "| Reference amount | 1 |",
    "| Reference product flow | 小麦零售服务 |",
    "| Reference flow property | Number of items |",
    "| Reference unit group | Number of items |",
    "| Reference unit | item |",
    "| Required qualifiers | 门店; 包装规格 |", "",
  ].join("\n");
  const labels = new Map([
    ["What", "参考对象"], ["How much", "数量要求"],
    ["How well", "性能要求"], ["How long or cycle", "使用寿命或周期"],
    ["Reference amount", "参考数量"], ["Reference product flow", "参考产品流"],
    ["Reference flow property", "参考流属性"], ["Reference unit group", "参考单位组"],
    ["Reference unit", "参考单位"], ["Required qualifiers", "必需限定信息"],
  ]);
  const localized = source.replace(/^\| ([^|]+) \|/gmu, (row, label: string) =>
    labels.has(label) ? `| ${labels.get(label)} |` : row,
  );
  const before = parsePcrMarkdownToStructured(source);
  const after = parsePcrMarkdownToStructured(localized);
  assert.ok(after.functionalUnit);
  assert.ok(after.referenceFlowDefinition);
  assert.deepEqual(after.functionalUnit, before.functionalUnit);
  assert.deepEqual(after.referenceFlowDefinition, before.referenceFlowDefinition);
  assert.equal(after.functionalUnit.what, "原封小麦零售服务");
  assert.equal(after.functionalUnit.how_much, "净重 1 kg 小麦对应的服务");
  assert.equal(after.referenceFlowDefinition.reference_amount, "1");
});

test("localized calculation, quality and source headers retain every projected field", () => {
  const source = [
    "## 8. 前景数据采集、计算与质量规则", "",
    "### 计算规则", "",
    "| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |",
    "| --- | --- | --- | --- | --- | --- |",
    "| calc_material | 零售 | M / N | M; N | kg/service | method-source |", "",
    "### 数据质量要求", "",
    "| requirement_id | Applies to | Requirement | Evidence |",
    "| --- | --- | --- | --- |",
    "| quality_mass | 零售 | 使用匹配期间的实测质量。 | 称量台账 |", "",
    "## 11. 数据源", "",
    "| Source id | Type | Title | Reference | Used for |",
    "| --- | --- | --- | --- | --- |",
    "| method-source | secondary_dataset | 标题 | https://example.org/method | 材料计量 |", "",
  ].join("\n");
  const localized = source
    .replace("| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |",
      "| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |")
    .replace("| requirement_id | Applies to | Requirement | Evidence |",
      "| requirement_id | 适用对象 | 质量要求 | 证据 |")
    .replace("| Source id | Type | Title | Reference | Used for |",
      "| 数据源编号 | 类型 | 标题 | 参考文献 | 用途 |");
  const before = parsePcrMarkdownToStructured(source);
  const after = parsePcrMarkdownToStructured(localized);
  assert.equal(after.calculationRules.length, 1);
  assert.equal(after.dataQualityRequirements.length, 1);
  assert.equal(after.dataSources.length, 1);
  assert.deepEqual(after.calculationRules, before.calculationRules);
  assert.deepEqual(after.dataQualityRequirements, before.dataQualityRequirements);
  assert.deepEqual(after.dataSources, before.dataSources);
});

test("typed Markdown table preserves row order, alias lookup and empty-row filtering", () => {
  const { table, nextIndex } = parseTable([
    "| Flow role | `Tiangong UUID` |",
    "| --- | --- |",
    "| output | first |",
    "|  |  |",
    "| input | second |",
    "next block",
  ], 0);
  assert.ok(table);
  assert.equal(nextIndex, 5);
  assert.deepEqual(table.rows, [["output", "first"], ["input", "second"]]);
  const headers = new Map(table.headers.map((header, index) => [normalizeHeader(header), index]));
  assert.equal(tableCell(table.rows[0] ?? [], headers, ["uuid", "tiangong_uuid"]), "first");
  assert.equal(tableCell(table.rows[1] ?? [], headers, ["missing"]), "");
});

test("typed parser retains unresolved Chinese reference identity and measurement fields", () => {
  const source = readFileSync(new URL("../fixtures/measurement-44125/pcr.zh-CN.md", import.meta.url), "utf8");
  const projection = parsePcrMarkdownToStructured(source);
  const definition = projection.referenceFlowDefinition;
  assert.ok(definition);
  assert.equal(definition.reference_amount, "1");
  assert.equal(definition.product_flow.name, "成品秸秆或饲料打捆机（UUID 未解决）");
  assert.equal(definition.product_flow.uuid, "");
  assert.equal(definition.flow_property_uuid, "93a60a56-a3c8-11da-a746-0800200b9a66");
  assert.equal(definition.unit_group_uuid, "93a60a57-a4c8-11da-a746-0800200c9a66");
  assert.equal(definition.reference_unit, "kg");
  assert.ok(projection.measurementRules.length > 0);
  assert.ok(projection.collectionProtocols.length > 0);
  assert.ok(projection.processInventory.length > 0);
});

test("full parser exposes complete normative H2 context while retaining non-rule boundary fields", () => {
  const source = [
    "## System Boundary",
    "",
    "For a product crossing this boundary:",
    "",
    "- retain its upstream dataset;",
    "  - disclose the starting condition.",
    "",
    "### Boundary Abstraction",
    "",
    "| Field | Value |",
    "| --- | --- |",
    "| declared_starting_condition | source_material_received |",
    "",
    "## Allocation",
    "",
    "| rule_id | Rule | source_ids |",
    "| --- | --- | --- |",
    "| `explicit_allocation` | Separate the processes. | `method-source` |",
    "",
    "## Validation Rules",
    "",
    "- Disclose the measurement basis.",
    "",
  ].join("\n");
  const projection = parsePcrMarkdownToStructured(source);
  assert.deepEqual(projection.boundaryAbstraction, { declared_starting_condition: "source_material_received" });
  const boundary = projection.normativeContext.units.find(unit => unit.family === "system_boundary");
  assert.ok(boundary);
  assert.equal(boundary.markdown, source.slice(0, source.indexOf("## Allocation")));
  assert.match(boundary.markdown, /For a product crossing this boundary:/u);
  assert.match(projection.systemBoundary.rules[0]?.rule ?? "", /retain its upstream dataset; disclose the starting condition\./u);
  assert.equal(projection.allocationRules[0]?.rule_id, "explicit_allocation");
  assert.deepEqual(projection.allocationRules[0]?.source_ids, ["method-source"]);
  assert.equal(projection.normativeContext.bindings.find(binding => binding.rule_id === "explicit_allocation")?.identity_kind, "explicit");
  assert.equal(projection.normativeContext.bindings.length,
    projection.systemBoundary.rules.length + projection.allocationRules.length + projection.validationRules.length);
  assert.ok(projection.normativeContext.diagnostics.some(diagnostic => diagnostic.code === "NON_RULE_TABLE"));
});

test("full parser rejects duplicate authored normative identities with both source positions", () => {
  assert.throws(() => parsePcrMarkdownToStructured([
    "## Allocation",
    "",
    "| rule_id | Rule |",
    "| --- | --- |",
    "| `same_rule` | First rule. |",
    "| `same_rule` | Second rule. |",
  ].join("\n")), (error: unknown) => {
    assert.ok(error instanceof NormativeProjectionError);
    assert.equal(error.code, "DUPLICATE_NORMATIVE_RULE_ID");
    assert.equal(error.family, "allocation");
    assert.deepEqual(error.source_spans.map(span => span.start.line), [5, 6]);
    return true;
  });
});

test("invalid explicit flow-card direction or flow_type records explicit projection issues instead of falling into inputs.product", () => {
  const projection = parsePcrMarkdownToStructured([
    "## 6. Process Inventory Structure",
    "",
    "### Process: Smelting (`smelting`)",
    "",
    "#### Outputs",
    "",
    "##### Waste flows",
    "",
    "###### Flow: Furnace slag (`slag`)",
    "",
    "- direction: out",
    "- Selected flow: Slag",
    "- Flow property / unit: Mass / kg",
    "- Amount rule: measured",
    "- Value mode: `foreground_record`",
    "- Specificity: `site_specific`",
    "- Basis: per kg",
    "- Basis kind: `reference_flow`",
    "- Evidence kind: `collected_record`",
    "",
    "###### Flow: Unrecognized type (`mystery`)",
    "",
    "- flow_type: byproduct",
    "- Selected flow: Ash",
    "- Flow property / unit: Mass / kg",
    "- Amount rule: measured",
    "- Value mode: `foreground_record`",
    "- Specificity: `site_specific`",
    "- Basis: per kg",
    "- Basis kind: `reference_flow`",
    "- Evidence kind: `collected_record`",
    "",
  ].join("\n"));

  const process = projection.processInventory[0];
  assert.ok(process);
  assert.deepEqual(process.inputs.product, []);
  assert.deepEqual(process.outputs.waste, []);
  assert.equal(projection.projectionIssues.length, 2);
  assert.deepEqual(
    projection.projectionIssues.map(({ processId, rowId, field, value }) => ({ processId, rowId, field, value })),
    [
      { processId: "smelting", rowId: "slag", field: "direction", value: "out" },
      { processId: "smelting", rowId: "mystery", field: "flow_type", value: "byproduct" },
    ],
  );
});
