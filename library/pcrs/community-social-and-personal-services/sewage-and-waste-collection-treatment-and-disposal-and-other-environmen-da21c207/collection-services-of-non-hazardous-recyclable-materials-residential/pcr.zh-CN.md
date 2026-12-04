---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-residential
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 居民干式可回收物定期路边单流收集服务

## 1. 范围与适用性

本 PCR 适用于使用专用路边桶、按固定计划收集居民非危险干式可回收物的服务。居民在源头将可回收物与一般生活垃圾分开，可将当地允许收集的纸张、纸板以及硬质塑料、金属和玻璃容器投入同一个桶。采用单流收集专用化石柴油车辆，将整批可回收物运至转运设施或材料回收设施的首个有记录的接收卸载点。应声明服务区域、运营方允许收集的物料清单和实际接收地点。“干式可回收物”指服务针对的物流类别，参考质量按接收时实测确定，包含通常的水分（`north-st-paul-recycling`、`alexandria-residential-recycling`）。

CPC 94221 包括居民点预分选或混合收集的可回收物，涵盖庭院有机废物和其他收集方式。本 PCR 仅涵盖其中一种服务。排除商业和机构可回收物收集（94229）、居民一般生活垃圾收集（94231），以及后门收集、自行投放、多流收集、单独收集有机物、危险废物和大件垃圾的服务。接收点验收标志着本服务的物料交接终点。设施内的归集、暂存、打包、分选、后续运输、再加工和处置均在边界之外。CPC 943 组，特别是 94313，将接收设施的这些作业定义为独立服务（`unsd-cpc3-notes-2025`）。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-residential |
| classification_refs | CPC 3.0 94221，较窄范围（narrower） |
| covered_products | 用路边桶定期收集居民源头分类后合并为单一物流的非危险干式可回收物 |
| excluded_products | 非居民来源或混合剩余垃圾收集、其他收集方式、后续转运作业、分选、材料回收和处置 |
| representative_product | 居民干式可回收物定期路边单流收集服务 |
| production_route | 专用柴油车辆出车 → 检查并提升倾倒路边桶 → 按实际运行进行车载压实 → 道路运输 → 首个接收点称重、验收和卸载 → 可归因的车辆返程 |
| market_state | 接收交接完成的收集服务，以接收时验收净质量计量 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按计划在路边收集所声明的居民干式可回收物流，并交付首个接收设施验收 |
| How much | 在该接收点验收的 1 kg 接收态净质量 |
| How well | 按明确计划提供居民路边桶收集服务，声明物料规格，并记录接收设施验收和卸载 |
| How long or cycle | 声明纳入核算的一批线路班次，追踪其补收和装载批次直至结果确认，并纳入可归因的车辆返程 |
| reference_flow_link | reference_product |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 居民干式可回收物定期路边单流收集服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位组 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 服务区域和居民服务资格；收集计划和报告班次范围；路边桶和可接收物料清单；专用车辆类别及车型年；压实设备；化石柴油牌号；接收点及验收政策；接收态称重及皮重程序；漏收、拒收和重试处理；共享活动归属及设备覆盖范围 |

