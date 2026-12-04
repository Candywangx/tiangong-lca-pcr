# CPC 62 文件清单（2026-12-04）

基线：`ce27c2d98af7ccd95763531b6eb2b11b3b820cfc`，来源 Candywangx/tiangong-lca-pcr 的 main。分支 `letitialnzh/codex/214-cpc-62-pcr` 保留完整仓库；本目录只是导航清单，不是第二套 PCR、映射或审批事实。

CPC 3.0 第 62 类共 **214** 个叶级代码，均有唯一 accepted 映射到不同的原身份 PCR。621：53；622：53；623：53；624：55。

全部保留现有 candidate 方法状态；映射已接受不代表科学审批或发布。本分支已从 214 份 manifest 删除对 8 个 scaffold 占位模块的全部 1,712 条引用；占位文件本身保留，供其他范围处理。正文、投影、ADR、映射、索引、网站代码和上游均未修改。

## 文件类别

| 类别 | 数量 | 内容 |
| --- | ---: | --- |
| PCR 主文件 | 856 | 每份 manifest.yaml、英文、中文、structured.yaml |
| CPC 62 ADR | 193 | 当前映射引用 162 份，另含历史及后续决定；当前权威以 mapping 的 decision_ref 为准 |
| 分类与目录依赖 | 12 | CPC 原始及规范化分类、mapping、alias、coverage、catalog、material index |
| v14 搜索压缩及测试 | 24 | 原 PR #43 涉及的 19 个文件及 5 个共享编码/运行依赖 |
| 合计 | 1085 | 不含本目录新增的两份清单 |

共用分类/目录文件包含其他 CPC 条目，保留整份文件，避免破坏全库绑定。构建器、Schema、CLI、网站及其他共用代码沿用基线，不另行复制或改写。本清单不额外收录审核报告、实验日志和生成网站产物；原仓库基线中的文件仍保留。

核对范围：叶级代码完整性、映射唯一性与 accepted 状态、PCR 身份、四文件、占位模块引用已删除及所列文件 SHA-256。214 份修改后的 manifest 均通过 Schema 检查，除删除 modules 外其他字段完全一致；正文和投影哈希未变。已尝试完整 `npm run validate`，在类型检查阶段因新工作区未安装网站 Next 依赖而中止，不能宣称完整验证通过。未重新进行内容审核或网站构建。

## v14 搜索压缩（已随分支继承）

原始来源：[Candy PR #43](https://github.com/Candywangx/tiangong-lca-pcr/pull/43)，提交 `1ada8d0dee7fc0bab37795c01174a3da6301b540`。本分支已经包含该提交的历史及其后续 main 修复，不重复 cherry-pick，也不以旧文件覆盖新版修复。

v14 对每个 logical shard 的 map 外层词条按字典序规范化，使用排序词典前缀编码和单调词编号差分，再以 Brotli 压缩。每个词的分数槽、文档列表及其内部顺序保持，旧插入排列不保留；规范化后逐字节还原与原搜索语义等价须分别核验。v14 保留每语言完整 manifest＋全部包合计 4,000,000 B gzip / 20,000,000 B raw 限制，以及其单包展开限制。

**当前生产生成器沿用 Candy main 的 v15 按需搜索；本次登记 v14 文件不切换默认架构。**这些是当前受维护的共享文件，其中部分也承载 v15/v16 及其他版本的兼容逻辑；此表不是能独立移植的闭包，也不表示将 v15 一并作为 v14 的技术要求。若向尚未采用 v15 的上游移植，应基于其源版本提取 v14 改动并重新验证，不能整份覆盖这些共享文件。

本轮仅补充文件清单和哈希，没有重新运行压缩、测试或网站构建。旧的 #43 或 #222 数值不作为当前 214 份合并语料的新测量。

| 文件 | 角色 |
| --- | --- |
| [docs/pcr-documentation-site-contract.md](../../../docs/pcr-documentation-site-contract.md) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/lib/search-arithmetic.ts](../../../packages/pcr-docs/lib/search-arithmetic.ts) | 共享编码/运行依赖 |
| [packages/pcr-docs/lib/search-brotli.ts](../../../packages/pcr-docs/lib/search-brotli.ts) | 共享编码/运行依赖 |
| [packages/pcr-docs/lib/search-pack.ts](../../../packages/pcr-docs/lib/search-pack.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/lib/search-sorted.ts](../../../packages/pcr-docs/lib/search-sorted.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/lib/search-terms.ts](../../../packages/pcr-docs/lib/search-terms.ts) | 共享编码/运行依赖 |
| [packages/pcr-docs/lib/search-wire.ts](../../../packages/pcr-docs/lib/search-wire.ts) | 共享编码/运行依赖 |
| [packages/pcr-docs/lib/search-worker.ts](../../../packages/pcr-docs/lib/search-worker.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/lib/types.ts](../../../packages/pcr-docs/lib/types.ts) | 共享编码/运行依赖 |
| [packages/pcr-docs/scripts/browser-assets.ts](../../../packages/pcr-docs/scripts/browser-assets.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/fixtures/search-pack-worker.ts](../../../packages/pcr-docs/scripts/fixtures/search-pack-worker.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/generate.test.ts](../../../packages/pcr-docs/scripts/generate.test.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/generate.ts](../../../packages/pcr-docs/scripts/generate.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/hosting-contract.ts](../../../packages/pcr-docs/scripts/hosting-contract.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-assets.test.ts](../../../packages/pcr-docs/scripts/search-assets.test.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-brotli.ts](../../../packages/pcr-docs/scripts/search-brotli.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-capacity-audit.ts](../../../packages/pcr-docs/scripts/search-capacity-audit.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-layout-pool.ts](../../../packages/pcr-docs/scripts/search-layout-pool.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-layout-worker.ts](../../../packages/pcr-docs/scripts/search-layout-worker.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-layout.test.ts](../../../packages/pcr-docs/scripts/search-layout.test.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-layout.ts](../../../packages/pcr-docs/scripts/search-layout.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-pack-v14.test.ts](../../../packages/pcr-docs/scripts/search-pack-v14.test.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-pack-worker.test.ts](../../../packages/pcr-docs/scripts/search-pack-worker.test.ts) | 原 #43 修改文件（当前版本） |
| [packages/pcr-docs/scripts/search-v5-corpus-audit.ts](../../../packages/pcr-docs/scripts/search-v5-corpus-audit.ts) | 原 #43 修改文件（当前版本） |

## 逐份 PCR

