> R6后续修复已完成：独立三类区室平衡、配对内部转移、跨期库存和实测泄漏/残差分开；两例假设见证均通过。最终四文件哈希及位置见`r6-repair-response.json`，UUID选择仍29/10，manifest未改。

# PCR 04933 本轮修复与平台 UUID 核验

状态：ready，四文件冻结；candidate/authored_methodology，中文 aligned，未假定科学批准。

## 两项方法修复

实际安装、在用库存、内部转移、退役及废物转移使用带日期且未分配的实物台账核对质量守恒；归属 LCI 服务台账单独计算，不与原始实物量叠加，不作为实物守恒证明。最终归属量仅除以 B 一次。

B 仅计唯一物料首次合格生产放行；以批次/子批/谱系/事件号去重，排除往期成品出库、复检、退回及返工重新放行的重复产量。保留存货继承负荷，将实际返工能源、材料、包装和损失归回原产品群；无新增产量不得除以零或稀释到无关新生产。逐项双语行号见 author-report.json。

## 已核验流行

| row_id | UUID | 官方中文显示 | 直读响应 |
| --- | --- | --- | --- |
| boat_diesel | 9d258d75-6792-4f1c-9856-81602ed8f816 | 柴油 | diesel.direct.response.json |
| vehicle_diesel | 9d258d75-6792-4f1c-9856-81602ed8f816 | 柴油 | diesel.direct.response.json |
| lubricant | 66628f20-9d33-4997-bd6c-6357453fa268 | 润滑油 | lubricant.direct.response.json |
| landed_algae | eb76bd93-d5a5-4db2-bd08-388665f2eda5 | 藻类 | algae.direct.response.json |
| spent_lubricant | 55d93375-7f04-4166-b2a2-88ce929051a5 | 废润滑油 | waste_oil_final.direct.response.json |
| collection_co2 | 08a91e70-3ddc-11dd-923d-0050c2490048 | 二氧化碳（化石源） | co2-retry.direct.response.json |
| collection_ch4 | 08a91e70-3ddc-11dd-9610-0050c2490048 | 甲烷 (化石源) | ch4.direct.response.json |
| collection_n2o | 08a91e70-3ddc-11dd-94c3-0050c2490048 | 一氧化二氮 | n2o.direct.response.json |
| collection_co | 08a91e70-3ddc-11dd-924e-0050c2490048 | 一氧化碳（化石源） | co.direct.response.json |
| collection_so2 | fe0acd60-3ddc-11dd-ac48-0050c2490048 | 二氧化硫 | so2.direct.response.json |
| collection_nmvoc | 08a91e70-3ddc-11dd-a302-0050c2490048 | 非甲烷挥发性有机化合物 | nmvoc-retry.direct.response.json |
| collection_pm | 0ce3dedb-caca-407b-a856-a90470eb8ec0 | 颗粒物，粒径未特指 | pm-retry.direct.response.json |
| incoming_algae | eb76bd93-d5a5-4db2-bd08-388665f2eda5 | 藻类 | algae.direct.response.json |
| wash_water | e7e3e106-f6f8-430c-9263-96369ff08ebc | 工艺用水 | water-retry.direct.response.json |
| processing_electricity | 455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca | 电力，交流电 | electricity.shared.direct.response.json |
| drying_gas | 6b52b30c-b977-46cf-b8e2-39bc133813b8 | 天然气 | gas-retry.direct.response.json |
| purchased_heat | 4f19a302-7b3b-11dd-ad8b-0800200c9a66 | 热能 | heat_alternative-retry.direct.response.json |
| refrigerant_makeup | a4facd51-1e5c-422e-8461-e9562c045164 | 制冷剂 R134a | r134a_product-retry.direct.response.json |
| gate_product | eb76bd93-d5a5-4db2-bd08-388665f2eda5 | 藻类 | algae.direct.response.json |
| algal_reject | 4e614d6b-f1c8-4ba9-8099-34a10a3e09a7 | 有机废弃物 | algal_reject.direct.response.json |
| evaporation | fe0acd60-3ddc-11dd-ac04-0050c2490048 | 水蒸气 | vapour.direct.response.json |
| r134a_air | fe0acd60-3ddc-11dd-a6d2-0050c2490048 | 无官方中文名；保留 HFC-134a | r134a_air.direct.response.json |
| dryer_co2 | 08a91e70-3ddc-11dd-923d-0050c2490048 | 二氧化碳（化石源） | co2-retry.direct.response.json |
| dryer_ch4 | 08a91e70-3ddc-11dd-9610-0050c2490048 | 甲烷 (化石源) | ch4.direct.response.json |
| dryer_n2o | 08a91e70-3ddc-11dd-94c3-0050c2490048 | 一氧化二氮 | n2o.direct.response.json |
| dryer_co | 08a91e70-3ddc-11dd-924e-0050c2490048 | 一氧化碳（化石源） | co.direct.response.json |
| dryer_so2 | fe0acd60-3ddc-11dd-ac48-0050c2490048 | 二氧化硫 | so2.direct.response.json |
| dryer_nmvoc | 08a91e70-3ddc-11dd-a302-0050c2490048 | 非甲烷挥发性有机化合物 | nmvoc-retry.direct.response.json |
| dryer_pm | 0ce3dedb-caca-407b-a856-a90470eb8ec0 | 颗粒物，粒径未特指 | pm-retry.direct.response.json |

