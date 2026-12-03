---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-electrical-machinery-and-apparatus-n-e-c
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 现有固定式泵用客户自备电动机的实体安装服务

## 1. 范围与适用性

适用于一项可单独识别的有偿现场服务，服务内容是在非危险场所，将一台已交付的普通电动机就位并装配到一台现有固定式泵的既备接口上。客户提供电动机并始终保有所有权。计入可归属的人员与搬运出行、现场保管和拆包、实体就位与装配、安装状态核验、仅为首次实体交接所需且有记录的检查，以及可归属的收尾。核对起点和终点为同一台电动机和同一台泵。

联合国统计司明确将电动机安装列入较宽的电气机械安装子类。Deer Run 社区发展区公开资料显示，客户提供的电动机安装属于一项已计费的灌溉工程（Power & Pumps 发票 7166995，2023 年 11 月 7 日通过支票 001928 支付）。该笔费用还包括其他工作。ABB 的电动机安装与调试专项服务说明了商业现场服务及完工报告的角色。Gibbons 记录了其在 Anglian Water 的 Witham 场所实际装配电动机并交回设备的案例，该案例属于范围更广的鼓风机维修项目，电动机由服务商采购。这些资料共同支持对安装活动和交接边界的界定。采用本方法时，须以实际项目记录证明客户所有权、单独约定的实体安装范围及其费用或约定的收费明细，并有授权接收方首次验收同一台电动机已装配到该泵既备接口的记录。公开记录无法给出一个完整合格的作业证据包、Deer Run 电动机安装的独立价格或可采用的前景数量。

排除电动机制造、采购、租赁及运达暂存点，支座或泵的前序准备，原有电动机拆除或处置，电动机重绕、电动机或泵的维修，以及泵或设备系统的总包安装。建筑工程、电路安装、控制系统变更、危险区域应用、其他机械安装、独立测试或调试，以及泵的正常运行均在本服务边界之外。本规则根据实际作业记录追溯核算环境交换。以项目约定的验收记录确定安装状态和发生时间。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-electrical-machinery-and-apparatus-n-e-c |
| classification_refs | 清单中的正式 CPC 子类明确包括电动机安装。在既备接口为现有固定式泵安装一台客户自备电动机的有偿服务是该子类中较窄的范围。分类接受决定见规范映射。 |
| covered_products | 将一台已到场的客户自有电动机实体装配到现有固定式泵的既备接口并首次验收交接的单独约定服务。 |
| excluded_products | 设备销售、租赁与运输、被拆除设备、电动机或泵维修、机械或建筑安装、电路施工、控制变更、独立调试及运行。 |
| representative_product | 将一台可唯一识别的客户电动机安装到指定泵的既备接口并通过验收的一项有偿实体安装服务。 |
| production_route | 确认暂存、所有权及接口准备状态，记录就位和实体装配、安装状态与首次验收，并核对收尾。 |
| market_state | 业主或获授权接收方已验收的现场服务。电动机所有权仍归客户。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| what | 将客户提供的电动机现场实体安装到现有固定式泵的既备接口。 |
| how_much | 在一台指定泵上完成一台可唯一识别的电动机安装并通过验收。 |
| how_well | 作业记录明确泵的既备接口、同一台电动机及其安装状态。客户或获授权接收方签署或电子记录首次实体交接验收，并留存交接所需的现场检查证据。 |
| how_long_or_cycle | 单项授权作业自首次可归属调遣至首次实体交接验收，包括可归属的作业尝试与收尾。记录实际日期与时段。 |
| reference_flow_link | `accepted_motor_installation` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 现有固定式泵用客户自备电动机的实体安装服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 实体安装范围及收费凭证, 场所地域与非危险环境, 泵的资产标识及既备接口, 电动机型号及序列号或稳定资产标签, 客户所有权及现场保管, 工单及每次尝试标识, 安装状态和所需的附属现场检查记录, 首次验收日期及授权接收方, 结案批组, 分配及残余物去向覆盖情况 |

