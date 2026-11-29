export interface SummarySourceNode {type:string;text?:unknown}
/**
 * Presentation-only metadata summaries.
 *
 * A summary is a bounded projection of text that already exists in the rendered source: the page's
 * own title plus, when the page owns one, the opening paragraph of that page's own source nodes. It
 * never invents methodology, authority or keyword material, and it changes no canonical byte, no
 * rendered block order and no download hash.
 *
 * The scope matters. The previous projection read the first paragraphs of the whole document for
 * every part of it, so a record and each of its chapters published the same description; catalog
 * pages published one sentence shared by every domain and every subdomain. Both are visible as
 * duplicate metadata leads in the shared content report.
 */
import { normalizeText } from "./markdown.ts";

/** Upper bound, in Unicode code points, for one summary. */
export const SUMMARY_LIMIT = 170;

/**
 * A paragraph shorter than this, or one without a letter, cannot carry reader context: a bare
 * number, a stray reference or a "see 5.2" fragment is not a summary. Such a page falls back to its
 * title only, which is reported rather than padded with filler.
 */
const MIN_CONTEXT_CHARACTERS = 12;

const CLAUSE_BOUNDARIES = ["；", "，", ";", ","] as const;
const WORD_BOUNDARIES = [" ", "、", "：", ":"] as const;
const TRAILING_PUNCTUATION = /[\s。，、；：.,;:…!?！？]+$/u;
const EN_DANGLING_TAIL =
  /\s+(?:a|an|and|as|at|by|for|from|in|into|of|on|or|per|the|to|under|via|with)$/iu;
const PERIOD_ABBREVIATIONS =
  /(?:n\.e\.c|spp|sp|e\.g|i\.e|etc|vs|no|fig|sec|vol|approx|incl|excl|rev|ver|cf|al)$/iu;

function codePointLength(value: string): number {
  return [...value].length;
}

function findSentenceBoundary(clipped: string, minCodePoints: number): number {
  for (let i = clipped.length - 1; i >= 0; i -= 1) {
    const ch = clipped[i];
    if (ch === "。" || ch === "！" || ch === "？") {
      if (codePointLength(clipped.slice(0, i)) >= minCodePoints) return i;
      break;
    }
    if (
      (ch === "." || ch === "!" || ch === "?") &&
      (i === clipped.length - 1 || /\s/u.test(clipped[i + 1]!))
    ) {
      if (ch === ".") {
        const before = clipped.slice(0, i);
        if (/\d$/u.test(before) && /^\d/u.test(clipped.slice(i + 1))) continue;
        if (PERIOD_ABBREVIATIONS.test(before)) continue;
        if (/(?:^|\s)[A-Za-z]$/u.test(before)) continue;
      }
      if (codePointLength(clipped.slice(0, i)) >= minCodePoints) return i;
      break;
    }
  }
  return -1;
}

function findLastBoundary(
  clipped: string,
  candidates: readonly string[],
  minCodePoints: number,
): number {
  let best = -1;
  for (const character of candidates) {
    const index = clipped.lastIndexOf(character);
    if (index > best && codePointLength(clipped.slice(0, index)) >= minCodePoints) {
      best = index;
    }
  }
  return best;
}

/** A projection shows at most this many source paragraphs, exactly as the previous one did. */
const CONTEXT_PARAGRAPHS = 2;

export function separatorFor(language: string) {
  return language === "zh-CN" ? "：" : ": ";
}

/** Join source text into one line. Exported so tests can assert the exact normalization. */
export function plainText(value: unknown) {
  return normalizeText(value);
}

/**
 * Bound text to `limit` Unicode code points and never split a surrogate pair. Prefer a source
 * sentence boundary first, then a clause boundary, then a word/enumeration boundary; the fallback
 * is a code-point slice. `minContentStart` keeps sentence/clause cuts inside the body context when
 * composing a title-plus-context summary.
 */