| CPC | 中文名称 | PCR 四文件目录 | 当前 mapping ADR |
| --- | --- | --- |
| 62111 | 原封干燥整粒食用小麦零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruit-5545d18f) | [ADR](../../../docs/adr/cpc-62-62111-20261027.md) |
| 62112 | 原育苗盆观赏植物零售交付服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-flowers-and-plants) | [ADR](../../../docs/adr/cpc-62-62112-20261027.md) |
| 62114 | 已断奶家养豚鼠零售交付服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-live-animals-including-pet-animals) | [ADR](../../../docs/adr/cpc-62-62114-20261027.md) |
| 62115 | 整张未鞣干盐渍牛原皮零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-hides-skins-and-leather) | [ADR](../../../docs/adr/cpc-62-62115-20261027.md) |
| 62119 | 密封玻璃罐天然蜂蜜零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c) | [ADR](../../../docs/adr/cpc-62-62119-20261027.md) |
| 62121 | 整颗鲜食苹果零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-fruits-and-vegetables) | [ADR](../../../docs/adr/cpc-62-62121-20261027.md) |
| 62122 | 密封玻璃瓶装精炼葵花籽油常温零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats) | [ADR](../../../docs/adr/cpc-62-62122-20261027.md) |
| 62123 | 原封真空包装冷藏去骨猪里脊肉零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-meat-poultry-and-game) | [ADR](../../../docs/adr/cpc-62-62123-20261027.md) |
| 62124 | 供应商预包装冷藏生鲜去皮去骨大西洋鲑鱼片自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-fish-and-other-seafood) | [ADR](../../../docs/adr/cpc-62-62124-20261027.md) |
| 62125 | 工厂封口标称1千克袋装甜菜白砂糖干货零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products) | [ADR](../../../docs/adr/cpc-62-62125-20261027.md) |
| 62126 | 密封500mL PET瓶装无气泉水常温人工货架零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-beverages) | [ADR](../../../docs/adr/cpc-62-62126-20261027.md) |
| 62127 | 密封250克无调味红茶袋货架与结账零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-coffee-tea-and-spices) | [ADR](../../../docs/adr/cpc-62-62127-20261027.md) |
| 62128 | 工厂封装20支过滤嘴卷烟包手动烟柜零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-tobacco-products) | [ADR](../../../docs/adr/cpc-62-62128-20261027.md) |
| 62129 | 原封标称500克聚丙烯袋装干硬粒小麦粗粒粉直条面的非专门店人工常温零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-food-products-n-e-c) | [ADR](../../../docs/adr/cpc62-class-boundary-62129-20261126.md) |
| 62131 | 白色100%棉机织成品布手工量剪柜台增量零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-yarn-and-fabrics) | [ADR](../../../docs/adr/cpc62-class-boundary-62131-20261126.md) |
| 62132 | 干燥全棉毛圈浴巾柜台自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-household-linens-curtains-net-curtains-a-596af318) | [ADR](../../../docs/adr/cpc-62-62132-20261027.md) |
| 62133 | 全新白色棉针织T恤店内零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-aba3e1ef) | [ADR](../../../docs/adr/cpc-62-62133-20261027.md) |
| 62134 | 皮革鞋面橡胶底休闲鞋成双柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-footwear) | [ADR](../../../docs/adr/cpc-62-62134-20261027.md) |
| 62141 | 原扁平包装复合板家用边桌顾客自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-household-furniture) | [ADR](../../../docs/adr/cpc-62-62141-20261027.md) |
| 62142 | 非专门店盒装便携 AM/FM 单声道收音机柜台自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-radio-and-television-equipment-and-recor-ea30a844) | [ADR](../../../docs/adr/cpc62-class-boundary-62142-20261126.md) |
| 62143 | 全新钢制关节臂夹持式工作灯（不含灯泡）的到店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-articles-for-lighting) | [ADR](../../../docs/adr/cpc62-class-boundary-62143-20261126.md) |
| 62144 | 原封不锈钢壶身电水壶到店自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-household-appliances) | [ADR](../../../docs/adr/cpc62-class-boundary-62144-20261126.md) |
| 62145 | 单件素白热钢化乳白玻璃平底餐盘的非专门实体店零售部分增量服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-d57383d8) | [ADR](../../../docs/adr/cpc62-class-boundary-62145-20261126.md) |
| 62146 | 完整手工藤编家用收纳篮的常温门店自提零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-56ee4f30) | [ADR](../../../docs/adr/cpc62-class-boundary-62146-20261126.md) |
| 62151 | 同版次全新大众平装书柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery) | [ADR](../../../docs/adr/cpc-62-62151-20261027.md) |
| 62152 | 非专门店厂封被动充氮屋脊棱镜双筒望远镜套装柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-photographic-optical-and-precision-equipment) | [ADR](../../../docs/adr/cpc62-class-boundary-62152-20261126.md) |
| 62153 | 原封无动力磁耦合木质玩具列车组的店内零售：保管与结账模块 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-games-and-toys) | [ADR](../../../docs/adr/cpc62-class-boundary-62153-20261126.md) |
| 62154 | 原装无宝石标准银戒环的增量安全柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-watches-clocks-and-jewellery) | [ADR](../../../docs/adr/cpc62-class-boundary-62154-20261126.md) |
| 62155 | 非专营店原始配对定重橡胶包覆铸铁六角哑铃的柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-sports-goods-incl-bicycles) | [ADR](../../../docs/adr/cpc62-class-boundary-62155-20261126.md) |
| 62156 | 纺织衬里牛皮手袋的柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories) | [ADR](../../../docs/adr/cpc62-class-boundary-62156-20261126.md) |
| 62159 | 原封纸板四节装LR6碱性电池零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c) | [ADR](../../../docs/adr/cpc-62-62159-20261029.md) |
| 62161 | 原尺寸透明退火浮法玻璃原片自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-construction-materials-and-flat-glass) | [ADR](../../../docs/adr/cpc-62-62161-20261029.md) |
| 62162 | 完整釉面陶瓷洗脸盆套装自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures) | [ADR](../../../docs/adr/cpc-62-62162-20261029.md) |
| 62163 | 混合商品门店原封单卷自粘乙烯基壁纸柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-wallpaper-and-floor-coverings) | [ADR](../../../docs/adr/cpc62-class-boundary-62163-20261126.md) |
| 62164 | 原密封罐装白色水性丙烯酸内墙漆零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-paints-varnishes-and-lacquers) | [ADR](../../../docs/adr/cpc-62-62164-20261029.md) |
| 62165 | 混合商品门店柜台交付原厂包装钢制本体聚合物握柄手动侧切钳的零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-hardware-and-hand-tools) | [ADR](../../../docs/adr/cpc62-class-boundary-62165-20261126.md) |
| 62172 | 非专门店原袋硝酸磷肥工艺氮磷钾复合肥零售核心服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-fertilizers-and-agrochemical-products) | [ADR](../../../docs/adr/cpc62-class-boundary-62172-20261126.md) |
| 62173 | 非专门混合门店原封瓶装对乙酰氨基酚薄膜衣片的增量保管与结账服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-pharmaceutical-products) | [ADR](../../../docs/adr/cpc62-class-boundary-62173-20261126.md) |
| 62174 | 非专门混合商店未开封可调铝合金腋拐对包装柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-medical-and-orthopaedic-goods) | [ADR](../../../docs/adr/cpc62-class-boundary-62174-20261126.md) |
| 62175 | 原纸包无香研磨植物油皂条的实体店零售增量服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-56ec67e2) | [ADR](../../../docs/adr/cpc62-class-boundary-62175-20261126.md) |
| 62176 | 原厂瓶装水性矿物磨粒去污乳的到店零售增量服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-cleaning-materials) | [ADR](../../../docs/adr/cpc62-class-boundary-62176-20261126.md) |
| 62181 | 混合商品实体商店完整原厂预装钢制接收式牵引球座零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-a-e1aeef4a) | [ADR](../../../docs/adr/cpc62-class-boundary-62181-20261126.md) |
| 62182 | 非专门店原封钢架聚合物斗手拉运输车套件柜台交付 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-other-transport-equipment-except-bicycles) | [ADR](../../../docs/adr/cpc62-class-boundary-62182-20261126.md) |
| 62183 | 混合实体店原厂装配焊接钢制立式办公文件柜自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-office-machinery-and-equipment-including-0ed3be0f) | [ADR](../../../docs/adr/cpc62-class-boundary-62183-20261126.md) |
| 62184 | 混合品类门店内原厂密封固态小型台式电脑整包零售服务——部分核心边界 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-computers-and-packaged-software) | [ADR](../../../docs/adr/cpc62-class-boundary-62184-20261126.md) |
| 62185 | 原厂封装金属外壳非管理型以太网桌面交换机整包的非专门店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-electronic-and-telecommunications-equipm-4e6a1ef6) | [ADR](../../../docs/adr/cpc62-class-boundary-62185-20261126.md) |
| 62186 | 非专门店未开封完整锂电自走旋刀式步行割草机套装柜台自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-a-695037b7) | [ADR](../../../docs/adr/cpc62-class-boundary-62186-20261126.md) |
| 62187 | 原厂包装未组装直驱聚乙烯滚筒电动混凝土搅拌机的非专门店自提零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-mining-construction-and-civil-engineerin-f6674dc9) | [ADR](../../../docs/adr/cpc62-class-boundary-62187-20261126.md) |
| 62188 | 原厂整包手动皮带传动商用食品切片机的实体混合店零售与送达服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-eq-16e6a975) | [ADR](../../../docs/adr/cpc62-class-boundary-62188-20261126.md) |
| 62189 | 新两片式螺纹全通径铜合金球阀的非专门店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c) | [ADR](../../../docs/adr/cpc62-class-boundary-62189-20261126.md) |
| 62191 | 原厂袋装洗选分级无烟煤的非专门店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-relat-df647718) | [ADR](../../../docs/adr/cpc62-class-boundary-62191-20261126.md) |
| 62194 | 原封500张A4 80克每平方米白色复印纸令包混合店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-paper-and-paperboard) | [ADR](../../../docs/adr/cpc-62-62194-20261029.md) |
| 62199 | 非专门实体门店工厂原袋无添加太阳蒸发软水用晶盐零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/non-specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c) | [ADR](../../../docs/adr/cpc62-class-boundary-62199-20261126.md) |
| 62211 | 专门门店原装整袋全燕麦马饲料柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-grains-and-oilseeds-and-oleaginous-fruits-se-8c3c898e) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62212 | 原育苗盆活体白鹤芋的辅助专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-flowers-and-plants) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62214 | 成年叙利亚仓鼠单笼暂养专门店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-live-animals-including-pet-animals) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62215 | 完整干燥筒剥郊狼原毛皮的专门店柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-hides-skins-and-leather) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62219 | 原装纸盒未精制蜂蜡块的专门店零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-agricultural-raw-materials-n-e-c) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62221 | 原厂金属罐装热保藏果汁菠萝圆片柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fruits-and-vegetables) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62222 | 原厂密封不透明玻璃瓶特级初榨橄榄油的实体专门店现场零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62223 | 专门肉店柜台原厂密封金属罐装猪肉午餐肉零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-meat-poultry-and-game) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62224 | 常温专门店原厂密封橄榄油浸沙丁鱼罐头零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fish-and-other-seafood) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62225 | 糖果专门店原厂密封果味明胶软糖袋柜台零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-sugar-confectionery-and-bakery-products) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62226 | 专门饮料店原厂密封PET瓶天然泉水柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-beverages) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62227 | 专门香辛料店原厂密封玻璃瓶桂皮粉柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-coffee-tea-and-spices) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62228 | 专门烟草店原厂未开封弗吉尼亚与白肋混合烟斗烟丝罐柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-tobacco-products) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62229 | 专门面食店原厂密封干制硬粒小麦粗粒直条面柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-food-products-n-e-c) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62231 | 羊毛、马海毛及聚酰胺混纺原厂纱线球专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-yarn-and-fabrics) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62232 | 床品专门店原装棉织枕套包柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-d-48fc5407) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62233 | 专门服装店全新未印花棉质圆领短袖T恤柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-clo-92c37d40) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62234 | 鞋类专门店全新皮面休闲鞋原配双试穿柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-footwear) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62241 | 专业实体店完整未组装未涂饰松木厨房餐桌套件自提零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-household-furniture) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62242 | 音响专门店完整被动有线开放式头戴耳机套装柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-7d99bdb8) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62243 | 照明专门店完整底座式可调节LED台灯柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-articles-for-lighting) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62244 | 专门实体店完整未开封钢壶身电水壶原盒柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-household-appliances) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62245 | 餐具专门店全新瓷质餐盘单盘柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-cro-b6d5ca6f) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62246 | 完整购物柳篮实体专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-othe-37a7fe23) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62251 | 全新完整无单本包裹文学小说平装书专营实体书店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-books-newspapers-magazines-and-stationery) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62252 | 光学专门实体店完整全新被动中央调焦屋脊棱镜双筒望远镜套装零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-photographic-optical-and-precision-equipment) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62253 | 专门店原厂密封完整非电子互锁塑料积木及原配可重复使用收纳盒套装柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-games-and-toys) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62254 | 全新原盒钢表链自动机械腕表实体专门柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-watches-clocks-and-jewellery) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62255 | 网球专门实体店完整全新未穿线石墨复合球拍柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-sports-goods-incl-bicycles) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62256 | 行李箱专门实体店完整全新铝壳轮式登机箱零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-leather-goods-and-travel-accessories) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62259 | 专业乐器店全新Richter全音阶口琴原装包零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62261 | 建材专门实体店无涂层混凝土铺板单块自提零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-construction-materials-and-flat-glass) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62262 | 卫浴专门店完整全新玻化瓷台下盆原包柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62263 | 完整纸与木屑壁纸原卷实体专业商店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-wallpaper-and-floor-coverings) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62264 | 专业涂料店原厂密封丙烯酸共聚乳液漆整桶零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-paints-varnishes-and-lacquers) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62265 | 专业工具店全新可调水泵钳单把零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-hardware-and-hand-tools) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62272 | 专业园艺中心原封颗粒复合肥原盒店内零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-fertilizers-and-agrochemical-products) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62273 | 专门药品店原封对乙酰氨基酚薄膜包衣片瓶盒零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-pharmaceutical-products) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62274 | 专门实体店完整全新成人无轮折叠助行架零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-medical-and-orthopaedic-goods) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62275 | 原纸包无香植物油皂单块人工现金专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-toilet-soaps) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62276 | 围护矿物磨料粉状清洁剂原摇粉罐人工现金专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-cleaning-materials) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62281 | 全新完整未喷漆后保险杠外罩人工汽车车身零件柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-and-r-d72e43c3) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62282 | 完整供应方已装配直把平台手推车实体专门店现金零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-other-transport-equipment-except-bicycles) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62283 | 完整原包装固定高度办公桌套件实体办公家具专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-office-machinery-and-equipment-including-off-2b961e30) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62284 | 原厂密封迷你台式计算机包实体专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-computers-and-packaged-software) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62285 | 非网管千兆桌面交换机原封包实体电子设备店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-electronic-and-telecommunications-equipment-and-parts) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62286 | 原厂箱装有线旋刀步行操纵式电动割草机套件的专业实体店柜台增量零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62287 | 原厂包装汽油前进式振动平板夯私人家庭店内自提零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-mining-construction-and-civil-engineering-ma-dcdc24de) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62288 | 半干式工业平缝机头原厂套件私人爱好实体专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-other-industry-specific-machinery-and-equipm-d685d16d) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62289 | 全新单极C曲线微型断路器私人最终用户专业柜台零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62291 | 原封山核桃烟熏木片袋专门实体店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62294 | 原封办公纸包私人消费者专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-paper-and-paperboard) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62299 | 原厂未用PVC背材橡胶压敏绝缘胶带整卷电工用品专门店零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/specialized-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c) | [ADR](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) |
| 62311 | 原封干荷包豆袋私人住宅互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruit-d030aefc) | [ADR](../../../docs/adr/cpc62-class-boundary-62311-20261126.md) |
| 62312 | 原封干态混色百日菊种子袋私人住宅互联网履约 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-flowers-and-plants) | [ADR](../../../docs/adr/cpc62-class-boundary-62312-20261126.md) |
| 62314 | 五活小红蛱蝶幼虫完整补充杯互联网私人住宅到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-live-animals-including-pet-animals) | [ADR](../../../docs/adr/cpc62-class-boundary-62314-20261126.md) |
| 62315 | 新干燥未鞣制筒剥冬毛麝鼠整皮家庭互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-hides-skins-and-leather) | [ADR](../../../docs/adr/cpc62-class-boundary-62315-20261126.md) |
| 62319 | 原封生野花蜜塑料单罐私人住宅互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-agricultural-raw-materials-n-e-c) | [ADR](../../../docs/adr/cpc62-class-boundary-62319-20261126.md) |
| 62321 | 果汁菠萝块原罐私人住宅互联网到门增量零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-fruits-and-vegetables) | [ADR](../../../docs/adr/cpc62-class-boundary-62321-20261126.md) |
| 62322 | 原封特级初榨橄榄油金属罐私人家庭互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats) | [ADR](../../../docs/adr/cpc62-class-boundary-62322-20261126.md) |
| 62323 | 六罐无添加盐烤鸡胸肉订单私人住宅互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-meat-poultry-and-game) | [ADR](../../../docs/adr/cpc62-class-boundary-62323-20261126.md) |
| 62324 | 含商品的日本拟沙丁鱼橄榄油罐头互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-fish-and-other-seafood) | [ADR](../../../docs/adr/cpc62-class-boundary-62324-20261126.md) |
| 62325 | 原封小麦黄油手指酥饼盒英国私人住宅互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-sugar-confectionery-and-bakery-products) | [ADR](../../../docs/adr/cpc62-class-boundary-62325-20261126.md) |
| 62326 | 原十二罐柠檬气泡水箱英国互联网到门增量零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-beverages) | [ADR](../../../docs/adr/cpc62-class-boundary-62326-20261126.md) |
| 62327 | 英式早餐红茶原袋泡盒英国私人快递到门互联网零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-coffee-tea-and-spices) | [ADR](../../../docs/adr/cpc62-class-boundary-62327-20261126.md) |
| 62328 | 原封弗吉尼亚片烟金属罐英格兰私人本人到门互联网零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-tobacco-products) | [ADR](../../../docs/adr/cpc62-class-boundary-62328-20261126.md) |
| 62329 | 原封强化有机普通白软小麦面粉纸袋含商品互联网到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-food-products-n-e-c) | [ADR](../../../docs/adr/cpc62-class-boundary-62329-20261126.md) |
| 62331 | 含商品的全新原生棉丝光针织及钩织纱绕装单件网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-yarn-and-fabrics) | [ADR](../../../docs/adr/cpc-62-62331-20261124-shared.md) |
| 62332 | 含商品的全新梭织棉枕套整包网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-household-linens-curtains-net-curtains-91da45b0) | [ADR](../../../docs/adr/cpc-62-62332-20261124-shared.md) |
| 62333 | 含商品的全新无印花短袖圆领棉主身针织T恤网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-articles-of-clothing-articles-of-fur-an-97720ccc) | [ADR](../../../docs/adr/cpc-62-62333-20261124-shared.md) |
| 62334 | 全新无衬里带旋转后跟带模塑聚合物泡沫洞洞鞋网上零售（含商品） | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-footwear) | [ADR](../../../docs/adr/cpc-62-62334-20261124-shared.md) |
| 62341 | 新制四脚木基复合板平板包装边桌整套的网络零售（含商品） | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-household-furniture) | [ADR](../../../docs/adr/cpc-62-62341-20261124-shared.md) |
| 62342 | 含商品的全新复制压盘单张音频 CD 零售单元网售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-radio-and-television-equipment-and-reco-0de0da8b) | [ADR](../../../docs/adr/cpc-62-62342-20261124-shared.md) |
| 62343 | 含货物的金属关节臂 E27 夹持式工作灯具（交付不含灯泡）互联网零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-articles-for-lighting) | [ADR](../../../docs/adr/cpc-62-62343-20261124-shared.md) |
| 62344 | 全新不锈钢可分离底座家用电水壶的互联网包裹零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-household-appliances) | [ADR](../../../docs/adr/cpc-62-62344-20261124-shared.md) |
| 62345 | 含商品的新制无装饰钢化乳浊玻璃进食碗网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-miscellaneous-household-utensils-cutler-69fc00a2) | [ADR](../../../docs/adr/cpc-62-62345-20261124-shared.md) |
| 62346 | 含商品的全新天然植物编织室内储物篮网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-54258240) | [ADR](../../../docs/adr/cpc-62-62346-20261124-shared.md) |
| 62351 | 全新纸质书芯精装图书的含商品网络配送零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-books-newspapers-magazines-and-stationery) | [ADR](../../../docs/adr/cpc-62-62351-20261124-shared.md) |
| 62352 | 含商品的完整全新无源固定倍率屋脊棱镜双筒镜套装网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-photographic-optical-and-precision-equipment) | [ADR](../../../docs/adr/cpc-62-62352-20261124-shared.md) |
| 62353 | 含商品的全新HDPE套叠杯玩具套装网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-games-and-toys) | [ADR](../../../docs/adr/cpc-62-62353-20261124-shared.md) |
| 62354 | 不含电池的全新单节AA石英指针壁钟含货物互联网零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-watches-clocks-and-jewellery) | [ADR](../../../docs/adr/cpc-62-62354-20261124-shared.md) |
| 62355 | 含商品的无缝橡胶外壳聚酯缠纱充气篮球销售单元网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-sports-goods-incl-bicycles) | [ADR](../../../docs/adr/cpc-62-62355-20261124-shared.md) |
| 62356 | 全新软质聚酯拉链旅行整理单元的网络零售（含商品） | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-leather-goods-and-travel-accessories) | [ADR](../../../docs/adr/cpc-62-62356-20261124-shared.md) |
| 62359 | 含商品的全新三节ABS高音竖笛销售套装网上到门零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c) | [ADR](../../../docs/adr/cpc-62-62359-20261124-shared.md) |
| 62361 | 含商品的完整标准纸面石膏板网上私人地址交付零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-construction-materials-and-flat-glass) | [ADR](../../../docs/adr/cpc-62-62361-20261124-shared.md) |
| 62362 | 含商品的原厂釉面玻化瓷台下洗面盆完整包网售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures) | [ADR](../../../docs/adr/cpc-62-62362-20261124-shared.md) |
| 62363 | 含商品制造的完整未预涂胶数字印刷非织造墙纸卷网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-wallpaper-and-floor-coverings) | [ADR](../../../docs/adr/cpc-62-62363-20261124-shared.md) |
| 62364 | 含商品的工厂原封水性聚合物乳液室内哑光墙面漆网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-paints-varnishes-and-lacquers) | [ADR](../../../docs/adr/cpc-62-62364-20261124-shared.md) |
| 62365 | 锻造镀铬两用扳手互联网零售（包含商品） | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-hardware-and-hand-tools) | [ADR](../../../docs/adr/cpc-62-62365-20261124-shared.md) |
| 62372 | 原厂密封固体硫酸铵肥料的网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-fertilizers-and-agrochemical-products) | [ADR](../../../docs/adr/cpc-62-62372-20261124-shared.md) |
| 62373 | 原封单方普通速释对乙酰氨基酚片邮送零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-pharmaceutical-products) | [ADR](../../../docs/adr/cpc-62-62373-20261124-shared.md) |
| 62374 | 纳入商品的双处调节铝制前臂拐成对网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-medical-and-orthopaedic-goods) | [ADR](../../../docs/adr/cpc-62-62374-20261124-shared.md) |
| 62375 | 含商品制造的原厂纸包装无添加香料植物油钠皂块网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-perfumery-articles-cosmetic-articles-an-415c6bcb) | [ADR](../../../docs/adr/cpc-62-62375-20261124-shared.md) |
| 62376 | 原厂闭合瓶装水性矿物研磨去污乳的含商品网络零售履约 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-cleaning-materials) | [ADR](../../../docs/adr/cpc-62-62376-20261124-shared.md) |
| 62381 | 新完整未涂装聚合物后保险杠罩的含商品网络零售履约 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-8cc90de8) | [ADR](../../../docs/adr/cpc-62-62381-20261124-shared.md) |
| 62382 | 完整非机动四轮聚合物斗钢架园艺手拉货运车套件的网络零售配送 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-other-transport-equipment-except-bicycles) | [ADR](../../../docs/adr/cpc-62-62382-20261124-shared.md) |
| 62383 | 含货物负担的手动双孔办公纸张打孔机网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-office-machinery-and-equipment-includin-0b010692) | [ADR](../../../docs/adr/cpc-62-62383-20261124-shared.md) |
| 62384 | 含货物负担的ARM片上系统迷你台式计算机网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-computers-and-packaged-software) | [ADR](../../../docs/adr/cpc623-completion-62384-20261201.md) |
| 62385 | 含货物负担的五端口非PoE非网管千兆以太网交换机网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-electronic-and-telecommunications-equip-39422738) | [ADR](../../../docs/adr/cpc623-completion-62385-20261201.md) |
| 62386 | 含货物负担的电源线供电非自走旋刀式家用割草机套件网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-agricultural-lawn-and-garden-machinery-3e0fa5a7) | [ADR](../../../docs/adr/cpc623-completion-62386-20261201.md) |
| 62387 | 含货物负担的汽油发动机前进式振动平板夯网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-mining-construction-and-civil-engineeri-64bbb17c) | [ADR](../../../docs/adr/cpc623-completion-62387-20261201.md) |
| 62388 | 含货物负担的半干式单针平缝工业缝纫机机头套件网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-other-industry-specific-machinery-and-e-7b012375) | [ADR](../../../docs/adr/cpc623-completion-62388-20261201.md) |
| 62389 | 含货物负担的单极C曲线热磁式交流小型断路器网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-other-machinery-and-equipment-n-e-c) | [ADR](../../../docs/adr/cpc623-completion-62389-20261201.md) |
| 62391 | 含货物负担的原厂密封袋装未经处理的山核桃熏制木屑网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-rela-120a330b) | [ADR](../../../docs/adr/cpc623-completion-62391-20261201.md) |
| 62394 | 含货物负担的原厂密封令装A4白色办公打印纸网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-paper-and-paperboard) | [ADR](../../../docs/adr/cpc623-completion-62394-20261201.md) |
| 62399 | 含货物负担的原装卷黑色PVC背材橡胶胶黏剂电气绝缘胶带网络零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/mail-order-or-internet-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c) | [ADR](../../../docs/adr/cpc623-completion-62399-20261201.md) |
| 62411 | 含货物负担的原封袋装整粒燕麦马饲料市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-grain-and-oilseeds-and-oleaginous-fruits-seeds-feb643cf) | [ADR](../../../docs/adr/cpc624-completion-62411-20261201.md) |
| 62412 | 含货物负担的新鲜单头切花月季市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-flowers-and-plants) | [ADR](../../../docs/adr/cpc624-completion-62412-20261201.md) |
| 62414 | 含货物负担的活体观赏金鱼市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-live-animals-including-pet-animals) | [ADR](../../../docs/adr/cpc624-completion-62414-20261201.md) |
| 62415 | 含货物负担的干盐腌牛原皮市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-hides-skins-and-leather) | [ADR](../../../docs/adr/cpc624-completion-62415-20261201.md) |
| 62419 | 含货物负担的未洗净剪毛绵羊原毛市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-agricultural-raw-materials-n-e-c) | [ADR](../../../docs/adr/cpc624-completion-62419-20261201.md) |
| 62421 | 含货物负担的完整鲜食苹果市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-fruits-and-vegetables) | [ADR](../../../docs/adr/cpc624-completion-62421-20261201.md) |
| 62422 | 含货物负担的密封包装精炼葵花籽食用油市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-dairy-products-eggs-and-edible-oils-and-fats) | [ADR](../../../docs/adr/cpc624-completion-62422-20261201.md) |
| 62423 | 含货物负担的冷却整鸡胴体市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-meat-poultry-and-game) | [ADR](../../../docs/adr/cpc624-completion-62423-20261201.md) |
| 62424 | 含货物负担的养殖大西洋鲑冷鲜带头去内脏整鱼市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-fish-and-other-seafood) | [ADR](../../../docs/adr/cpc624-completion-62424-20261201.md) |
| 62425 | 含货物负担的密封常温饼干市场摊位零售：实测装填净质量当量 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-sugar-confectionery-and-bakery-products) | [ADR](../../../docs/adr/cpc624-completion-62425-20261201.md) |
| 62426 | 含货物负担的密封罐装碳酸软饮料常温市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-beverages) | [ADR](../../../docs/adr/cpc624-completion-62426-20261201.md) |
| 62427 | 含货物负担的工厂包装纯红茶袋泡茶市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-coffee-tea-and-spices) | [ADR](../../../docs/adr/cpc624-completion-62427-20261201.md) |
| 62428 | 含货物负担的原厂密封机制卷烟整包自动售货零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-tobacco-products) | [ADR](../../../docs/adr/cpc624-completion-62428-20261201.md) |
| 62429 | 原封预包装干制硬粒小麦意面的市场摊位零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-food-products-n-e-c) | [ADR](../../../docs/adr/cpc624-completion-62429-20261201.md) |
| 62431 | 含商品上游的集市摊位定长裁售无涂层梭织面料 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-yarn-and-fabrics) | [ADR](../../../docs/adr/cpc624-completion-62431-20261201.md) |
| 62432 | 全新棉毛圈浴巾的市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-household-linens-curtains-net-curtains-and-div-c0e8e813) | [ADR](../../../docs/adr/cpc624-completion-62432-20261201.md) |
| 62433 | 新成品针织T恤的市集摊位零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-articles-of-clothing-articles-of-fur-and-cloth-039bb51b) | [ADR](../../../docs/adr/cpc624-completion-62433-20261201.md) |
| 62434 | 含商品上游的市场摊位新成对日常鞋履零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-footwear) | [ADR](../../../docs/adr/cpc624-completion-62434-20261201.md) |
| 62441 | 全新完整木框架庭院长凳的市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-household-furniture) | [ADR](../../../docs/adr/cpc624-completion-62441-20261201.md) |
| 62442 | 含商品上游的市场摊位全新预录压制黑胶唱片套装零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-radio-and-television-equipment-and-recorded-au-aa04a1a9) | [ADR](../../../docs/adr/cpc624-completion-62442-20261201.md) |
| 62443 | 含商品上游的市场摊位全新完整市电装饰灯具零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-articles-for-lighting) | [ADR](../../../docs/adr/cpc624-completion-62443-20261201.md) |
| 62444 | 含商品上游的入户直销全新完整市电家用吸尘器零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-household-appliances) | [ADR](../../../docs/adr/cpc624-completion-62444-20261201.md) |
| 62445 | 含商品上游的市场摊位全新烧成陶瓷餐具零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-miscellaneous-household-utensils-cutlery-crock-a086652d) | [ADR](../../../docs/adr/cpc624-completion-62445-20261201.md) |
| 62446 | 含商品上游的市场摊位全新木制装饰物零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-wickerwork-cork-goods-cooper-s-ware-and-other-04578b79) | [ADR](../../../docs/adr/cpc624-completion-62446-20261201.md) |
| 62451 | 含商品上游的市场摊位全新印刷装订图书零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-books-newspapers-magazines-and-stationery) | [ADR](../../../docs/adr/cpc624-completion-62451-20261201.md) |
| 62452 | 含商品上游的展会摊位全新无源手持双筒望远镜零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-photographic-optical-and-precision-equipment) | [ADR](../../../docs/adr/cpc624-completion-62452-20261201.md) |
| 62453 | 含商品上游的市场摊位全新无动力木制机械益智拼装玩具零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-games-and-toys) | [ADR](../../../docs/adr/cpc624-completion-62453-20261201.md) |
| 62454 | 含商品上游的市场摊位全新无镶石标准银手指戒指零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-watches-clocks-and-jewellery) | [ADR](../../../docs/adr/cpc624-completion-62454-20261201.md) |
| 62455 | 含商品上游的市场摊位全新完整人力自行车零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-sports-goods-incl-bicycles) | [ADR](../../../docs/adr/cpc624-completion-62455-20261201.md) |
| 62456 | 含商品上游的市场摊位全新皮革手提包零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-leather-goods-and-travel-accessories) | [ADR](../../../docs/adr/cpc624-completion-62456-20261201.md) |
| 62459 | 含商品上游的市场摊位全新木鼓身绳索调音原声金贝鼓零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-miscellaneous-consumer-goods-n-e-c) | [ADR](../../../docs/adr/cpc624-completion-62459-20261201.md) |
| 62461 | 含商品上游的全新结构胶合板非店铺直接零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-construction-materials-and-flat-glass) | [ADR](../../../docs/adr/cpc624-completion-62461-20261201.md) |
| 62462 | 含商品上游的市场摊位全新施釉陶瓷洗面盆零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-fittings-fixtures-and-ceramic-sanitary-fixtures) | [ADR](../../../docs/adr/cpc624-completion-62462-20261201.md) |
| 62463 | 含商品上游的市场摊位全新成品纺织块毯零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-wallpaper-and-floor-coverings) | [ADR](../../../docs/adr/cpc624-completion-62463-20261201.md) |
| 62464 | 含商品上游的原装水性建筑面漆市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-paints-varnishes-and-lacquers) | [ADR](../../../docs/adr/cpc624-completion-62464-20261201.md) |
| 62465 | 含商品上游的市场摊位全新完整非动力手工具零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-hardware-and-hand-tools) | [ADR](../../../docs/adr/cpc624-completion-62465-20261201.md) |
| 62472 | 工厂密封颗粒矿物肥料包装的市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-fertilizers-and-agrochemical-products) | [ADR](../../../docs/adr/cpc624-completion-62472-20261201.md) |
| 62473 | 工厂密封非处方口服片剂包装的自动售货零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-pharmaceutical-products) | [ADR](../../../docs/adr/cpc624-completion-62473-20261201.md) |
| 62474 | 新制非电动金属框架四轮折叠助行车家访直销服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-medical-and-orthopaedic-goods) | [ADR](../../../docs/adr/cpc624-completion-62474-20261201.md) |
| 62475 | 含商品上游的市场摊位无添加香料冷制固体香皂零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-perfumery-articles-cosmetic-articles-and-toilet-soaps) | [ADR](../../../docs/adr/cpc624-completion-62475-20261201.md) |
| 62476 | 密闭容器装非气雾型蜂蜡家具上光剂的摊位零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-cleaning-materials) | [ADR](../../../docs/adr/cpc624-completion-62476-20261201.md) |
| 62481 | 含商品负荷的新制钢制辐条式乘用车车轮汽车零配件集市摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-motor-vehicles-motorcycles-snowmobiles-and-rel-22138e9e) | [ADR](../../../docs/adr/cpc624-completion-62481-20261201.md) |
| 62482 | 新制钢框架可折叠自驱式手动轮椅家访直销服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-other-transport-equipment-except-bicycles) | [ADR](../../../docs/adr/cpc624-completion-62482-20261201.md) |
| 62483 | 包含修复负荷的再使用手动机械打字机展会摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-office-machinery-and-equipment-including-offic-424236af) | [ADR](../../../docs/adr/cpc624-completion-62483-20261201.md) |
| 62484 | 全新预装非一体式台式计算机主机的展会摊位零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-computers-and-packaged-software) | [ADR](../../../docs/adr/cpc624-completion-62484-20261201.md) |
| 62485 | 含商品上游的市场摊位全新完整蜂窝移动电话零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-electronic-and-telecommunications-equipment-and-parts) | [ADR](../../../docs/adr/cpc624-completion-62485-20261201.md) |
| 62486 | 全新充电电池式机器人割草机套装的上门零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-equ-65db2000) | [ADR](../../../docs/adr/cpc624-completion-62486-20261201.md) |
| 62487 | 全新便携式市电驱动翻斗混凝土搅拌机的展摊零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-mining-construction-and-civil-engineering-mach-ea8409c6) | [ADR](../../../docs/adr/cpc624-completion-62487-20261201.md) |
| 62488 | 完整工业用同步综合送料平缝工作站的展会零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-other-industry-specific-machinery-and-equipmen-60ceef2c) | [ADR](../../../docs/adr/cpc624-completion-62488-20261201.md) |
| 62489 | 含货物的全新便携式汽油逆变发电机组展销摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-other-machinery-and-equipment-n-e-c) | [ADR](../../../docs/adr/cpc624-completion-62489-20261201.md) |
| 62491 | 预装袋非团聚硬煤的集市摊位零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-solid-liquid-and-gaseous-fuels-and-related-products) | [ADR](../../../docs/adr/cpc624-completion-62491-20261201.md) |
| 62494 | 未印刷未涂布手工抄造纤维素纤维纸张的市场摊位零售服务 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-paper-and-paperboard) | [ADR](../../../docs/adr/cpc624-completion-62494-20261201.md) |
| 62497 | 含电能的家庭预付低压交流电自动售电零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-electricity) | [ADR](../../../docs/adr/cpc624-completion-62497-20261201.md) |
| 62498 | 现场反渗透饮用水自助售卖并灌入消费者自带容器 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-water) | [ADR](../../../docs/adr/cpc624-completion-62498-20261201.md) |
| 62499 | 含货物的天然石英晶体标本市场摊位零售 | [文件](../../../library/pcrs/distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a/retail-trade-services/other-non-store-retail-trade-services-of-non-metallic-minerals-and-other-products-n-e-c) | [ADR](../../../docs/adr/cpc624-completion-62499-20261201.md) |