计数单位标记 `item` 对应原生计数单位 Item(s)。重复到场、检查、返工或重复交接记录均不增加服务数量。在数据集元数据或关联的可审计台账中记录限定信息。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| count_accepted_motor_installation | 参考流 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 核对授权工单、泵资产及暂存与交接时的电动机身份。每项合格作业只计一次首次实体交接验收。记录取消和失败的尝试，其不产生额外产出。 |
| reconcile_attributable_electricity | 出行充电与现场服务电力 | 能量 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 保留记录的 kWh、电源、计量表及时间区间。剔除重复部分及非本作业负荷。用 MJ 表示交换时按 1 kWh = 3.6 MJ 仅换算一次。 |
| reconcile_net_material | 实际安装材料和残余物 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 按材料和去向报告可追溯净质量，称量时扣除皮重。核对领用、安装、再用或退还及残余物移交。若记录电动机质量，将其作为资产元数据。 |
| use_matched_closed_cohort | 清单总量及服务产出 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | item | 所有数量及验收服务计数采用相同的合格结案工单批组。在未结案前单独记录在办作业，仅当验收数大于零时执行归一化。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 单独授权的有偿实体安装作业、一台已交付至现场暂存点的客户自有电动机，以及一台具有既备接口的现有固定式泵。自首次可归属调遣开始记录服务负荷，包括后来未成功的到场。 |
| starting_condition_role | 记录电动机身份、所有权、交付和保管情况，以及客户对接口已备妥和非危险现场的确认。用这些记录确定服务起始状态。 |
| product_classification_scope | 在现有固定式泵上有偿现场实体安装一台客户自备普通电动机，至首次由授权接收方验收实体交接。 |
| recursive_input_rule | 将重复到场和返工作为同一作业下的尝试。单独外包的边界内环节采用可归属的前景活动或经核实且边界相同的供应商数据集，并核对重叠。 |
| upstream_dataset_requirement | 对实际公用投入、可归属出行、搬运或租赁服务、新增安装材料和责任方废物处理各关联一次。客户提供的电动机、运达前运输、既有场地和泵及边界外工作均归入各自系统。 |
| disclosure | 声明起始状态、所有权和保管、范围及收费证据、作业与首次验收、供应商覆盖、批组及全部分配决定、材料和废物去向，以及缺失或排除的活动。 |

### 边界规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| confirm_ready_scope_and_title | 适用条件及保管 | 要求授权安装工单或约定的可识别子工单和相关收费凭证。核实客户继续持有所有权、实体开工前交付到场、泵接口已备妥及现场属于非危险环境。合并付款本身无法证明较窄的范围或费用。计数前核清资产替换及实际纳入的作业。 | unsd-cpc3-motor-2025, deer-run-paid-irrigation-2024, abb-motor-installation-2018 |
| preserve_first_physical_handoff | 现场范围与终点 | 核算可归属的现场搬运、实体装配及仅为首次验收所需且有记录的附属现场核验。工单日志和签署或电子授权交接记录应对应同一台电动机和同一台泵。计入交接后可归属的返程和废物处理。 | abb-motor-installation-2018, gibbons-witham-handback-2026, ghgp-product-standard-2011 |
| separate_adjacent_operations | 共用工单与场地 | 分开记录原设备拆除、维修、设备供应、建筑施工、新电路、控制系统作业、独立测试或调试和正常泵运行。以单独的计量时段或有依据的增量估算归属交接前用电。暂停采用覆盖范围未核清的共用总量。 | deer-run-paid-irrigation-2024, gibbons-witham-handback-2026, ghgp-product-standard-2011 |
| trace_material_routing | 所有权与废物 | 将客户电动机作为保管转移记录并核实验收时仍由客户所有。分别按来源和去向记录新增材料与包装。纳入作业实际产生或负责处理的包装及耗材废物，且对有记录的运输与处理各关联一次。留用或可复用包装及临时搬运器具按保管或退还记录，直至有证据证明转为废物移交。 | ghgp-product-standard-2011 |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| motor_mobilization | 安装出行与调遣 | conditional | 工单存在可归属的人员、工具或搬运出行、返程或重复到场。 | 区分自有车辆燃料或充电与外购运输，并核对运输覆盖范围。 | 每参考流可归属的出行资源 |
| motor_installation | 现场电动机搬运、装配与验收 | required | 经授权的既备接口作业进入结案批组。 | 记录服务资源并确定验收产出。 | `accepted_motor_installation` |
| motor_closeout | 安装收尾与残余物移交 | conditional | 作业产生需要安排去向或退还的材料。 | 核对数量并记录废物保管和去向。 | 每参考流可归属的残余物 |

