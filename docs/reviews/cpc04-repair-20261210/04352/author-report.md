# PCR 04352：本轮平台身份补充与R5范围修复

保持原目录、原ID及candidate/authored状态。未改共享mapping、ADR、index、其他PCR或validator，未创建修改平台记录，未commit，未跑全库validate。

## 结果

实际执行44组search flow，42组成功，2组补充虾壳查询fetch失败（不视为不存在）；核对21个不同flow的本轮实际direct响应（含root共享AC）。新增12行物理身份，合计15/34行已证，19行仍未验证。未解决参考产品、真实商业养殖或可售终端实证缺口；没有为UUID更改物种/产品/路线范围。

R5：系统边界概化classification scope已明确仅为CPC04352的narrower条件性食品子类，排除非食品终端；多品牌类别方法及科学适用性hold保留。

## 逐行决定

| row_id | 本轮决定 | 采用UUID | 原因/证据 |
| --- | --- | --- | --- |
| tank | 未验证，空UUID |  | Three actual searches returned HDPE/PE resin, plastic parts, fertilizer paste and containers, not a complete HDPE rearing tank. Resin is not the whole asset; no compatible flow selected.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| pump | 已核物理身份 | bbd91be4-dc00-44c2-8bc1-f67ee79174a7 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/bbd91be4-dc00-44c2-8bc1-f67ee79174a7-direct.response.json |
| juvenile | 未验证，空UUID |  | Actual reference/juvenile/raw searches returned white-shrimp juveniles, other-farmed shrimp, frozen cold-water shrimp and wild marine resources; none identifies live Pandalus/Crangon juveniles for stocking.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| dry_feed | 未验证，空UUID |  | Actual feed searches returned shrimp-based flakes, fish fry feed and swine/poultry feed, not the declared dry formulated crustacean feed identity; no diet or species substitution.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| artemia | 已核物理身份 | 92299b39-8365-40a9-922e-b0fddd5236b2 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/92299b39-8365-40a9-922e-b0fddd5236b2-direct.response.json |
| bicarbonate | 已核物理身份 | 4aef6625-223e-4097-8b0d-97eb9a3e1cb1 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/4aef6625-223e-4097-8b0d-97eb9a3e1cb1-direct.response.json |
| oxygen | 未验证，空UUID |  | Direct f804eb52-65c3-4db0-9d2d-e463b29e6e4b is typed Product but comment calls it an ILCD elementary flow; native reference is Volume and compressed supply is unverified. Mass-reference 586f5f9e is CN steelworks BOF oxygen and liquefied oxygen is another state. No compatible compressed supply adopted.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| grow_water | 已核物理身份 | d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36-direct.response.json |
| dress_water | 已核物理身份 | d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36-direct.response.json |
| seawater_in | 已核物理身份 | 172a3db9-6556-11dd-ad8b-0800200c9a66 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/172a3db9-6556-11dd-ad8b-0800200c9a66-direct.response.json |
| grown_transfer | 未验证，空UUID |  | Actual shrimp searches and direct 90f4ceb6-d512-4fd2-88a6-19a2dd07a092 identify other-farmed shrimp, white shrimp, frozen products or wild resources, not Pandalus/Crangon farmed live whole harvest. No product-flow substitution.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| mortality | 未验证，空UUID |  | Actual waste search returned hatchery dead fish and mussel shells; neither is cold-water shrimp mortality biomass.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| sludge | 已核物理身份 | 725c8f6e-7975-4155-a250-1f95ef70c508 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/725c8f6e-7975-4155-a250-1f95ef70c508-direct.response.json |
| ammonium | 已核物理身份 | 08a91e70-3ddc-11dd-97d5-0050c2490048 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/08a91e70-3ddc-11dd-97d5-0050c2490048-direct.response.json |
| phosphate | 已核物理身份 | 08a91e70-3ddc-11dd-978a-0050c2490048 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/08a91e70-3ddc-11dd-978a-0050c2490048-direct.response.json |
| seawater_out | 未验证，空UUID |  | Three actual seawater-discharge searches returned chemical oxygen demand/chromium, not a water-return identity. The confirmed sea-water resource UUID is input-only and is not reversed into an emission.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| dress_input | 未验证，空UUID |  | No precise farmed Pandalus/Crangon live whole harvest identity in actual raw/juvenile/reference searches; rejected white-shrimp, other-farmed, frozen and wild-resource substitutes.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| metabisulfite | 未验证，空UUID |  | Direct f33bf641-68ac-4e46-93f4-834fce0ec5bb has correct CAS/name and Product/Mass but native context says In the air/Oxidation treatment and organic-sulfur classification, contradictory to purchased bath-additive supply. Identity remains unverified rather than silently overriding context.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| prepared_transfer | 未验证，空UUID |  | Actual raw/reference searches did not identify the declared farmed Pandalus/Crangon raw prepared pre-release product state; frozen peeled prawn and other-farmed shrimp are incompatible.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| heads | 未验证，空UUID |  | Actual head-waste searches returned fish by-products, mussel shells and other taxa/capture waste, not raw cold-water shrimp heads.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| shells | 未验证，空UUID |  | Successful initial shell search returned mussel and abalone shells, not raw cold-water shrimp shells. Two supplemental requests failed fetch and do not establish global absence.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| rejects | 未验证，空UUID |  | Actual reject search returned capture holding waste, spoiled fish, mussel shells and discarded bycatch, not rejected raw farmed cold-water shrimp.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| wastewater | 未验证，空UUID |  | Direct ba1c2ea5-0ea3-4981-a893-45a0650fea62 is untreated landing-site wastewater discharged directly to water, referenced to Volume. It does not match this offsite-treatment wash-wastewater interface; no direct-discharge or unit substitution.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| release_input | 未验证，空UUID |  | No exact raw prepared farmed Pandalus/Crangon pre-release identity confirmed by actual searches; frozen/other-species/wild resources are not adopted.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| ice | 已核物理身份 | 24f9f87d-3f3e-49cb-9413-c7471f5d290b | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/24f9f87d-3f3e-49cb-9413-c7471f5d290b-direct.response.json |
| eps | 未验证，空UUID |  | Direct 876a195d-b04a-4f77-aa9b-fd7f506d5334 is a defined 90 L/12 kg reusable HDPE/PU container, not EPS. EPS granulate is a raw polymer, not the complete box. Neither identity is adopted.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| liner | 未验证，空UUID |  | Direct e64eb06c-6dc9-45f1-b003-3dc6c44b27e2 is generic PE film with leather/luggage classification and no LDPE complete-liner interface; vacuum bagging film is a nylon composite-layup consumable. No complete LDPE liner identity confirmed.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| r134a | 已核物理身份 | fe0acd60-3ddc-11dd-a6d2-0050c2490048 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/fe0acd60-3ddc-11dd-a6d2-0050c2490048-direct.response.json |
| released_shrimp | 未验证，空UUID |  | Reference/raw/juvenile actual searches contain no exact food-grade farmed Pandalus/Crangon live/fresh/chilled product; direct other-farmed shrimp 90f4ceb6 belongs to another category. White shrimp, frozen products, bait and wild resources are rejected. Reference UUID remains empty.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| r134a_supply | 已核物理身份 | 210b4222-adda-4097-9e79-f2c9a6c172e4 | Current direct-read confirmed physical identity; product conditions, native-context limitations and supplier inventories remain separate obligations.；docs/reviews/cpc04-repair-20261210/04352/evidence/210b4222-adda-4097-9e79-f2c9a6c172e4-direct.response.json |
| inbound_reefer | 未验证，空UUID |  | Direct 23859e16-623e-4ece-8994-d9af546ba56c binds a collection/slaughterhouse-to-plant screening scenario with 200 km/1 kg (0.2 t*km), not this actual refrigerated diesel-truck input route. Other results are ordinary/dry-bulk trucks or diesel. Flow UUID remains empty; transport property/unitgroup are separately confirmed.；row-uuid-audit.json（见本行全部查询、候选及冲突） |
| grow_electricity | 已核物理身份 | 455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca | Current official AC direct read, shared receipt exact-byte hash confirmed; electricity mix/voltage/provider remain separate.；docs/reviews/cpc04-repair-20261210/04352/evidence/electricity-direct.response.json |
| dress_electricity | 已核物理身份 | 455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca | Current official AC direct read, shared receipt exact-byte hash confirmed; electricity mix/voltage/provider remain separate.；docs/reviews/cpc04-repair-20261210/04352/evidence/electricity-direct.response.json |
| cold_electricity | 已核物理身份 | 455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca | Current official AC direct read, shared receipt exact-byte hash confirmed; electricity mix/voltage/provider remain separate.；docs/reviews/cpc04-repair-20261210/04352/evidence/electricity-direct.response.json |

