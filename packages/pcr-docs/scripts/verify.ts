import {boundInspectorSources} from '../lib/inspector-sources.ts';
import {readOriginalInspector,readRepositoryInspector} from './inspector-originals.ts';
import {RAW_MANIFEST_FILE,parseRawManifest,requiresRawManifest,rawManifestEntries}from'../lib/raw-manifest.ts';
import {verifyRawManifestSources,readCanonicalRawSource,createRawBinding}from'./raw-manifest-export.ts';
import { parseSourceVerifyWorkers, verifySourceDocuments } from "./verify-source-pool.ts";
import {createProviderRuntime,verifyProviderRuntimeExport,verifyPublishedChapterAnchors} from './provider-runtime.ts';
import {verifyStaticRouteAliases} from "./static-route-aliases.ts";
import {verifySearchAssets} from "./search-assets.ts";
import {parseSiteManifest} from "../lib/site-contracts.ts";
import {decodeRecordData} from "../lib/record-data.ts";
import {parseGenerationReport} from "./generation-report.ts";
import {isUnknownRecord,unknownField,type StructuredProjection} from "../../pcr-core/src/types.ts";
import {assertStructured} from "../../pcr-core/src/contracts.ts";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseHTML, DOMParser } from "linkedom";
import { verifyHostingContract } from "./hosting-contract.ts";
import { publicHomeLanguages, canonicalHome } from "../lib/home-policy.ts";
import {
  sha256,
  normalizeText,
} from "./markdown.ts";
import { SUMMARY_LIMIT } from "./summaries.ts";
import { summarizeExportFiles } from "./export-size.ts";
import { decodeInlineDownloadUrl, inlineDownloadManifestPath, inlineDownloadUrl } from "./raw-download.ts";
import { readProductIdentity } from "../../../builder/scripts/product-identity.ts";
import { productTreeSha256 } from "../../../builder/scripts/product-release.ts";
import { gettingStartedGuides, gettingStartedGuide } from "../lib/getting-started.ts";
const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."),
  root = path.resolve(app, "../.."),
  out = path.join(app, "out");
const sourceVerifyWorkers = parseSourceVerifyWorkers(process.env.PCR_SOURCE_VERIFY_WORKERS);
const productIdentity=fs.existsSync(path.join(root,'product-release.json'))?readProductIdentity(root,{requireClean:false}):undefined;
const rawBlob=productIdentity!==undefined&&requiresRawManifest(productIdentity.version);
const manifest = parseSiteManifest(
    fs.readFileSync(path.join(app, ".generated/site.json"), "utf8"),
  ),
  report = parseGenerationReport(
    fs.readFileSync(path.join(app, ".generated/report.json"), "utf8"),
  );
if (report.sourceCommit !== manifest.sourceCommit) throw new Error("Search report source identity mismatch");
const rawManifest=rawBlob?parseRawManifest(fs.readFileSync(path.join(out,RAW_MANIFEST_FILE)),productIdentity):undefined;
const rawEntries=new Map(rawManifest?rawManifestEntries(rawManifest).map(entry=>[entry.path,entry]):[]);
if(rawManifest){
 verifyRawManifestSources(root,rawManifest,productIdentity!,report.downloads);
 if(fs.existsSync(path.join(out,'generated/raw')))throw new Error('CAS export has a physical raw shadow');
 const bytes=fs.readFileSync(path.join(out,RAW_MANIFEST_FILE)),binding=createRawBinding(rawManifest,bytes);
 if(fs.readFileSync(path.join(app,'.generated/raw-binding.json'),'utf8')!==JSON.stringify(binding)+'\n')throw new Error('Raw binding differs from the canonical manifest');
}else if(fs.existsSync(path.join(out,RAW_MANIFEST_FILE)))throw new Error('Undeclared raw manifest');
await verifySearchAssets(out, manifest.sourceCommit, report.search);
verifyStaticRouteAliases(out, manifest.sourceCommit);
const providerRuntime = verifyProviderRuntimeExport(out, manifest.sourceCommit, createProviderRuntime(root, manifest.sourceCommit));
verifyPublishedChapterAnchors(root, out, providerRuntime);
verifyHostingContract(
  JSON.parse(fs.readFileSync(path.join(root, "edgeone.json"), "utf8")),
  report.downloads,
);
const parsed = new Map<string,Document>();
const fileFor = (url: string) =>
  path.join(
    out,
    decodeURIComponent(new URL(url, manifest.origin).pathname),
    "index.html",
  );