export function clampSummary(
  value: unknown,
  limit = SUMMARY_LIMIT,
  minContentStart = 0,
) {
  const text = plainText(value);
  const characters = [...text];
  if (characters.length <= limit) return text;
  const clipped = characters.slice(0, Math.max(1, limit - 1)).join("");
  const minSentence = Math.max(minContentStart, Math.floor(limit * 0.45));
  const minClause = Math.max(minContentStart, Math.floor(limit * 0.6));
  const minWord = Math.floor(limit * 0.6);

  let boundary = findSentenceBoundary(clipped, minSentence);
  let fromSpace = false;
  if (boundary < 0) boundary = findLastBoundary(clipped, CLAUSE_BOUNDARIES, minClause);
  if (boundary < 0) {
    boundary = findLastBoundary(clipped, WORD_BOUNDARIES, minWord);
    fromSpace = boundary >= 0 && clipped[boundary] === " ";
  }
  let body = boundary >= 0 ? clipped.slice(0, boundary) : clipped;
  if (fromSpace) {
    const trimmed = body.replace(EN_DANGLING_TAIL, "");
    if (codePointLength(trimmed) >= Math.max(minContentStart, Math.floor(limit * 0.55))) {
      body = trimmed;
    }
  }
  return body.replace(TRAILING_PUNCTUATION, "") + "…";
}

/** The part of a rendered source block that is worth showing as context, or an empty string. */
export function contextParagraph(value: unknown) {
  const text = plainText(value);
  return [...text].length >= MIN_CONTEXT_CHARACTERS && /\p{L}/u.test(text)
    ? text
    : "";
}

/** Up to `count` useful paragraphs of one source scope, joined in source order. */
export function contextFrom(nodes: readonly SummarySourceNode[], count = CONTEXT_PARAGRAPHS) {
  const parts: string[] = [];
  for (const node of nodes) {
    if (node.type !== "paragraph") continue;
    const text = contextParagraph(node.text);
    if (!text) continue;
    parts.push(text);
    if (parts.length >= count) break;
  }
  return plainText(parts.join(" "));
}

/**
 * Summary for one page of a rendered document.
 *
 * `nodes` are that page's own source nodes, so a chapter describes itself. `fallbackNodes` is only
 * passed for the first page of a document, whose own scope can legitimately be empty when the
 * source opens directly with a chapter heading; the document's opening prose is then its own
 * context rather than another page's.
 */
export function documentSummary({
  title,
  nodes = [],
  fallbackNodes = [],
  language,
  limit = SUMMARY_LIMIT,
}: {title:unknown;nodes?:readonly SummarySourceNode[];fallbackNodes?:readonly SummarySourceNode[];language:string;limit?:number}) {
  const rawTitle = plainText(title);
  const label = clampSummary(rawTitle, limit);
  const context =
    contextFrom(nodes) || (fallbackNodes.length ? contextFrom(fallbackNodes) : "");
  const separator = separatorFor(language);
  const titleClipped = [...rawTitle].length > limit;
  const room = titleClipped ? 0 : limit - [...label].length - [...separator].length;
  const kept = room > 0 ? [...context].slice(0, room).join("") : "";
  const head = label + separator;
  const text = kept ? clampSummary(head + context, limit, [...head].length) : label;
  const unbounded = rawTitle + (context ? separator + context : "");
  // Both flags describe the retained output, never the intent. The reader sees the title and the
  // separator first, so anything left after them is visible context; a boundary cut can land inside
  // the title (or exactly on the separator) and leave the reader with the title alone even though a
  // paragraph existed, and a title clipped before composition is still a clipped summary.
  const visible = text.startsWith(head) ? text.slice(head.length).replace(/…$/u, "") : "";
  return {
    text,
    titleOnly: visible === "",
    contextDropped: visible === "" && Boolean(context),
    clipped: text !== unbounded,
    label,
  };
}

/**
 * Summary for a generated catalog page. It names the page's own category title, its position
 * (domain or subdomain of a named parent) and the real record count, so two catalog pages cannot
 * publish the same sentence.
 */
export function catalogSummary({
  language,
  title,
  count,
  subcategories = 0,
  parent = "",
  limit = SUMMARY_LIMIT,
}: {language:string;title:unknown;count:number;subcategories?:number;parent?:string;limit?:number}) {
  const zh = language === "zh-CN";
  const documents = zh
    ? count + " 个 PCR 文档"
    : count + " PCR document" + (count === 1 ? "" : "s");
  const categories = zh
    ? subcategories + " 个子分类"
    : subcategories + " categor" + (subcategories === 1 ? "y" : "ies");
  const sentences = parent
    ? zh
      ? title + "（" + parent + "）：本子分类共 " + documents + "。"
      : title + " (" + parent + "): " + documents + " in this category."
    : zh
      ? title + "：本分类共 " + documents + "，分为 " + categories + "。"
      : title + ": " + documents + " in this domain, across " + categories + ".";
  const text = clampSummary(sentences, limit);
  return {
    text,
    titleOnly: false,
    contextDropped: false,
    clipped: text !== plainText(sentences),
    label: plainText(title),
  };
}