在前景数据包元数据或过程文件中声明全部必需限定信息。按质量计量的服务输出和实际废物流分别记录，两者都应保留交接证据。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 对全部验收的卸载批次，使用经核验的衡器测量满载总重并扣除匹配皮重，优先采用同一次交接的卸载后皮重。使用经认可的预存皮重时，须核验车辆、设备和车上人员配置相当，需要修正时应保留依据。部分验收时，使用独立称量的验收部分质量。核实两次读数的单位并换算为 kg 后再汇总。随验收物流接收的偶发非危险杂质计入净质量。 |
| `receiving_mass_check` | 接收点和线路的质量记录 | 质量 | kg | 将每笔验收质量与唯一磅单及成功卸载事件关联。路边桶及车辆属于设备或皮重，所得质量采用接收态基准。分别保留拒收质量与车厢留存物料记录。 |
| `diesel_volume_basis` | 柴油及因子记录 | 体积 | L | 核对燃料交付量、车辆实际用量及库存变化，保留计量基准和柴油牌号。按已记录的单位关系换算。若背景数据集以 kg 为单位，采用相容温度基准下实测或供应商提供的密度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 所声明服务区域内按要求在指定路边放置的居民非危险干式可回收物流 |
| starting_condition_role | 消费后废物流从第一次桶提升投料进入前景系统；居民在投放前的活动在本收集清单之外 |
| product_classification_scope | 专用定期居民单流线路，至首个接收点 |
| recursive_input_rule | 退回或重新交运的物料沿用原装载批次编号。每份已验收物料只计一次交接，并在归一化前逐批核对退回和结转记录。 |
| upstream_dataset_requirement | 柴油供应数据按实际牌号、地理区域、时期和原生单位匹配。上游燃料供应和车辆直接尾气均各计一次。按研究范围一致地处理适用的收集车辆、收集桶和运营投入，并披露纳入范围、证据及缺项。 |
| disclosure | 声明发动机、提升和压实作业、车场及接收点、卸载前后车程、全部收集异常和车队共享活动，以及接收运营方的独立设施边界。 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `collection_route` | 纳入车场出车、前往服务点及站间行驶、提升倾桶、车载压实、启停与怠速、重载运输、在接收点排队和车辆卸载，以及归属于本收集服务的空车返程。记录漏收、卸载失败及补救所用的车次和车辆活动。 | `north-st-paul-recycling`；`alexandria-residential-recycling`；`epa-mobile-combustion-guidance` |
| `first_receiving_gate` | 接收方验收且车辆卸下有记录的物料质量后方可计入交接。接收方在卸载后撤销临时验收的，应冲回该笔验收量。车辆参与交接的活动及其相关返程属于收集。接收方的归集、暂存、分选和后续运输分别建模。 | `unsd-cpc3-notes-2025`；`north-st-paul-recycling`；`connecticut-transfer-weighing` |
| `exception_loads` | 记录路边投放拒收、漏收、整车或部分拒收、重试及最终去向。留在路边的物料不计入提升收集质量。某次整车拒收的验收质量为零。保留可归因车辆活动，并将物料一次性核对至验收交接、独立拒收出口或车上结转。另行委托的运输和处置服务单独建模。 | `alexandria-residential-recycling`；`connecticut-transfer-weighing`；`unsd-cpc3-notes-2025` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| collection_route | 定期路边收集、运输及接收交接 | required | 有接收验收记录的居民单流柴油车辆专线 | foreground | reference_product |

### 过程：定期路边收集、运输及接收交接（`collection_route`）

#### 输入

##### 产品流

###### 道路车辆柴油（`diesel`）

使用纳入线路活动实际消耗的化石柴油牌号。按计量规则匹配供应数据原生单位，分别保留燃料采购和燃烧记录。

- 选定流：道路货车用化石柴油
- 流属性/单位：体积 / L
- 数量规则：可归因的化石柴油耗用量（L） / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`epa-mobile-combustion-guidance`

##### 废物流

###### 路边桶提升收集物流（`curbside_stream`）

一股尚未分选的居民干式可回收物流进入车厢。使用车载称重，或使用涵盖同一组班次合格交接、独立外送拒收物料及车厢结转的装载平衡台账，得出新增提升收集质量。

- 选定流：路边提升收集的居民混合干式可回收废物
- 流属性/单位：质量 / kg
- 数量规则：逐车载批次核对的新增提升收集质量 / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`north-st-paul-recycling`；`connecticut-transfer-weighing`

#### 输出

##### 产品流

###### 已完成收集服务（`reference_product`）

收集服务以有记录的验收卸载完成。每份验收物料计一次，保留线路完成证据。

- 选定流：居民干式可回收物定期路边单流收集服务
- 流属性/单位：质量 / kg
- 数量规则：1 kg
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`north-st-paul-recycling`；`connecticut-transfer-weighing`

##### 废物流

###### 验收的未分选物流（`gate_stream`）

作为一股废物流记录首个接收点实际交接的验收物流。随该批次接收的偶发杂质包含在该交换内。

- 选定流：接收点验收的居民混合干式可回收废物
- 流属性/单位：质量 / kg
- 数量规则：实际验收净质量 / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`north-st-paul-recycling`；`connecticut-transfer-weighing`

###### 经独立出口移出的未分选拒收物流（`rejected_stream`）

仅记录实际通过另有记录的废物出口离开收集作业的非危险混合拒收物料。待重新交运的物料留在车厢平衡台账，直至经外部出口交接。将接收方与收集服务分别记录。

- 选定流：经独立出口交接的居民混合干式可回收拒收废物
- 流属性/单位：质量 / kg
- 数量规则：经独立交接的拒收质量 / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 来源：`unsd-cpc3-notes-2025`；`connecticut-transfer-weighing`

