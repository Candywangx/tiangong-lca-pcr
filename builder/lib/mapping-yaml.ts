import { isMap, isSeq, parseDocument } from 'yaml';
import { isUnknownRecord, unknownField } from '../../packages/pcr-core/src/types.ts';
import { parseYaml, renderYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { assertClassificationMapping } from './schema-contracts.ts';

function compareEdges(left: unknown, right: unknown): number {
  for (const key of ['code', 'pcr_id']) {
    const a = String(unknownField(left, key)), b = String(unknownField(right, key));
    if (a !== b) return a < b ? -1 : 1;
  }
  return 0;
}

/** Insert accepted edges without reserializing any existing edge, header or comment. */
export function insertAcceptedMappingEdges(source: string, additions: readonly unknown[]): string {
  const mapping = parseYaml(source); assertClassificationMapping(mapping);
  if (!isUnknownRecord(mapping) || mapping.schema_version !== 2 || mapping.status !== 'current' || !Array.isArray(mapping.mappings))
    throw new Error('MAPPING_CURRENT_V2_REQUIRED');
  if (!additions.length) return source;
  const merged = { ...mapping, mappings: [...mapping.mappings, ...additions] };
  assertClassificationMapping(merged);
  const codes = merged.mappings.map(edge => unknownField(edge, 'code'));
  if (new Set(codes).size !== codes.length) throw new Error('MAPPING_DUPLICATE_CODE');
  // The shared parser/Schema above owns validation. YAML node ranges only locate insertion points.
  const sequence: unknown = parseDocument(source).get('mappings', true);
  if (!isSeq(sequence) || !sequence.range || (sequence.flow && sequence.items.length)) throw new Error('MAPPING_BLOCK_SEQUENCE_REQUIRED');
  const positions = sequence.items.map((item, index) => {
    if (!isMap(item) || item.flow || !item.range) throw new Error('MAPPING_BLOCK_ENTRY_REQUIRED');
    const start = source.lastIndexOf('\n', item.range[0] - 1) + 1;
    if (source.slice(start, item.range[0]) !== '  - ') throw new Error('MAPPING_STANDARD_INDENT_REQUIRED');
    const previous = sequence.items[index - 1];
    // Insert before inter-entry comments/blank lines so they stay with the following old edge.
    return previous && isMap(previous) && previous.range ? previous.range[2] : start;
  });
  const newline = source.includes('\r\n') ? '\r\n' : '\n';
  const renderEdge = (edge: unknown) => {
    const ordered = Object.fromEntries(['code', 'label', 'pcr_id', 'mapping_type', 'confidence', 'acceptance'].map(key => [key, unknownField(edge, key)]));
    return renderYaml({ mappings: [ordered] }).slice('mappings:\n'.length).replaceAll('\n', newline);
  };
  const sorted = [...additions].sort(compareEdges);
  if (!sequence.items.length) {
    // Only the empty [] token is replaced; keep the surrounding header and comments verbatim.
    const [start, end] = sequence.range;
    if (source.slice(start, end) !== '[]') throw new Error('MAPPING_EMPTY_SEQUENCE_REQUIRED');
    const lineEnd = source.indexOf('\n', end);
    const after = lineEnd === -1 ? source.length : lineEnd + 1;
    return source.slice(0, start).replace(/[ \t]+$/u, '') + source.slice(end, after) + (lineEnd === -1 ? newline : '') +
      sorted.map(renderEdge).join('') + source.slice(after);
  }
  const insertions = new Map<number, string>();
  for (const edge of sorted) {
    // Existing historical inversions remain untouched; sorted inputs stay fully sorted.
    const next = mapping.mappings.findIndex(existing => compareEdges(existing, edge) > 0);
    const offset = next < 0 ? sequence.range[2] : positions[next]!;
    insertions.set(offset, (insertions.get(offset) ?? '') + renderEdge(edge));
  }
  let result = source;
  for (const [offset, text] of [...insertions].sort(([a], [b]) => b - a)) {
    const separator = offset > 0 && source[offset - 1] !== '\n' ? newline : '';
    result = result.slice(0, offset) + separator + text + result.slice(offset);
  }
  return result;
}
