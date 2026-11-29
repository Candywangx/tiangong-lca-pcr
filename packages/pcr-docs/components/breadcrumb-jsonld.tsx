import { TIANGONG_ORG_ID, TIANGONG_ORG_SAME_AS, TIANGONG_ORG_URL } from '@/lib/family-sites';
import { getSiteManifest } from '@/lib/generated';
import { DEFAULT_ROUTE } from '@/lib/i18n';

type Trail = { name: string; url: string };

/**
 * Breadcrumb structured data for a non-record page. Record pages carry their own richer graph
 * (BreadcrumbList plus TechArticle) in `pcr-record.tsx`. Values are emitted as JSON with `<`
 * escaped, so nothing in a title can close the script element.
 */
export function BreadcrumbJsonLd({ trail }: { trail: Trail[] }) {
  const manifest = getSiteManifest();
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, position) => ({
      '@type': 'ListItem',
      position: position + 1,
      name: step.name,
      item: `${manifest.origin}${step.url}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</gu, '\\u003c') }}
    />
  );
}

/**
 * The site entry graph: the shared TianGong Initiative Organization `@id` entity and the
 * TianGong PCR WebSite node linked through `publisher`.
 */
export function SiteJsonLd({ locale }: { locale: string }) {
  const manifest = getSiteManifest();
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': TIANGONG_ORG_ID,
        name: 'TianGong Initiative',
        alternateName: '天工计划',
        url: TIANGONG_ORG_URL,
        sameAs: [...TIANGONG_ORG_SAME_AS],
      },
      {
        '@type': 'WebSite',
        '@id': `${manifest.origin}/#website`,
        name: 'TianGong PCR',
        alternateName:
          locale === DEFAULT_ROUTE ? '天工产品类别规则' : 'TianGong Product Category Rules',
        url: `${manifest.origin}/`,
        inLanguage: manifest.languages.map((language) => language.code),
        publisher: { '@id': TIANGONG_ORG_ID },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</gu, '\\u003c') }}
    />
  );
}

/** Home, then the page itself: the shortest true trail for a hub or module page. */
export function pageTrail(locale: string, url: string, name: string): Trail[] {
  return [
    { name: locale === DEFAULT_ROUTE ? '首页' : 'Home', url: `/${locale}/` },
    { name, url },
  ];
}
