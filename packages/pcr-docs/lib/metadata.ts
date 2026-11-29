import type { Metadata } from 'next';
import { publicHomeLanguages, canonicalHome } from './home-policy.ts';
import type { DocPage, Language, PcrRecord, SiteManifest } from '@/lib/types';

export type PageStrings = {
  catalog: string;
  coverage: string;
  browse: string;
  domains: string;
  subdomains: string;
  records: string;
  empty: string;
  allDomains: string;
  classificationTitle: string;
  classificationNote: string;
  coverageSeparate: string;
  coverageDownload: string;
  coverageMetrics: Record<string, string>;
  classificationSystem: string;
  classificationSummary: string;
  moduleTitle: string;
  moduleNote: string;
  moduleDownloads: string;
  moduleDownloadsNote: string;
};

const zh: PageStrings = {
  catalog: 'PCR 目录',
  coverage: '分类覆盖',
  browse: '浏览',
  domains: '行业领域',
  subdomains: '子领域',
  records: '记录',
  empty: '该领域当前没有记录。',
  allDomains: '全部行业领域',
  classificationTitle: '外部分类体系覆盖',
  classificationNote:
    '分类覆盖是派生读数：它把外部分类的叶子节点映射到已接受的 PCR。它与方法学记录分开维护，覆盖计数不代表该 PCR 已完成评审。',
  coverageSeparate: '覆盖表与 PCR 记录是两套数据，请勿相互替代。',
  coverageDownload: '下载覆盖索引',
  coverageMetrics: {
    total: '分类条目',
    mapped: '已映射',
    unmapped: '未映射',
    candidate_suggestion: '候选建议',
    manual_review: '人工复核',
    unknown: '状态未知',
  },
  classificationSystem: '分类体系',
  classificationSummary: '覆盖摘要',
  moduleTitle: '方法学模块（脚手架）',
  moduleNote:
    '该模块目前是脚手架占位，内容尚未迁移为正式模块目录。它不构成可用方法学，也不会被搜索引擎收录。',
  moduleDownloads: '模块源文件',
  moduleDownloadsNote: '下载该模块的原始 Markdown 文件，与仓库内容逐字节一致。',
};

const en: PageStrings = {
  catalog: 'PCR catalog',
  coverage: 'Classification coverage',
  browse: 'Browse',
  domains: 'Domains',
  subdomains: 'Subdomains',
  records: 'records',
  empty: 'This domain has no records yet.',
  allDomains: 'All domains',
  classificationTitle: 'External classification coverage',
  classificationNote:
    'Coverage is a derived read model: it maps external classification leaves onto accepted PCRs. It is maintained separately from methodology records, and a coverage count is not evidence that a PCR has been reviewed.',
  coverageSeparate: 'Coverage and PCR records are two different datasets; neither substitutes for the other.',
  coverageDownload: 'Download the coverage index',
  coverageMetrics: {
    total: 'Categories',
    mapped: 'Mapped',
    unmapped: 'Unmapped',
    candidate_suggestion: 'Candidate suggestions',
    manual_review: 'Manual review',
    unknown: 'Unknown',
  },
  classificationSystem: 'Classification',
  classificationSummary: 'Coverage summary',
  moduleTitle: 'Methodology module (scaffold)',
  moduleNote:
    'This module is still a scaffold placeholder; its content has not been migrated into a module directory. It is not usable methodology and is kept out of search indexes.',
  moduleDownloads: 'Module source files',
  moduleDownloadsNote:
    'Download this module’s original Markdown file; it is byte-identical to the repository content.',
};

export function pageStrings(locale: string): PageStrings {
  return locale === 'zh' ? zh : en;
}

export function routeName(locale: string): string {
  if (locale === 'zh') return '产品类别规则';
  return 'Product category rules';
}

const TITLE_BOUNDARIES = ['；', ';', '。', '，', ',', '、', ' '] as const;
const TITLE_TRAILING = /[\s；;。，,、：:…]+$/u;
const MOBILE_META = { 'applicable-device': 'pc,mobile' } as const;

function clampTitleSegment(value: string, maxCodePoints: number): string {
  const normalized = value.replace(/\s+/gu, ' ').trim();
  const characters = [...normalized];
  if (characters.length <= maxCodePoints) return normalized;
  const clipped = characters.slice(0, Math.max(1, maxCodePoints - 1)).join('');
  const minCodePoints = Math.floor(maxCodePoints * 0.5);
  let boundary = -1;
  for (const separator of TITLE_BOUNDARIES) {
    const index = clipped.lastIndexOf(separator);
    if (index > boundary && [...clipped.slice(0, index)].length >= minCodePoints) {
      boundary = index;
    }
  }
  const body = boundary >= 0 ? clipped.slice(0, boundary) : clipped;
  return `${body.replace(TITLE_TRAILING, '')}…`;
}

function recordForPage(page: DocPage, manifest: SiteManifest): PcrRecord | undefined {
  if (!page.pcrId) return undefined;
  return page.recordVersion
    ? manifest.historicalRecords?.find(
        (item) => item.id === page.pcrId && item.version === page.recordVersion,
      )
    : manifest.records.find((item) => item.id === page.pcrId);
}

/**
 * Search-oriented document title while keeping the visible `<h1>` reader-oriented.
 * Only explicitly accepted CPC codes from `record.acceptedCpcCodes` are emitted; unaccepted
 * `classificationRefs` are never promoted into title claims.
 */
