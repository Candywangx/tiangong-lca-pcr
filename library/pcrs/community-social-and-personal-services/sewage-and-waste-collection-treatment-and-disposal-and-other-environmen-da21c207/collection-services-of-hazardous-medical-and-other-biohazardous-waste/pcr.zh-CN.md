---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-hazardous-medical-and-other-biohazardous-waste
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 医院已封闭危险锐器废物的合同收集服务

## 1. 范围与适用性

本 PCR 用于回顾性核算英格兰医院将常规非实验室诊疗产生的一类已封闭固体废物委托外部承运方收集的服务。医院的既有申报须证明该废物为未受药品污染且依法归为危险废物的锐器。由于该国家分类类别也可涵盖其他物料，须以医院记录单独确认符合本范围的锐器废物流。核算无需接触容器内物料（`ea-defra-healthcare-waste-classification-2025`）。

联合国说明明确将专门的锐器废物收集归入危险医疗废物收集子类。本 PCR 仅适用于此处描述的医院服务。英国 NHS Supply Chain 的框架采购将锐器废物收集与其他服务一并采购。一家 NHS 信托机构的服务规范分别记录收集与核算事项，另一家信托机构的公开报告记载了已开展的合同锐器废物服务。这些资料证实该服务具有明确的采购对象，且核算时须从合同的其他组成部分中划分收集清单（`unsd-cpc3-notes-2025`、`nhs-sharps-framework-award-2026`、`wwl-nhs-clinical-waste-specification-2025`、`mwl-nhs-waste-report-2025`）。

排除非危险垃圾、非锐器临床废物、解剖废物、病原体或涉及特定因子的废物流、实验室培养物与样本、生物或化学实验废物、药品、受化学品污染的锐器及放射性材料。独立提供的集并与贮存、首次接收后的转运、处理、灭菌和处置均在收集服务范围之外，包括合同将其合并采购的情形。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-hazardous-medical-and-other-biohazardous-waste |
| classification_refs | CPC 3.0 94211，范围较窄（`narrower`）。映射决定见清单文件及规范映射。 |
| covered_products | 英格兰医院常规非实验室诊疗产生、已封闭且由产生方申报为危险废物的未受药品污染锐器的合同收集 |
| excluded_products | 非危险垃圾、其他临床和危险废物流、独立集并或贮存、接收后转运、处理、灭菌及处置 |
| representative_product | 医院已封闭危险锐器废物的合同收集服务 |
| production_route | 由记录确认合同承运方接管，再由有权接收方首次签收。未完成及退回任务的资源归入同一收集批组。 |
| market_state | 首个有权接收方的签收记录与匹配的净质量证明服务完成 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 符合条件的已封闭医院锐器废物从合同承运方接管至有权接收方首次签收的收集服务 |
| How much | 1 千克经签收的合格废物净质量，按有皮重记录支持的实际称重值计 |
| How well | 将产生方申报、承运方接管和接收方签收记录对应至同一合格物料，并核验接收方对所申报废物流的接收资格 |
| How long or cycle | 对一个已声明的收集任务批组追踪至记录结案，纳入应归属的失败尝试和退回任务 |
| reference_flow_link | collection_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 医院已封闭危险锐器废物的合同收集服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 司法辖区和产生方申报的废物流、合同边界、去标识化的产生方与承运方角色、首个接收方角色及许可凭证、交接责任及所有权条款、批组范围与结案依据、净质量与皮重依据、拒收和退回质量的核算方式、承运资源覆盖及共用资源分摊依据 |

