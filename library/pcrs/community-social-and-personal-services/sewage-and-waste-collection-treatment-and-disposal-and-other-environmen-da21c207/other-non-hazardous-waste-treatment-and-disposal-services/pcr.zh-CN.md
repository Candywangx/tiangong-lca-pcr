---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-treatment-and-disposal-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 源头分类园林绿废委托好氧堆肥处理服务

## 1. 范围与适用性

本规则适用于持证设施提供的可单独识别的有偿服务。设施接收在源头分类的普通非危险园林植物废物，完成好氧堆肥处理，并记录处理物首次获接收的去向。合格来料包括上述来源的剪草、落叶、绿篱修剪物和树木修剪枝。用合同、发票或进场收费记录及交接凭证确定合格来源、纯植物废物流、场址、许可工艺和服务范围。核验设施在相应期间和活动适用的许可证。本规则用于已证实完工处理的事后环境核算。

排除收集与进场运输、独立中转、单独分选或堆放、园林现场养护、家庭堆肥、厌氧消化、混合残余废物生物处理、焚烧、主要去向为填埋的处置服务，以及无法识别委托废物处理服务的商品堆肥生产。参考来料排除食物废物、畜禽粪便、污水污泥、处理过的木材和危险废物。开放式或封闭式好氧路线须能分别追溯分类植物废物流及其清单。排放、控制设施或资源使用存在实质差异时，分别报告各路线的结果。

