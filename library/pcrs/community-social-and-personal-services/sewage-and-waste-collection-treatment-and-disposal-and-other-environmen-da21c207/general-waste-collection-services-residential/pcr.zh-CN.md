---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-residential
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 定期路边收集住宅剩余垃圾服务

## 1. 范围与适用性

本 PCR 适用于定期收集符合条件的住宅在路边投放的普通混合剩余垃圾。建模班次采用专用柴油压缩式垃圾车，仅装载该住宅垃圾流。服务包括收集方装载、车载压缩和运输，并以首个获授权的转运设施记录卸车、接收及接收净重为交付依据。同一班次可按同一收集规范服务多个住宅。声明当地适用住宅、收集频次、投放要求、可接收的剩余垃圾类别、接收设施和服务提供方的保管责任。

该路线是 CPC 3.0 94231 的较窄子集。CPC 还涵盖其他住宅交接地点或灵活时段的一般垃圾收集。专为住宅可回收物设置的收集属于 94221，包括混合投放的可回收物。非住宅可回收物收集属于 94229，非住宅一般垃圾收集属于 94239。本 PCR 排除单独收集的厨余或庭院废物、定期或预约的大件垃圾收集、危险废物及医疗废物收集、住宅与非住宅混装、直送处理的路线、设施运营、后续运输和处理。接收的混合垃圾中偶然夹带的物料计入接收原状质量。依据收集合同和接收场的实际判定识别需要例外处置的投放或载荷。上述边界以联合国分类、地方收集规则、住宅收运协议和转运运营方的流程说明为依据（`unsd-cpc3-notes-2025`、`holden-residential-refuse`、`gwinnett-residential-hauler`、`lincolnshire-transfer-weighbridge-2026`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.general-waste-collection-services-residential |
| classification_refs | CPC 3.0 94231，较窄范围 |
| covered_products | 由专用柴油压缩式垃圾车定期在路边收集普通住宅剩余垃圾，至首个获授权转运设施完成有记录的卸车、接收与称重 |
| excluded_products | 专门收集可回收物、有机废物、大件废物、危险废物或医疗废物，非住宅收集，直送处理的路线，转运设施服务、后续运输和处理 |
| representative_product | 在已声明的定期路线及首个转运交接点提供的住宅剩余垃圾收集服务 |
| production_route | 定期班次、核验投放、路边装载、车载压缩、重载行驶、收集方卸车及记录接收 |
| market_state | 获接收部分在首个获授权转运交接点完成的收集服务，计入可归属的车辆作业和例外处理 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 普通住宅剩余垃圾定期路边收集及被接收的交接服务 |
| How much | 1 kg 普通住宅剩余垃圾，以接收原状净重计 |
| How well | 符合条件的住宅投放按声明计划收集或经可追溯的补收，由专用车辆卸车，并经首个获授权转运设施依据实际约定的垃圾接收标准接收 |
| How long or cycle | 已声明的调度窗口，覆盖完整定期班次及其所有可归属的运输、回程和例外，直至载荷和服务闭环 |
| reference_flow_link | `residential_refuse_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 定期路边收集住宅剩余垃圾服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 住宅服务区和适用住宅; 投放类别和收集频次; 装载和压缩车配置及柴油牌号; 首个转运设施及接收标准; 接收原状净重及配对称重方法; 调度窗口和同批作业闭环; 保管责任及单独的所有权条款; 例外事件和可归属空车回程; 车队资源归属及清单覆盖 |

在数据集元数据或过程及参考流说明中声明上述限定信息。产品交换表示所交付的收集服务。实物垃圾质量用于计量服务量，同时作为单独的废物流交换记录。法律上的所有权转移按实际协议执行，与保管责任和净重分别记录。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 收集服务及接收的废物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用接收原状净重，包括随垃圾一同交接的水分和普通垃圾袋。整车卸料均接收时，采用同一车辆配置的进场毛重与卸车后重量，或按有证据的等效程序使用经确认的当前皮重。部分接收时，单独称量接收部分，或依能分离该部分的卸车顺序成对称重。在认定净重前，处理有记录的车辆、人员、燃油或设备变化对称重配对的影响。排除可重复使用的垃圾桶及仍留车上的载荷。使用经核验的单位并披露衡器分度值。如原始磅单采用公吨或短吨，披露换算。 |
| `accepted_mass_limits` | 接收和调度记录 | 质量 | kg | 将称重与接收判定分别作为独立事件记录。单凭称重读数、预约载荷、装载程度、车辆标称容量、抓取次数、计费量或全市汇总量无法获得接收千克数。 |
| `fuel_volume_basis` | 柴油和车用尿素溶液 | 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` | L | 对声明车辆和期间以实物库存变化和供应量核对消耗。保留原始单位。由 L 换算至 m3 时使用 0.001 m3/L。仅在具备相应温度基准下的同牌号供应商密度时换算至质量。柴油和车用尿素溶液独立核算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 普通住宅剩余垃圾依声明的住宅收集计划和资格要求在指定路边点投放。 |
| starting_condition_role | 垃圾装车并由收集方接管前仍留在投放点。住户产生垃圾及投放前活动位于建模服务上游。收集方可归属的调度和驶向作业点活动发生于装载之前，属于前景活动。 |
| product_classification_scope | 专用柴油车定期路边收集住宅剩余垃圾，至首个获授权转运设施经核验接收。 |
| recursive_input_rule | 以原停靠点、载荷及尝试标识追踪漏收、拒收停靠点及已装车的拒收载荷。将补收工作和暂留废物留在原作业批次。首次装载和最终接收分别只计一次。 |
| upstream_dataset_requirement | 按实际牌号、地理和期间连接燃料供应数据，并将尾气排放与供应分列。按研究边界纳入有证据的辅助液体、车辆、压缩机、垃圾桶和维护负荷时，使用相容的数据集。 |
| disclosure | 识别服务方、住宅资格、投放规范、调度和回程作业、接收方及当地授权、接收要求、保管和所有权条款、异常路线、资源覆盖以及独立转运设施运营起点。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `scheduled_round_boundary` | 纳入分派的调度、驶向作业点、路边提升装载、频繁启停、怠速、压缩、重载运输、接收点排队、车辆卸料以及可归属的空车回程和补收。记录拒收、漏收、无投放或收集完成等服务事件。未成功的作业尝试也可占用车辆并消耗燃料。留在路边的物料不计入装载质量。 | `holden-residential-refuse`; `sandhu-diesel-side-loader-2016` |
| `weighed_acceptance_gate` | 收集方卸料且首个获授权转运设施记录接收后，确认该接收部分的服务交付。关联实际车辆、载荷、份额、称重记录及判定。保管责任交接与称重分别记录，所有权按当地协议确定。即使两项服务由同一实体运营或合并计费，收集方清单也排除设施地磅运营、内部搬运、分选、集并、储存、后续装车及运输和处理。 | `unsd-cpc3-notes-2025`; `lincolnshire-transfer-weighbridge-2026`; `holden-residential-refuse` |
| `failed_stop_and_reject_boundary` | 路边拒收、无投放、漏收和补收均保留在原计划记录。按载荷和称重份额记录接收点拒收或暂扣。说明其如何经获准退回或其他合规处置离开收集方保管，或在原服务范围内最终被符合条件的转运设施接收。合格接收的各份额只计一次。将原服务订单下可归属的失败运送及纠正行程保留在活动台账内。排除另行采购的后续运输及处理。 | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `incidents_and_ancillary_operations` | 记录收集方控制的散落物回收及边界内清洁和维护。质量平衡中分开记录损失、留存残余物和液体。对于有实证且影响显著的残余物、公用工程和排放，增加单独的场址特定交换。已回收并重新装载的散落物仍使用同一份额标识。按环境介质和有证据的成分识别实际进入环境的排放。 | `holden-residential-refuse` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| residential_residual_round | 住宅剩余垃圾收集班次及核验转运交接 | required | 专用柴油压缩式垃圾车定期服务住宅路边投放点，送至获授权的转运交接点 | foreground | residential_refuse_service |

