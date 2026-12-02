import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { parseYaml } from '../../pcr-core/src/yaml-lite.ts';
import { unknownField } from '../../pcr-core/src/types.ts';
import { categoryTitle } from './category-titles.ts';

test('every material catalog category has a Chinese presentation label', () => {
  const filename = path.resolve(import.meta.dirname, '../../../library/indexes/pcr-index.yaml');
  const records = unknownField(parseYaml(readFileSync(filename, 'utf8')), 'pcrs');
  assert.ok(Array.isArray(records) && records.length > 0, 'The actual material catalog must be present.');
  const categories = new Set<string>();
  for (const record of records) {
    const location = unknownField(record, 'path');
    assert.ok(typeof location === 'string');
    const [, , domain, subdomain] = location.split('/');
    assert.ok(domain && subdomain);
    categories.add(domain); categories.add(subdomain);
  }
  for (const category of categories) {
    assert.match(categoryTitle(category, 'zh-CN'), /\p{Script=Han}/u, `Missing Chinese catalog label: ${category}`);
    assert.ok(categoryTitle(category, 'en-US').length > 0);
  }
});

test('all existing PCR domain and subdomain directories have Chinese labels before material promotion', () => {
  const root = path.resolve(import.meta.dirname, '../../../library/pcrs');
  const directories = (location: string) => readdirSync(location, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name);
  const domains = directories(root); assert.ok(domains.length > 0);
  for (const domain of domains) {
    for (const category of [domain, ...directories(path.join(root, domain))])
      assert.match(categoryTitle(category, 'zh-CN'), /\p{Script=Han}/u, `Missing Chinese directory label: ${category}`);
  }
});

test('service labels preserve CPC boundaries including truncated slugs and the retired CPC 99 directory label', () => {
  assert.equal(categoryTitle('real-estate-services', 'zh-CN'), '房地产服务');
  assert.equal(categoryTitle('leasing-or-rental-services-without-operator', 'zh-CN'), '不配备操作人员的租赁或出租服务');
  assert.match(categoryTitle('financial-and-related-services-real-estate-services-and-rental-and-leas-e49c6ad0', 'zh-CN'), /金融.*房地产.*租赁/);
  assert.match(categoryTitle('other-manufacturing-services-publishing-printing-and-reproduction-servi-95f14a72', 'zh-CN'), /材料回收/);
  assert.match(categoryTitle('public-administration-and-other-services-provided-to-the-community-as-a-01837dcb', 'zh-CN'), /强制性社会保障/);
  assert.equal(categoryTitle('services-provided-by-extraterritorial-organizations-and-bodies', 'zh-CN'), '域外组织和机构提供的服务');
});