联合国统计司 CPC 3.0《解释性说明》第 516 页将农业废物的生物减量及类似处理服务纳入 94339。对单独收集的园林植物废物进行好氧转化属于其中的类似处理，范围小于整个剩余子类。塞夫顿内阁报告记载 2019 年将服务授予 SED Services，并按送去堆肥的吨数收取进场费。兰开夏郡订单授予公告明确列出剪草和修剪枝，英国登记册载明向 Resource Recycling Solutions 支付接收和堆肥服务费用。两家运营商的 Hightown 和 Iron House Farm 许可证均授权对 20 02 01 中的纯植物废物开展开放式堆肥。这些资料证实商业服务及获许可工艺的实例。具体数据集须用自身凭证关联实际载荷、设施及许可证。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.other-non-hazardous-waste-treatment-and-disposal-services |
| classification_refs | CPC 3.0：94339；作为类似生物处理服务的较窄范围；接受决定见正式映射。 |
| covered_products | 源头分类普通非危险园林植物废物的有偿处理服务，须核实好氧处理完成及处理物首次获接收的去向。 |
| excluded_products | 独立收集运输、单独分选或中转、独立处置、其他来料或生物处理路线，以及无可追责处理服务的商品堆肥生产。 |
| representative_product | 设施根据园林绿废处理合同，对分别交付的剪草、落叶、绿篱修剪物和修剪枝完成好氧堆肥。 |
| production_route | 每个数据集选定单一获许可好氧堆肥路线，并标明开放式或封闭式。 |
| market_state | 已完成的委托或进场收费服务；独立记录来料管控责任和物质产出的法律状态、权属及去向。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付委托好氧堆肥处理服务。 |
| How much | 为可归属于已闭合处理批组的 1 千克按接收状态计量的合格园林绿废净来料提供服务。 |
| How well | 证实收料、纯植物来料合格及好氧处理完成，并提供处理物首次在授权去向获接收的凭证。 |
| How long or cycle | 从持证设施接收合格废物到处理、熟化和处理物首次在去向获接收；披露入场期间及闭合日期。 |
| reference_flow_link | `completed_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成的合格园林绿废委托好氧堆肥处理服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 服务合同或收费; 纯植物来料的合格来源与废物分类; 设施及适用许可证; 开放式或封闭式好氧路线; 按接收状态计量的合格净质量; 批组及闭合期间; 处理完成及首次去向获接收凭证; 各产出的权属和法律状态; 监测、排除和不确定性覆盖范围。 |

在数据集元数据、过程文件或关联的参考流备注中声明这些限定信息。采用可追溯至已完成服务的合格植物废物接收状态质量。堆肥产率随含水量和处理损失而变化，须独立称量出场物料。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 参考数量为 1 千克按接收状态计量且已有完工证据的原始纯植物来料。使用校准的毛重与皮重记录，每笔可识别的不合格质量只扣除一次，通过收料与去向台账将余下的验收质量关联至闭合凭证。 |
| `mass_basis` | 来料、库存、残余物和已放行物料 | 质量 | kg | 记录每次称重的基准。参考分母维持接收状态质量。仅为核查平衡而将样品湿重换算成干物质，使用同一可识别物料流、日期和基准的实测含水率。 |
| `energy_basis` | 外购电力 | 能量 | kWh | 保留以 kWh 计量的电力；交换以 MJ 记录时，使用 1 kWh = 3.6 MJ。柴油单独以 kg 记录，原始量为体积时使用有凭证的供应商密度及温度基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 源头分类的合格非危险园林植物废物到达委托设施入口，设施持有覆盖相应好氧路线的有效许可证。 |
| starting_condition_role | 已产生的废物作为实物投入跨越设施入口；验收入场并纳入设施管理时开始承担处理责任。 |
| product_classification_scope | 设施接收、场内符合范围的好氧处理、熟化、产出核验及处理物首次在去向获接收。 |
| recursive_input_rule | 在场址台账中明确记录来料和内部循环。内部核对回流，避免把处理服务产出连回自身投入；仅当独立接收方实际另行处理时才连接外部处理。 |
| upstream_dataset_requirement | 记录废物来源和进场交接。研究纳入收集、运输或上游产生时，单独链接并检查重叠。依据范围明确的记录链接可归属的燃料、电力、物料及单独开展的残余物处理。 |
| disclosure | 报告场址及许可证、收费及责任边界、路线与控制类型、期间、识别后的湿重批组及库存、首次获接收的去向、残余物流向及监测覆盖缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_entry` | 进场接收 | 纳入设施内称重、验收检查、合格物料预处理和接收后可归属的暂存。记录入口处责任主体；排除独立收集、进场运输和上游场址活动。 | `ea-biowaste-acceptance`, `sefton-composting-award`, `lancashire-composting-award` |
| `boundary_treatment` | 处理及储存 | 纳入可归属的堆肥处理、熟化、筛分、搬运和储存，直至处理物首次在去向获接收，同时记录场内排放、水管理及实测控制设施。完全独立的处理路线和该节点之后的商品精加工位于前景边界之外。 | `ea-hightown-permit`, `ea-iron-house-permit`, `ea-biowaste-treatment`, `ea-biowaste-efficiency` |
| `boundary_closure` | 终点 | 要求完工与放行记录，并提供首个接收方的验收凭证，或记录日期、管控责任和去向的授权内部使用交接凭证。以首次获接收为终点，排除后续产品分销和使用，单独识别后续处理和第三方运输。无接收凭证的发运以及未完工或未放行库存维持开放状态。 | `ea-biowaste-outputs`, `ea-compost-resource-framework` |
| `boundary_exits` | 不合格产出及杂质 | 有授权接收方的回收去向凭证时，按适用的法律废物状态记载不合规格堆肥。对残余物和被拒收数量附授权转移记录。未经处理的来料或将主要物料送独立处置的批组均不能作为合格批组闭合。 | `ea-biowaste-outputs`, `ea-biowaste-acceptance` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `garden_compost_service` | 设施接收、好氧处理和首次去向获接收 | required | 单一获许可设施的收费处理服务，完工批次及去向可追溯 | 在单一前景过程中纳入进场接收、预处理、处理、熟化、库存核对与放行 | `completed_service` |

### 过程：设施接收、好氧处理和首次去向获接收（`garden_compost_service`）

流卡列出可能发生的实物交换。依据场址清单确定实际发生的各项独立交换；其他实际水源、排放受体、耗材和废物出口也按具体单项记录。在场址台账内跟踪内部返工、液体回流和库存，并核算其资源消耗及排放。

#### 输入

##### 产品流

###### 外购电网电力（`grid_electricity`）

依据计量或经核对的设备记录，计入处理、搬运、储存和控制设施可归属的外购电网电力。

- 选定流：外购电网电力
- 流属性/单位：能量 / 千瓦时
- 数量规则：归属的实测千瓦时除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-efficiency`, `andersen-2010-garden-inventory`

###### 场内设备用柴油（`site_diesel`）

采用场内记录的柴油耗用量，排除单独核算的运输。仅在换算实测升数至千克时使用经过核验的密度。

- 选定流：场内设备用柴油
- 流属性/单位：质量 / 千克
- 数量规则：归属的柴油消耗千克数除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-efficiency`, `andersen-2010-garden-inventory`