### 过程：住宅剩余垃圾收集班次及核验转运交接（`residential_residual_round`）

#### 输入

##### 产品流

###### 收集车辆消耗的柴油（`route_diesel`）

记录实际供应牌号、掺混比例及各边界内工况的消耗量，包括由车辆发动机驱动的压缩。

- 选定流：收集车辆用道路柴油
- 流属性/单位：体积 / L
- 数量规则：归属消耗量 L 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`sandhu-diesel-side-loader-2016`; `epa-mobile-factors-2025`

###### 尾气处理用试剂（`exhaust_urea_solution`）

车辆装有选择性催化还原系统并使用该溶液时单独记录。识别实际供应浓度。

- 选定流：柴油机尾气处理用尿素水溶液
- 流属性/单位：体积 / L
- 数量规则：归属溶液消耗量 L 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

##### 废物流

###### 在收集点装载的普通住宅垃圾（`curbside_residual_refuse`）

首次接管的投放原状垃圾只计一次。使用经校准的车载称重，或根据经核对的进场称重及有证据的留存或损失物料重建班次质量。披露计量依据。

- 选定流：在路边装载的混合住宅剩余垃圾
- 流属性/单位：质量 / kg
- 数量规则：首次装载质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`holden-residential-refuse`

#### 输出

##### 产品流

