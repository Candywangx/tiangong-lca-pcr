import { execFileSync } from "node:child_process";
import { lstatSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseHTML } from "linkedom";
import { listPcrs } from "../../pcr-core/src/index.ts";
import { isReusableContext, verifyCiPlan, type CiPlan } from "../../../scripts/engineering/ci-plan.ts";
import type { DocPage, SearchResult } from "../lib/types.ts";
import { categoryTitle } from "./category-titles.ts";
import { generatePcrEntries } from "./generate-pcr-pool.ts";
import type { PcrWorkItem } from "./generate-pcr-entry.ts";
import { publicLanguage, routeFor } from "./language-policy.ts";
import { evaluateDemandSearchWarnings, planDemandSearch, type SearchBudgetWarning } from "./search-demand-build.ts";
import { buildSearchLogicalWires } from "./search-layout-worker.ts";

const PCR_DIR_PATTERN = /^library\/pcrs\/[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/u;
const ORIGIN = "https://pcr.tiangong.earth";

export interface IncrementalWebVerificationResult {
  readonly schema: 1;
  readonly head: string;
  readonly mode: CiPlan["mode"];
  readonly status: "passed";
  readonly changedPcrs: readonly string[];
  readonly verifiedPcrs: readonly string[];
  readonly removedPcrs: readonly string[];
  readonly pages: number;
  readonly documents: number;
  readonly downloads: number;
  readonly searchWarnings: readonly SearchBudgetWarning[];
  readonly scope: string;
}

function git(root: string, args: readonly string[]): string {
  return execFileSync("git", [...args], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  }).trim();
}

function urlFor(code: string, slugs: readonly string[]): string {
  return "/" + routeFor(code) + "/docs/" + slugs.map(encodeURIComponent).join("/") + "/";
}