仅为已声明原生边界内的物理身份。具体物种、物态、实际不可食用证据及提供者仍独立核验；排放区室未特指不是实际场址区室已核验。HFC-134a无官方中文名，已在中文卡片明确保留原名。质量/能量/运输属性及单位的本地官方原响应复用，逐项重算哈希见support-reuse-receipts.json，不借其他PCR结论。

## 保留空 UUID 的行

| row_id | 具体拒选/缺口 |
| --- | --- |
| collection_net | Direct-read PA6 monofilament is a fibre/raw material, not a finished manufactured collection net; no net-conversion/manufacturing boundary confirmed. Nylon6-6 is also a different polymer. |
| outsourced_freight | Direct-read road service is specifically a 30-ton diesel truck; other hits specify rigid-truck weight classes. No unspecified diesel-truck service boundary confirmed for this class-wide conditional row; no actual fleet class is invented. |
| wild_biomass_resource | Native biomass resource uses an energy reference; native moisture(biomass) is only water content. Neither represents whole wild marine algal tissue mass in the actual marine resource compartment. Emissions-to-water hits have the wrong direction/category. |
| freshwater_biomass_resource | Native biomass energy and moisture-only resources cannot represent whole freshwater algal tissue mass or prove the lake/river source compartment; other hits are water emissions. |
| retired_net | Direct-read Waste nylon(polyamide) declares casting into strips, pelletizing and drying; it does not establish raw retired PA6 netting at the dated waste handoff or actual retirement/treatment route. |
| collection_nox | Initial search returned nitrous oxide/nitrite (different substances). Refined generic NOx direct read confirms Mass/air but does not state the required NO2-equivalent reporting convention; no NO/NO2 composition or conversion evidence is invented. |
| pp_sack | Woven PP bag direct read is a seed/farm-gate 25kg-capacity item scenario with an imposed 0.04 bag/kg seed amount and Number-of-items reference, not a generic kg PP sack for algae. Sewn Bag direct read is cotton. Neither is adopted or used as a package mass/conversion factor. |
| mineral_reject | Direct-read silica-sand residue is source-specific incoming industrial waste at a Xinjiang cement plant, not sand separated from algae; other hits are copper residues, glass/foundry/drilling waste. |
| wash_effluent | Direct-read high-concentration saline wastewater is concentrated brine routed to membrane/thermal concentration and salt recovery; ordinary algal wash effluent concentration and treatment are not established. Textile alkaline/coloured effluent also has incompatible origin. |
| dryer_nox | Generic NOx direct read does not verify this card's as-NO2-equivalent amount convention; nitrous oxide/nitrite candidates are chemically different. Exact convention/conversion must be confirmed. |

完整候选与查询/直读路径及SHA-256见row-uuid-audit.json；所有成功与失败请求/响应、空响应及stderr的精确字节哈希见all-request-response-integrity.json。初始若干TLS失败已做一次有界重试；错误不算无匹配。CLI仅执行search/flow get及只读auth status（旧版未实现）；无平台数据创建/更改，无凭据归档。

## 校验

两次sync成功且structured哈希一致；pcr:check ok=true、measurement pass/complete=true；双语39行及规则序列一致。正式显示名逐行匹配直读原文。仍保留33条候选范围警告，不编造量值。未提交、未跑全库validate、未改共享映射/ADR/索引或其他PCR。最终四文件哈希见author-report.json。