在数据集元数据或等效证据说明中填写必需限定信息。定量产品产出是收集服务。医院物料仍作为独立废物交接流，单独记录流向和质量。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `net_accepted_mass` | 参考产品和已签收合格废物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 采用匹配接收记录中的可追溯实测净质量，或从毛质量记录扣除对应且有依据的皮重。容器及其他非废物皮重只扣一次。记录已为净质量时无需再扣皮重。部分签收时须有单独依据支持已签收部分的净质量。 |
| `custody_mass_basis` | 接管、签收和退回废物 | 质量 | kg | 按相同的实测净质量基准比较各部分，汇总前将记录中的质量单位换算为 kg。1 公吨为 1,000 kg。保留秤的分辨率及有记录支持的不确定性。容器数量、发票、计费质量、额定载荷和混载质量均不能替代匹配的签收净质量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 医院的既有记录确认合格废物已封闭且依法属于危险废物。既有交接记录证明合同服务方何时接管。 |
| starting_condition_role | 医院确定废物属性。承运方接管是合同前景服务链的起点。一次收集尝试中可直接归属的承运活动仍计入该任务的资源账，包括未发生交接的尝试。 |
| product_classification_scope | 外部服务方收集医院所申报的单一锐器废物流，直至有权接收该流的接收方首次签收并留存记录。 |
| recursive_input_rule | 将重复和更正记录追溯至原收集任务。在同一合同服务下继续履行时，归入相应承运资源，且不重复计入首次接管废物投入或已签收产出。 |
| upstream_dataset_requirement | 直接建模时按实际使用情况链接有凭证的柴油与电力供应。区分柴油供应与直接燃烧的范围。经核实包含相关交换的服务方清单可按车辆直接排放规则覆盖一个明确的活动范围。记录容器责任和排除项。 |
| disclosure | 通过去标识化的汇总记录说明合同角色、任何所有权转移、许可凭证状态、收集服务部分、计量基准及纳入的例外。 |

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| `custody_start` | 合同与承运方 | 以记录区分作为产生方的医院、负责接管的合同承运方和首个有权签收的接收方。所有权与合同责任条款独立于物料交接责任。合并计费时单独报告收集服务部分。 | `wwl-nhs-clinical-waste-specification-2025`、`ea-hazardous-waste-producer-records` |
| `first_acceptance` | 承运方与接收方 | 合格部分首次由有权接收方签收并载入记录时，收集服务完成。已签收废物作为独立废物产出。排除接收方签收后活动、独立提供的其他废物服务、空容器供应和相关服务。 | `unsd-cpc3-notes-2025`、`nhs-sharps-framework-award-2026`、`ea-hazardous-waste-receiver-records` |
| `exceptions_and_returns` | 失败尝试、部分签收和退回 | 未签收的失败任务计入可归属资源用量，签收质量为零。承运方移出物料交接范围的事件有记录时才计入。对部分签收或更正后的签收，最终已核验的合格部分只统计一次。纳入的重试和已结案退回所耗资源仍计入原批组。 | `wwl-nhs-clinical-waste-specification-2025`、`ea-hazardous-waste-receiver-records` |
| `direct_vehicle_emissions` | 收集服务中的车辆使用 | 对匹配批组内每个可归属的化石柴油活动池核算一次直接燃烧排放。对直接建模的活动，将排入空气的化石源二氧化碳量作为基本流。采用服务方清单覆盖活动池时，须核实该清单与声明的收集服务部分、批组、燃料及边界一致，明确覆盖了哪些直接化石源二氧化碳排放，并证明其中的资源和排放与所有另编交换互不重叠。对服务方清单覆盖的活动不再另列直接燃烧交换。仅在有证据支持范围互不重叠时，另外保留燃料或电力供应交换。缺乏支持的覆盖作为未解决项。 | `ipcc-mobile-combustion-2006`、`sfc-glec-framework-2025` |
| `accounting_limit` | 证据与释放边界 | 采用既有账目及交接记录的去标识化摘录。披露粗粒度服务区域及汇总的报告期间。数据集排除容器内容、场址标识、地点、时刻表及访问细节。无法解释的交接或质量差异表明证据不完整。不能据此推定发生废物释放、释放量为零或下游归趋。 | `ea-hazardous-waste-producer-records`、`ea-hazardous-waste-receiver-records` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| hospital_sharps_collection | 医院锐器废物合同收集 | required | 单一合格废物流，有承运方接管及符合要求的首次签收记录，并有声明批组的可归属资源记录 | foreground | collection_service |

### 过程：医院锐器废物合同收集（`hospital_sharps_collection`）

#### 输入

##### 产品流

###### 收集服务消耗的车用柴油（`road_diesel`）

承运方记录能够证明用于收集服务时，纳入实测车用柴油消耗，包括可归属的失败任务和退回。核对采购量与实际消耗量，保留所记录的燃料牌号。

- 选定流：车用柴油
- 流属性/单位：体积 / L
- 数量规则：将批组内可归属的车用柴油消耗升数除以同一批组匹配的正值签收千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`sfc-glec-framework-2025`

###### 车辆充电所用计量电力（`vehicle_charging_electricity`）

使用电动车辆时，纳入可归属于收集服务的计量用电。注明计量边界，对重叠的电表和账单记录只计一次。