###### 完成的路边收集服务（`residential_refuse_service`）

已完成服务使用一个定量参考，以接收原状净重计量。

- 选定流：定期路边收集住宅剩余垃圾服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`; `lincolnshire-transfer-weighbridge-2026`

##### 废物流

###### 转交并接收的住宅垃圾（`accepted_residual_refuse`）

在接收时记录实际离开收集方保管的实物废物，交接点位于设施对卸下物料开展作业之前。接收方的废物交换只连接一次。

- 选定流：首个转运设施接收的混合住宅剩余垃圾
- 流属性/单位：质量 / kg
- 数量规则：接收净重 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`lincolnshire-transfer-weighbridge-2026`; `holden-residential-refuse`

###### 交由其他地点接管的拒收住宅垃圾（`externally_released_refuse_reject`）

仅对经计量、仍属混合住宅剩余垃圾且作为拒收物最终离开收集方保管的份额使用该交换。留在车上的全部或部分载荷继续记入台账直至闭环。对于明确识别、分开并实际交接的残余物，分别设置单一交换。

- 选定流：对外交接的拒收混合住宅剩余垃圾
- 流属性/单位：质量 / kg
- 数量规则：已交接的拒收质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026`

##### 基本流

###### 柴油车作业排放的化石二氧化碳（`carbon_dioxide_fossil`）

按经核实的牌号或掺混比例确定路线燃烧排放总量的化石部分。适用且有证据时，生物源燃烧排放另计。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：归属的化石二氧化碳质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-factors-2025`

###### 柴油车作业排放的化石甲烷（`methane_fossil`）

用实测或与车辆和活动基准相容的模型量化。保留化石来源范围，并将后续垃圾分解产生的甲烷另行处理。

- 选定流：排入空气的化石甲烷
- 流属性/单位：质量 / kg
- 数量规则：归属的化石甲烷质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-factors-2025`

###### 柴油车作业排放的一氧化二氮（`nitrous_oxide`）