function readPage(url: string) {
  if (!parsed.has(url)) {
    const file = fileFor(url);
    if (!fs.existsSync(file)) throw new Error("Missing exported page " + url);
    parsed.set(url, parseHTML(fs.readFileSync(file, "utf8")).document);
  }
  return parsed.get(url)!;
}
function requireThat(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
for (const entry of gettingStartedGuides) {
  requireThat(fs.readFileSync(path.join(out, entry.rawUrl)).equals(fs.readFileSync(path.join(root, entry.sourcePath))), "Agent guide must be exported byte-for-byte: " + entry.rawUrl);
  const guide = manifest.pages.find(page => page.kind === "guide" && page.url === entry.url);
  requireThat(guide?.language === entry.language && guide.sourcePath === entry.sourcePath, "Missing authored getting-started counterpart: " + entry.language);
  for (const counterpart of gettingStartedGuides) requireThat(guide.alternates?.[counterpart.language] === manifest.origin + counterpart.url, "Missing verified guide alternate: " + counterpart.language);
  const guideDocument = readPage(guide.url);
  requireThat(guideDocument.querySelector('button[aria-controls="getting-started-content"]'), "Missing localized Agent prompt copy button");
  requireThat(guideDocument.querySelector('a[href="' + entry.rawUrl + '"]'), "Missing corresponding raw Markdown entry");
}
for (const url of ["/", ...manifest.languages.map(language => "/" + language.route + "/")]) {
  const entry = gettingStartedGuide(url === "/" ? "zh" : url.split("/")[1]!);
  requireThat(readPage(url).querySelector('a[href="' + entry.url + '"]'), "Missing localized home/navigation guide entry: " + url);
}
if (fs.existsSync(path.join(root, "product-release.json"))) {
  const expected = readProductIdentity(root, { requireClean: false });
  const rawActual: unknown = JSON.parse(fs.readFileSync(path.join(out, "generated/product-release.json"), "utf8"));
  const rawVersion: unknown = JSON.parse(fs.readFileSync(path.join(out, "generated/version.json"), "utf8"));
  requireThat(isUnknownRecord(rawActual)&&isUnknownRecord(rawVersion),"Invalid exported product metadata");
  const actual=rawActual,version=rawVersion;
  requireThat(
    Object.keys(expected).length === Object.keys(actual).length &&
      Object.entries(expected).every(([key, value]) => actual[key] === value),
    "Exported product release identity does not match the source snapshot",
  );
  requireThat(
    version.sourceCommit === expected.sourceCommit &&
      version.releaseVersion === expected.version &&
      version.releaseTag === expected.tag &&
      version.sourceFingerprint === expected.sourceFingerprint,
    "Exported version metadata does not match the product release identity",
  );
}
for (const raw of report.downloads) {
  const original = fs.readFileSync(path.join(root, raw.sourcePath));
  const inline = decodeInlineDownloadUrl(raw.url);
  requireThat(raw.name === path.posix.basename(raw.sourcePath) && raw.bytes === original.length,
    'Invalid original download metadata: ' + raw.sourcePath);
  requireThat(inline || raw.url === '/generated/raw/' + raw.sourcePath,
    'Unbound physical download URL: ' + raw.sourcePath);
  const bytes = inline ?? (rawManifest?readCanonicalRawSource(root,raw.url):fs.readFileSync(path.join(out, raw.url)));
  if(rawManifest){const entry=rawEntries.get(raw.url);requireThat(entry&&entry.bytes===raw.bytes&&'sha256:'+entry.sha256===raw.sha256,'Unbound CAS original: '+raw.url);}
  if (inline) {
    requireThat(raw.name === path.posix.basename(raw.sourcePath) && raw.bytes === inline.length,
      'Invalid inline download metadata: ' + raw.sourcePath);
    const manifestPath = inlineDownloadManifestPath(raw.sourcePath);
    requireThat(manifestPath, 'Ineligible inline source: ' + raw.sourcePath);
    requireThat(inlineDownloadUrl(raw.sourcePath, original,
      fs.existsSync(path.join(root, path.posix.dirname(raw.sourcePath), 'release-history.yaml')),
      {path: manifestPath, bytes: fs.readFileSync(path.join(root, manifestPath))}) === raw.url,
      'Ineligible inline download: ' + raw.sourcePath);
    requireThat(!fs.existsSync(path.join(out, 'generated/raw', raw.sourcePath)),
      'Inline download duplicated as an HTTP file: ' + raw.sourcePath);
  }
  requireThat(sha256(bytes) === raw.sha256, "Raw download changed " + raw.url);
  requireThat(
    bytes.equals(original),
    "Raw download not byte-identical " + raw.url,
  );
}
const downloadByUrl = new Map(report.downloads.map(raw => [raw.url, raw]));
const downloadsByRecord = new Map(manifest.records.map(record => [record.id, record.downloads]));
for (const record of manifest.records) {
  for (const raw of downloadsByRecord.get(record.id) ?? []) {
    const bound = downloadByUrl.get(raw.url);
    requireThat(bound?.sha256 === raw.sha256 && bound.sourcePath === record.sourcePath + '/' + raw.name && bound.name === raw.name, 'Unbound native download: ' + record.id);
  }
}
// Every public inspector record must restore its full generated source, including historical releases.
for (const record of [...manifest.records, ...(manifest.historicalRecords ?? [])]) {
  const expected = fs.readFileSync(path.join(app, ".generated", record.dataPath), "utf8");
  const originals = boundInspectorSources(record);
  const restored = originals
    ? (rawManifest?readRepositoryInspector(root,record.dataPath,originals):readOriginalInspector(path.join(out, 'generated/raw'), record.dataPath, originals))
    : decodeRecordData(JSON.parse(fs.readFileSync(path.join(out, record.dataUrl), "utf8")), record.dataKey);
  requireThat(JSON.stringify(restored) === expected, "Inspector data changed " + record.dataPath);
}
await verifySourceDocuments({app, root, out, origin: manifest.origin, manifest, report,
  documents: report.documents, parsed, readPage}, sourceVerifyWorkers);
const publicHomes = publicHomeLanguages(manifest);
const homeAlternates = Object.fromEntries(
  publicHomes.map((language) => [
    language.code,
    canonicalHome(manifest, language),
  ]),
);
for (const route of [
  "/",
  ...manifest.languages.map((language) => "/" + language.route + "/"),
]) {
  const language =
    manifest.languages.find(
      (language) => "/" + language.route + "/" === route,
    ) ??
    manifest.languages.find(
      (language) => language.route === manifest.defaultLocale,
    );
  requireThat(language,"Missing generated home language");
  const document = readPage(route),
    canonical = canonicalHome(manifest, language);
  requireThat(
    document.documentElement.lang === language.code,
    "Wrong home language " + route,
  );
  requireThat(
    document.querySelector('link[rel="canonical"]')?.getAttribute("href") ===
      canonical,
    "Wrong home canonical " + route,
  );
  const indexable = publicHomes.some((home) => home.code === language.code);
  if (!indexable)
    requireThat(
      document
        .querySelector('meta[name="robots"]')
        ?.getAttribute("content")
        ?.includes("noindex"),
      "Unavailable locale home must be noindex " + route,
    );
  for (const [code, url] of Object.entries(
    indexable ? { ...homeAlternates, "x-default": manifest.origin + "/" } : {},
  )) {
    const alternate = [
      ...document.querySelectorAll('link[rel="alternate"]'),
    ].find(
      (link) =>
        (link.getAttribute("hreflang") ?? link.getAttribute("hrefLang")) ===
        code,
    );
    requireThat(
      alternate?.getAttribute("href") === url,
      "Wrong home hreflang " + route + " " + code,
    );
  }
  const expectedVerification = process.env.PCR_GOOGLE_SITE_VERIFICATION;
  if (expectedVerification)
    requireThat(
      document
        .querySelector('meta[name="google-site-verification"]')
        ?.getAttribute("content") === expectedVerification,
      "Missing configured Search Console marker " + route,
    );
  const expectedBaiduVerification = process.env.PCR_BAIDU_SITE_VERIFICATION?.trim();
  const actualBaiduVerification = document
    .querySelector('meta[name="baidu-site-verification"]')
    ?.getAttribute("content");
  requireThat(
    actualBaiduVerification === (expectedBaiduVerification || undefined),
    "Baidu ownership marker must match its explicit build configuration " + route,
  );
  parsed.delete(route);
}
const notFoundHtml = fs.readFileSync(path.join(out, "404.html"), "utf8");
const notFound = parseHTML(notFoundHtml).document;
requireThat(
  /^<!doctype html>/iu.test(notFoundHtml),
  "404 needs an HTML5 doctype",
);
requireThat(
  (notFoundHtml.match(/<html(?:\s|>)/giu) ?? []).length === 1 &&
    (notFoundHtml.match(/<body(?:\s|>)/giu) ?? []).length === 1,
  "404 needs one complete document shell",
);
requireThat(
  notFound.documentElement.lang &&
    notFound.querySelector("h1")?.textContent.trim(),
  "404 needs language and a heading",
);
requireThat(
  notFound
    .querySelector('meta[name="robots"]')
    ?.getAttribute("content")
    ?.includes("noindex"),
  "404 must be noindex",
);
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
for (const page of manifest.pages) {
  const document = readPage(page.url);
  for (const raw of (!page.recordVersion && page.pcrId ? downloadsByRecord.get(page.pcrId) : undefined) ?? []) {
    const link = Array.from(document.querySelectorAll<HTMLAnchorElement>('a.pcr-download-name')).find(anchor => anchor.getAttribute('href') === raw.url);
    requireThat(link?.getAttribute('download') === raw.name, 'Missing native download: ' + page.url);
  }
  for (const anchor of document.querySelectorAll<HTMLAnchorElement>('a[href^="data:"]')) {
    // Source YAML fragments do not change download bytes. Reuse this loop's
    // existing bounded DOM lifetime, including split chapters and relative links.
    const url = anchor.getAttribute('href')!.split('#', 1)[0]!;
    const raw = downloadByUrl.get(url);
    requireThat(raw && decodeInlineDownloadUrl(url)
      && anchor.getAttribute('download') === raw.name,
      'Unbound rendered inline download: ' + page.url);
  }
  const sidebar = document.querySelector('#nd-sidebar');
  requireThat(sidebar, 'Missing document sidebar: ' + page.url);
  for (const target of [gettingStartedGuide(page.locale).url, '/' + page.locale + '/docs/pcr/']) {
    requireThat(sidebar.querySelectorAll('a[href="' + target + '"]').length === 1, 'Repeated or missing main documentation entry: ' + page.url + ' -> ' + target);
  }
  requireThat(
    document.querySelectorAll("h1").length === 1,
    "Expected one H1 " + page.url,
  );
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
    const expected = page.slugs.length <= 3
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
    const graphs = [...document.querySelectorAll('script[type="application/ld+json"]')]
      .map((script):unknown => JSON.parse(script.textContent??""));
    const breadcrumb = graphs
      .flatMap((graph):unknown[] => {const nested=unknownField(graph,"@graph");return Array.isArray(nested)?nested:[graph];})
      .find((node) => unknownField(node,"@type") === "BreadcrumbList");
    requireThat(
      Array.isArray(unknownField(breadcrumb,"itemListElement")) && (unknownField(breadcrumb,"itemListElement") as unknown[]).every(item=>typeof unknownField(item,"name")==="string"&&String(unknownField(item,"name")).trim()),
      "Empty record breadcrumb name " + page.url,
    );
  }
  requireThat(
    document.querySelector('link[rel="canonical"]')?.getAttribute("href") ===
      page.canonical,
    "Wrong canonical " + page.url,
  );
  for (const [language, url] of Object.entries(page.alternates)) {
    requireThat(
      [...document.querySelectorAll('link[rel="alternate"]')]
        .find(
          (link) =>
            (link.getAttribute("hreflang") ?? link.getAttribute("hrefLang")) ===
            language,
        )
        ?.getAttribute("href") === url,
      "Missing hreflang " + page.url + " " + language,
    );
    const counterpart = pageByCanonical.get(url);
    requireThat(
      counterpart?.alternates[page.language] === page.canonical,
      "Nonreciprocal hreflang " + page.url,
    );
  }
  if (page.pcrId && (!page.part || page.part.index === 0)) {
    const record = page.recordVersion
      ? historicalRecordByKey.get(`${page.pcrId}\0${page.recordVersion}`)
      : recordById.get(page.pcrId);
    requireThat(record,"Missing PCR record metadata");
    const rawData: unknown = JSON.parse(
      fs.readFileSync(path.join(app, ".generated", record.dataPath), "utf8"),
    );
    const rawStructured=unknownField(rawData,"structured");
    assertStructured(rawStructured);
    const data=rawStructured as StructuredProjection;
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
          (row) => row.getAttribute("data-rule-id") === rule.rule_id,
        );
        requireThat(
          row &&
            normalizeText(row.children[2]!.textContent) ===
              normalizeText(rule.rule),
          "Structured rule text differs " + page.url + " " + rule.rule_id,
        );
      }
    }
  }
  if (!page.indexable)
    requireThat(
      document
        .querySelector('meta[name="robots"]')
        ?.getAttribute("content")
        ?.includes("noindex"),
      "Missing noindex " + page.url,
    );
  const description = document
    .querySelector('meta[name="description"]')
    ?.getAttribute("content");
  requireThat(description, "Missing description " + page.url);
  if (description)
    requireThat(
      [...description].length <= SUMMARY_LIMIT,
      "Description exceeds " + SUMMARY_LIMIT + " code points " + page.url,
    );
  for (const node of document.querySelectorAll("a[href]")) {
    const value = node.getAttribute("href");
    if (!value || !value.startsWith("/") || value.startsWith("//")) continue;
    const target = new URL(value, manifest.origin);
    if (target.pathname.startsWith("/generated/") || gettingStartedGuides.some(guide => guide.rawUrl === target.pathname)) {
      requireThat(
        rawManifest&&target.pathname.startsWith('/generated/raw/')
          ?rawEntries.has(target.pathname)
          :fs.existsSync(path.join(out, decodeURIComponent(target.pathname))),
        "Broken download " + value,
      );
      continue;
    }
    requireThat(
      fs.existsSync(fileFor(target.href)),
      "Broken internal route " + page.url + " -> " + value,
    );
    if (target.hash) {
      const other = readPage(target.pathname);
      requireThat(
        other.getElementById(decodeURIComponent(target.hash.slice(1))),
        "Broken fragment " + page.url + " -> " + value,
      );
    }
  }
  // Release each page DOM once source verification has finished; avoid holding the full corpus.
  parsed.delete(page.url);
}
const sitemap = new DOMParser().parseFromString(
  fs.readFileSync(path.join(out, "sitemap.xml"), "utf8"),
  "text/xml",
);
const locations = [...sitemap.querySelectorAll("url > loc")].map(
  (n) => n.textContent,
);
const locationSet = new Set(locations);
for (const language of manifest.languages)
  requireThat(
    locationSet.has(canonicalHome(manifest, language)) ===
      publicHomes.some((home) => home.code === language.code),
    "Home sitemap availability differs " + language.code,
  );