/** Incrementally generate and verify web rendering, relative links, source bindings, and on-demand search shards for changed PCRs only. */
export async function verifyChangedPcrs(
  root: string,
  plan: CiPlan,
): Promise<IncrementalWebVerificationResult> {
  const seen = new Set<string>();
  const allMaterial = listPcrs({ root, scope: "material" });
  const byPath = new Map(allMaterial.map((item) => [item.path, item]));
  const selected: PcrWorkItem[] = [];
  const removedPcrs: string[] = [];

  for (const directory of plan.changedPcrs) {
    if (!PCR_DIR_PATTERN.test(directory) || seen.has(directory)) {
      throw new Error(`Invalid selected PCR directory: ${directory}`);
    }
    seen.add(directory);
    const stat = lstatSync(path.join(root, directory), { throwIfNoEntry: false });
    if (!stat) {
      removedPcrs.push(directory);
      continue;
    }
    if (!stat.isDirectory() || stat.isSymbolicLink()) {
      throw new Error(`Selected PCR directory must be regular: ${directory}`);
    }
    const workItem = byPath.get(directory);
    if (!workItem) {
      throw new Error(`Changed PCR is absent from material catalog: ${directory}`);
    }
    selected.push(workItem);
  }

  const tracked = new Map(
    git(root, ["ls-tree", "-r", plan.head, "--", "library", "classifications"])
      .split("\n")
      .filter(Boolean)
      .map((line) => {
        const [meta, name] = line.split("\t");
        return [name!, meta!.split(" ")[2]!] as const;
      }),
  );
  const sourceDate =
    git(root, ["log", "-1", "--format=%cI", plan.head, "--", "library", "classifications"]) ||
    git(root, ["log", "-1", "--format=%cI", plan.head]);

  const sourceRoutes = new Map<string, string>();
  for (const item of allMaterial) {
    const languages = item.languages.available ?? [];
    for (const code of languages.filter((lang) => publicLanguage(item, lang))) {
      sourceRoutes.set(
        `${item.path}/pcr.${code}.md`,
        urlFor(code, ["pcr", ...item.path.slice("library/pcrs/".length).split("/")]),
      );
    }
  }

  const stage = mkdtempSync(path.join(tmpdir(), "pcr-incremental-web-"));
  try {
    const sourceAnchors = new Map<string, Map<string, string>>();
    const pages: DocPage[] = [];
    const searches = new Map<string, Array<{ record: SearchResult; text: string }>>();
    let documents = 0;
    let downloads = 0;

    await generatePcrEntries(
      {
        root,
        stage,
        origin: ORIGIN,
        sourceDate,
        modified: new Map(),
        tracked,
        pcrs: selected,
        onEntry(_index, entry) {
          documents += entry.documents.length;
          downloads += entry.downloads.length;
          for (const [artifactPath, entries] of entry.anchors) {
            sourceAnchors.set(artifactPath, new Map(entries));
          }
          for (const [artifactPath, url] of entry.routes) {
            sourceRoutes.set(artifactPath, url);
          }
          pages.push(...entry.pages);
          for (const item of entry.searches) {
            if (!item.page.indexable) continue;
            const docs = searches.get(item.page.language) ?? [];
            docs.push({
              record: {
                id: item.page.key,
                type: "page",
                url: item.page.url,
                content: item.page.title,
                description: item.page.description,
                breadcrumbs: [item.page.domain, item.page.subdomain]
                  .filter((slug): slug is string => typeof slug === "string" && Boolean(slug))
                  .map((slug) => categoryTitle(slug, item.page.language)),
              },
              text: `${item.page.title} ${item.page.pcrId ?? ""} ${item.text}`,
            });
            searches.set(item.page.language, docs);
          }
        },
      },
      1,
    );

    const urls = new Set<string>();
    for (const page of pages) {
      if (urls.has(page.url)) throw new Error(`Duplicate route ${page.url}`);
      urls.add(page.url);
      if (!page.sourcePath || !page.htmlPath) continue;
      const rawHtml = readFileSync(path.join(stage, page.htmlPath), "utf8");
      const document = parseHTML(`<html><body>${rawHtml}</body></html>`).document;
      for (const node of document.querySelectorAll("a[href],img[src]")) {
        const attr = node.localName === "img" ? "src" : "href";
        const value = node.getAttribute(attr);
        if (!value || /^(?:[a-z][a-z0-9+.-]*:|\/|#)/iu.test(value)) continue;
        const [withoutHash, fragment] = value.split("#");
        const relative = path.posix.normalize(
          path.posix.join(path.posix.dirname(page.sourcePath), decodeURIComponent(withoutHash!)),
        );
        if (relative.startsWith("../") || !tracked.has(relative)) {
          throw new Error(`${page.sourcePath}: unresolved relative source link ${value}`);
        }
        const target = sourceRoutes.get(relative);
        if (target && fragment && sourceAnchors.has(relative)) {
          if (!sourceAnchors.get(relative)?.get(decodeURIComponent(fragment))) {
            throw new Error(`Missing target source fragment: ${relative}#${fragment}`);
          }
        }
      }
    }

    const searchWarnings: SearchBudgetWarning[] = [];
    for (const [language, docs] of searches.entries()) {
      docs.forEach((doc, index) => {
        doc.record.id = String(index);
      });
      const logicalWires = await buildSearchLogicalWires(docs, language);
      const layout = planDemandSearch(logicalWires, plan.head, language);
      const warnings = evaluateDemandSearchWarnings(layout);
      for (const warning of warnings) {
        console.log(JSON.stringify({ event: "search-budget-warning", ...warning }));
        searchWarnings.push(warning);
      }
    }

    return {
      schema: 1,
      head: plan.head,
      mode: plan.mode,
      status: "passed",
      changedPcrs: plan.changedPcrs,
      verifiedPcrs: selected.map((item) => item.path),
      removedPcrs,
      pages: pages.length,
      documents,
      downloads,
      searchWarnings,
      scope:
        "Incremental web generation and verification for changed canonical PCR records; push to main and release workflows run complete site build and sealed qualification.",
    };
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}

async function main(): Promise<void> {
  const [planFile, output] = process.argv.slice(2);
  if (!planFile || !output || process.argv.length !== 4) {
    throw new Error("Usage: verify-changed-pcrs.ts <plan.json> <new-report.json>");
  }
  const plan = verifyCiPlan(process.cwd(), JSON.parse(readFileSync(planFile, "utf8")) as unknown, {
    event: process.env.CI_EVENT_NAME ?? "",
    reusable: isReusableContext(process.env.CI_WORKFLOW_INPUTS),
    ...(process.env.CI_FORCE_FULL === "true" ? { forceFull: true } : {}),
    ...(process.env.CI_BASE_SHA ? { base: process.env.CI_BASE_SHA } : {}),
    head: process.env.CI_HEAD_SHA ?? "",
  });
  const result = await verifyChangedPcrs(process.cwd(), plan);
  writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`, { flag: "wx" });
  console.log(JSON.stringify(result));
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
