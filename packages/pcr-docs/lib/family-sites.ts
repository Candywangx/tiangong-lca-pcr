export type FamilySiteId = 'portal' | 'prism' | 'docs' | 'tidas' | 'lcdn';

export type FamilySite = {
  id: FamilySiteId;
  name: string;
  description: string;
  url: string;
};

export const TIANGONG_ORG_ID = 'https://www.tiangong.earth/#organization';
export const TIANGONG_ORG_URL = 'https://www.tiangong.earth';
export const TIANGONG_ORG_SAME_AS = [
  'https://github.com/tiangong-lca',
  'https://docs.tiangong.earth/',
  'https://tidas.tiangong.earth/',
  'https://pcr.tiangong.earth/',
  'https://prism.tiangong.earth/',
  'https://lcdn.tiangong.earth/',
] as const;

const ORIGINS = {
  prism: 'https://prism.tiangong.earth/',
  docs: 'https://docs.tiangong.earth/',
  tidas: 'https://tidas.tiangong.earth/',
  lcdn: 'https://lcdn.tiangong.earth/',
} as const;

/**
 * Canonical sibling TianGong public sites for the requested route locale.
 * Chinese routes link to canonical `/` on sibling documentation/knowledge surfaces
 * (never `/zh/`), while Portal uses its explicit `/zh-CN/` and `/en/` paths.
 */
export function familySites(route: string): FamilySite[] {
  const zh = route === 'zh';
  const localizedRoot = (origin: string) => (zh ? origin : `${origin}en/`);

  return [
    {
      id: 'portal',
      name: zh ? '天工 LCA 数据目录' : 'TianGong LCA data catalog',
      description: zh
        ? '浏览公开的过程与流记录，核对适用范围'
        : 'Browse public process and flow records and check their scope',
      url: zh
        ? 'https://www.tiangong.earth/zh-CN/lca-database'
        : 'https://www.tiangong.earth/en/lca-database',
    },
    {
      id: 'prism',
      name: zh ? 'TianGong Prism 知识库' : 'TianGong Prism',
      description: zh
        ? '公开 LCA 概念、证据对比与方法学综述'
        : 'Public LCA living knowledge base and evidence review',
      url: localizedRoot(ORIGINS.prism),
    },
    {
      id: 'docs',
      name: zh ? 'TianGong LCA 文档' : 'TianGong LCA Documentation',
      description: zh ? '平台使用、建模与数据指南' : 'Platform, modelling and data guides',
      url: localizedRoot(ORIGINS.docs),
    },
    {
      id: 'tidas',
      name: zh ? 'TIDAS 数据系统' : 'TIDAS Data System',
      description: zh ? '数据规范与 JSON Schema' : 'Data specification and JSON schemas',
      url: localizedRoot(ORIGINS.tidas),
    },
    {
      id: 'lcdn',
      name: zh ? 'ILCD 数据节点' : 'ILCD data node',
      description: zh
        ? '查看 ILCD 数据集、版本与访问条件'
        : 'ILCD datasets, versions and access conditions',
      url: ORIGINS.lcdn,
    },
  ];
}

export function familyFooterCopy(route: string) {
  const zh = route === 'zh';
  return {
    navLabel: zh ? '天工关联站点' : 'TianGong sibling sites',
    heading: zh ? '天工生态站点' : 'TianGong sites',
    attribution: zh
      ? '天工计划（TianGong Initiative）· 开源 LCA 产品类别规则库'
      : 'TianGong Initiative · Open LCA Product Category Rules library',
  };
}

export function recordGuidanceCopy(route: string) {
  const zh = route === 'zh';
  const sites = familySites(route);
  const portal = sites.find((site) => site.id === 'portal')!;
  const docs = sites.find((site) => site.id === 'docs')!;

  return {
    heading: zh ? '在 LCA 建模中使用此 PCR' : 'Apply this PCR in LCA modelling',
    note: zh
      ? '结合天工公开数据集与建模文档，依据本 PCR 准备前景数据并核对参考流与数据质量要求。'
      : 'Pair this PCR with public TianGong datasets and modelling documentation when authoring foreground inventories and checking reference flows.',
    links: [
      {
        label: portal.name,
        detail: zh
          ? '检索匹配本产品类别的公开过程与流数据集'
          : 'Explore public process and flow datasets matching this product category',
        url: portal.url,
      },
      {
        label: zh ? 'TianGong LCA 建模指南' : 'TianGong LCA modelling guide',
        detail: zh
          ? '查看平台建模步骤、TIDAS 数据结构与质量校核说明'
          : 'Read platform modelling workflows, TIDAS structures and data-quality instructions',
        url: docs.url,
      },
    ],
  };
}