## ADR 文件（含历史与后续决定）

- [2026-12-01-cpc622-candidate-class-mappings.md](../../../docs/adr/2026-12-01-cpc622-candidate-class-mappings.md) — 当前映射直接引用
- [cpc-62-62111-20261027.md](../../../docs/adr/cpc-62-62111-20261027.md) — 当前映射直接引用
- [cpc-62-62112-20261027.md](../../../docs/adr/cpc-62-62112-20261027.md) — 当前映射直接引用
- [cpc-62-62114-20261027.md](../../../docs/adr/cpc-62-62114-20261027.md) — 当前映射直接引用
- [cpc-62-62115-20261027.md](../../../docs/adr/cpc-62-62115-20261027.md) — 当前映射直接引用
- [cpc-62-62119-20261027.md](../../../docs/adr/cpc-62-62119-20261027.md) — 当前映射直接引用
- [cpc-62-62121-20261027.md](../../../docs/adr/cpc-62-62121-20261027.md) — 当前映射直接引用
- [cpc-62-62122-20261027.md](../../../docs/adr/cpc-62-62122-20261027.md) — 当前映射直接引用
- [cpc-62-62123-20261027.md](../../../docs/adr/cpc-62-62123-20261027.md) — 当前映射直接引用
- [cpc-62-62124-20261027.md](../../../docs/adr/cpc-62-62124-20261027.md) — 当前映射直接引用
- [cpc-62-62125-20261027.md](../../../docs/adr/cpc-62-62125-20261027.md) — 当前映射直接引用
- [cpc-62-62126-20261027.md](../../../docs/adr/cpc-62-62126-20261027.md) — 当前映射直接引用
- [cpc-62-62127-20261027.md](../../../docs/adr/cpc-62-62127-20261027.md) — 当前映射直接引用
- [cpc-62-62128-20261027.md](../../../docs/adr/cpc-62-62128-20261027.md) — 当前映射直接引用
- [cpc-62-62129-20261027.md](../../../docs/adr/cpc-62-62129-20261027.md)
- [cpc-62-62131-20261027.md](../../../docs/adr/cpc-62-62131-20261027.md)
- [cpc-62-62132-20261027.md](../../../docs/adr/cpc-62-62132-20261027.md) — 当前映射直接引用
- [cpc-62-62133-20261027.md](../../../docs/adr/cpc-62-62133-20261027.md) — 当前映射直接引用
- [cpc-62-62134-20261027.md](../../../docs/adr/cpc-62-62134-20261027.md) — 当前映射直接引用
- [cpc-62-62141-20261027.md](../../../docs/adr/cpc-62-62141-20261027.md) — 当前映射直接引用
- [cpc-62-62142-20261027.md](../../../docs/adr/cpc-62-62142-20261027.md)
- [cpc-62-62143-20261027.md](../../../docs/adr/cpc-62-62143-20261027.md)
- [cpc-62-62144-20261027.md](../../../docs/adr/cpc-62-62144-20261027.md)
- [cpc-62-62145-20261027.md](../../../docs/adr/cpc-62-62145-20261027.md)
- [cpc-62-62146-20261027.md](../../../docs/adr/cpc-62-62146-20261027.md)
- [cpc-62-62151-20261027.md](../../../docs/adr/cpc-62-62151-20261027.md) — 当前映射直接引用
- [cpc-62-62152-20261027.md](../../../docs/adr/cpc-62-62152-20261027.md)
- [cpc-62-62153-20261027.md](../../../docs/adr/cpc-62-62153-20261027.md)
- [cpc-62-62154-20261027.md](../../../docs/adr/cpc-62-62154-20261027.md)
- [cpc-62-62155-20261027.md](../../../docs/adr/cpc-62-62155-20261027.md)
- [cpc-62-62156-20261027.md](../../../docs/adr/cpc-62-62156-20261027.md)
- [cpc-62-62159-20261029.md](../../../docs/adr/cpc-62-62159-20261029.md) — 当前映射直接引用
- [cpc-62-62161-20261029.md](../../../docs/adr/cpc-62-62161-20261029.md) — 当前映射直接引用
- [cpc-62-62162-20261029.md](../../../docs/adr/cpc-62-62162-20261029.md) — 当前映射直接引用
- [cpc-62-62163-20261029.md](../../../docs/adr/cpc-62-62163-20261029.md)
- [cpc-62-62164-20261029.md](../../../docs/adr/cpc-62-62164-20261029.md) — 当前映射直接引用
- [cpc-62-62165-20261029.md](../../../docs/adr/cpc-62-62165-20261029.md)
- [cpc-62-62172-20261029.md](../../../docs/adr/cpc-62-62172-20261029.md)
- [cpc-62-62173-20261029.md](../../../docs/adr/cpc-62-62173-20261029.md)
- [cpc-62-62174-20261029.md](../../../docs/adr/cpc-62-62174-20261029.md)
- [cpc-62-62175-20261029.md](../../../docs/adr/cpc-62-62175-20261029.md)
- [cpc-62-62176-20261124.md](../../../docs/adr/cpc-62-62176-20261124.md)
- [cpc-62-62181-20261029.md](../../../docs/adr/cpc-62-62181-20261029.md)
- [cpc-62-62182-20261029.md](../../../docs/adr/cpc-62-62182-20261029.md)
- [cpc-62-62183-20261029.md](../../../docs/adr/cpc-62-62183-20261029.md)
- [cpc-62-62184-20261029.md](../../../docs/adr/cpc-62-62184-20261029.md)
- [cpc-62-62185-20261029.md](../../../docs/adr/cpc-62-62185-20261029.md)
- [cpc-62-62186-20261029.md](../../../docs/adr/cpc-62-62186-20261029.md)
- [cpc-62-62187-20261029.md](../../../docs/adr/cpc-62-62187-20261029.md)
- [cpc-62-62188-20261029.md](../../../docs/adr/cpc-62-62188-20261029.md)
- [cpc-62-62189-20261029.md](../../../docs/adr/cpc-62-62189-20261029.md)
- [cpc-62-62191-20261029.md](../../../docs/adr/cpc-62-62191-20261029.md)
- [cpc-62-62194-20261029.md](../../../docs/adr/cpc-62-62194-20261029.md) — 当前映射直接引用
- [cpc-62-62199-20261029.md](../../../docs/adr/cpc-62-62199-20261029.md)
- [cpc-62-62331-20261124-shared.md](../../../docs/adr/cpc-62-62331-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62332-20261124-shared.md](../../../docs/adr/cpc-62-62332-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62333-20261124-shared.md](../../../docs/adr/cpc-62-62333-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62334-20261124-shared.md](../../../docs/adr/cpc-62-62334-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62341-20261124-shared.md](../../../docs/adr/cpc-62-62341-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62342-20261124-shared.md](../../../docs/adr/cpc-62-62342-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62343-20261124-shared.md](../../../docs/adr/cpc-62-62343-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62344-20261124-shared.md](../../../docs/adr/cpc-62-62344-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62345-20261124-shared.md](../../../docs/adr/cpc-62-62345-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62346-20261124-shared.md](../../../docs/adr/cpc-62-62346-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62351-20261124-shared.md](../../../docs/adr/cpc-62-62351-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62352-20261124-shared.md](../../../docs/adr/cpc-62-62352-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62353-20261124-shared.md](../../../docs/adr/cpc-62-62353-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62354-20261124-shared.md](../../../docs/adr/cpc-62-62354-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62355-20261124-shared.md](../../../docs/adr/cpc-62-62355-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62356-20261124-shared.md](../../../docs/adr/cpc-62-62356-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62359-20261124-shared.md](../../../docs/adr/cpc-62-62359-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62361-20261124-shared.md](../../../docs/adr/cpc-62-62361-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62362-20261124-shared.md](../../../docs/adr/cpc-62-62362-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62363-20261124-shared.md](../../../docs/adr/cpc-62-62363-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62364-20261124-shared.md](../../../docs/adr/cpc-62-62364-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62365-20261124-shared.md](../../../docs/adr/cpc-62-62365-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62372-20261124-shared.md](../../../docs/adr/cpc-62-62372-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62373-20261124-shared.md](../../../docs/adr/cpc-62-62373-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62374-20261124-shared.md](../../../docs/adr/cpc-62-62374-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62375-20261124-shared.md](../../../docs/adr/cpc-62-62375-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62376-20261124-shared.md](../../../docs/adr/cpc-62-62376-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62381-20261124-shared.md](../../../docs/adr/cpc-62-62381-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62382-20261124-shared.md](../../../docs/adr/cpc-62-62382-20261124-shared.md) — 当前映射直接引用
- [cpc-62-62383-20261124-shared.md](../../../docs/adr/cpc-62-62383-20261124-shared.md) — 当前映射直接引用
- [cpc62-class-boundary-62129-20261126.md](../../../docs/adr/cpc62-class-boundary-62129-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62131-20261126.md](../../../docs/adr/cpc62-class-boundary-62131-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62142-20261126.md](../../../docs/adr/cpc62-class-boundary-62142-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62143-20261126.md](../../../docs/adr/cpc62-class-boundary-62143-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62144-20261126.md](../../../docs/adr/cpc62-class-boundary-62144-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62145-20261126.md](../../../docs/adr/cpc62-class-boundary-62145-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62146-20261126.md](../../../docs/adr/cpc62-class-boundary-62146-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62152-20261126.md](../../../docs/adr/cpc62-class-boundary-62152-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62153-20261126.md](../../../docs/adr/cpc62-class-boundary-62153-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62154-20261126.md](../../../docs/adr/cpc62-class-boundary-62154-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62155-20261126.md](../../../docs/adr/cpc62-class-boundary-62155-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62156-20261126.md](../../../docs/adr/cpc62-class-boundary-62156-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62163-20261126.md](../../../docs/adr/cpc62-class-boundary-62163-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62165-20261126.md](../../../docs/adr/cpc62-class-boundary-62165-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62172-20261126.md](../../../docs/adr/cpc62-class-boundary-62172-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62173-20261126.md](../../../docs/adr/cpc62-class-boundary-62173-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62174-20261126.md](../../../docs/adr/cpc62-class-boundary-62174-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62175-20261126.md](../../../docs/adr/cpc62-class-boundary-62175-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62176-20261126.md](../../../docs/adr/cpc62-class-boundary-62176-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62181-20261126.md](../../../docs/adr/cpc62-class-boundary-62181-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62182-20261126.md](../../../docs/adr/cpc62-class-boundary-62182-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62183-20261126.md](../../../docs/adr/cpc62-class-boundary-62183-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62184-20261126.md](../../../docs/adr/cpc62-class-boundary-62184-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62185-20261126.md](../../../docs/adr/cpc62-class-boundary-62185-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62186-20261126.md](../../../docs/adr/cpc62-class-boundary-62186-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62187-20261126.md](../../../docs/adr/cpc62-class-boundary-62187-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62188-20261126.md](../../../docs/adr/cpc62-class-boundary-62188-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62189-20261126.md](../../../docs/adr/cpc62-class-boundary-62189-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62191-20261126.md](../../../docs/adr/cpc62-class-boundary-62191-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62199-20261126.md](../../../docs/adr/cpc62-class-boundary-62199-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62311-20261126.md](../../../docs/adr/cpc62-class-boundary-62311-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62312-20261126.md](../../../docs/adr/cpc62-class-boundary-62312-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62314-20261126.md](../../../docs/adr/cpc62-class-boundary-62314-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62315-20261126.md](../../../docs/adr/cpc62-class-boundary-62315-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62319-20261126.md](../../../docs/adr/cpc62-class-boundary-62319-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62321-20261126.md](../../../docs/adr/cpc62-class-boundary-62321-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62322-20261126.md](../../../docs/adr/cpc62-class-boundary-62322-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62323-20261126.md](../../../docs/adr/cpc62-class-boundary-62323-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62324-20261126.md](../../../docs/adr/cpc62-class-boundary-62324-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62325-20261126.md](../../../docs/adr/cpc62-class-boundary-62325-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62326-20261126.md](../../../docs/adr/cpc62-class-boundary-62326-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62327-20261126.md](../../../docs/adr/cpc62-class-boundary-62327-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62328-20261126.md](../../../docs/adr/cpc62-class-boundary-62328-20261126.md) — 当前映射直接引用
- [cpc62-class-boundary-62329-20261126.md](../../../docs/adr/cpc62-class-boundary-62329-20261126.md) — 当前映射直接引用
- [cpc62286-associated-class-repair-20261202.md](../../../docs/adr/cpc62286-associated-class-repair-20261202.md)
- [cpc623-completion-62384-20261201.md](../../../docs/adr/cpc623-completion-62384-20261201.md) — 当前映射直接引用
- [cpc623-completion-62385-20261201.md](../../../docs/adr/cpc623-completion-62385-20261201.md) — 当前映射直接引用
- [cpc623-completion-62386-20261201.md](../../../docs/adr/cpc623-completion-62386-20261201.md) — 当前映射直接引用
- [cpc623-completion-62387-20261201.md](../../../docs/adr/cpc623-completion-62387-20261201.md) — 当前映射直接引用
- [cpc623-completion-62388-20261201.md](../../../docs/adr/cpc623-completion-62388-20261201.md) — 当前映射直接引用
- [cpc623-completion-62389-20261201.md](../../../docs/adr/cpc623-completion-62389-20261201.md) — 当前映射直接引用
- [cpc623-completion-62391-20261201.md](../../../docs/adr/cpc623-completion-62391-20261201.md) — 当前映射直接引用
- [cpc623-completion-62394-20261201.md](../../../docs/adr/cpc623-completion-62394-20261201.md) — 当前映射直接引用
- [cpc623-completion-62399-20261201.md](../../../docs/adr/cpc623-completion-62399-20261201.md) — 当前映射直接引用
- [cpc624-completion-62411-20261201.md](../../../docs/adr/cpc624-completion-62411-20261201.md) — 当前映射直接引用
- [cpc624-completion-62412-20261201.md](../../../docs/adr/cpc624-completion-62412-20261201.md) — 当前映射直接引用
- [cpc624-completion-62414-20261201.md](../../../docs/adr/cpc624-completion-62414-20261201.md) — 当前映射直接引用
- [cpc624-completion-62415-20261201.md](../../../docs/adr/cpc624-completion-62415-20261201.md) — 当前映射直接引用
- [cpc624-completion-62419-20261201.md](../../../docs/adr/cpc624-completion-62419-20261201.md) — 当前映射直接引用
- [cpc624-completion-62421-20261201.md](../../../docs/adr/cpc624-completion-62421-20261201.md) — 当前映射直接引用
- [cpc624-completion-62422-20261201.md](../../../docs/adr/cpc624-completion-62422-20261201.md) — 当前映射直接引用
- [cpc624-completion-62423-20261201.md](../../../docs/adr/cpc624-completion-62423-20261201.md) — 当前映射直接引用
- [cpc624-completion-62424-20261201.md](../../../docs/adr/cpc624-completion-62424-20261201.md) — 当前映射直接引用
- [cpc624-completion-62425-20261201.md](../../../docs/adr/cpc624-completion-62425-20261201.md) — 当前映射直接引用
- [cpc624-completion-62426-20261201.md](../../../docs/adr/cpc624-completion-62426-20261201.md) — 当前映射直接引用
- [cpc624-completion-62427-20261201.md](../../../docs/adr/cpc624-completion-62427-20261201.md) — 当前映射直接引用
- [cpc624-completion-62428-20261201.md](../../../docs/adr/cpc624-completion-62428-20261201.md) — 当前映射直接引用
- [cpc624-completion-62429-20261201.md](../../../docs/adr/cpc624-completion-62429-20261201.md) — 当前映射直接引用
- [cpc624-completion-62431-20261201.md](../../../docs/adr/cpc624-completion-62431-20261201.md) — 当前映射直接引用
- [cpc624-completion-62432-20261201.md](../../../docs/adr/cpc624-completion-62432-20261201.md) — 当前映射直接引用
- [cpc624-completion-62433-20261201.md](../../../docs/adr/cpc624-completion-62433-20261201.md) — 当前映射直接引用
- [cpc624-completion-62434-20261201.md](../../../docs/adr/cpc624-completion-62434-20261201.md) — 当前映射直接引用
- [cpc624-completion-62441-20261201.md](../../../docs/adr/cpc624-completion-62441-20261201.md) — 当前映射直接引用
- [cpc624-completion-62442-20261201.md](../../../docs/adr/cpc624-completion-62442-20261201.md) — 当前映射直接引用
- [cpc624-completion-62443-20261201.md](../../../docs/adr/cpc624-completion-62443-20261201.md) — 当前映射直接引用
- [cpc624-completion-62444-20261201.md](../../../docs/adr/cpc624-completion-62444-20261201.md) — 当前映射直接引用
- [cpc624-completion-62445-20261201.md](../../../docs/adr/cpc624-completion-62445-20261201.md) — 当前映射直接引用
- [cpc624-completion-62446-20261201.md](../../../docs/adr/cpc624-completion-62446-20261201.md) — 当前映射直接引用
- [cpc624-completion-62451-20261201.md](../../../docs/adr/cpc624-completion-62451-20261201.md) — 当前映射直接引用
- [cpc624-completion-62452-20261201.md](../../../docs/adr/cpc624-completion-62452-20261201.md) — 当前映射直接引用
- [cpc624-completion-62453-20261201.md](../../../docs/adr/cpc624-completion-62453-20261201.md) — 当前映射直接引用
- [cpc624-completion-62454-20261201.md](../../../docs/adr/cpc624-completion-62454-20261201.md) — 当前映射直接引用
- [cpc624-completion-62455-20261201.md](../../../docs/adr/cpc624-completion-62455-20261201.md) — 当前映射直接引用
- [cpc624-completion-62456-20261201.md](../../../docs/adr/cpc624-completion-62456-20261201.md) — 当前映射直接引用
- [cpc624-completion-62459-20261201.md](../../../docs/adr/cpc624-completion-62459-20261201.md) — 当前映射直接引用
- [cpc624-completion-62461-20261201.md](../../../docs/adr/cpc624-completion-62461-20261201.md) — 当前映射直接引用
- [cpc624-completion-62462-20261201.md](../../../docs/adr/cpc624-completion-62462-20261201.md) — 当前映射直接引用
- [cpc624-completion-62463-20261201.md](../../../docs/adr/cpc624-completion-62463-20261201.md) — 当前映射直接引用
- [cpc624-completion-62464-20261201.md](../../../docs/adr/cpc624-completion-62464-20261201.md) — 当前映射直接引用
- [cpc624-completion-62465-20261201.md](../../../docs/adr/cpc624-completion-62465-20261201.md) — 当前映射直接引用
- [cpc624-completion-62472-20261201.md](../../../docs/adr/cpc624-completion-62472-20261201.md) — 当前映射直接引用
- [cpc624-completion-62473-20261201.md](../../../docs/adr/cpc624-completion-62473-20261201.md) — 当前映射直接引用
- [cpc624-completion-62474-20261201.md](../../../docs/adr/cpc624-completion-62474-20261201.md) — 当前映射直接引用
- [cpc624-completion-62475-20261201.md](../../../docs/adr/cpc624-completion-62475-20261201.md) — 当前映射直接引用
- [cpc624-completion-62476-20261201.md](../../../docs/adr/cpc624-completion-62476-20261201.md) — 当前映射直接引用
- [cpc624-completion-62481-20261201.md](../../../docs/adr/cpc624-completion-62481-20261201.md) — 当前映射直接引用
- [cpc624-completion-62482-20261201.md](../../../docs/adr/cpc624-completion-62482-20261201.md) — 当前映射直接引用
- [cpc624-completion-62483-20261201.md](../../../docs/adr/cpc624-completion-62483-20261201.md) — 当前映射直接引用
- [cpc624-completion-62484-20261201.md](../../../docs/adr/cpc624-completion-62484-20261201.md) — 当前映射直接引用
- [cpc624-completion-62485-20261201.md](../../../docs/adr/cpc624-completion-62485-20261201.md) — 当前映射直接引用
- [cpc624-completion-62486-20261201.md](../../../docs/adr/cpc624-completion-62486-20261201.md) — 当前映射直接引用
- [cpc624-completion-62487-20261201.md](../../../docs/adr/cpc624-completion-62487-20261201.md) — 当前映射直接引用
- [cpc624-completion-62488-20261201.md](../../../docs/adr/cpc624-completion-62488-20261201.md) — 当前映射直接引用
- [cpc624-completion-62489-20261201.md](../../../docs/adr/cpc624-completion-62489-20261201.md) — 当前映射直接引用
- [cpc624-completion-62491-20261201.md](../../../docs/adr/cpc624-completion-62491-20261201.md) — 当前映射直接引用
- [cpc624-completion-62494-20261201.md](../../../docs/adr/cpc624-completion-62494-20261201.md) — 当前映射直接引用
- [cpc624-completion-62497-20261201.md](../../../docs/adr/cpc624-completion-62497-20261201.md) — 当前映射直接引用
- [cpc624-completion-62498-20261201.md](../../../docs/adr/cpc624-completion-62498-20261201.md) — 当前映射直接引用
- [cpc624-completion-62499-20261201.md](../../../docs/adr/cpc624-completion-62499-20261201.md) — 当前映射直接引用