- 选定流：供车辆充电的电网电力
- 流属性/单位：能量 / kWh
- 数量规则：将声明计量边界内批组可归属的千瓦时数除以同一批组匹配的正值签收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`sfc-glec-framework-2025`

##### 废物流

###### 承运方接管的合格废物（`admitted_sharps_waste`）

使用承运方接管合格废物净质量的既有记录。每份物料仅归入原任务核算一次。

- 选定流：已封闭的医院危险锐器废物
- 流属性/单位：质量 / kg
- 数量规则：将批组首次接管的合格净千克数除以该批组匹配的正值签收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-hazardous-waste-producer-records`、`wwl-nhs-clinical-waste-specification-2025`

#### 输出

##### 产品流

###### 已完成的收集服务（`collection_service`）

参考产品是合同收集服务，以承运方完成匹配首次签收的合格废物净千克数计量。

- 选定流：医院已封闭危险锐器废物的合同收集服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`、`ea-hazardous-waste-receiver-records`

##### 废物流

###### 首个有权接收方签收的合格废物（`accepted_sharps_waste`）

以匹配的签收凭证记录实物交接。凭证所列净质量作为收集服务的分母，该清单行单独表示物料转移。

- 选定流：已封闭的医院危险锐器废物
- 流属性/单位：质量 / kg
- 数量规则：将批组去重后的匹配签收净千克数除以同一正值签收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-hazardous-waste-receiver-records`

###### 有记录可证的退回合格废物（`returned_sharps_waste`）

仅在既有记录表明合格废物在原任务内从承运方最终退回外部责任方时计入。中间拒收或待决记录保留在未关闭的交接账中直至结案。

- 选定流：已封闭的医院危险锐器废物
- 流属性/单位：质量 / kg
- 数量规则：将具有终结性退回凭证的合格净千克数除以批组匹配的正值签收千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-hazardous-waste-receiver-records`、`wwl-nhs-clinical-waste-specification-2025`

##### 基本流

###### 收集车辆使用柴油排入空气的化石源二氧化碳（`fossil_diesel_co2`）

