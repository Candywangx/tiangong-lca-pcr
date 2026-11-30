import { readFileSync } from "node:fs";
import { maximumNestingDepth, parseYamlDocument, YamlBoundaryError, type YamlValue, type YamlObject } from "./yaml-document.ts";
export { parseYaml, YamlBoundaryError, type YamlValue, type YamlObject } from "./yaml-document.ts";

export function readYamlFile(filePath: string): YamlValue {
  const bytes = readFileSync(filePath);
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    throw new YamlBoundaryError("YAML_INVALID_UTF8", "Input is not valid UTF-8", 1, 1, filePath);
  }
  return parseYamlDocument(text, filePath);
}


/**
 * Preserve legacy deterministic formatting for ordinary JSON values. Undefined
 * deliberately retains the historical null encoding, including object fields.
 * Other non-JSON values, accessor properties, sparse arrays, cycles and collection
 * nesting beyond the parser's 100-level bound fail.
 */
export function renderYaml(value: unknown): string {
  return `${renderNode(normalizeRenderable(value, new Set()), 0).join("\n")}\n`;
}

function normalizeRenderable(value: unknown, ancestors: Set<object>): YamlValue {
  if (value === null || value === undefined) return null;
  if (typeof value === "string" || typeof value === "boolean") return value;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "object") throw new YamlBoundaryError("YAML_RENDER_NON_JSON_VALUE", "Value is not JSON-compatible");
  if (ancestors.has(value)) throw new YamlBoundaryError("YAML_RENDER_CYCLE", "Cyclic values are not supported");
  if (ancestors.size >= maximumNestingDepth) throw new YamlBoundaryError("YAML_RENDER_NESTING_LIMIT", `Collection nesting exceeds ${maximumNestingDepth}`);
  const prototype: unknown = Object.getPrototypeOf(value);
  if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) {
    throw new YamlBoundaryError("YAML_RENDER_NON_JSON_VALUE", "Only plain objects and arrays are supported");
  }
  if (Object.getOwnPropertySymbols(value).length > 0) {
    throw new YamlBoundaryError("YAML_RENDER_NON_JSON_VALUE", "Symbol properties are not supported");
  }
  ancestors.add(value);
  try {
    if (Array.isArray(value)) {
      const result: YamlValue[] = [];
      if (Object.getOwnPropertyNames(value).length !== value.length + 1) throw new YamlBoundaryError("YAML_RENDER_NON_JSON_VALUE", "Sparse arrays or extra array properties are not supported");
      for (let index = 0; index < value.length; index += 1) {
        const descriptor = Object.getOwnPropertyDescriptor(value, String(index));
        if (!descriptor || !Object.hasOwn(descriptor, "value")) throw new YamlBoundaryError("YAML_RENDER_NON_JSON_VALUE", "Array accessors are not supported");
        const item: unknown = descriptor.value;
        result.push(normalizeRenderable(item, ancestors));
      }
      return result;
    }
    const result: YamlObject = {};
    for (const key of Object.getOwnPropertyNames(value)) {
      const descriptor = Object.getOwnPropertyDescriptor(value, key);
      if (!descriptor?.enumerable || !Object.hasOwn(descriptor, "value")) {
        throw new YamlBoundaryError("YAML_RENDER_NON_JSON_VALUE", "Non-enumerable properties and accessors are not supported");
      }
      const item: unknown = descriptor.value;
      Object.defineProperty(result, key, { value: normalizeRenderable(item, ancestors), enumerable: true });
    }
    return result;
  } finally {
    ancestors.delete(value);
  }
}

function renderNode(value: YamlValue, indent: number): string[] {
  if (Array.isArray(value)) return value.length ? renderArray(value, indent) : [`${" ".repeat(indent)}[]`];
  if (value !== null && typeof value === "object") {
    return Object.keys(value).length ? renderObject(value, indent) : [`${" ".repeat(indent)}{}`];
  }
  return [`${" ".repeat(indent)}${renderScalar(value)}`];
}

function renderKey(key: string): string {
  // Existing machine keys remain byte-identical; unusual keys need quotes so
  // punctuation, comments and whitespace cannot change the document structure.
  return /^[A-Za-z0-9_][A-Za-z0-9_.-]*$/u.test(key) ? key : JSON.stringify(key);
}

function renderObject(object: YamlObject, indent: number): string[] {
  const lines: string[] = [];
  for (const [key, value] of Object.entries(object)) {
    const prefix = `${" ".repeat(indent)}${renderKey(key)}:`;
    if (Array.isArray(value)) {
      if (value.length === 0) lines.push(`${prefix} []`);
      else lines.push(prefix, ...renderArray(value, indent + 2));
    } else if (value !== null && typeof value === "object") {
      if (Object.keys(value).length === 0) lines.push(`${prefix} {}`);
      else lines.push(prefix, ...renderObject(value, indent + 2));
    } else lines.push(`${prefix} ${renderScalar(value)}`);
  }
  return lines;
}

function renderArray(values: YamlValue[], indent: number): string[] {
  const lines: string[] = [];
  for (const value of values) {
    const prefix = `${" ".repeat(indent)}-`;
    if (Array.isArray(value)) {
      if (value.length === 0) lines.push(`${prefix} []`);
      else lines.push(prefix, ...renderArray(value, indent + 2));
    } else if (value !== null && typeof value === "object") {
      const [first, ...rest] = Object.entries(value);
      if (!first) { lines.push(`${prefix} {}`); continue; }
      const [firstKey, firstValue] = first;
      if (firstValue !== null && typeof firstValue === "object") {
        lines.push(`${prefix} ${renderKey(firstKey)}:`, ...renderNode(firstValue, indent + 4));
      } else lines.push(`${prefix} ${renderKey(firstKey)}: ${renderScalar(firstValue)}`);
      if (rest.length > 0) lines.push(...renderObject(Object.fromEntries(rest), indent + 2));
    } else lines.push(`${prefix} ${renderScalar(value)}`);
  }
  return lines;
}

function renderScalar(value: null | boolean | number | string): string {
  if (value === null) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "number") return String(value);
  return JSON.stringify(value);
}
