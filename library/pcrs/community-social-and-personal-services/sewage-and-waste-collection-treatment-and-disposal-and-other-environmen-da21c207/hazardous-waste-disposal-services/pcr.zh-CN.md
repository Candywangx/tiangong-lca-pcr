---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-disposal-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 含固结石棉建筑废物永久处置服务

## 1. 范围与适用性

本 PCR 用于回顾性核算单独委托的有偿最终处置服务。来料仅限一个经事先表征、交接前已处于封闭状态且经验证符合接收条件的含固结石棉危险建筑废物等级。处置运营方须有书面接管记录。同一验收份额首次在获授权的危险废物填埋单元完成永久置放并形成记录时，服务完成。依据实际合同记录废物所有权由谁保留或取得，并与实际保管责任分开。服务计为产品输出，客户已有废物计为废物流输入。

冻结版 CPC 3.0《解释说明》第 515 页涵盖在满足适用法定标准的设施中提供的危险废物处置服务，包括经批准的封闭处置设施和填埋场。本 PCR 限定为一个废物等级和一种永久置放路线。范围排除上游危险废物处理（94321），单独的准备、贮存或转运（94311），独立收集和运输，拆除或建筑物修复（94430），非危险废物处置（视情况适用 94331 或 94332），以及其他等级和处置路线。订单、费用、称重单或临时保管均须有实际永久置放证据才能确认服务完成。仅记录具有证据的活动和环境交换量。（`unsd-cpc3-notes-2025`）