## 原生边界核对

Artemia只确认卤虫实物，原live nauplii阶段、携带水及供方仍须实证；Pump只确认完整泵（synonyms含centrifugal），不证明不锈钢；Sludge原文明确留给process的水分、组分、污染物、危险性和处理去向均保留。主审已独立读这三原文同意限身份采用。

NH4+为CAS14798-03-9、PO4为CAS14265-44-2，均Mass、排入海水；不代替总氮总磷、氨气、淡水或氯化铵。海水资源只作输入，不反向用作排放。R134a供货与空气基本流分开；HFC-134a无官方中文baseName，保留原生标签并明确中文不可用。

拒选明确相反边界：EPS候选876a为90L/12kg/HDPE+PU/200cycles成品，非EPS；metabisulfite f33b有正确CAS但空气氧化路线及有机硫分类与购入添加剂矛盾；oxygen f804e有Product/elementary说明冲突、参考Volume且压缩供应未证，其他mass-reference是CN钢厂BOF，液氧是不同状态；reefer23859绑定收集/屠宰到工厂、200km/1kg(0.2t*km)筛选情景，不导入本方法。上述均保留实际direct原文，不仅记录“没找到”。

精确参考产品及中间产品不采用白虾、其他养殖虾、野生资源、冷冻虾或饵料。完整tank不拿树脂替代；头壳死亡拒收虾不拿鱼、贝或兼捕物替代；offsite-treatment废水不拿登陆点直接排放废水替代；完整LDPE liner不拿材质未指且皮革行李分类的PEfilm或nylon真空复材耗材替代。

