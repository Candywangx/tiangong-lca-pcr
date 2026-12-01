import fs from "node:fs";
import path from "node:path";
import { assertStructured } from "../../pcr-core/src/contracts.ts";
import { unknownField, type StructuredProjection } from "../../pcr-core/src/types.ts";
import { gettingStartedGuide, gettingStartedGuides } from "../lib/getting-started.ts";
import type { DocPage, Download, PcrRecord, SiteManifest } from "../lib/types.ts";
import { normalizeText } from "./markdown.ts";
import { decodeInlineDownloadUrl } from "./raw-download.ts";
import { SUMMARY_LIMIT } from "./summaries.ts";

export interface PageVerificationContext {
  readonly app: string;
  readonly out: string;
  readonly origin: string;
  readonly manifest: SiteManifest;
  readonly downloadByUrl: ReadonlyMap<string, Download>;
  readonly downloadsByRecord: ReadonlyMap<string, readonly Download[]>;
  readonly pageByCanonical: ReadonlyMap<string, DocPage>;
  readonly recordById: ReadonlyMap<string, PcrRecord>;
  readonly historicalRecordByKey: ReadonlyMap<string, PcrRecord>;
  readonly catalogUrlsByScope: ReadonlyMap<string, readonly string[]>;
  readonly hasRawManifest: boolean;
  readonly rawEntries: ReadonlySet<string>;
  readonly parsed: Map<string, Document>;
  readonly readPage: (url: string) => Document;
  readonly fileFor: (url: string) => string;
}