当直接建模的可归属柴油消耗含化石燃料，且直接排放未被经核实的服务方清单覆盖时纳入此交换。汇总车辆记录采用未细分的空气区室。计算按 `diesel_fossil_co2_intensity` 执行。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：汇总批组直接建模活动的化石源二氧化碳实测或相容因子计算千克数，再除以匹配的正值合格废物签收净千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_direct_combustion`
- 来源：`ipcc-mobile-combustion-2006`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| `direct_assignment` | 采购服务与车辆资源 | 优先归入可直接追溯至所采购收集服务部分的实测资源。未签收且可追溯的收集尝试亦保留在该部分。发票用于证明服务范围与责任。以实测活动或经核对的消耗量进行归属。 | `nhs-sharps-framework-award-2026`、`wwl-nhs-clinical-waste-specification-2025`、`sfc-glec-framework-2025` |
| `shared_resource_pool` | 其余共用车辆资源记录 | 按每种实测资源、可比车辆组和核算期间划分互不重叠的资源池。仅当车辆使用时数能代表同类车辆组在可比作业负荷下的消耗时，才以本服务记录的汇总车辆使用时数除以同一实测资源池全部使用方的时数。将该比例乘以实测资源池总量。核对各使用方份额均为非负数且合计为一。保留台账证据并披露结果对分摊依据的敏感性。缺少具有代表性分摊依据的资源池作为数据缺口保留。 | `sfc-glec-framework-2025` |
| `waste_transfer_no_credit` | 收集服务产品与废物产出 | 设置一个定量服务产品。已签收及退回的废物按交接流核算，两者均不获得共产品或避免处理抵扣。独立下游服务在本清单边界外衔接。 | `unsd-cpc3-notes-2025`、`ea-hazardous-waste-receiver-records` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_contract_scope` | hospital_sharps_collection | 采购与范围证据 | 合同与经核验账目摘录 | 去标识化的合同与任务键、司法辖区、产生方废物流申报、承运及接收角色、接收许可状态、交接与所有权条款、容器责任、独立采购的活动 | 用既有申报核对适用的采购与交接条款，在摘录台账中保留记录引用。 | 记录 | 范围或合同责任变更时 | 声明批组期间适用的条款 | 英格兰，按粗粒度服务区域及角色记录 | 每项任务采用一个适用版本的条款。从打包服务中区分收集服务部分。 | 带版本的合同摘录和许可凭证引用 |
| `cp_custody_mass` | hospital_sharps_collection | 交接与匹配质量台账 | 产生方申报、承运方接管记录及首个接收方记录 | 去标识化的任务与物料分项键、合格状态、事件顺序、签收或退回状态、计量单位、净质量或匹配毛质量与皮重、计量基准与不确定性、关联更正记录 | 按抽象关联键匹配既有任务、交接与签收记录。用可追溯计量记录核验声明质量基准，保留例外标记。 | kg | 每项任务及每次记录的交接结果 | 声明的纳入批组直至结案 | 产生方、承运方和接收方角色以及汇总服务区域 | 同一物料分项跨越同一边界时只计一次。分别记录签收、退回和未解决质量，最终合格的首次签收质量只计一次。 | 匹配的签收记录、净质量与皮重依据及例外核对 |
| `cp_carrier_resources` | hospital_sharps_collection | 承运资源归属台账 | 燃料消耗、充电和汇总活动记录 | 去标识化的资源池与任务键、承运方及车辆组、资源类型和牌号、实测数量与单位、计量边界、可归属的失败和退回活动、资源池总量与分摊依据 | 用批组资源账对账实耗燃料和计量用电，核验声明的核算边界，去除同其他服务的重叠。 | L, kWh | 每个声明的资源核算期间 | 同一任务批组直至结案，包括可归属的失败尝试与退回 | 区域汇总层级的承运活动 | 分别汇总每种资源，包含直接归属量及彼此独立的共用资源分摊量。 | 消耗记录、电表或库存对账、覆盖与分摊核对 |
| `cp_direct_combustion` | hospital_sharps_collection | 车辆直接排放证据 | 去标识化的排放、燃料组成及服务方清单记录 | 批组及互斥资源池键、报告期、有记录的柴油牌号、化石份额及其基准、燃料用量和单位、化石源二氧化碳实测和归属证据或因子数值、单位、来源、版本、地域、期间与直接排放边界、换算基准、服务方清单涵盖的组成及其来源 | 将既有实测或有凭证的因子资料与已分配燃料记录匹配。采用服务方清单时，根据账目及批组记录核实化石源二氧化碳及资源覆盖。每个互不重叠的活动池采用一种证据路径。归一化前汇总直接建模的化石源二氧化碳千克数，另记服务方覆盖量、重叠及缺口。 | kg 化石源二氧化碳和与因子相容的燃料单位 | 每个有覆盖的资源核算期间或每次证据修订 | 同一归属任务及期间，覆盖至结案 | 汇总车组与粗粒度服务区域 | 每 1 kg 参考流 | 匹配的燃料与排放记录、因子和换算参考、范围与互不重叠的核对记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_accepted_mass` | collection_service, accepted_sharps_waste | 将记录质量换算为 kg。采用已确认净质量或对应毛质量扣匹配皮重。处理有记录的作废及更正后，按首次有权签收的记录对合格已签收正值质量去重求和。 | cp_contract_scope, cp_custody_mass | 正值匹配签收质量，单位 kg | `ea-hazardous-waste-receiver-records` |
| `custody_mass_balance` | admitted_sharps_waste, accepted_sharps_waste, returned_sharps_waste | 声明批组结案后，以首次接管合格质量减去已签收合格质量和终结性退回合格质量。按有记录的合并计量不确定性核对差额。无论差额大小，每项交接结案均须有证据。尚未结案或无法解释的物料分项及其相关资源一并留在不完整批组中。 | cp_custody_mass | 交接对账结果和净质量差额，单位 kg | `ea-hazardous-waste-producer-records`、`ea-hazardous-waste-receiver-records` |
| `collection_intensity` | hospital_sharps_collection | 对每项资源交换或废物交换，先汇总匹配批组所有可归属数量，再除以该批组的正值签收净千克数。各分子和服务产出均采用同一签收总体和结案范围。 | cp_carrier_resources, cp_custody_mass, eligible_accepted_mass | 每 1 kg 参考流的各项独立交换数量 | `sfc-glec-framework-2025`、`ea-hazardous-waste-receiver-records` |
| `diesel_fossil_co2_intensity` | fossil_diesel_co2 | 对每个直接建模的活动池使用有依据的实测化石源二氧化碳质量，或在统一单位后用匹配的可归属燃料量乘以相容的直接化石源二氧化碳因子。混合燃料的化石份额只应用一次，可按因子对应的化石燃料基准换算燃料量，或采用已计入化石含量的实际混合燃料因子。仅在核对因子基准需要时采用有记录的密度或低位发热量。汇总直接建模活动池的化石源二氧化碳千克数，再除以批组匹配的正值签收净千克数。经核实的服务方清单按边界规则对其覆盖的活动池核算一次。 | cp_carrier_resources, cp_direct_combustion, eligible_accepted_mass | 直接建模活动池每 1 kg 参考流的独立化石源二氧化碳千克数，另记服务方覆盖情况 | `ipcc-mobile-combustion-2006` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `matched_and_closed` | 批组代表性 | 定义批组纳入及结案规则，覆盖关联的全部任务尝试并保留例外。说明期间和服务覆盖情况，披露有无未结案任务导致结果缺乏代表性。 | 按结果汇总的任务数量、匹配的交接记录、期间截点核对及覆盖缺口记录 |
| `mass_basis_and_scope` | 签收质量 | 边界两侧的净质量须采用可比基准并匹配皮重和废物流范围。无法区分合格签收部分的合计称重票据标记为证据不完整。发布时隐去可能揭示参与场址的小样本分组。 | 可追溯计量记录摘录及匹配的许可与签收证据 |
| `resource_quality` | 燃料和电力 | 说明消耗记录覆盖、计量边界、直接归属和分摊份额、缺测期间与资源池不确定性。分别保留每种实测资源的来源记录。仅在有相应资源证据时使用柴油或充电电力交换。其他重大车辆资源作为这些清单行的范围外项目披露，并说明对完整性的影响。缺测量视为数据缺口。 | 经对账的总量、互不重叠的资源池及覆盖说明 |
| `combustion_quality` | 直接建模和服务方清单的排放 | 保留实际燃料牌号、化石份额基准、化石源的实测质量或因子出处，以及不确定性。采用服务方记录时，披露燃料供应和直接排放物种的覆盖范围，提供无重叠证据。另行识别其他重大排放，包括适用情况下的生物源二氧化碳及重大的非二氧化碳污染物。对有相容证据的排放分别建模，逐项披露重大数据缺口及其对完整性的影响。 | 匹配的去标识化直接排放证据或服务方覆盖说明、因子与换算记录、分物种与覆盖清单 |

公开证据支持产品类别、合同结构及交接记录类型。这些来源未建立可迁移的净载荷、拒收量、柴油消耗或用电量区间。

## 9. 校验规则

| rule_id | 适用对象 | 规则 | 来源 |
| --- | --- | --- | --- |
| `scope_match` | 研究边界 | 要求产生方对适用细分废物流的申报、承运与接收角色记录及签收方具有相应资格的证据。合计发票或废物类别代码不能单独证明适用性或服务完成。 | `unsd-cpc3-notes-2025`、`ea-defra-healthcare-waste-classification-2025`、`ea-hazardous-waste-receiver-records` |
| `positive_denominator` | 参考流与清单基准 | 要求以匹配的实测记录和有权接收方首次签收为依据，取得正值合格签收净千克数。标记缺失或不一致的皮重、重复签收和无依据的部分分配。无正值匹配千克数时仅保留证据记录。 | `ea-hazardous-waste-receiver-records` |
| `closure_and_attribution` | 例外与承运资源 | 复算交接对账结果，并在同一批组内对每种资源只核算一次。核对零签收尝试、重试、终结性退回，以及分摊资源池与直接计入记录是否重叠。存在未结案或无法解释的交接与资源缺口时，不能声明完整覆盖。 | `wwl-nhs-clinical-waste-specification-2025`、`ea-hazardous-waste-receiver-records`、`sfc-glec-framework-2025` |
| `combustion_completeness` | 可归属的柴油活动 | 要求每个在范围内的化石柴油活动池依据直接证据或经核实的服务方清单取得化石源二氧化碳质量，服务方清单须有匹配覆盖范围及无重叠的记录。复核单位换算与匹配的签收净千克分母，确认化石份额只应用一次，并核对燃料供应及直接排放的覆盖。因子缺乏证据、服务方总量未经核实、重叠未解决或存在重大排放缺口时，不能声明清单完整。汇总的二氧化碳当量不足以证明化石源二氧化碳质量。 | `ipcc-mobile-combustion-2006`、`sfc-glec-framework-2025` |
| `boundary_and_disclosure` | 前景数据集 | 要求分别记录服务和废物交换，披露排除的生命周期阶段，并提供去标识化汇总证据。仅凭差额或签收推定释放或下游抵扣时，校验不通过。 | `unsd-cpc3-notes-2025`、`ea-hazardous-waste-receiver-records` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 医疗废物服务清单的收集阶段组成部分 |
| allowed_use | 核对报告期间、服务、车辆资源和签收证据的可比性后，用于相同申报废物流和首次签收边界。 |
| excluded_use | 较宽范围的混合医疗废物、诊疗、废物处理或处置、具体场址或作业重建，以及未统一范围和证据的对比声明 |
| required_metadata | 司法辖区、粗粒度区域、报告期间、去标识化角色、合格废物流依据、合同边界、接收许可状态、实测净千克数基准、批组及实测资源覆盖 |
| required_quality_disclosure | 皮重及计量依据、交接结案与对账、直接归属及共用资源分摊覆盖、直接燃烧证据及服务方清单覆盖和无重叠核查、重大排放物种缺口、排除项及未解决的流身份或证据缺口 |
| update_trigger | 合格废物流定义、司法辖区、合同服务组成、首次签收边界、质量基准、车队资源结构或证据质量发生变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《中心产品分类》3.0 版说明，2025 年 6 月 30 日，第 513–514 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | 专门锐器废物收集的原始分类依据，并用于区分独立提供的废物预处理、集并与贮存 |
| ea-defra-healthcare-waste-classification-2025 | official_guidance | [英格兰环境署与环境、食品和农村事务部，医疗及相关废物分类指南，2025 年](https://www.gov.uk/guidance/healthcare-and-related-wastes-how-to-classify#sharps-and-related-waste) | 确定英格兰未受药品污染锐器对应的既有危险废物法律类别，并与更广的医疗废物类别区别 |
| nhs-sharps-framework-award-2026 | official_guidance | [英国 Find a Tender，可重复使用的临床及锐器废物管理，合同记录 006332-2026](https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/ocds-h6vhtk-051ddd) | NHS 将收集部分与其他服务合并授标的公开记录，支持区分合同服务组成，未提供独立收集清单 |
| wwl-nhs-clinical-waste-specification-2025 | standard | [Wrightington、Wigan 和 Leigh NHS 信托机构，临床废物服务规范，第 2c、2g 及 2p 节](https://www.wwl.nhs.uk/media/FOI/202425/March%202025/10498%20-%20APPENDIX%20A%20-%20Clinical%20Waste%20Services%20Service%20Requirementv2_Redacted.pdf) | 客户合同规范，用于区分交接、账目与不符合项记录 |
| mwl-nhs-waste-report-2025 | official_guidance | [Mersey 和 West Lancashire 教学医院 NHS 信托机构董事会公开文件，资产与设施年报第 18.5 节](https://www.merseywestlancs.nhs.uk/media/.resources/689dfb70a76b48.29852908.pdf#page=137) | 医院公开报告，记录已开展的合同锐器废物服务 |
| ea-hazardous-waste-producer-records | official_guidance | [英格兰环境署，危险废物产生方和持有方记录](https://www.gov.uk/dispose-hazardous-waste/producers-and-holders#records-you-must-keep) | 英格兰产生方的角色和记录依据，以及同接收方记录的对应 |
| ea-hazardous-waste-receiver-records | official_guidance | [英格兰环境署，危险废物接收方记录](https://www.gov.uk/dispose-hazardous-waste/consignees#records-you-must-keep) | 英格兰首个接收方的接收资格，以及签收、拒收及质量证明 |
| sfc-glec-framework-2025 | method_factor | [Smart Freight Centre，GLEC 框架 3.2 版，2025 年 10 月](https://smart-freight-centre-media.s3.amazonaws.com/documents/GLEC_FRAMEWORK_v3.2_21_10_25_1.pdf) | 运输资源的一手数据，以及直接与汇总运输活动的区分。批组归一化由本 PCR 定义。 |
| ipcc-mobile-combustion-2006 | method_factor | [政府间气候变化专门委员会《2006 年国家温室气体清单指南》第 2 卷第 3 章第 3.2.1 和 3.2.1.4 节](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 支持按燃料核算道路车辆直接燃烧排放、核对燃料与因子的相容性，以及区分化石源、生物源二氧化碳和其他燃烧排放。本 PCR 未采用默认因子。 |