export function pageTitle(page: DocPage, manifest: SiteManifest): string {
  const zh = page.locale === 'zh' || page.language === 'zh-CN';
  const rawTitle = page.title.replace(/\s+/gu, ' ').trim();

  if (page.kind !== 'pcr') {
    const brand = zh ? '天工 PCR' : 'TianGong PCR';
    if (page.kind === 'catalog' && page.slugs.length > 1) {
      return zh ? `${rawTitle} · PCR 目录 · ${brand}` : `${rawTitle} — PCR Catalog · ${brand}`;
    }
    return `${rawTitle} · ${brand}`;
  }

  const record = recordForPage(page, manifest);
  const cpcCode = record?.acceptedCpcCodes?.[0]?.trim() || undefined;
  let productTitle = rawTitle;
  let chapterLabel: string | undefined;
  if (page.part && page.part.index > 0) {
    const partLabel = page.part.label.replace(/\s+/gu, ' ').trim();
    const expectedSuffix = ` · ${partLabel}`;
    if (partLabel && rawTitle.endsWith(expectedSuffix) && rawTitle.length > expectedSuffix.length) {
      productTitle = rawTitle.slice(0, -expectedSuffix.length);
      chapterLabel = partLabel;
    } else {
      const separatorIndex = rawTitle.lastIndexOf(' · ');
      if (separatorIndex > 0) {
        productTitle = rawTitle.slice(0, separatorIndex);
        chapterLabel = rawTitle.slice(separatorIndex + 3);
      }
    }
  }

  const base = chapterLabel ? `${productTitle} · ${chapterLabel}` : productTitle;
  const versionSuffix = page.recordVersion ? ` · v${page.recordVersion}` : '';

  if (zh) {
    const intentTail = cpcCode
      ? ` 产品类别规则（PCR）· CPC ${cpcCode}${versionSuffix}`
      : ` 产品类别规则（PCR）${versionSuffix ? versionSuffix.replace(/^ /u, '') : ''}`;
    const withBrand = `${base}${intentTail}${cpcCode || page.recordVersion ? ' ' : ''}· 天工 PCR`;
    if ([...withBrand].length <= 65) return withBrand;
    const withoutBrand = `${base}${intentTail}`;
    if ([...withoutBrand].length <= 72) return withoutBrand;
    const compactBase = chapterLabel
      ? `${clampTitleSegment(productTitle, 30)} · ${clampTitleSegment(chapterLabel, 24)}`
      : clampTitleSegment(productTitle, 45);
    return `${compactBase}${intentTail}`;
  }

  const intentTail = ` — Product Category Rules (PCR)${cpcCode ? ` · CPC ${cpcCode}` : ''}${versionSuffix}`;
  const withBrand = `${base}${intentTail} · TianGong PCR`;
  if ([...withBrand].length <= 115) return withBrand;
  const withoutBrand = `${base}${intentTail}`;
  if ([...withoutBrand].length <= 125) return withoutBrand;
  const compactBase = chapterLabel
    ? `${clampTitleSegment(productTitle, 55)} · ${clampTitleSegment(chapterLabel, 35)}`
    : clampTitleSegment(productTitle, 80);
  return `${compactBase}${intentTail}`;
}

/**
 * The generator already resolved canonical URLs and verified counterparts: `canonical` is
 * absolute and `alternates` maps source BCP 47 codes to absolute URLs of pages that exist at the
 * same version. Both are used verbatim; nothing is concatenated and no counterpart is invented.
 */
export function pageMetadata(page: DocPage, manifest: SiteManifest): Metadata {
  const alternates = page.alternates ?? {};
  const languages: Record<string, string> = {};
  for (const [source, url] of Object.entries(alternates)) {
    if (typeof url === 'string' && /^https?:\/\//u.test(url)) languages[source] = url;
  }
  const defaultCode = manifest.languages.find(language => language.route === manifest.defaultLocale)?.code;
  const xDefault = defaultCode ? languages[defaultCode] : undefined;
  if (xDefault && !page.part?.index) languages['x-default'] = xDefault;
  const title = pageTitle(page, manifest);

  return {
    title,
    description: page.description || undefined,
    other: { ...MOBILE_META },
    alternates: {
      canonical: page.canonical,
      ...(Object.keys(languages).length > 0 ? { languages } : {}),
    },
    robots: page.indexable ? undefined : { index: false, follow: true },
    openGraph: {
      type: 'article',
      siteName: 'TianGong PCR',
      title,
      description: page.description || undefined,
      url: page.canonical,
    },
  };
}

export function homeMetadata(
  locale: string,
  manifest: SiteManifest,
  canonicalOverride?: string,
): Metadata {
  // Homes are route files, not generated pages, so their counterparts are the sibling homes.
  const languages: Record<string, string> = {};
  const homes = publicHomeLanguages(manifest);
  const indexable = homes.some((language: Language) => language.route === locale);
  if(indexable){for (const language of homes) languages[language.code] = canonicalHome(manifest,language);languages['x-default'] = `${manifest.origin}/`;}
  const title =
    locale === 'zh'
      ? `${routeName(locale)}（PCR）· 天工 PCR`
      : 'Product Category Rules (PCR) · TianGong PCR';
  const description =
    locale === 'zh'
      ? '天工 LCA 产品类别规则（PCR）库：中英双语记录、分类覆盖与逐字节可校验源文件。'
      : 'The TianGong LCA product category rules library: bilingual records, classification coverage and byte-verifiable sources.';
  const canonical = canonicalOverride === '/' ? `${manifest.origin}/` : canonicalOverride ?? `${manifest.origin}/${locale}/`;

  return {
    title,
    description,
    other: { ...MOBILE_META },
    alternates: { canonical, languages },
    robots: indexable ? undefined : {index:false,follow:true},
    openGraph: {
      type: 'website',
      siteName: 'TianGong PCR',
      title,
      description,
      url: canonical,
    },
  };
}