function requireThat(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

export function buildPageVerificationLookups(
  manifest: SiteManifest,
  downloads: readonly Download[],
): Pick<
  PageVerificationContext,
  | "downloadByUrl"
  | "downloadsByRecord"
  | "pageByCanonical"
  | "recordById"
  | "historicalRecordByKey"
  | "catalogUrlsByScope"
> {
  const downloadByUrl = new Map(downloads.map((raw) => [raw.url, raw]));
  const downloadsByRecord = new Map(manifest.records.map((record) => [record.id, record.downloads]));
  const pageByCanonical = new Map(manifest.pages.map((p) => [p.canonical, p]));
  const recordById = new Map(manifest.records.map((r) => [r.id, r]));
  const historicalRecordByKey = new Map(
    (manifest.historicalRecords ?? []).map((r) => [`${r.id}\0${r.version}`, r]),
  );
  const catalogUrlsByScope = new Map<string, string[]>();
  for (const record of manifest.records) {
    for (const [language, url] of Object.entries(record.urls)) {
      if (!url) continue;
      const dKey = `${language}\0${record.slug[0] ?? ""}`;
      const dList = catalogUrlsByScope.get(dKey);
      if (dList) dList.push(url);
      else catalogUrlsByScope.set(dKey, [url]);
      const sdKey = `${dKey}\0${record.slug[1] ?? ""}`;
      const sdList = catalogUrlsByScope.get(sdKey);
      if (sdList) sdList.push(url);
      else catalogUrlsByScope.set(sdKey, [url]);
    }
  }
  for (const urls of catalogUrlsByScope.values()) urls.sort();
  return {
    downloadByUrl,
    downloadsByRecord,
    pageByCanonical,
    recordById,
    historicalRecordByKey,
    catalogUrlsByScope,
  };
}

export function verifyExportedPage(page: DocPage, ctx: PageVerificationContext): void {
  const {
    app,
    out,
    origin,
    manifest,
    downloadByUrl,
    downloadsByRecord,
    pageByCanonical,
    recordById,
    historicalRecordByKey,
    catalogUrlsByScope,
    hasRawManifest,
    rawEntries,
    parsed,
    readPage,
    fileFor,
  } = ctx;
  const document = readPage(page.url);
  for (const raw of (!page.recordVersion && page.pcrId ? downloadsByRecord.get(page.pcrId) : undefined) ?? []) {
    const link = Array.from(document.querySelectorAll<HTMLAnchorElement>("a.pcr-download-name")).find(
      (anchor) => anchor.getAttribute("href") === raw.url,
    );
    requireThat(link?.getAttribute("download") === raw.name, "Missing native download: " + page.url);
  }
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[href^="data:"]')) {
    const url = anchor.getAttribute("href")!.split("#", 1)[0]!;
    const raw = downloadByUrl.get(url);
    requireThat(
      raw && decodeInlineDownloadUrl(url) && anchor.getAttribute("download") === raw.name,
      "Unbound rendered inline download: " + page.url,
    );
  }
  const sidebar = document.querySelector("#nd-sidebar");
  requireThat(sidebar, "Missing document sidebar: " + page.url);
  for (const target of [gettingStartedGuide(page.locale).url, "/" + page.locale + "/docs/pcr/"]) {
    requireThat(
      sidebar.querySelectorAll('a[href="' + target + '"]').length === 1,
      "Repeated or missing main documentation entry: " + page.url + " -> " + target,
    );
  }
  requireThat(document.querySelectorAll("h1").length === 1, "Expected one H1 " + page.url);
  requireThat(
    document.documentElement.lang.toLowerCase() === page.language.toLowerCase(),
    "Wrong HTML language " + page.url + ": " + document.documentElement.lang,
  );
  for (const heading of page.toc) {
    requireThat(
      heading.url.startsWith("#") && document.getElementById(decodeURIComponent(heading.url.slice(1))),
      "Missing table-of-contents target " + page.url + " " + heading.url,
    );
  }
  if (page.kind === "catalog" && page.slugs.length >= 2) {
    const scopeKey = `${page.language}\0${page.slugs.slice(1).join("\0")}`;
    const expected =
      page.slugs.length <= 3
        ? (catalogUrlsByScope.get(scopeKey) ?? [])
        : manifest.records
            .filter(
              (record) =>
                record.urls[page.language] &&
                page.slugs.slice(1).every((slug, index) => record.slug[index] === slug),
            )
            .map((record) => record.urls[page.language]!)
            .sort();
    const actual = [...document.querySelectorAll(".pcr-catalog-list a[href]")]
      .map((link) => link.getAttribute("href"))
      .sort();
    requireThat(
      actual.length === expected.length && actual.every((url, index) => url === expected[index]),
      "Catalog record link set differs " + page.url,
    );
  }
  if (page.kind === "pcr") {
    const graphs = [...document.querySelectorAll('script[type="application/ld+json"]')].map(
      (script): unknown => JSON.parse(script.textContent ?? ""),
    );
    const breadcrumb = graphs
      .flatMap((graph): unknown[] => {
        const nested = unknownField(graph, "@graph");
        return Array.isArray(nested) ? nested : [graph];
      })
      .find((node) => unknownField(node, "@type") === "BreadcrumbList");
    requireThat(
      Array.isArray(unknownField(breadcrumb, "itemListElement")) &&
        (unknownField(breadcrumb, "itemListElement") as unknown[]).every(
          (item) => typeof unknownField(item, "name") === "string" && String(unknownField(item, "name")).trim(),
        ),
      "Empty record breadcrumb name " + page.url,
    );
  }
  requireThat(
    document.querySelector('link[rel="canonical"]')?.getAttribute("href") === page.canonical,
    "Wrong canonical " + page.url,
  );
  for (const [language, url] of Object.entries(page.alternates)) {
    requireThat(
      [...document.querySelectorAll('link[rel="alternate"]')]
        .find((link) => (link.getAttribute("hreflang") ?? link.getAttribute("hrefLang")) === language)
        ?.getAttribute("href") === url,
      "Missing hreflang " + page.url + " " + language,
    );
    const counterpart = pageByCanonical.get(url);
    requireThat(counterpart?.alternates[page.language] === page.canonical, "Nonreciprocal hreflang " + page.url);
  }
  if (page.pcrId && (!page.part || page.part.index === 0)) {
    const record = page.recordVersion
      ? historicalRecordByKey.get(`${page.pcrId}\0${page.recordVersion}`)
      : recordById.get(page.pcrId);
    requireThat(record, "Missing PCR record metadata");
    const rawData: unknown = JSON.parse(fs.readFileSync(path.join(app, ".generated", record.dataPath), "utf8"));
    const rawStructured = unknownField(rawData, "structured");
    assertStructured(rawStructured);
    const data = rawStructured as StructuredProjection;
    for (const [family, rules] of Object.entries({
      system_boundary: data.system_boundary.rules,
      allocation_rules: data.allocation_rules,
      validation_rules: data.validation_rules,
    })) {
      const rendered = document.querySelector(`[data-rule-family="${family}"]`);
      requireThat(
        rendered?.querySelectorAll("[data-rule-id]").length === rules.length,
        "Structured rule count differs " + page.url + " " + family,
      );
      for (const rule of rules) {
        const row = [...rendered!.querySelectorAll("[data-rule-id]")].find(
          (item) => item.getAttribute("data-rule-id") === rule.rule_id,
        );
        requireThat(
          row && normalizeText(row.children[2]!.textContent) === normalizeText(rule.rule),
          "Structured rule text differs " + page.url + " " + rule.rule_id,
        );
      }
    }
  }
  if (!page.indexable) {
    requireThat(
      document.querySelector('meta[name="robots"]')?.getAttribute("content")?.includes("noindex"),
      "Missing noindex " + page.url,
    );
  }
  const description = document.querySelector('meta[name="description"]')?.getAttribute("content");
  requireThat(description, "Missing description " + page.url);
  if (description) {
    requireThat(
      [...description].length <= SUMMARY_LIMIT,
      "Description exceeds " + SUMMARY_LIMIT + " code points " + page.url,
    );
  }
  for (const node of document.querySelectorAll("a[href]")) {
    const value = node.getAttribute("href");
    if (!value || !value.startsWith("/") || value.startsWith("//")) continue;
    const target = new URL(value, origin);
    if (
      target.pathname.startsWith("/generated/") ||
      gettingStartedGuides.some((guide) => guide.rawUrl === target.pathname)
    ) {
      requireThat(
        hasRawManifest && target.pathname.startsWith("/generated/raw/")
          ? rawEntries.has(target.pathname)
          : fs.existsSync(path.join(out, decodeURIComponent(target.pathname))),
        "Broken download " + value,
      );
      continue;
    }
    requireThat(fs.existsSync(fileFor(target.href)), "Broken internal route " + page.url + " -> " + value);
    if (target.hash) {
      const other = readPage(target.pathname);
      requireThat(
        other.getElementById(decodeURIComponent(target.hash.slice(1))),
        "Broken fragment " + page.url + " -> " + value,
      );
    }
  }
  parsed.delete(page.url);
}
