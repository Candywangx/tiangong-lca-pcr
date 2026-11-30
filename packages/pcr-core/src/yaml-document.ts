import { isAlias, isMap, isNode, isScalar, isSeq, LineCounter, parseDocument } from "yaml";

export type YamlValue = null | boolean | number | string | YamlValue[] | YamlObject;
export interface YamlObject { [key: string]: YamlValue }

/** A complete document is required; callers never receive a partial parse. */
export class YamlBoundaryError extends Error {
  readonly code: string;
  readonly line: number;
  readonly column: number;
  readonly sourcePath: string | undefined;

  constructor(code: string, message: string, line = 1, column = 1, sourcePath?: string) {
    super(`${code}: ${message} (${sourcePath ? `${sourcePath}:` : ""}${line}:${column})`);
    this.name = "YamlBoundaryError";
    this.code = code;
    this.line = line;
    this.column = column;
    this.sourcePath = sourcePath;
  }
}

/**
 * Parse one YAML 1.2 core document into JSON-compatible values. Acyclic aliases
 * produce independent copies; at most 100 expanded alias visits and 100 nested
 * collections are allowed. Cycles, unresolved aliases and limit breaches fail
 * with source positions rather than returning partially converted data.
 */
export function parseYaml(text: string): YamlValue {
  return parseYamlDocument(text);
}

const supportedTags = new Set([
  "tag:yaml.org,2002:null", "tag:yaml.org,2002:bool", "tag:yaml.org,2002:int",
  "tag:yaml.org,2002:float", "tag:yaml.org,2002:str", "tag:yaml.org,2002:seq",
  "tag:yaml.org,2002:map",
]);

// Valid acyclic YAML aliases are copied into JSON values. Count expanded alias
// visits (including aliases within copied targets), not just source occurrences,
// so nested alias amplification cannot bypass this per-document bound.
const maximumExpandedAliases = 100;
export const maximumNestingDepth = 100;

export function parseYamlDocument(text: string, sourcePath?: string): YamlValue {
  const lineCounter = new LineCounter();
  const document = parseDocument(text, {
    version: "1.2", schema: "core", strict: true, uniqueKeys: true,
    stringKeys: true, lineCounter, prettyErrors: false, resolveKnownTags: false,
    merge: false,
  });
  function fail(code: string, message: string, offset: number): never {
    const position = lineCounter.linePos(offset);
    throw new YamlBoundaryError(code, message, position.line, position.col, sourcePath);
  }
  // parseDocument reports trailing documents as MULTIPLE_DOCS. Warnings are also
  // fatal: an unresolved tag or directive must not silently become plain text.
  const diagnostic = document.errors[0] ?? document.warnings[0];
  if (diagnostic) fail(`YAML_${diagnostic.code}`, diagnostic.message, diagnostic.pos[0]);
  if (document.directives?.yaml.version !== "1.2") {
    fail("YAML_UNSUPPORTED_VERSION", "Only YAML 1.2 is supported", 0);
  }
  const activeNodes = new Set<object>();
  let expandedAliases = 0;
  function convert(node: unknown): YamlValue {
    if (node === null) return null;
    const offset = isNode(node) ? node.range?.[0] ?? 0 : 0;
    if (isAlias(node)) {
      const target = node.resolve(document);
      if (!target) fail("YAML_ALIAS_UNRESOLVED", `Unresolved alias ${node.source}`, offset);
      if (activeNodes.has(target)) fail("YAML_ALIAS_CYCLE", `Cyclic alias ${node.source}`, offset);
      expandedAliases += 1;
      if (expandedAliases > maximumExpandedAliases) {
        fail("YAML_ALIAS_LIMIT", `Expanded alias count exceeds ${maximumExpandedAliases}`, offset);
      }
      // Re-convert each target rather than sharing mutable objects/arrays.
      return convert(target);
    }
    if (isNode(node) && node.tag && !supportedTags.has(node.tag)) {
      fail("YAML_TAG_UNSUPPORTED", `Unsupported tag ${node.tag}`, offset);
    }
    if (isScalar(node)) {
      // PCR classification and other identifiers historically preserve leading
      // zero spellings. Keep that explicit compatibility rule while other plain
      // scalars follow YAML 1.2; an explicit numeric tag opts into YAML typing.
      if (!node.tag && node.type === "PLAIN" && /^[-+]?0\d/u.test(node.source ?? "")) return node.source ?? "";
      const value: unknown = node.value;
      if (value === null || typeof value === "string" || typeof value === "boolean") return value;
      if (typeof value === "number" && Number.isFinite(value)) return value;
      fail("YAML_NON_JSON_VALUE", "Scalar must be a finite JSON-compatible value", offset);
    }
    if (isSeq(node) || isMap(node)) {
      if (activeNodes.size >= maximumNestingDepth) {
        fail("YAML_NESTING_LIMIT", `Collection nesting exceeds ${maximumNestingDepth}`, offset);
      }
      activeNodes.add(node);
      try {
        if (isSeq(node)) return node.items.map(convert);
        const result: YamlObject = {};
        for (const pair of node.items) {
          if (!isScalar(pair.key) || typeof pair.key.value !== "string") {
            fail("YAML_COMPLEX_KEY", "Mapping keys must be strings", offset);
          }
          const key = pair.key.value;
          if (Object.hasOwn(result, key)) fail("YAML_DUPLICATE_KEY", `Duplicate key ${key}`, pair.key.range?.[0] ?? offset);
          Object.defineProperty(result, key, {
            value: convert(pair.value), enumerable: true, configurable: true, writable: true,
          });
        }
        return result;
      } finally {
        activeNodes.delete(node);
      }
    }
    fail("YAML_NON_JSON_VALUE", "Unsupported YAML node", offset);
  }
  // Preserve the historical empty-document API; explicit YAML null remains null.
  const contents = document.contents;
  return contents === null || (isScalar(contents) && contents.value === null && contents.source === "" && !contents.tag)
    ? {} : convert(contents);
}