### 过程：安装出行与调遣（`motor_mobilization`）

#### 输入

##### 产品流

###### 车用汽油（`road_gasoline`）

安装方运营的汽油厢式车或服务车辆执行可归属的出行路段。

- 选定流：车用汽油
- 流属性/单位：体积 / L
- 数量规则：按车辆和路段归属实际油耗的记录升数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`, `ipcc-mobile-combustion-2006`

###### 道路车用柴油（`road_diesel`）

安装方运营的柴油厢式车或服务车辆执行可归属的出行路段。

- 选定流：道路车用柴油
- 流属性/单位：体积 / L
- 数量规则：按车辆和路段归属实际油耗的记录升数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`, `ipcc-mobile-combustion-2006`

###### 电动服务车充电点的电网电力（`road_charge`）

安装方运营的电动车使用电网充电执行可归属的服务路段。

- 选定流：电动服务车充电点的电网电力
- 流属性/单位：能量 / MJ
- 数量规则：将实测充电量归属至路段，并按有记录的单一计量边界处理充电损耗。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 外购厢式服务车道路运输（`purchased_van_trip`）

具有经核实的单位车辆行驶距离运输清单的外购厢式车路段。以供应商记录明确已覆盖的燃料和直接排放。

- 选定流：外购厢式服务车道路运输
- 流属性/单位：长度 / km
- 数量规则：按路段归属有凭证的车辆行驶距离。若外购服务数据集采用其他基准，应使用该基准的实测投入并披露对应关系。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 基本流

###### 道路出行排入空气的化石二氧化碳（`road_co2`）

已关联清单未覆盖燃烧时，可归属道路路段燃烧化石燃料产生的直接排放。

- 选定流：道路出行排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：使用活动单位和化石比例有记录且匹配的二氧化碳因子。保留车辆和燃料基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 道路出行排入空气的甲烷（`road_ch4`）

关联数据集尚未覆盖的可归属道路燃烧直接甲烷排放。

- 选定流：道路出行排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：按车辆和燃料选用甲烷因子并匹配其要求的活动基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 道路出行排入空气的氧化亚氮（`road_n2o`）

关联数据集尚未覆盖的可归属道路燃烧直接氧化亚氮排放。

- 选定流：道路出行排入空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：按车辆和燃料选用氧化亚氮因子并匹配其要求的活动基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

### 过程：现场电动机搬运、装配与验收（`motor_installation`）

#### 输入

##### 产品流

###### 现场电动搬运及装配用电网电力（`site_handling_grid`）

单独可归属的现场搬运或实体装配电网负荷。

- 选定流：现场电动搬运及装配用电网电力
- 流属性/单位：能量 / MJ
- 数量规则：采用独立计量时段或有证据的增量份额，并与验收检查用电核对共用计量边界。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 实体安装附属验收检查用电网电力（`site_check_grid`）

有记录且专用于实体交接附属现场检查的场地电网用电。

- 选定流：实体安装附属验收检查用电网电力
- 流属性/单位：能量 / MJ
- 数量规则：仅采用记录的交接前时段中独立可归属的检查用电。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`abb-motor-installation-2018`, `ghgp-product-standard-2011`

###### 现场移动式搬运设备用柴油（`site_lift_diesel`）

作业燃料有证据且与外购租赁清单分开的自有或租用移动式搬运设备。

