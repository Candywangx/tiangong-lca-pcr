import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { LanguageSwitchText, LanguageSwitchTrigger } from '@/components/language-switch';
import { SiteBrand } from '@/components/site-brand';
import { familySites } from '@/lib/family-sites';
import { gettingStartedGuide } from './getting-started';

const label: Record<
  string,
  {
    library: string;
    gettingStarted: string;
    coverage: string;
    family: string;
  }
> = {
  zh: {
    library: '浏览 PCR 库',
    gettingStarted: '开始使用',
    coverage: '分类覆盖',
    family: '相关站点',
  },
  en: {
    library: 'Browse the PCR library',
    gettingStarted: 'Getting started',
    coverage: 'Classification coverage',
    family: 'Related sites',
  },
};

function strings(route: string) {
  return label[route] ?? label.en;
}

/**
 * Shell options shared by the landing layout and the documentation layout. The library entry
 * point is the generator's own top-level catalog route, which every locale emits; `home` overrides
 * the brand target so `/` links to itself rather than to its localized duplicate.
 */
export function baseOptions(
  route: string,
  library: string,
  coverage?: string,
  home?: string,
): BaseLayoutProps {
  const text = strings(route);
  const siblings = familySites(route);
  return {
    nav: {
      title: <SiteBrand locale={route} />,
      url: home ?? `/${route}/`,
      transparentMode: 'top',
    },
    searchToggle: { enabled: true },
    themeSwitch: { enabled: true },
    slots: {
      languageSelect: {
        root: LanguageSwitchTrigger,
        text: LanguageSwitchText,
      },
    },
    links: [
      { type: 'main', text: text.gettingStarted, url: gettingStartedGuide(route).url },
      { type: 'main', text: text.library, url: library },
      ...(coverage ? [{ type: 'main' as const, text: text.coverage, url: coverage }] : []),
      {
        type: 'menu',
        text: text.family,
        items: siblings.map((site) => ({
          type: 'main' as const,
          text: site.name,
          description: site.description,
          url: site.url,
          external: true,
        })),
      },
    ],
  };
}

/** Documentation shell adds the canonical repository next to the library entry point. */
export function docsOptions(route: string, library: string, coverage?: string): BaseLayoutProps {
  const options = baseOptions(route, library, coverage);
  return {
    ...options,
    // DocsLayout also renders these sections in its page tree. Keep one sidebar list.
    links: options.links?.filter(link => link.type === 'menu'),
    githubUrl: 'https://github.com/tiangong-lca/pcr',
  };
}