兰开夏郡议会于 2026 年 3 月 9 日批准授予石棉废物接收与处置合同。3 月 23 日的合同详情列明 SUEZ 为单一框架供应商，采购范围包括接收、称重和处置。Whitemoss 是独立的监管案例。英格兰环境署 2016 年的许可变更 EPR/DP3639LM/V005 及后续合并许可 EPR/DP3034YR/V004 均在表 S2.1 中列明含石棉建筑材料（17 06 05*）可按危险废物填埋路线处置。环境署公开登记将 EPR/DP3034YR 标记为有效。上述记录分别证明采购事项和许可事项。数据集须具备实际批次的合同等级、有偿服务、置放当日单元授权、保管交接和永久置放证据。（`lancashire-disposal-decision-2026`、`lancashire-disposal-contract-2026`、`ea-whitemoss-variation-2016`、`ea-whitemoss-consolidation-2019`、`ea-whitemoss-register`、`ea-landfill-waste-acceptance`）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-disposal-services |
| classification_refs | CPC 3.0 94322，范围较窄 |
| covered_products | 在获授权的危险废物填埋单元，对一个经事先表征且已处于封闭状态的含固结石棉危险建筑废物等级提供有偿永久处置 |
| excluded_products | 拆除、建筑物修复、独立收集和运输、单独贮存和转运、废物转化处理、非危险废物处置、其他废物等级，以及缺少置放证明的接收 |
| representative_product | 已核对且符合条件的含固结石棉危险建筑废物份额的已完成永久处置服务 |
| production_route | 自处置场接收并接管，至首次有记录的永久置放，并核算可归属的已观察环境活动 |
| market_state | 已完成与验收和永久置放份额相匹配的合同有偿服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在所申报的获授权单元内完成一个符合条件的含固结石棉危险建筑废物等级的永久处置服务 |
| How much | 1 kg 已验收废物的到场净质量，来自已核实首次永久置放的份额 |
| How well | 同一份额关联废物表征、有偿订单、获授权的接管、计量及签署的永久置放记录 |
| How long or cycle | 自处置场验收接管至首次永久置放，并披露置放报告窗口及单列的已观察封场和后期管护期间 |
| reference_flow_link | `permanent_disposal_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 含固结石棉建筑废物永久处置服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 合同服务范围与付费凭证; 运营方; 场址; 司法辖区和处置单元; 授权编号和有效日期; 事先表征的废物等级和到场封闭状态; 保管和所有权条款; 报告窗口和观察时限; 已签署的置放关联; 配对净质量和皮重口径; 封场和后期管护覆盖; 残余物去向和排放观测覆盖 |

在数据集元数据、过程说明、参考流描述或等效前景证据中声明上述限定信息。参考流的千克数按到场含水状态下整个合格废物等级的净质量计算，与其中石棉含量无关。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | 参考服务和合格废物份额 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 使用同一装载批次和设备配置的经校准配对称重记录，或采用可追溯的等效净质量记录。车辆、可重复使用运输装置的皮重及有单独质量证据的一次性封闭载体各仅扣除一次。保留到场含水状态。部分验收或置放采用有证据的实测份额。保留原单位，记录为公吨时按 1 t = 1,000 kg 换算。 |
| `mass_alignment` | 验收接管、置放和其他去向 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 以稳定的份额标识匹配验收和置放，并在各保管状态沿用验收的质量基准。保留已扣除皮重的证据。若拆分、计量缺口或皮重歧义无法由证据解决，将受影响的份额排除在服务分母之外并披露待核实数量。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一个经事先表征的含固结石棉危险建筑废物等级以已封闭状态到场，具备可识别的处置订单及保管记录。 |
| starting_condition_role | 纳入运营方为最终处置进行的场内书面接管及可归属的场内验收、称重和置放活动。首次永久置放确认服务输出。单独委托的上游工作在边界之外。 |
| product_classification_scope | 在获授权的危险废物填埋单元内，对同一合格等级的已验收且永久置放份额提供有偿最终处置。 |
| recursive_input_rule | 暂存、记录修订和场内转移须保留原份额标识及关联的拆分或更正记录。重复事件不增加服务量。独立的场外转运或处置采用单独的数据集。 |
| upstream_dataset_requirement | 按有证据的用量链接相容供应数据和可归属的资产负担。明确既有废物的来源和上游负担归属约定。研究边界纳入残余物运输或接收方处理时，可归属负担各计一次。 |
| disclosure | 披露场址、单元、废物等级、授权日期、保管和所有权、关联事件与期间、计量基准和排除项，以及控制记录、实际去向、封场、后期管护和排放的观察覆盖。 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_service_gate` | 已完成服务 | 要求有偿处置订单、验收接管、既有等级及封闭状态凭证，并确认实际等级、场址和单元在当时获授权。以签署或可认证的首次永久置放记录确认服务完成。场址控制记录提供建模所用的观察证据。 | `unsd-cpc3-notes-2025`, `lancashire-disposal-contract-2026`, `ea-whitemoss-consolidation-2019`, `ea-landfill-waste-acceptance` |
| `exception_fates` | 暂存、拒收和改道份额 | 单独登记接管前拒收。按同一净质量基准核对已接收份额的置放、暂存、退回和移交状态。每项重复活动按实际事件登记一次。将有证据的重复活动归于随后置放的相应份额，另行披露无关或归属未定的活动。 | `ea-landfill-waste-acceptance`, `eu-pef-2021` |
| `observed_horizon` | 置放、封场和后期管护 | 纳入可归属且有实测证据的置放批次前景活动。分别按实际观察期间列示封场和后期管护，并纳入已验证可归属的交换。披露观测和归属缺口以及实测总量之外的未来负担。 | `ea-landfill-aftercare`, `eu-pef-2021` |
| `residual_and_release` | 留存、残余物移交及排放 | 分别报告已置放废物留存、移交有明确接收方的实际残余物、场内转移和直接排放。残余物运输和处理的关联负担各计一次。基本流须具备实测排放物质、受纳环境、期间和可归属的数量。许可、监测观察、未检出和无记录均不提供默认排放因子或默认零值。 | `ea-whitemoss-consolidation-2019`, `ea-landfill-aftercare` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `permanent_disposal` | 获授权永久处置及已观察后续活动 | required | 一个经验证的单元和一个合格等级，并有匹配的有偿服务及接管、净质量与永久置放凭证 | foreground | `permanent_disposal_service` |

### 过程：获授权永久处置及已观察后续活动（`permanent_disposal`）

#### 输入

##### 产品流

###### 外购电网电力（`disposal_grid_electricity`）

按运行、封场和后期管护期间记录可归属的实测用电量，并将分表与全场台账核对。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：可归属的实测电量除以已完成服务千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-aftercare`, `eu-pef-2021`

###### 处置场内消耗的柴油（`disposal_diesel`）

采用申报柴油牌号的实际领用和核对记录。独立运输燃油在场内总量之外单列。

- 选定流：柴油
- 流属性/单位：体积 / L
- 数量规则：可归属的柴油耗用升数除以已完成服务千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-aftercare`, `eu-pef-2021`