###### 外购自来水（`mains_water`）

有供水时记录可归属的自来水计量值。此交换排除内部循环液体与其他来源水。

- 选定流：外购自来水
- 流属性/单位：体积 / 立方米
- 数量规则：归属的实测体积除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-efficiency`, `ea-hightown-permit`

##### 废物流

###### 源头分类非危险园林绿废（`eligible_green_feed`）

将合格植物物料追溯至原始校准的收料票据及已闭合的处理和去向批组。

- 选定流：源头分类非危险园林绿废
- 流属性/单位：质量 / 千克
- 数量规则：原始合格来料质量除以同一批组质量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-acceptance`, `ea-hightown-permit`, `ea-iron-house-permit`

###### 已接收园林绿废夹带的聚乙烯薄膜杂质（`incoming_pe_film`）

确认在合格交付中实物接收聚乙烯薄膜杂质且能追踪至剔除与转移时，单独记录该质量。服务分母排除该杂质。

- 选定流：已接收园林绿废夹带的聚乙烯薄膜杂质
- 流属性/单位：质量 / 千克
- 数量规则：归属的已识别进场薄膜千克数除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-hightown-permit`, `ea-biowaste-acceptance`

#### 输出

##### 产品流

###### 已完成的合格园林绿废委托好氧堆肥处理服务（`completed_service`）

服务产出对应已完成处理且首次在去向获接收的原始合格废物质量。实物产出的权属与状态另记在转移凭证中。

- 选定流：已完成的合格园林绿废委托好氧堆肥处理服务
- 流属性/单位：质量 / 千克
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc-3-0-notes`, `sefton-composting-award`, `lancashire-composting-award`, `lancashire-composting-payment`

###### 已核实产品状态的园林绿废堆肥（`released_compost_product`）

有放行状态、合法产品资格及实际首次获接收凭证时，单独记录经称重的成品堆肥。

- 选定流：已核实产品状态的园林绿废堆肥
- 流属性/单位：质量 / 千克
- 数量规则：获接收的湿态堆肥产品质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-outputs`, `ea-compost-resource-framework`

##### 废物流

###### 不合规格的园林绿废堆肥（`off_spec_compost`）

对完成周期、仍归类为废物且有首次在获授权回收去向接收凭证的堆肥单独记录；内部返工留在库存台账。

- 选定流：不合规格的园林绿废堆肥
- 流属性/单位：质量 / 千克
- 数量规则：获接收的不合规格废物堆肥质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-outputs`, `ea-compost-resource-framework`

###### 设施剔除的聚乙烯薄膜（`separated_pe_film`）

当从合格载荷中剔除的已识别薄膜转出时记录，分别取得质量和废物接收路线凭证。

- 选定流：设施剔除的聚乙烯薄膜
- 流属性/单位：质量 / 千克
- 数量规则：转出的薄膜净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-acceptance`, `ea-hightown-permit`

###### 槽车运出外部处理的堆肥渗滤液（`exported_leachate`）

计入可追溯且实际交付获授权接收方的渗滤液；单独识别内部回用、获许可的下水道转移及直接排放。

- 选定流：槽车运出外部处理的堆肥渗滤液
- 流属性/单位：体积 / 立方米
- 数量规则：获接收的外运渗滤液体积除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-hightown-permit`, `ea-biowaste-emissions`

###### 转入下水道处理的堆肥工艺废水（`sewered_process_effluent`）

仅在场址有下水道去向凭证时记录实际体积、接收许可及处理方，并在场址记录中保留适用的成分。