##### 基本流

###### 化石二氧化碳排放至空气（`fossil_co2`）

使用实际燃料消耗量和相容的移动源直接燃烧因子估算化石二氧化碳。

- 选定流：排放至空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：可归因移动源燃烧化石 CO2 质量（kg） / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：外部来源（`external_source`）
- 来源：`epa-ghg-hub-2025`

###### 化石甲烷排放至空气（`fossil_ch4`）

采用与车队、运行工况及活动水平相容的直接尾气排放因子估算甲烷。

- 选定流：排放至空气的化石甲烷
- 流属性/单位：质量 / kg
- 数量规则：可归因移动源燃烧化石 CH4 质量（kg） / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：外部来源（`external_source`）
- 来源：`epa-ghg-hub-2025`；`epa-mobile-combustion-guidance`

###### 氧化亚氮排放至空气（`n2o`）

按实际车队和运行工况估算氧化亚氮直接排放，并保留选择因子的证据。

- 选定流：排放至空气的氧化亚氮
- 流属性/单位：质量 / kg
- 数量规则：可归因移动源燃烧 N2O 质量（kg） / Q
- 数值来源模式：计算（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：外部来源（`external_source`）
- 来源：`epa-ghg-hub-2025`；`epa-mobile-combustion-guidance`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `dedicated_and_shared_activity` | 将专用车辆及作业人员的线路活动归入本服务，包括未成功的作业。共享车场、车辆和返程活动优先按车辆班次与路段记录拆分。若可证明有无法拆分的余额，使用相关物理驱动量，例如按发动机运转时间分摊怠速及动力提升，按车辆行驶距离分摊相近的行驶活动。记录并检查分配，相关服务份额之和应为一。如果驱动量不确定，检查结果的敏感性。在同一线路实际混收不同服务物流的情形不适用本规则集。 | `eu-ilcd-general-lca-2010`；`epa-mobile-combustion-guidance` |
| `no_displacement_credit` | 将可归因的收集负荷归入单一服务输出。验收物料及所含偶发杂质合为一股物理废物流交接。物料组分和后续销售的再生料均不参与收集共产品分配。收集清单不计入避免处置或替代原生材料的抵扣。 | `unsd-cpc3-notes-2025`；`eu-ilcd-general-lca-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

独立于交换流身份确认保留下列台账，按要求以线路班次、车辆、载荷批次或场址为键关联。报告班次范围和异常闭环应可追溯。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dispatch_events | collection_route | 收集线路活动 | 调度及收集事件 | 班次、车辆、日期、收集桶物流、分路段定位或里程、完成收集的站点、漏收或拒收的桶、补收、启停、怠速、发动机及提升和压实设备运行 | 记录声明的线路及可服务居民范围。从调度日志和车辆记录采集活动。 | 原记录的距离和时间单位、事件次数 | 每个班次及其补收作业 | 声明的线路班次组及相关补收作业，包括空驶路段 | 调度车场、声明的居民收集线路、驶入接收点的路段、接收点以及可归因的返程 | 按班次、车辆和路段关联活动。保留漏收或拒收站点的活动及后续补收。 | 记录覆盖缺口，并用调度时间及场址进出记录核实车辆信息。 |
| cp_load_acceptance | collection_route | 服务完成和物料交接 | 载荷批次与验收台账 | 批次、车辆、线路班次、来料、接收点、时间、磅单编号、总重、可比皮重、净重、原始单位、衡器核验信息、验收或拒收结论、适用时部分验收重量、观察到的杂质、卸载信息及最终接收方 | 使用接收和称重记录。优先使用同一次到访的满载及卸载后读数。 | 原始称重单位，换算为接收态 kg | 每次称重或交接尝试 | 从首次收集班次追踪至该班次组中各载荷批次闭环，包括后续交接 | 首个接收点及同一批次有记录的后续接收方 | 将后续改派或验收卸载与原批次关联。每笔合格验收部分的净重只汇总一次。 | 采用经认可的预存皮重时，记录匹配车辆配置、日期和复核情况。暂缓采用冲突或缺失记录，直至对账完成。 |
| cp_diesel_emissions | collection_route | 柴油消耗和车辆直接排放 | 柴油与排放记录 | 车辆实际耗油量、柴油牌号、适用时段初与期末库存、燃料凭证、里程、车型年、车型类别、运行工况、因子来源及版本、原生因子单位、适用性及另行覆盖的尾气排放 | 按班次或计量区间采集实际耗油量。保留燃料、车载计量及适用的因子或直接测量记录。 | 柴油以 L 计，活动量和因子采用记录中的原生单位，各直接排放物质换算为 kg | 每个班次或计量区间 | 同一线路班次组及其可归因活动 | 从事所纳入线路活动的声明专用车辆 | 在同组班次内核对燃料平衡，将可归因的燃料量或活动量与适用的排放计算对应。 | 对照购入、库存和车载计量记录核对燃料方向及活动归属，并检查模型或实测是否覆盖怠速及动力压实。 |
| cp_exceptions_pooled_activity | collection_route | 载荷异常和共享活动归属 | 异常及共享活动记录 | 拒收及改派批次、车上结转、接收证据、补收、共享资源、路段记录、分配驱动量和归属份额，以及车辆、桶和其他运营投入覆盖范围 | 根据接收和补收记录逐批跟踪异常。根据班次和路段记录跟踪共享活动，记录分配驱动量和归属份额。 | 载荷质量采用接收态 kg，驱动量采用原记录单位，并记录归属份额 | 每项有记录的异常或共享活动路段 | 同一线路班次组，直至载荷异常和可归因的共享活动闭环 | 声明的收集线路、处理异常所用的接收点或独立出口，以及共享车场、车辆及返程活动 | 逐载荷批次确认结果，对共享活动只分配一次。 | 保留接收证据、路段记录及分配核查记录。披露剩余数据缺口及其对清单完整性的影响。 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_mass` | reference_product, gate_stream | 对全部验收的卸载批次，换算单位后计算净重 = 总重 − 皮重。部分拒收时采用已核实的验收部分净重。按首次收集班次将每个车载批次及其可归因活动纳入同一核算组。继续追踪后续交接及重试直至闭环，即使发生在班次纳入期之后。每笔合格的验收卸载部分仅汇总一次得到 Q。交接失败或验收被撤销的验收质量为零，改派后仍关联原批次。 | 配对磅单; 接收验收; 卸载事件和可追溯的原始批次编号 | 接收态质量 Q（kg） | `connecticut-transfer-weighing`；`north-st-paul-recycling` |
| `calc_stream_balance` | curbside_stream, gate_stream, rejected_stream | 核对期初车内物料 + 新增提升收集质量 = Q + 经独立出口移出的拒收质量 + 期末车载留存 + 独立计量的其他线路损失。保留实际损失去向，结合经核验的称重不确定度解释剩余差值，明确记录尚未解决的去向。 | 可用的提升收集记录; 调度和接收台账; 拒收磅单; 结转及实测损失记录 | 接收态物料平衡（kg） | `connecticut-transfer-weighing` |
| `calc_mobile_emissions` | fossil_co2, fossil_ch4, n2o | 将可归因燃料量、距离或分工况活动量乘以相应污染物因子并换算为 kg。优先使用适用车辆及工况的实测或模型。美国环保署表 2 和表 4 展示道路车辆化石柴油 CO2 与 CH4/N2O 的不同因子基准。采用前核对柴油牌号、车辆类别、车型年、地区、工况和单位。仅在具有代表性时使用道路平均里程因子，避免重复地补足未覆盖的怠速或提升工况。需要更广的生命周期清单时，按已评估的具体排放分别增加，例如按物种或颗粒粒径区间区分。 | 燃料和活动台账; 经核验的适用排放因子或直接测量; 相容的原生单位 | 归一化前各独立物质的直接排放质量（kg） | `epa-ghg-hub-2025`；`epa-mobile-combustion-guidance` |
| `calc_inventory_basis` | 所有前景清单行 | 对同组线路班次逐项汇总可归因交换量，计入未完成收集和拒收载荷的活动。每项总量仅除以 Q 一次。参考服务输出为 1 kg。 | 正值 Q 及线路班次内经对账的交换总量 | 每 1 kg 参考流的交换量 | `eu-ilcd-general-lca-2010`；`connecticut-transfer-weighing` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_handoff` | reference_product | 证明每个计入批次的服务资格、计量单位、净重、接收地点、实际卸载和接收方验收。 | 调度表、经校准的衡器记录及最终验收磅单 |
| `dq_coverage` | collection_route | 在具有代表性的时段覆盖反复出现的线路工况。声明观察区域、服务密度、收集频次、季节、车辆类别、运行工况、收集桶政策、杂质观察及燃料、排放或其他清单缺失记录。 | 覆盖范围台账及其与线路计划、车队记录和因子假设的比对 |
| `dq_identity` | 所有前景清单行 | 制作可互操作的数据集前，需核验具体交换流身份、适用的原生单位或换算、证据和实际背景数据链接。 | 原生流及供应方数据记录和可追溯的换算证据 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| `validate_scope` | 检查所有限定信息及来料来源、线路任务、准入清单和接收活动。居民剩余垃圾混合收集、非居民收集或接收设施处理过程不得使用本服务参考流。 | `unsd-cpc3-notes-2025`；`north-st-paul-recycling` |
| `validate_mass` | 要求 Q 为正有限值。核查单位和皮重相容、批次和接收凭证唯一、部分验收和结转，以及线路物料平衡。未解决的差异提交复核。 | `connecticut-transfer-weighing` |
| `validate_activity_and_emissions` | 核查纳入的路段完整、燃料平衡、共享驱动量总值、污染物单位和直接排放覆盖。标记缺失数据，防止车辆作业数据集或因子重复，并记录怠速、提升和压实作业、重试的可用证据。 | `epa-mobile-combustion-guidance`；`epa-ghg-hub-2025`；`eu-ilcd-general-lca-2010` |
| `validate_handoff_and_credits` | 核查验收重量对应以质量计量的服务交接，拒收物料由有独立记录的出口移出。材料回收、原生材料替代或避免处置均在此清单之外。 | `unsd-cpc3-notes-2025`；`eu-ilcd-general-lca-2010` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 特定定期路边收集服务的单元过程清单 |
| downstream_use | 按实际交接和接收态质量链接相容且独立的接收或处理数据集 |
| allowed_use | 用观测到的收集计划及车辆实际运行表征声明的居民单流线路和接收点 |
| excluded_use | 一般生活垃圾、非居民收集、代表整个 CPC 子类、分选、回收产率、材料替代或处置建模 |
| required_metadata | 第 3 节全部限定信息、线路班次、称重及验收证据、载荷批次与异常核对、车队活动、燃料与因子基准及归属方式 |
| required_quality_disclosure | 时间、区域和线路代表性、数据缺项、杂质处理、异常频率、排放覆盖及有记录的边界限制 |
| update_trigger | 线路或服务方式、路边准入物料规范、接收点或验收政策、测量基准、车辆技术或排放因子适用性变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [联合国统计司，《产品总分类》第 3.0 版解释说明，2025 年 6 月 30 日，第 513–516 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 居民可回收物收集、邻近收集类别及独立的接收设施作业 |
| north-st-paul-recycling | official_guidance | [美国北圣保罗市，单流回收](https://northstpaul.org/722/Recycling) | 定期居民桶收集、运至回收设施及当地物料准入的实际案例 |
| alexandria-residential-recycling | official_guidance | [美国亚历山德里亚市，居民回收服务](https://alexandriava.gov/waste/recycling-at-home-city-service) | 路边投放、拒收和漏收记录，以及不同城市物料清单的对照 |
| connecticut-transfer-weighing | official_guidance | [美国康涅狄格州能源和环境保护部，沃特敦转运站运行维护计划，附件 A 第 4.8–4.11 节](https://portal.ct.gov/-/media/DEEP/waste_management_and_disposal/solid_waste/MIRA_RFP/Facility_Permit_Info/WatertownTSOandMPlan.pdf) | 按车载批次管理接收点及磅单字段的案例，包括总重、皮重、净重、车辆和来源；采用当地接收方的验收要求 |
| epa-mobile-combustion-guidance | official_guidance | [美国环保署，移动源直接排放清单指南](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P10199ZN.TXT) | 燃料、里程、车辆及直接燃烧核算方法要求 |
| epa-ghg-hub-2025 | method_factor | [美国环保署，温室气体清单排放因子，2025 年 1 月，表 2 和表 4](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | 美国燃料体积 CO2 因子及道路车辆里程 CH4/N2O 因子基准，须核查具体线路适用性 |
| eu-ilcd-general-lca-2010 | official_guidance | [欧盟委员会联合研究中心，ILCD 生命周期评价通用详细指南，第 7.9.2 节](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | 用于收集服务边界内的细分过程和有物理依据的归属原则 |