##### 废物流

###### 验收接管的合格废物（`accepted_bound_asbestos_waste`）

记录实际进入已核对边界并由运营方接管的合格废物。按份额追溯后续暂存或移交的废物。单独记录一次性封闭载体的质量和实际去向，相关质量在废物净质量之外。

- 选定流：含固结石棉危险建筑废物
- 流属性/单位：质量 / kg
- 数量规则：纳入保管平衡的可归属合格废物净千克数除以已完成服务千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-waste-acceptance`, `ea-whitemoss-consolidation-2019`

#### 输出

##### 产品流

###### 已完成永久处置服务（`permanent_disposal_service`）

以关联至签署的首次永久置放记录的已验收份额确认唯一服务输出。留存废物进入内部去向台账。

- 选定流：含固结石棉建筑废物永久处置服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`, `lancashire-disposal-contract-2026`, `ea-landfill-waste-acceptance`

##### 废物流

###### 置放前移交的合格废物（`transferred_bound_asbestos_waste`）

已接收份额在置放前离开运营方保管边界时，报告经核实的移交质量和接收方。保留与原始份额的关联，并将其排除出已完成服务质量。

- 选定流：含固结石棉危险建筑废物
- 流属性/单位：质量 / kg
- 数量规则：实际移交给接收方的可归属净千克数除以已完成服务千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-landfill-waste-acceptance`

###### 向接收方移交的未处理渗滤液（`transferred_untreated_leachate`）

场址及接收方记录证实存在未处理填埋渗滤液移交和可归属数量时，按实际证据记录。区分场内收集、场内处理和直接排放。

- 选定流：危险废物填埋场未处理渗滤液
- 流属性/单位：体积 / m3
- 数量规则：接收方确认的可归属立方米数除以已完成服务千克数
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-whitemoss-consolidation-2019`, `ea-landfill-aftercare`