- 选定流：转入下水道处理的堆肥工艺废水
- 流属性/单位：体积 / 立方米
- 数量规则：转移的废水体积除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-emissions`, `ea-biowaste-efficiency`

##### 基本流

###### 排向空气的生物源甲烷（`biogenic_methane_air`）

依据场址证据记录处理、熟化和储存最终向空气排放的量，以互不重叠的估计覆盖重要点源和无组织源。

- 选定流：排向空气的生物源甲烷
- 流属性/单位：质量 / 千克
- 数量规则：归属的生物源甲烷净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`fredenslund-2026-garden-emissions`, `ea-biowaste-emissions`

###### 堆肥处理排向空气的氧化亚氮（`nitrous_oxide_air`）

报告化合物质量，记录实测或建模覆盖与实际处理和储存阶段的匹配情况。

- 选定流：堆肥处理排向空气的氧化亚氮
- 流属性/单位：质量 / 千克
- 数量规则：归属的氧化亚氮净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`fredenslund-2026-garden-emissions`, `andersen-2010-garden-inventory`

###### 排向空气的生物源二氧化碳（`biogenic_carbon_dioxide_air`）

采用有依据的场址排放或经验证的碳核算证据，记录生物来源及不确定性。实物交换独立于研究的表征方法保留。

- 选定流：排向空气的生物源二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：归属的生物源二氧化碳净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`andersen-2010-garden-inventory`, `ea-biowaste-emissions`

###### 排向空气的氨（`ammonia_air`）

记录从过程边界排出的实测或经证实的场址氨排放，考虑适用控制设施及有关未覆盖无组织来源。

- 选定流：排向空气的氨
- 流属性/单位：质量 / 千克
- 数量规则：归属的氨净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-emissions`, `andersen-2010-garden-inventory`

###### 场内柴油燃烧排向空气的化石二氧化碳（`fossil_carbon_dioxide_air`）

链接的燃料数据集不含燃烧时核算实际场内燃烧，与燃料耗用对账并记录排放证据，避免在前景与背景重复核算燃烧。