采用与车型、车队车辆年份和活动相容的估计或该气体实测值。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：归属的一氧化二氮质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-factors-2025`

###### 尾气氮氧化物（`nitrogen_oxides`）

采用能够反映车辆工况和后处理特征的模型或观测量化尾气 NOx。在连接流之前核实质量折算方式或采用有记录的换算，避免与单独量化的组分重复。

- 选定流：按二氧化氮当量计的空气氮氧化物排放
- 流属性/单位：质量 / kg
- 数量规则：归属的尾气氮氧化物二氧化氮当量质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

###### 车辆尾气细颗粒物（`exhaust_pm25`）

采用 PM2.5 尾气颗粒物份额的实测值或经论证的模型结果。轮胎和制动磨损及再悬浮道路扬尘需另行处理并披露覆盖情况。

- 选定流：排入空气的车辆尾气细颗粒物（PM2.5）
- 流属性/单位：质量 / kg
- 数量规则：归属的尾气 PM2.5 质量 kg 除以同批次接收质量 kg
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `single_service_no_credit` | 专线收集路线作为单一服务批次。已交接的垃圾作为废物流。其能源或可回收物、任何可能的款项以及后续分流均不给予共产品抵扣，设施负荷也不按计费归集。汇总纳入范围的各班次（包括零接收班次）实测活动量，不计算各班次强度的算术平均值。 | `unsd-cpc3-notes-2025`; `lincolnshire-transfer-weighbridge-2026` |
| `separate_duty_before_allocating` | 通过行程和事件记录将作业直接归属到产生该工作的路线、例外或回程。车辆可在其他独立的专用班次服务其他合同。当仅有车队共享资源总量的实测值时，利用遥测或有代表性的分车型及分工况观测将总量细分为互不重叠的作业池。剩余共享停车作业按可比较的停车、怠速或液压动力输出工况的发动机运行时间分配。行驶作业按实测燃料分配，或按可比较速度、载重和车型的实际距离分配，并区分空车调度和重载行驶。各作业池使用该服务占相容活动总量的比例分配实测或核对后的总量，分母计入其他服务作业，并验证分配值之和与作业池总量相符。混装班次排除在外。 | `sandhu-diesel-side-loader-2016`; `epa-heavy-duty-exhaust-2026` |
| `retained_resolution` | 缺少各住宅的称重或接收证据时，将合计装载质量保留在有证据的路线级批次内。不得按垃圾桶数推算户级重量。实际车队资源仍无法拆分时，披露未分配份额，搁置依赖该拆分的分项强度。纳入共享车辆和压缩机的资本品或维护时，根据实测作业及有证据的使用寿命或实际相对用量归属负荷。披露垃圾桶所有方及上游资产制造的排除情况。 | `holden-residential-refuse`; `sandhu-diesel-side-loader-2016` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_residential_dispatch` | residential_residual_round | 计划收集和例外事件 | 调度单、完成记录和服务报告 | 路线、车辆、唯一停靠点和尝试标识、资格、计划、状态、时间、装载事件、可得的实测装载质量、载荷标识、失败或重复访问原因 | 将已计划停靠与车辆记录、补收或投诉记录核对。沿途称重时使用经校准的车载衡器。交付的数据集中使用不能识别住户身份的停靠点标识。 | count, min, kg | 每个计划停靠点及后续尝试 | 各调度班次至闭环 | 调度场站和声明的住宅服务区 | 分别统计符合条件的计划停靠、成功停靠及所有尝试。首次装载质量只计一次，补收保留在原路线。 | 关联的计划、位置和例外日志，使用车载称量时提供校准证据 |
| `cp_transfer_gate` | residential_residual_round | 净重、卸车与保管责任 | 接收记录、经核验的磅单和处置记录 | 载荷和份额标识、来源合同、接收方及授权、车辆、毛重、卸车后重量或当前皮重、单位、衡器标识、配置、卸车及判定时间、拒收原因、接收及拒收质量、作废或更正、去向、保管或所有权条款 | 将称重和卸车记录与独立的接收、拒收或暂扣记录关联。核验衡器校准，按同配置配对称量。沿用份额标识追踪更正和经称量的部分交接。 | kg | 每次异常、称量和判定 | 所有已装载班次至最终去向 | 收集车辆、首个获授权转运设施及拒收去向 | 将合格接收份额去重后按 kg 汇总。分开记录拒收、留存量及对外处置。拒收或作废交接产生的接收质量为零。 | 合规称重程序、经验证的校准、关联的保管及流向记录 |
| `cp_vehicle_duty` | residential_residual_round | 工况与行驶路段 | 里程表、GPS、时间日志及车载发动机或压缩机遥测 | 车辆、压缩机类型、车型级别、车辆年份、后处理装置、行程、载荷和时间戳、距离、重载或空载、停靠间行驶、停车发动机运行及动力输出时间、排队、冷启动、补收和回程时间 | 将实测行驶路段和停靠事件与调度及接收日志对应。按相容车型和载荷类别记录互不重叠的状态时段。以里程表总量核对距离，以小时表核对发动机运行时间。 | km, min, count | 每段行驶、每次停靠及事件 | 调度至分派回程或闭环 | 车队、路线、接收点和场站 | 保持行驶路段活动和停靠作业为独立作业池。汇总车队数据前核对各车距离、发动机小时数及可归属空车路段。 | 车辆日志、时间和里程覆盖情况、数据缺口替补及核对记录 |
| `cp_fleet_resources` | residential_residual_round | 燃料、辅助材料和资产资源记录 | 加注、发票、消耗遥测、库存核对及资产记录 | 车辆及期间、柴油牌号和掺混、期初期末库存、领用和退回、柴油和溶液的加注或消耗、资产所有权、维护和寿命期作业量、各作业池的证据 | 将发动机或加注设备实测值与车辆或燃料储库期初期末库存及无关消耗相匹配。对纳入的资产负荷和辅助材料消耗追溯到研究工况。 | L, km, h | 各次领用及库存时点，每月或整个研究期核对 | 同批次作业和对应燃料核算期，包括滞后行程 | 车辆、车队物料库和场站 | 核对实测消耗并完整分配各共享作业池，防止重复计算。归一化前按车辆、牌号和作业阶段保留消耗数据。 | 发票、计量校准、库存核对、因果归属台账和有证据的资产覆盖 |
| `cp_exhaust_basis` | residential_residual_round | 尾气排放证据 | 现场测量或模型输入及因子记录 | 污染物和介质、车型、发动机年份、后处理、掺混、工况类型、燃料或里程或发动机运行时间基准、模型区域和版本、单位及所覆盖比例 | 有条件时使用相容工况周期的实测。使用因子时，分别对应活动并核实其是否代表行驶、启动、怠速、动力输出及相关环境条件。 | kg, L, km, min, count | 各车辆和工况层及因子版本 | 同批次活动及因子有效期 | 收集方车辆作业 | 将与燃料相同活动范围内各污染物的独立且互不重叠的模拟或实测质量加总。记录未覆盖工况，缺少依据的排放量不填为零。 | 方法版本、因子出处、覆盖说明及活动对应关系 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_route_mass` | residential_refuse_service, accepted_residual_refuse | 批次 C 的 A 为各已卸车且获接收的唯一份额经更正及作废处理后的原状净重 kg 之和。匹配定期班次、收据标识、留存载荷和例外事件。未闭环载荷及其相关作业不得按已完成处理。只有 A 大于零才能计算归一化服务。 | 调度台账、收集车辆重量、磅单和接收判定 | 批次 C 的接收净重 kg | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `truck_waste_balance` | 实物废物流和例外台账 | 单独处理实测加入量后，期初留存 kg 加首次装载 kg 等于 A、最终离开保管的拒收 kg、期末留存 kg 和有记录的净损失之和。按已记录的衡器及对账不确定性核对。留存或回收等内部转移在关联载荷平衡两侧各保留一次。若装载量由同一组接收点称重数据重建，将质量平衡标为重建，并报告如观测装载重量或留存载荷检查等独立核验。 | 车载或调度称重、进场磅单、应急或散落报告、对外处置或拒收记录及留存量 | 路线和载荷质量差、不确定度及去向记录 | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `fuel_and_fleet_balance` | 柴油、车用尿素溶液和车辆工况 | 对每个计量范围和每种液体，消耗量等于期初库存与供应量之和，减去期末库存、净调出和单独记录的损失。以遥测或加注记录核对该消耗量，另列批次外作业。对各未单独计量的分配池，以核对总量乘以该路线相容活动量占池中相容活动总量的比例。直接实测的路线值只计一次，对超过已说明容差的差额查因。 | 库存、供应、损失、直接实测工况及共享作业池日志 | 按液体区分的在范围消耗升数及车队路线工况 | `sandhu-diesel-side-loader-2016` |
| `route_exchange_intensity` | 所有纳入的交换 | 每个归属分子严格在产生 A 的班次和闭环记录范围求和，包括属于 C 的零接收行程负荷，再除以 A。接收废物流交换为 A/A，单列的服务产品交换为一个参考流。依据计划停靠台账计算投放收集完成率、漏收或拒收率等服务指标。保留实际重载及空载里程、发动机运行分钟数和装载次数作为背景指标。 | 接收路线质量、液体和物料台账、尾气量、停靠及行程记录 | 每参考流的交换量及路线服务指标 | `gwinnett-residential-hauler`; `lincolnshire-transfer-weighbridge-2026`; `sandhu-diesel-side-loader-2016` |
| `species_exhaust_mass` | 各纳入的尾气污染物 | 对各污染物采用归属实测排放量，或将相容且不重叠的活动量分别乘以该污染物的适用工况因子后求和。除以 A 前将结果换算为 kg。基于燃料的化石碳核算与基于距离、启动或时间的因子分别处理。若因子无法覆盖实见压缩机动力、怠速或行驶工况，披露缺口并论证所用替代。已由所用车辆运行数据集纳入的直接排放不能重复加入。 | 路线活动、适用排放实测或模型因子、上游燃料及车辆运行模型的清单边界 | 归一化前各污染物质量 kg | `sandhu-diesel-side-loader-2016`; `epa-mobile-factors-2025`; `epa-heavy-duty-exhaust-2026` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `complete_schedule_and_closure` | 服务和分母 | 强度计算前选定观察窗口和合格路线。核对计划停靠台账及每一载荷，包括服务中断、漏收或拒收、重新安排的作业、部分拒收及跨报告日期的相关作业。报告季节性或显著服务变化的覆盖程度。 | 日历、调度日志、客户服务事件及最终交接凭证 |
| `net_mass_evidence` | 物料交换及服务 | 记录实测接收量、衡器与配对的不确定度及对来源质量或残余物采用的估计方法，并保留重建结果的独立核验。接收不确定、缺失皮重、物料混流或未解决的越界交换均需审查。 | 关联的行程、磅单和接收记录、留存载荷检查及质量核对 |
| `duty_fuel_evidence` | 车辆、资源和排放 | 记录车队、装载和服务密度、压缩机和动力输出工况、燃料牌号、重载与空载行驶、分阶段数据覆盖、分配池权重及因子覆盖。分别披露非尾气、清洁、维护或资产数据缺口，并分析重要估计值的敏感性。 | 车辆活动核对、库存报告、因子范围及敏感性分析结果 |

接收重量、停靠作业量、路线长度、燃料、拒收及辅助材料和资本消耗采用当地实测数值。现场研究和作业实例支持所用方法并揭示差异性，未给出适用于本服务配置的可迁移数值范围。

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_route_scope` | 核实住宅资格、定期剩余垃圾路线、专用柴油压缩车和已识别的首个获授权转运设施。合同合并运输、转运、处理或回收服务时检查清单边界。住宅与商业混装及针对特定物料的独立班次不适用。 | `unsd-cpc3-notes-2025`; `gwinnett-residential-hauler`; `lincolnshire-transfer-weighbridge-2026` |
| `validate_accepted_kg` | 要求唯一且闭环的载荷标识、单位已知且有效的毛重和卸后重量或经核验的皮重配对、有记录的卸车和接收，以及有限且大于零的批次接收净重。核验部分卸料称重，判断质量闭合是否在基于衡器及记录的不确定性内。分母排除仅有毛重、标称、未经核实、仍暂扣或已拒收的部分。 | `holden-residential-refuse`; `lincolnshire-transfer-weighbridge-2026` |
| `validate_matched_activity` | 要求从计划作业和例外事件可追溯至车辆、行程、接收凭证及实测车队总量。核对停靠和动力输出与行驶活动分别记录、燃料分配守恒、有效批次包含零接收行程作业，且所报告结果具有正分母。标记工况覆盖不全、载荷或资源无法匹配的情况。 | `gwinnett-residential-hauler`; `sandhu-diesel-side-loader-2016` |
| `validate_inventory_links` | 连接数据集前核实各单一交换在原生系统中的流身份和单位相容性。区分废物和服务输出，避免直接排放、设施和后续运输重复核算。核实尾气因子范围和单位，报告实物残余物、辅助作业覆盖和污染物量化方面的未解决事项。 | `epa-mobile-factors-2025`; `epa-heavy-duty-exhaust-2026`; `lincolnshire-transfer-weighbridge-2026` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | 有场址和期间代表性的定期住宅剩余垃圾服务，路线密度、车辆工况、投放规范、接收点及服务水平充分相近且清单覆盖符合研究目的 |
| excluded_use | 废物产生率，仅凭质量结果推算的户均足迹，回收路线，商业或大件垃圾服务，转运或处理足迹，直送处理路线，或依赖显著缺失排放或资本数据的比较 |
| required_metadata | 参考限定信息、住宅服务频次和资格、路线服务指标和载荷覆盖、称重及接收证据、例外、车队活动、燃料基准、保管责任、上游数据连接及清单界限 |
| required_quality_disclosure | 计量覆盖和不确定性、代表性期间及路线范围、停靠与载荷分辨率、资产和维护覆盖、分配敏感性、未解决的尾气和非尾气排放或物料交换及比较使用限制 |
| update_trigger | 符合条件的投放、计划、住户密度、车辆或燃料、接收点、拒收去向、排放控制装置或车队归属发生改变 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《产品总分类》第 3.0 版解释性说明，2025 年 6 月 30 日，第 514 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=514) | 住宅一般垃圾收集范围及其与住宅和非住宅可回收物、非住宅一般垃圾收集的区别 |
| gwinnett-residential-hauler | official_guidance | [格威内特县与 Waste Management 签订的住宅垃圾收运协议，第 3.3 及 13.1 节](https://www.gwinnettcounty.com/static/departments/solidwaste/serviceagreements/gwinnett-county-hauler-agreement-waste-management.pdf) | 承包商漏收报告和纠正工作实例，以及转运站可作为最终处置前首个接收点的实例 |
| lincolnshire-transfer-weighbridge-2026 | official_guidance | [林肯郡议会《垃圾收集后去了哪里？》，2026 年](https://www.lincolnshire.gov.uk/county-news/county-news-summer-autumn-2026/16) | 运营方关于进场车辆称重及核查、按指定物料流卸料及独立后续运输的实例 |
| holden-residential-refuse | official_guidance | [马萨诸塞州霍尔登镇《住宅垃圾收集规则和条例》，第 5.4 章作业程序](https://www.holdenma.gov/417/Chapter-54-Residential-Refuse-Collection) | 称重、载荷票据、指定路线和拒收作业的一手实例。实例所列接收设施和当地合格来源定义不作为本 PCR 的定义。 |
| sandhu-diesel-side-loader-2016 | literature | [Sandhu、Frey、Bartelt-Hunt 和 Jones《柴油侧装垃圾车实际活动、燃油使用和排放》，2016 年](https://doi.org/10.1016/j.atmosenv.2016.01.014) | 实地测量支持区分垃圾收集、怠速及其他车辆活动并体现后处理。研究平均值限于所测车队。 |
| epa-mobile-factors-2025 | method_factor | [美国环保署《温室气体清单排放因子》，2025 年，表 2 和表 4](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | 移动燃烧各污染物与分别基于燃料及距离的示例。仅采用相容因子。 |
| epa-heavy-duty-exhaust-2026 | method_factor | [美国环保署《MOVES6 重型道路车辆尾气排放率》，2026 年，EPA-420-R-26-007](https://www.epa.gov/system/files/documents/2026-09/420r26007.pdf) | 重型车尾气范围和按污染物、车辆和工况分层的方法。使用前核验收集及压缩工况的匹配度。 |