按身份、方向、单位和实际去向逐项补充可归属的交换，包括有实测证据的封场及后期管护投入。对实测排放保留观察期间、证据质量和覆盖范围。所引资料未提供可用于该等级和批次的通用活动量或排放量范围。区分经观测确认不存在、未检出和证据缺失。

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_first` | 前景活动与共享负担 | 根据废物份额、工单、单元和期间证据直接归集，优先划分独立计量或有独立台账的活动。剩余共享量须有针对该交换的实测物理因果驱动量、覆盖全部参与者的匹配驱动总量，以及与记录总量的核对。披露无法归属的份额。 | `eu-pef-2021`, `ea-landfill-aftercare` |
| `no_inferred_credit` | 客户废物、场内留存与归属服务 | 处置收费作为交易证据。废物质量、进场价格、额定容量和全场吨数均不可直接用于分摊。已置放材料计为留存废物。分别报告实际外运废物和另有证据的有用产出。若存在有用产出，先另行审查产出及其负担归属，再判断本 PCR 能否适用于该系统。禁止默认计入避免处置或替代收益。 | `unsd-cpc3-notes-2025`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_eligibility` | `permanent_disposal` | 商业与场址适用证据 | 合同、授权和验收台账 | 订单与发票、各方、所有权和保管条款、等级和表征、到场封闭状态、许可版本、获授权单元、有效期及验收结论 | 将订单和收费凭证与当时有效的授权及实际批次的验收记录关联 | 记录 | 逐订单、批次和许可变更 | 批次验收和置放日期 | 一个申报场址和单元 | 将关联证据追踪至各份额并保留排除记录 | 合同、收费凭证、留存授权文本和签署的保管记录 |
| `cp_cohort_mass` | `permanent_disposal` | 已验收和置放份额 | 称重、保管和置放台账 | 批次、份额和上级份额标识、毛重、皮重和排除的辅助物质量、原单位、秤和检定标识、验收、带日期的签署置放记录和单元、暂存、冲销、拆分、退回、移交和库存 | 按份额关联经校准的配对称重单、保管和签署的置放或其他去向记录。保留毛重至净重的凭证及更正历史。将期初转入并完成置放的份额关联至原接收记录，原始投入只计一次 | kg | 逐份额和事件 | 首次适用接管至批次截止日，含期初和期末库存 | 申报单元及关联保管记录 | 先核对期初库存、接收和去向，再将每个合格置放份额仅汇总一次 | 称重单、校准证据、库存核对及置放签署记录 |
| `cp_site_activity` | `permanent_disposal` | 活动观察和归属 | 计量、领用和活动台账 | 仪表和设备标识、时间、单位、数量、阶段、单元位置、工单、物理驱动量及参与对象、调整记录 | 将计量和库存领用与全场总量核对，依据有日期的工单和单元凭证识别可归属的运行、封场和后期管护数量 | 电力 kWh，柴油 L，其他各项投入的原始单位 | 逐记录期间和凭证 | 匹配的运行期和分别标注日期的已观察封场及后期管护 | 实际单元和相关共享系统 | 各笔只归集一次，保留分阶段小计及未归属余额 | 仪表、领用、工单和驱动量核对记录 |
| `cp_fate` | `permanent_disposal` | 留存、残余物移交及排放 | 去向台账和环境监测记录 | 份额、废物身份、实测量及单位、接收方及收据、阶段、监测对象、环境介质、方法、报告限、期间、实测排放和归属状态 | 分别追溯留存和外运量，核实接收去向并保留实测排放和覆盖证据 | 废物 kg，渗滤液 m3，其他各项观察量的原始单位 | 逐去向事件及观察期间 | 置放及相关已观察后续阶段 | 实际单元、接收方和监测环境介质 | 分列留存、场内转移、外运和基本流，保留未检出和缺失的观察 | 签署记录、接收文件、时间序列和归属证据 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_portion_mass` | 验收废物和参考服务基础 | 毛重或已扣皮重的净值仍包含相关质量时，扣除已记录的皮重及有单独证据的封闭载体质量。使用实测拆分值并保留到场含水状态。 | `cp_cohort_mass` | 每个合格已验收份额可审计的正值净千克数 | `ea-landfill-waste-acceptance` |
| `completed_cohort_mass` | `permanent_disposal_service` | 将期初已接收存量与期内验收接管量之和，同首次置放量、未置放即移交量及期末接收存量核对，标注未解决差额。分母 D 仅汇总申报期间首次有记录永久置放的合格废物正值净千克数，核对修订及拆分记录后每份只计一次。 | `cp_eligibility`, `cp_cohort_mass` | 以 kg 计的 D，附排除和重复检查记录 | `unsd-cpc3-notes-2025`, `ea-landfill-waste-acceptance` |
| `normalize_observed_exchanges` | 参考产出以外的已观察交换 | 确认 D 为正值后，将每项归属于相同单元、批次及相关观察期间的交换量除以 D。分列各阶段小计、原单位、未归属量及不完整期间。 | `cp_cohort_mass`, `cp_site_activity`, `cp_fate` | 每 1 kg 参考流的交换量及申报的观察与归属覆盖 | `eu-pef-2021`, `ea-landfill-aftercare` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `grade_and_route_provenance` | 有偿订单和单元资格 | 证明实际单元获准接收这一经表征的等级，并将有偿订单、合同角色及接管与置放窗口核对。 | 合同、发票、有效授权及签署的接管和置放记录 |
| `closed_custody_balance` | 接收、库存和服务 | 核对份额、日期顺序、场址、单元和实测净质量。子份额须与其上级份额相符，差额须有已记录的计量不确定性或已解决的更正记录作支持。保留已替代记录、暂缓计入份额及期初和期末库存。 | 经校准称重记录、关联接管及置放记录、库存及去向核对 |
| `coverage_and_attribution` | 环境观察量 | 证明交换身份、数量、时间、实际去向和物理归属，单列运行、封场和后期管护清单。区分未知与未检出，并核对共享余额。 | 接收记录、观察记录、仪表及工单凭证、期间及不确定性记录 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | 适用性 | 废物等级与单元授权证据冲突，或者缺少有偿处置、运营方接管或永久置放证据时，拒绝该数据集用于本范围。公开授标与许可提供解读实际记录的背景。 | `unsd-cpc3-notes-2025`, `lancashire-disposal-contract-2026`, `ea-landfill-waste-acceptance` |
| `validate_reference_mass` | 参考流和分母 | 要求唯一服务产品输出为申报净质量基准的 1 kg 且 D 为正值。按日期重建份额关联，对计入份额中的重复计数、未经核实的皮重或未解决质量差额作不通过处理。检查未置放、已移交或拒收份额均未增加服务质量。 | `unsd-cpc3-notes-2025`, `ea-landfill-waste-acceptance` |
| `validate_inventory_scope` | 分配、残余物、排放和后期管护 | 检查运行、封场和后期管护记录无重叠，核对共享量归属。追溯实际接收方，并将外运量与实测直接排放分离。重要阶段或去向缺失，或者重要负担未归属时，覆盖不完整。进行机器关联使用之前，确认原生单一流身份和单位。 | `ea-landfill-aftercare`, `ea-whitemoss-consolidation-2019`, `eu-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | 指定场址和期间内一个合格且经表征的含固结石棉危险建筑废物等级的生命周期末端处置服务 |
| allowed_use | 依据有记录的保管、授权、置放和清单范围，将相容的研究废物千克数链接到合格有偿服务 |
| excluded_use | 法规合规或职业评估、其他等级或路线、全国平均、全部未来负担、默认排放、上游收集或修复，以及使用公开案例为具体废物批次出具证明 |
| required_metadata | 实际等级、场址、运营方、单元、司法辖区、带日期的授权、保管与所有权、订单及付费、置放证据、计量、匹配分母及发生变更或失效的授权 |
| required_quality_disclosure | 分阶段的观察期间、未归属数量和排除份额、皮重及不确定性、实际残余物去向、实测排放覆盖、未计入的未来负担及未确认的流身份 |
| update_trigger | 等级、许可、单元、保管范围、计量、归属、接收路线或阶段覆盖发生变化，或者取得新的封场、后期管护或交换证据 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司《产品总分类 3.0 解释说明》，2025 年 6 月 30 日，第 514–517 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515) | 获授权的危险废物处置分类边界及相邻服务区分 |
| lancashire-disposal-decision-2026 | dataset | [兰开夏郡议会第 29582 号决定，2026 年 3 月 9 日](https://council.lancashire.gov.uk/ieDecisionDetails.aspx?ID=29582) | 批准授予石棉废物接收及处置服务合同 |
| lancashire-disposal-contract-2026 | dataset | [兰开夏郡议会 Find a Tender 合同发布记录 026051-2026，2026 年 3 月 23 日](https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/026051-2026) | 已公布的供应商及单独委托的有偿接收、称重和处置服务 |
| ea-whitemoss-variation-2016 | standard | [英格兰环境署 Whitemoss 许可变更 EPR/DP3639LM/V005，表 S2.1](https://assets.publishing.service.gov.uk/media/5a80f3dded915d74e33fd54c/Variation_Notice.pdf) | 危险废物填埋的历史等级授权实例 |
| ea-whitemoss-consolidation-2019 | standard | [英格兰环境署 Whitemoss 合并许可 EPR/DP3034YR/V004，许可状态记录及表 S2.1](https://docs.planning.org.uk/20210108/27/QL0KCABC0CT00/y8n4kdudbulr31d3.pdf) | 后续许可沿革、合格废物类别及场址活动和残余物去向区分 |
| ea-whitemoss-register | dataset | [英格兰环境署 Whitemoss 许可 EPR/DP3034YR 公开登记](https://environment.data.gov.uk/public-register/industrial-installations/registration/EPR-DP3034YR) | 许可证有效状态、登记持有人和场址 |
| ea-landfill-waste-acceptance | official_guidance | [英格兰环境署《填埋场运营方：接收正确类别的废物》](https://www.gov.uk/guidance/landfill-operators-environmental-permits/accept-the-right-waste) | 以实际等级授权、验收及有记录的置放位置作为建模证据 |
| ea-landfill-aftercare | official_guidance | [英格兰环境署《填埋和恢复性堆存：后期管护及许可交回》](https://www.gov.uk/government/publications/landfill-epr-502-and-other-permanent-deposits-of-waste-how-to-surrender-your-environmental-permit/landfill-and-deposit-for-recovery-aftercare-and-permit-surrender) | 已观察封场及后期管护边界、监测证据和期间披露 |
| eu-pef-2021 | official_guidance | [欧盟委员会建议 2021/2279，附件 I 第 4.5 节](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | 共享用量的过程细分及基于实测的物理关系 |