- 选定流：现场移动式搬运设备用柴油
- 流属性/单位：体积 / L
- 数量规则：使用可归属本作业的实际消耗量，并与道路车用柴油及供应商已计入的燃料区分。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`, `ghgp-product-standard-2011`

###### 外购移动式物料升降设备租赁服务（`site_lift_service`）

工单使用租赁移动式升降设备，且已有凭证明确租赁所含设备、能源及操作人员范围。

- 选定流：外购移动式物料升降设备租赁服务
- 流属性/单位：时间 / h
- 数量规则：为匹配的租赁数据集归属有记录的使用时长，并确保供应商已含负荷只核算一次。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`gibbons-witham-handback-2026`, `ghgp-product-standard-2011`

###### 钢制安装螺栓（`site_steel_bolt`）

服务为本作业提供或消耗了新钢制安装螺栓。

- 选定流：钢制安装螺栓
- 流属性/单位：质量 / kg
- 数量规则：采用扣除退还后的净领用量，包括返工所耗螺栓。分别核对已安装及报废件。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 钢制安装垫片（`site_steel_shim`）

在有记录的实体装配范围内耗用了新钢制安装垫片。

- 选定流：钢制安装垫片
- 流属性/单位：质量 / kg
- 数量规则：采用可归属的净领用质量并记录安装、退还及弃置份额。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

#### 输出

##### 产品流

###### 现有固定式泵用客户自备电动机的实体安装服务（`accepted_motor_installation`）

经授权的首次实体验收与合格工单对应同一台电动机和同一台泵。

- 选定流：现有固定式泵用客户自备电动机的实体安装服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`abb-motor-installation-2018`, `gibbons-witham-handback-2026`

##### 基本流

###### 移动式搬运设备排入空气的化石二氧化碳（`site_co2`）

可归属作业且单独记录的现场移动设备化石柴油燃烧。

- 选定流：移动式搬运设备排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：对未覆盖的直接二氧化碳采用与燃料基准匹配的非道路因子。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 移动式搬运设备排入空气的甲烷（`site_ch4`）

关联数据集中尚未覆盖且单独归属的现场移动设备燃烧直接甲烷排放。

- 选定流：移动式搬运设备排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：采用适用的非道路甲烷因子及其匹配的活动基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

###### 移动式搬运设备排入空气的氧化亚氮（`site_n2o`）

关联数据集中尚未覆盖且单独归属的现场移动设备燃烧直接氧化亚氮排放。

- 选定流：移动式搬运设备排入空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：采用适用的非道路氧化亚氮因子及其匹配的活动基准。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ipcc-mobile-combustion-2006`

### 过程：安装收尾与残余物移交（`motor_closeout`）

#### 输出

##### 废物流

###### 废瓦楞纸板包装（`waste_corrugated`）

在服务边界内弃置，且有保管和移交记录的瓦楞纸板包装。

- 选定流：废瓦楞纸板包装
- 流属性/单位：质量 / kg
- 数量规则：采用接收方确认的净移交质量及实际接收去向。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 废低密度聚乙烯包装薄膜（`waste_ldpe`）

材料经确认且去向有记录的废低密度聚乙烯薄膜。

- 选定流：废低密度聚乙烯包装薄膜
- 流属性/单位：质量 / kg
- 数量规则：仅记录此材料的净质量及接收去向。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 废钢制安装螺栓（`waste_steel_bolt`）

新领用的钢制螺栓在装配或返工中报废。既有设备拆除仍在边界之外。

- 选定流：废钢制安装螺栓
- 流属性/单位：质量 / kg
- 数量规则：采用已核对的净移交质量及有记录的废物去向。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

###### 废钢制安装垫片（`waste_steel_shim`）

新领用的钢制安装垫片因该服务而报废。