- 选定流：场内柴油燃烧排向空气的化石二氧化碳
- 流属性/单位：质量 / 千克
- 数量规则：可归属的化石二氧化碳净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-efficiency`, `ea-biowaste-emissions`, `andersen-2010-garden-inventory`

###### 直接排放至淡水的硝酸根（`nitrate_surface_water`）

场址证据显示硝酸根直接排入淡水时记录，采用实际排放量和相匹配的采样数据。估计量及不确定性与外部处理转移记录分开。

- 选定流：直接排放至淡水的硝酸根
- 流属性/单位：质量 / 千克
- 数量规则：直接排放的硝酸根化合物净质量除以合格来料批组千克数。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`ea-biowaste-emissions`, `andersen-2010-garden-inventory`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct` | 共用资产及作业 | 优先按场址原始记录直接归属。共用设备采用分表能耗或经验证的活动量与强度。确属共用的区域或水系统采用相应期间有记录的因果驱动因素，并与总量核对。区分期初或期末库存所属批组、其他处理合同或路线消耗的资源。拒绝无法说明的剩余量或对不同路线按湿重拆分。 | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| `allocation_outputs` | 已验收堆肥、废物和服务 | 基准情景把可归属的前景负担分配给委托处理服务。单独跟踪实物堆肥的责任主体、验收和法律状态。外部残余物管理仅归属一次，并注明责任主体及模型链接。将证实可销售的堆肥作为联合产品的研究，须说明选定的分配约定和敏感性，并将所有份额与同一基础清单核对。 | `ea-biowaste-outputs`, `ea-compost-resource-framework`, `andersen-2010-garden-inventory` |
| `allocation_no_credit` | 比较或系统扩展研究 | 基准服务清单排除避免填埋、肥料或其他商品替代以及碳储存抵扣。另行报告的情景须有匹配功能、经证实的物料去向、适用规则和唯一的抵扣归属，并排查共产品分配或下游抵扣的重叠。 | `ea-compost-resource-framework`, `andersen-2010-garden-inventory` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_intake | garden_compost_service | 合同、责任和分母 | 进场地磅及验收记录 | 载荷及批组编号；来源；废物类别；毛重与皮重；衡器编号；拒收载荷或剔除量；责任归属；收费或合同条目；日期及授权路线 | 用唯一载荷编号关联经校准的称重票据及验收或拒收凭证；分别保留净质量和例外记录。 | kg | 每次进场载荷及例外 | 已闭合批组的进场记录，包括可追溯的结转载荷 | 单一持证设施及授权处理路线 | 接收状态的合格验收净质量仅计一次，并限于可归属于已凭证闭合批组的原始来料。 | 有效的衡器校准与皮重复核；废物鉴别及责任记录；合同与发票核对。 |
| cp_cohort | garden_compost_service | 完成性、库存和返工 | 处理阶段、库存和水分台账 | 批组谱系；批次及拆分份额；日期；阶段和场址；湿重；有代表性的含水量结果；期初和期末状态；返工及结转标识 | 将操作方处理、筛分及熟化完工记录与来料编号和库存快照关联；记录拆分或混合数量的归属依据。 | kg；水分质量分数；日期 | 每次阶段转移、返工、报告边界及闭合时 | 同一批组的完整实物服务周期 | 可识别的处理周期、储存和处理区域 | 保持内部回流谱系一致；区分未完工及开放库存；仅使用同一物料流的含水率核查干物质平衡。 | 衡器及库存盘点方法；采样日期与覆盖范围；核对后的批次台账及例外签核。 |
| cp_disposition | garden_compost_service | 堆肥验收及所有受管理产出 | 称重放行、实际使用或交接记录 | 谱系；物料身份；质量或体积及基准；完工凭证；产品或废物决定；首个接收方、去向、验收日期和证据；获授权主体；权属 | 将每笔放行发运或经授权的内部使用交接与接收确认、合法资格凭证及废物转移记录核对。 | 按交换记录 kg 或 m3 | 每次去向确认、拒收或退回 | 同一批组截至首次去向获接收和残余物转移 | 设施发运边界或实际经授权的内部使用交接 | 分别按法律状态、数量和去向跟踪已验收堆肥产品、放行的废物堆肥、拒收物及废水。闭合证据变化且验收被撤回时恢复开放状态。 | 签署的放行和接收凭证；许可或产品状态文件；库存及数量对账。 |
| cp_resources | garden_compost_service | 可归属资源和共用作业 | 仪表、库存、供应商及设备使用记录 | 仪表编号及读数；账单周期；购入量；燃油用量或退回量；库存变化；设备活动；驱动因素及份额 | 通过处理、搬运、储存和控制设施日志核对实测量及账单量；分开记录外购、内部循环和排出水流路径。 | 按交换记录 kWh、kg、m3 | 每次计量区间、加油或可追责的转移 | 同一批组的全周期，记录共用期间的日期和归属 | 适用资产，包括共用设备与控制设施 | 优先拆分可直接归属用途，经审计的分摊仅用于剩余总量。 | 计量与发票核对；换算时保留柴油等级和密度记录；驱动因素和剩余量凭证。 |
| cp_emissions | garden_compost_service | 直接排放及测量覆盖 | 场址排放清单和监测记录 | 物质及来源；点源或无组织源；阶段；有效时间和面积或气液载流量；背景；浓度或通量；边界排放路径；检出限和定量限；覆盖范围及不确定性 | 将过程、储存及控制监测与实际出口核对；使用有代表性的实测活动量，记录外推方法、覆盖范围与不确定性。区分直接排放、排入下水道、槽车运出液体与内部循环。 | 各物质以 kg 计；载流量以 m3 计 | 每次监测期间、排放、重要事件或代表性监测活动 | 所有相关阶段及期间，包括已测及未测时段 | 识别的源、空气受体或液体出口 | 来源统计窗口不得重叠；求和前核对点源和无组织源或全场估计；区分无该项、低于检出、估计和未测。 | 校准与空白；背景对照；检出限；积分方法、采样范围及偏差记录。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| eligible_closed_mass | garden_compost_service | 对每次载荷以毛重减去经核验的皮重，排除拒收载荷。实测不合格投入每笔只扣减一次。汇总已闭合批组对应的剩余原始接收状态质量。使用有凭证的拆分称重或经验证的可追溯份额；分母排除未解决的拆分及未完工或未获接收的库存。 | cp_intake; cp_cohort; cp_disposition | 已闭合批组中以 kg 计的正值原始合格来料质量 | `ea-biowaste-acceptance`, `ea-biowaste-outputs` |
| align_exchange_amounts | garden_compost_service | 将各项匹配且可归属的交换量除以同一已闭合批组的正值合格来料质量，保留分子交换单位。计入可归属于合格批组的范围内搬运和拒收处理负担，分母排除不合格物料。 | cp_intake; cp_cohort; cp_disposition; cp_resources; cp_emissions | 每 1 kg 参考流的归一化清单 | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| reconcile_stock_and_water | garden_compost_service | 按批组及状态关联期初库存、收料、处理转移、放行和期末实测库存。对于成对测量，湿重乘以一减去实测湿基含水率，得到干物质。分别记录补充水、内部循环、蒸发证据及运出或排放液体。披露未解决的质量或元素平衡残差及其不确定性；不得将残差计入排放或储存抵扣。 | cp_cohort; cp_disposition; cp_resources; cp_emissions | 湿重台账、可取得的干物质或元素平衡、闭合残差及不确定性 | `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| integrate_direct_emissions | garden_compost_service | 将实测物质净通量按对应面积及观测时段积分，或将浓度与同一期间相容的实测载流量结合。传播采样、覆盖和外推的不确定性。估算未覆盖时段时使用经验证且相容的方法，另行披露输入。若结果按碳质量或氮质量列示，使用记录的化学计量关系换算为化合物质量。 | cp_cohort; cp_emissions | 按排放路径划分的各物质质量及覆盖范围和不确定性 | `ea-biowaste-emissions`, `fredenslund-2026-garden-emissions`, `andersen-2010-garden-inventory` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_linkage | 合格性及完工 | 证明已闭合批组质量为正，每次载荷有唯一进场凭证并可追溯至实际获接受的去向。单凭许可证、付款、设计产能或送货单均不足以证明。 | 对应的合同与许可证；进场称重；批次完工和签收凭证。 |
| dq_matched_coverage | 清单代表性 | 按整个批组窗口匹配分子和分母，包括可归属的期初库存和返工。分别归属前序或后序批组的负担。 | 批组日期、跨期库存、活动归属、监测日历和期间偏差记录。 |
| dq_environment | 环境代表性 | 按场址、状态和季节记录气候相关空气排放及每条重要排放路径的观测部分和建模部分。记录仪器、不确定性和缺测源；依据有凭证的现场设计或其他证据说明所声明的无该项。 | 监测与排放记录，估计值的验证与适用性，控制状态和例外台账。 |
| dq_denomination | 测量不确定性 | 记录经校准的质量测量精度、实测杂质或有依据的拆分归属、适用时的水分不确定性及归一化清单继承的不确定性。对照现场记录核对跨边界和内部回流量。 | 校准及水分采样记录；库存与拆分差额；计量或发票核对。 |

现场研究观察到开放式园林绿废堆肥产生甲烷和氧化亚氮，并表明结果对采样和场址覆盖敏感，因而需要采用实测证据或证实与批组匹配的证据。使用这些研究前须核查全场边界、库存、分母及控制条件与声明的闭合批组是否一致。所引资料未提供适用于本参考流的可直接移用默认量或跨路线定量范围。

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_scope` | 适用性与身份 | 来料或路线不合格时拒用本规则。要求记录许可活动、来料分类、实际场址与参与方、服务收费、独立责任归属及已完成的授权去向。分别识别服务产出、废物来料与实物堆肥产出。 | `unsd-cpc-3-0-notes`, `ea-biowaste-acceptance`, `ea-biowaste-outputs` |
| `validation_cohort` | 分母与归属 | 拒绝零质量或负质量、重复票据、无法核实的混合来料份额、使用堆肥产率或开票总量或不匹配吞吐量的归一化。对照同一正值闭合批组分母核对每笔分子，并验证去向和库存平衡。 | `ea-biowaste-acceptance`, `ea-biowaste-efficiency`, `andersen-2010-garden-inventory` |
| `validation_fate` | 废物、产品和液体 | 核实独立产品状态证据或授权废物去向及实际接收。检查单独管理的物料和废水仅计一次；在研究范围内将实物交接链接至接收过程，将实际环境排放列为排放流。 | `ea-biowaste-outputs`, `ea-compost-resource-framework`, `ea-biowaste-emissions` |
| `validation_coverage` | 模型局限 | 标明身份与测量缺口。重大排放、控制、数量或其代表性证据缺失时，标记校验不完整。要求数据资料完整、分配因果依据可核验、情景边界明确。拒绝将未知默认为零、重复核算场内用能或排放，以及基准情景使用避免负担抵扣。 | `ea-biowaste-emissions`, `ea-biowaste-efficiency`, `fredenslund-2026-garden-emissions` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 通过资格核验后，此已完成处理服务可作为 `secondary_dataset` 或 `background_dataset`。 |
| downstream_use | 在设施验收边界仅链接一次处理服务；通过相应独立交换连接另行建模的收集、运输、残余物处置及下游堆肥使用。 |
| allowed_use | 日期和地理具有代表性，且来料、好氧处理路线、环境控制及首次获接收去向基准相同并有证据。 |
| excluded_use | 不明或混合来料处理、仅收料或分选、厌氧与填埋路线、商品堆肥产品、堆肥使用以及其他场址的通用排放因子。 |
| required_metadata | 场址、期间、许可证及活动、地区、收费服务及责任、合格废物代码或等效记录、开放或封闭路线、采集基准和库存台账、完工及去向、产品状态决定、分配和独立运输或处置链接。 |
| required_quality_disclosure | 按物质和路径区分的监测完整度、身份缺口、校准及实测和估算数量、对应批组及结转、库存和平衡不确定性、水能耗及排放的覆盖范围，以及排除的下游情景。 |
| update_trigger | 来料合格条件、许可活动、控制或监测或季节覆盖、吞吐归属、物料去向、分配依据或数据集身份发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-notes | official_guidance | https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516 | CPC 3.0《解释性说明》第 516 页；同类生物废物处理的较窄范围。 |
| sefton-composting-award | official_guidance | https://modgov.sefton.gov.uk/documents/s124914/Green%2BWaste%2BComposting%2BContract%2BExtension%2B202627.pdf | 塞夫顿内阁报告第 1 至 2 节；2019 年授予 SED、独立园林绿废堆肥处理及按吨收取进场费。 |
| lancashire-composting-award | official_guidance | https://www.sell2wales.gov.wales/search/show/search_view.aspx?ID=JUN628558&catID= | 兰开夏郡议会 UK6 订单授予公告，采购编号 ocds-h6vhtk-06b787；有偿服务范围及分类绿废来料。 |
| lancashire-composting-payment | official_guidance | https://payments-transparency-register.supplier-information.find-tender.service.gov.uk/Home/Details/30ce249e-3686-468c-95b4-9b0ae8a37b8a | 英国付款登记册，兰开夏郡第 6 号合同；向 Resource Recycling Solutions 支付接收与堆肥服务费用。 |
| ea-hightown-permit | standard | https://assets.publishing.service.gov.uk/media/5a82d183ed915d74e3403b9b/Application_Bespoke_-_Issue_Notice.pdf | 英国环境署许可证 EPR/MP3135DF 附表 1 与表 S2.2；SED 场址许可、纯植物类别及处理范围。 |
| ea-iron-house-permit | standard | https://assets.publishing.service.gov.uk/media/68aedc8fbceafd8d0d96a205/Application_Variation_V005_-_Notice_Issued_-_19.08.2025.pdf | 英国环境署许可证 EPR/QB3036RB/V005 表 S2.2；Resource Recycling Solutions 的开放式路线及纯植物类别。 |
| ea-biowaste-acceptance | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/6-waste-pre-acceptance-acceptance-and-tracking | 英国环境署关于持证生物处理设施验收、称重及物料追踪凭证的指导。 |
| ea-biowaste-treatment | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/8-waste-treatment | 英国环境署关于识别获许可好氧处理工艺及证明完工的指导。 |
| ea-biowaste-outputs | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/9-outputs | 英国环境署关于产出追踪、产品状态和不合规格物料的指导。 |
| ea-compost-resource-framework | official_guidance | https://www.gov.uk/guidance/compost-from-waste-resource-framework | 英国环境署关于核实分类废物制堆肥何时可在英格兰取得产品状态的框架。 |
| ea-biowaste-emissions | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/11-emissions-control | 英国环境署关于空气和水排放路径、清单、控制及监测的指导。 |
| ea-biowaste-efficiency | official_guidance | https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/12-process-efficiency | 英国环境署关于水、能源、物料及残余物实测量与平衡的指导。 |
| andersen-2010-garden-inventory | literature | https://doi.org/10.1177/0734242X09360216 | 奥胡斯园林绿废设施前景生命周期清单；支持柴油、电力与质量及物质平衡计量，仅对应案例场址。 |
| fredenslund-2026-garden-emissions | literature | https://doi.org/10.1177/0734242X261424609 | 丹麦园林绿废场址甲烷和氧化亚氮实测研究；支持核查物质、监测覆盖和不确定性。 |