## 单位支持及收据

六个Mass/energy/transport支持对象均从完整官方历史原始响应 /support 精确读出，实际解压核compressed SHA与uncompressed SHA及每对象等值、state100。支持记录为历史身份，不冒称本轮认证。原文件名lookup-evidence.json.gz→本地official-support-original.json.gz映射、原receipt及对象hash见evidence/support-and-ac-verification-receipt.json。transport属性838aaa20→单位组838aaa21→t*km reference=1、kg*km=0.001已核，不将吨千米换成质量。

当前AC共享原始响应SHA e5514e60ae3c8a31f3a25afe782650805e9794fb2776e210d7823476c6480683与root原receipt完全相同；三电力行继续使用官方中文“电力，交流电”。所有选中flow的每个UUID、流型、完整名字、CAS、属性、reference internal ID、native分类及comment和本轮响应时间哈希都保留在row-uuid-audit.json，原始字节另存。

## 检查及冻结

pcr:check ok=true/probs=[]；measurement=pass，{'languages': 2, 'inventory_rows': 68, 'performed': 173, 'skipped': 0}。二次sync SHA完全不变。中英文34个row_id顺序一致，每个选中flow英文/中文Selected flow与实际native baseName逐字核对。30项警告保留，不编造数量范围。最终四文件SHA见author-response.json。

当前冻结，等待root独立验收；实际供应、阶段、材质、食品水质、养殖商业性及终端、原hold与科学/翻译审查均不因工程检查或物理UUID获得批准。