## 分类和目录文件

- [classifications/aliases/pcr-id-aliases.yaml](../../../classifications/aliases/pcr-id-aliases.yaml)
- [classifications/indexes/cpc-3.0-coverage.json](../../../classifications/indexes/cpc-3.0-coverage.json)
- [classifications/mappings/cpc-3.0-to-pcr.yaml](../../../classifications/mappings/cpc-3.0-to-pcr.yaml)
- [classifications/systems/cpc/3.0/normalized/hierarchy.json](../../../classifications/systems/cpc/3.0/normalized/hierarchy.json)
- [classifications/systems/cpc/3.0/normalized/leaf-slugs.json](../../../classifications/systems/cpc/3.0/normalized/leaf-slugs.json)
- [classifications/systems/cpc/3.0/normalized/leaves.json](../../../classifications/systems/cpc/3.0/normalized/leaves.json)
- [classifications/systems/cpc/3.0/normalized/paths.json](../../../classifications/systems/cpc/3.0/normalized/paths.json)
- [classifications/systems/cpc/3.0/raw/.gitkeep](../../../classifications/systems/cpc/3.0/raw/.gitkeep)
- [classifications/systems/cpc/3.0/raw/CPC_Ver_3.0_Structure_30Jun2025.csv](../../../classifications/systems/cpc/3.0/raw/CPC_Ver_3.0_Structure_30Jun2025.csv)
- [classifications/systems/cpc/3.0/raw/source-metadata.yaml](../../../classifications/systems/cpc/3.0/raw/source-metadata.yaml)
- [library/catalog.yaml](../../../library/catalog.yaml)
- [library/indexes/pcr-index.yaml](../../../library/indexes/pcr-index.yaml)

逐文件字节数与 SHA-256、PCR ID、完整路径和映射决定见 [inventory.json](inventory.json)。