const sitemapDates = new Map(
  [...sitemap.querySelectorAll("url")].map((node) => [
    node.querySelector("loc")?.textContent,
    node.querySelector("lastmod")?.textContent,
  ]),
);
for (const page of manifest.pages.filter((page) => page.indexable))
  requireThat(
    new Date(sitemapDates.get(page.canonical)!).toISOString() ===
      new Date(page.lastModified ?? manifest.sourceDate).toISOString(),
    "Sitemap modification date differs " + page.url,
  );
requireThat(
  locationSet.size === locations.length,
  "Duplicate sitemap URL",
);
for (const page of manifest.pages)
  requireThat(
    locationSet.has(page.canonical) === page.indexable,
    "Sitemap indexing mismatch " + page.url,
  );
requireThat(
  !locationSet.has(manifest.origin + "/zh/"),
  "Duplicate Chinese home in sitemap",
);
requireThat(fs.existsSync(path.join(out, "404.html")), "Missing static 404");
const files: {path:string;bytes:number}[] = [];
function walk(dir: string):void {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, e.name);
    if (e.isDirectory()) walk(file);
    else if (e.isFile())
      files.push({
        path: path.relative(out, file),
        bytes: fs.statSync(file).size,
      });
    else throw new Error("Nonregular exported artifact " + file);
  }
}
walk(out);
// Keep measured growth visible even when a provider file-count or per-file gate fails.
// Shared account storage requires a deployment-time capacity check, rather than a fixed
// per-export byte ceiling here. Native Next navigation payloads remain part of the export.
const exportSize = summarizeExportFiles(files);
const sizeEvidence = { sourceCommit: manifest.sourceCommit, ...exportSize };
fs.writeFileSync(
  path.join(app, ".generated/export-size.json"),
  JSON.stringify(sizeEvidence),
);
console.log(JSON.stringify({ event: "export-size", ...sizeEvidence }));
requireThat(
  !files.some(
    (file) =>
      file.path.startsWith("_next/static/") && file.path.endsWith(".ts"),
  ),
  "Uncompiled TypeScript browser asset",
);
requireThat(files.length < 20000, "EdgeOne file count exceeded");
requireThat(
  files.every((f) => f.bytes < 25_000_000),
  "EdgeOne single-file budget exceeded",
);
// Bind every successful exported byte for a verified cross-job handoff.
const treeSha256 = productTreeSha256(files.map(file => ({
  ...file, sha256: sha256(fs.readFileSync(path.join(out, file.path))).slice(7),
})));
const result = {
  treeSha256,
  pcrs: manifest.records.length,
  pages: manifest.pages.length,
  sourceDocuments: report.documents.length,
  sourceDownloads: report.downloads.length,
  inlineManifestDownloads: report.downloads.filter(raw => raw.url.startsWith('data:') && raw.name === 'manifest.yaml').length,
  inlineLanguageDownloads: report.downloads.filter(raw => raw.url.startsWith('data:') && raw.name !== 'manifest.yaml').length,
  ...sizeEvidence,
};
fs.writeFileSync(
  path.join(app, ".generated/verification.json"),
  JSON.stringify(result),
);
console.log(JSON.stringify(result));