- 选定流：废钢制安装垫片
- 流属性/单位：质量 / kg
- 数量规则：采用已核对的净移交质量及有记录的废物去向。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghgp-product-standard-2011`

### 其他交换覆盖

仅在各卡片的条件确实发生时纳入对应交换。若本边界内有其他实际投入、残余材料、能源载体或排放，应按具体物理对象增列各行。使用原生产品流、废物流和基本流身份前，核实适用的供应系统、单位及接收介质。在保管记录中保留供应商范围、实际电动机、可复用搬运器具和完整退还的包装。公开作业证据无法支持为这些交换量提供通用数值范围。

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| trace_and_subdivide | 共用场地或合并作业 | 优先采用作业直接读数和交易数量，细分各项作业时段、计量区间和出行路段。仍有共用量时，采用实测因果驱动量，例如用可归属的升降设备使用时长分配其共用负荷，或对于空间上可区分的路段按车辆行驶距离归属。仍需分配的共用路段按有凭证的服务份额分配，其他服务工单也纳入该路段驱动量总值。驱动量须能代表资源使用，分配和排除份额应与原始总量核对并记录不确定性。未能确定的负荷份额留待复核。合并价格仅作为付款证据。 | deer-run-paid-irrigation-2024, ghgp-product-standard-2011 |
| retain_failed_work | 返工及结案批组 | 保留合格结案工单可归属的尝试到场、材料报废及返工，包括所定义批组内已取消或未验收的合格工单已经实施的工作。明确未验收的工单产出为零。未结案工单及其负荷单列，待可配对的批组结案后计入。记录原因、未用退还和丢失或弃置数量。 | ghgp-product-standard-2011 |
| avoid_duplicate_transport_and_energy | 供应商和自有活动 | 每个路段只建模一次。若外购运输经核实已涵盖尾气，采用该服务且同一直接排放及燃料不再列入前景。单独对自有燃烧建模时，计入仅含供应阶段的燃料和未覆盖排放。租用升降设备时保留有记录的设备、能源与操作人员出行的范围划分，仅补计缺失项。核对场地、充电和便携设备用能，确保同一份燃料或电量只计入一次。 | ipcc-mobile-combustion-2006, ghgp-product-standard-2011 |
| preserve_single_service_output | 服务、业主资产与废物 | 实体安装是唯一参考服务。安装后的电动机仍为客户资产，退还的物品仍属保管转移。按实际移交和处理记录产生的废物，并单独披露采用的回收处理约定。仅凭收集包装或废料不能主张共产品或避免生产抵扣。 | ghgp-product-standard-2011 |

## 8. 前景数据采集、计算与质量规则

以下台账规定应收集的现场证据。正式关联交换行的采集协议前须核实其原生交换身份。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_motor_gate | motor_installation | 服务身份及计数 | 工单、账单和验收记录 | 作业与尝试标识、单独范围与收费条款、付款证据、电动机标识、业主所有权和交付、泵资产、既备接口、非危险环境、安装状态、所需现场检查结果、授权签署及日期 | 将采购及收费记录与资产保管、调遣历史及验收核对。标记重复、替换、拒收及未解决事项。 | item | 每项作业及每次尝试 | 首次调遣至验收、取消或结案 | 声明的客户场地及指定泵资产 | 每项合格作业仅计一次首次验收交接 | 匹配的范围、费用、所有权、同一资产准备情况及注明日期的授权验收 |
| cp_travel_log | motor_mobilization | 安装方及供应商出行 | 行程、燃料、充电及供应商记录 | 行程和路段标识、服务工单及其他服务对象、车辆与承运方、燃料或电力、消耗量、距离及基准、起点与终点、已含项目、因子及活动单位 | 将行程日志、燃料或充电读数及承运方活动对应到实际工单路段。核对去程、返程及重复出行和供应商覆盖范围。 | 适用时使用 km、L、kWh | 每次可归属行程及路段 | 可归属调遣至返程及收尾 | 服务该工单的声明路段 | 分别汇总各可归属量并除以验收数 | 调遣记录、里程表或路线记录、能源或燃料凭证、供应商边界 |
| cp_site_energy | motor_installation | 搬运、装配和交接检查用能 | 计量表、工序日志及设备或租赁记录 | 表号与边界、工序时段、kWh、适用时的燃料用量、运行或租用小时数、设备及供应类型、其他负荷、供应商已含范围 | 将时段读数与现场工作和验收日志匹配。仅在无法单独计量时采用有来源支持的增量估算。核查租赁范围内电力或燃料的重叠。 | 适用时使用 kWh、L、h | 每个工作时段及每次设备使用 | 首次可归属的现场工作至实体交接及收尾 | 泵的既备安装位置及可归属的设备或计量范围 | 将无重叠的可归属量分别汇总并除以验收数 | 读数、时段日志、增量理由和不确定性、设备记录及租赁文件 |
| cp_material_issue | motor_installation | 安装材料及留用物品 | 材料领用和库存台账 | 工单标识、材料身份及来源、净质量、安装部分、返工、退还及弃置量 | 将领用与退还记录同工单匹配，按实物平衡核对实际数量。采用实测净质量，或以可追溯件数乘经核实的单件质量。 | kg | 每次领用、退还和返工 | 可归属工单期间 | 作业区域及库存位置 | 按材料汇总净领用量并分别除以验收数 | 可追溯称量或单件质量、领料和退还平衡 |
| cp_residual_fate | motor_closeout | 包装与耗材残余物 | 收尾及移交台账 | 工单标识、材料、业主、实测时的毛重及皮重、带回库存、退还与弃置部分、接收方、去向和处理方式 | 核对初始保管、实际移交与最终去向。记录未用退还、再用和废物，并关联责任方处理路径。 | kg | 每次移交及结案 | 拆包至可归属的废物移交或有记录的交接 | 工地、保管点和接收方 | 按材料和去向汇总可归属废物净量并分别除以验收数 | 称重单或实测材料基准、注明日期的移交及接收方或保管退还确认 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| normalize_completed_jobs | 所有清单行 | 同一已定义合格结案批组的各项可归属交换总和，分别除以该批组首次验收安装正计数。可归属尝试与返工不另计产出。 | cp_motor_gate, cp_travel_log, cp_site_energy, cp_material_issue, cp_residual_fate | 每参考流交换量 | ghgp-product-standard-2011 |
| convert_net_electricity | road_charge, site_handling_grid, site_check_grid | 将各项独立可归属的 kWh 乘以 3.6，换算为 MJ。只换算一次并保留原单位。 | cp_travel_log, cp_site_energy | 用于归一化的可归属电能，单位 MJ | ghgp-product-standard-2011 |
| calculate_uncovered_combustion | road_co2, road_ch4, road_n2o, site_co2, site_ch4, site_n2o | 对每个道路路段或现场移动源，将可归属活动量与每种未覆盖污染物的匹配因子相乘。保留因子的燃料、车型或设备类别、地域、日期、运行范围和单位。按需要采用有凭证的燃料性质换算活动量。区分道路与非道路，随后归一化各质量。对于实质存在的其他相关直接污染物，另列具体行。记录经核实的关联覆盖范围，披露尚未解决的排放或上游燃料供应。 | cp_travel_log, cp_site_energy, 匹配的因子单位及来源 | 按物种及源分别记录的尚未覆盖排放，单位为每参考流 kg | ipcc-mobile-combustion-2006, ghgp-product-standard-2011 |
| reconcile_material_transfer | 材料及废物行 | 按材料核对领用量与已安装、退还及废弃量，并单独记录库存变化。废物称量采用毛重减皮重。包装的保管及去向须与服务消耗量分开核对。移交与处理各关联一次。 | cp_material_issue, cp_residual_fate | 按材料和去向记录可追溯的可归属净质量 | ghgp-product-standard-2011 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_trace | 参考产品 | 确认可分离的有偿约定范围、客户持续保有所有权、唯一序列号或资产标签、现有泵的既备接口、非危险地点，以及同一工单同一电动机的首次签署或电子授权实体交接验收。 | 工单和收费凭证、交付或保管记录、已验收交接和检查证据 |
| dq_cohort_balance | 所有交换及分母 | 始终使用相同的日期、场地、工单总体和分配基准。将重复作业及无验收的合格结案尝试关联至匹配台账，未结案作业单列。 | 结案工单登记、作业尝试记录及验收正计数核对 |
| dq_energy_and_travel | 可归属的出行及能源 | 保留原始测量与计量边界。区分道路用能、现场燃料与外购覆盖。记录估算及不确定性，原始证据无法确定的量标记为未解决。 | 读数和行程日志、供应商边界记录、因子凭证和分配核对 |
| dq_custody_and_fate | 业主资产、新增材料及残余物 | 分别记录保管、采购、服务消耗、退还材料及废物。废物须核实接收方、材料身份和处理方式，否则保留为去向未明。 | 领用与保管记录、称重和移交单据、去向记录 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_eligibility_gate | 服务适用性与验收 | 审核证据台账以判断适用性。若缺少可分离的有偿实体范围、客户所有权、已交付的普通电动机、有既备接口的非危险场所现有泵，或该泵同一台电动机的首次授权验收，则退回记录为超出范围或待核实。仅凭维修发票、合并付款、未签署检查单或运行日志不能证明适用。 | unsd-cpc3-motor-2025, deer-run-paid-irrigation-2024, abb-motor-installation-2018, gibbons-witham-handback-2026 |
| validate_reference_and_cohort | 分母与覆盖工单 | 核实验收安装为唯一参考产品，数量为 1 item。确认验收事件唯一、去除重复记录且验收数为正数。将所有申报交换和可归属的失败或取消作业与同一结案批组核对。 | ghgp-product-standard-2011 |
| validate_transport_combustion_coverage | 出行资源、升降设备与直接排放 | 对各实际道路与现场燃烧源分别核对燃料与服务覆盖、适用的直接化石二氧化碳、甲烷、氧化亚氮，以及清单预定边界内的其他相关排放。确认因子身份和单位相容，且与关联的运输或升降设备数据集无重复核算。明确报告缺失污染物或上游覆盖，存在实质缺口时数据集不得标记为完整。 | ipcc-mobile-combustion-2006, ghgp-product-standard-2011 |
| validate_energy_and_material_fate | 现场用能、材料与废物 | 确认现场计量边界和检查时段在实体交接时结束，可归属的收尾负荷单独记录。核对购入能源、已安装投入、留存或退还的业主财产，以及具体废物移交，避免重复核算。交换身份或保管证据缺失或未解决时报告为不完整。区分有证据证明未发生与缺少测量，明确显示不完整的交换。 | ghgp-product-standard-2011 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 一项已验收的现有固定式泵用自备电动机实体安装服务的前景单元过程。 |
| downstream_use | 在接口匹配且有记录的泵资产或设施研究中，作为单独的服务贡献使用。 |
| allowed_use | 对既备场地有凭证的可单独识别有偿实体装配开展追溯建模，并在边界、地域、出行、批组和分配相符时比较服务。 |
| excluded_use | 资产制造、电动机规格或选型、维修、接线、施工、系统安装、独立供应的调试、正常运行、规范符合性或运行性能保证。 |
| required_metadata | 原 PCR 身份、作业及资产限定信息、责任机构、场地与日期、结案与交接、有代表性的活动与排除项、原生身份状态、模型边界和数据集版本。 |
| required_quality_disclosure | 验收数及所覆盖的尝试工单、活动来源和方法、出行及现场覆盖、供应商及因子覆盖、基准和敏感性、废物和剩余物保管、未解决字段及数据缺口。 |
| update_trigger | 业主供货及范围约定、泵接口、出行方式、来源、设备使用、采集期、废物责任或验收节点变化时，重新评估适用性或重建前景数据。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-motor-2025 | official_guidance | [联合国统计司《产品总分类 3.0 版解释性说明》，2025 年 6 月 30 日，第 473 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 证明电动机安装正式纳入较宽的子类。 |
| deer-run-paid-irrigation-2024 | dataset | [Deer Run 社区发展区 2024 年 1 月 24 日公开账目资料，PDF 第 80 页和第 112 页](https://deerruncdd.com/wp-content/uploads/2024/01/deer-run-01.24.24-agenda-package.pdf) | 发票 7166995 原件列明客户自备电动机安装，并有支票 001928 记录。仅证明该活动在已付费的合并项目中发生。 |
| abb-motor-installation-2018 | handbook | [ABB 电动机和发电机安装与调试服务，9AKK106352 修订版 A，2018 年](https://library.e.abb.com/public/cef00ca553d84e0b9f5fed92f1055b4e/9AKK106352_SN_Installation%20and%20commissioning%20for%20motors%20and%20generators_RevA_EN_lowres.pdf) | 说明专门技术服务及其完工记录实践。 |
| gibbons-witham-handback-2026 | literature | [Gibbons Engineering Group 的实际响应案例，2026 年 8 月 6 日](https://gibbonsgroup.co.uk/case-studies/reactive-and-fast-response-by-gibbons/) | 记录范围更广且由供应商供货的维修调试工单中，实际发生的电动机装配与设备交接。 |
| ipcc-mobile-combustion-2006 | official_guidance | [《2006 年 IPCC 指南》，第 2 卷第 3 章《移动燃烧》，第 3.2 和 3.3 节](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | 指导直接燃烧范围、道路与移动非道路因子的区分，以及因子和活动单位的匹配。本方法不指定固定因子。 |
| ghgp-product-standard-2011 | standard | [《温室气体核算体系产品生命周期核算与报告标准》，第 7 至 10 章](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 核算边界、原始活动数据、共用资源分配、处理建模和不确定性披露。 |
