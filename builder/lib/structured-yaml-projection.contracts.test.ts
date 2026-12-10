import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parsePcrMarkdownToStructured } from './markdown-projection.ts';
import { structuredProjectionYaml } from './structured-yaml-projection.ts';
import { parseYaml, type YamlObject } from '../../packages/pcr-core/src/yaml-lite.ts';
import { inspectProjectionIntegrity } from '../../packages/pcr-core/src/projection-integrity.ts';
const repoRoot = path.resolve(fileURLToPath(new URL('../..', import.meta.url)));
const source = '# Method\n\nFor multiple saleable products only.\n\n## Allocation\n\nApply in this order:\n\n1. Subdivide.\n2. Use causal relationships.\n';
function projectionObject(text: string): YamlObject {
  const value = parseYaml(text); assert.ok(value !== null && typeof value === 'object' && !Array.isArray(value)); return value;
}
test('v2 serialization fingerprints complete context and preserves YAML roundtrip', () => {
  const projection = parsePcrMarkdownToStructured(source);
  const text = structuredProjectionYaml(projection, { sourceMarkdown: source });
  const parsed = projectionObject(text);
  assert.equal(parsed.schema_version, 2);
  assert.deepEqual(parsed.normative_context, projection.normativeContext);
  assert.ok(text.indexOf('normative_context:') < text.indexOf('projection_metadata:'));
  const integrity = inspectProjectionIntegrity({ sourceMarkdown: source, structuredText: text, metadata: parsed.projection_metadata, structuredProjection: parsed });
  assert.equal(integrity.status, 'current', JSON.stringify(integrity.issues));
  assert.equal(integrity.contract_version, '2');
  assert.equal(structuredProjectionYaml(projection, { sourceMarkdown: source }), text);
});
test('missing canonical source is rejected and mismatched source cannot produce a v2 artifact', () => {
  const projection = parsePcrMarkdownToStructured(source);
  assert.throws(() => structuredProjectionYaml(projection), /requires canonical sourceMarkdown/u);
  const different = source.replace('multiple saleable', 'single saleable');
  assert.throws(() => structuredProjectionYaml(projection, { sourceMarkdown: different }), /does not belong to canonical sourceMarkdown/u);
});

test('YAML 1.2 non-string literals, leading -/., and empty/Chinese-only process IDs round-trip as strings while normal IDs stay unquoted', () => {
  const specialIds = ['2024', '1.5', '0x1a', '0o77', 'true', 'false', 'True', 'null', 'Null', '~', '.inf', '-.inf', '.nan', '.NaN', '-flag', '.dot', '---', '...'];
  const markdown = [
    '## 3. Reference Flow',
    '',
    '| Field | Value |',
    '| --- | --- |',
    '| Reference amount | 1 |',
    '| Reference product flow | Sample product `11111111-1111-4111-8111-111111111111` |',
    '| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |',
    '| Reference unit group | Mass `93a60a57-a4c8-11da-a746-0800200c9a66` |',
    '| Reference unit | kg |',
    `| Required qualifiers | ${[...specialIds, 's1', 'p1'].join('; ')} |`,
    '',
    '## 6. Process Inventory Structure',
    '',
    '| process_id | Process name | Inclusion | Inclusion condition | Role | Quantitative reference |',
    '| --- | --- | --- | --- | --- | --- |',
    '| 2024 | Numeric process | required | Always | Main | 1 kg |',
    '| true | Boolean process | required | Always | Main | 1 kg |',
    '| null | Null process | required | Always | Main | 1 kg |',
    '| 清洗 | Chinese-only process | required | Always | Main | 1 kg |',
    '| p1 | Normal process | required | Always | Main | 1 kg |',
    '',
    '### Process: Numeric (`2024`)',
    '',
    '### Process: 清洗',
    '',
    '### Process: Normal (`p1`)',
    '',
    '#### Inputs',
    '',
    '##### Product flows',
    '',
    '###### Flow: Input (`s1`)',
    '',
    '- Selected flow: Water',
    '- Flow property / unit: Mass / kg',
    '- Amount rule: measured',
    '- Value mode: `foreground_record`',
    '- Specificity: `site_specific`',
    '- Basis: per kg',
    '- Basis kind: `reference_flow`',
    '- Evidence kind: `external_source`',
    '- Sources: `2024`, `1.5`, `true`, `null`, `.inf`, `.nan`, `s1`',
    '',
  ].join('\n');

  const projection = parsePcrMarkdownToStructured(markdown);
  const yaml = structuredProjectionYaml(projection, { sourceMarkdown: markdown });
  const parsed = projectionObject(yaml);

  const qualifiers = (parsed.reference_flow_definition as YamlObject).required_qualifiers;
  assert.deepEqual(qualifiers, [...specialIds, 's1', 'p1']);

  const processMap = parsed.process_map as YamlObject[];
  assert.deepEqual(processMap.map(entry => entry.id), ['2024', 'true', 'null', '', 'p1']);
  for (const entry of processMap) assert.equal(typeof entry.id, 'string');

  const processInventory = parsed.process_inventory as YamlObject[];
  assert.deepEqual(processInventory.map(entry => entry.id), ['2024', '', 'p1']);
  for (const entry of processInventory) assert.equal(typeof entry.id, 'string');

  const normalSources = ((((processInventory[2]!.inputs as YamlObject).product as YamlObject[])[0]!.amount as YamlObject).evidence as YamlObject).source_ids;
  assert.deepEqual(normalSources, ['2024', '1.5', 'true', 'null', '.inf', '.nan', 's1']);

  assert.match(yaml, /  - id: p1\n/u);
  assert.match(yaml, /  - id: ""\n/u);
  assert.match(yaml, /  - id: "2024"\n/u);
  assert.match(yaml, /        - row_id: s1\n/u);
  assert.match(yaml, /                - s1\n/u);
  assert.match(yaml, /                - "\.inf"\n/u);
  assert.match(yaml, /                - "\.nan"\n/u);
});

test('existing repository sample PCRs serialize byte-identically to checked-in structured.yaml', () => {
  for (const relativeDir of [
    'library/pcrs/agriculture-forestry-and-fishery-products/products-of-agriculture-horticulture-and-market-gardening/wheat-seed',
    'library/pcrs/food-products-beverages-and-tobacco-textiles-apparel-and-leather-products/meat-fish-fruits-vegetables-oils-and-fats/octopus-frozen-smoked-dried-salted-or-in-brine',
  ]) {
    const dir = path.join(repoRoot, relativeDir);
    const markdown = readFileSync(path.join(dir, 'pcr.en-US.md'), 'utf8');
    const checkedIn = readFileSync(path.join(dir, 'structured.yaml'), 'utf8');
    const projected = structuredProjectionYaml(parsePcrMarkdownToStructured(markdown), { sourceMarkdown: markdown });
    assert.equal(projected, checkedIn, `${relativeDir}/structured.yaml must remain byte-identical`);
  }
});
