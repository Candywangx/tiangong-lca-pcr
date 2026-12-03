---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.measuring-testing-navigating-and-control-equipment-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 有线工业力传感器代加工服务

## 1. 范围与适用性

本规则适用于已完成的工厂代加工。将可追溯的、由客户预先拥有的、已备妥且无传感功能的钢制承载件转化为一台全新的完整有线力传感器，用于固定式民用工业工位的常规测量。交付仪器须具有独立的有线力测量输出，并有与实物对应的首次工厂验收记录。外部读数设备可由客户工位提供。交付的传感器本体应已能将外力转换为可测量信号。

对同一工单，查验主要钢制来料在接收及整个加工期间的客户所有权、成品仪器的客户所有权、可单独识别的加工费，以及在工厂交界处完成的验收和首次实物交还。将合同或订单及费用凭证与接收和放行记录对应。服务是已收费的工厂转化。收到的承载件和交还原所有者的成品仪器，均作为实物保管交接单独登记。

CPC 3.0 第 88 部门适用于对他人拥有的实物投入进行加工的服务。成品归服务商以外的单位所有，服务价值按加工费计算。子类 88745 将这些条件应用于测量、试验、导航和控制设备的制造服务。ISIC Rev. 4 的 2651 类印证了测量仪器制造活动的归属。CPC 3.0 的 482 组为完整测量仪器提供货物侧背景。PCB 报告曾对客户提供的螺栓进行力测量用途的改造。Texense 展示利用客户来件制成有线测量仪器并逐件进行工厂校准。Force Logic 独立提供利用客户结构来件的制造服务。公开资料支持该路线和产出类型。用实际工单证实所有权、加工费、民用工业用途、验收和交还。（`unsd-cpc3-measurement-services-2025`、`unsd-cpc3-structure`、`unsd-isic4-measuring-equipment`、`pcb-custom-load-2013`、`texense-sgda-catalog`、`force-logic-custom-manufacture`）

排除仅向客户交付读数的临时仪器布设、仅涂覆或仅粘贴、未组成完整仪器的散件、未获得新传感功能的承载五金件、服务商自有并销售成品的制造、已有传感器的维修或再校准。排除独立试验或校准服务、现场仪器布设或安装、下游运行、衡器、控制系统、遥测、软件和配置，以及医疗、航空航天、军事和涉及关键安全功能的用途。新仪器的首次检测属于工厂服务。本规则用于事后清单建模和记录核查。（`unsd-cpc3-measurement-services-2025`、`unsd-isic4-measuring-equipment`、`texense-sgda-catalog`、`force-logic-custom-manufacture`）

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.measuring-testing-navigating-and-control-equipment-manufacturing-services |
| classification_refs | CPC 3.0 `88745`，限于按第 88 部门加工费和所有权条件首次制造客户所有的有线工业力传感器 |
| covered_products | 将客户备妥的无传感功能钢制承载件在工厂制成一台全新的完整有线力传感器 |
| excluded_products | 临时仪器布设、散件、未新增测量功能的承载五金件、服务商自有成品的销售、维修、仅校准或仅试验、安装及第 1 节排除的特定用途 |
| representative_product | 一台可单独识别的完整有线力传感器，用于固定式民用工业工位的常规测量 |
| production_route | 查验钢制件来料、工厂转化、仪器首次检测、验收后在工厂交还 |
| market_state | 客户所有的仪器首次在工厂验收交还时完成的收费服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 由客户所有的无传感功能钢制承载件制成新有线力传感器的工厂转化服务 |
| How much | 首次在工厂交还时已验收的 1 台完整仪器 |
| How well | 放行仪器具有可追溯序列号或唯一件号，并具有独立的有线力测量信号。首次工厂检测满足对应工单或规范版本的验收条件。 |
| How long or cycle | 从有据可查的接收到首次在工厂验收交还的一次闭合生产周期，含同一工单可归属的返工和复验 |
| reference_flow_link | `completed_force_transducer_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 新制有线工业力传感器的代加工服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品计数单位组 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | item |
| 必需限定信息 | 同一工单的费用和主要投入与成品仪器所有权凭证, 制造场址和统计批次时段, 来料件号与原有无传感状态, 成品件号及版本, 固定式民用工业用途, 声明的有线力测量输出和验收条件, 首次检测及交还记录, 剩余物处置责任 |

每台可唯一识别且验收交还的仪器计一次服务。复验、另列收费项或厂内流转均不增加服务件数。所测力值、仪器实物质量及加工费均不用于换算参考件数。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_unique_service` | `completed_force_transducer_service`、`accepted_transducer_out` | 物品数量 | item | 将每个唯一成品件号与来料、适用规范、首次验收及实物交还对应。分别记录服务和实物件数，并核对两者一一对应。 |
| `measure_steel_custody` | 客户钢材收支 | 质量 | kg | 采用扣除皮重的来料及去向重量或可追溯工单记录。将估算的留存钢质量与实测成品净质量核对，服务商增加的材料另行计量。保留实际称重基准、日期和分辨率。 |
| `measure_metered_electricity` | `grid_electricity_in` | 能量 | kWh、MJ | 按设备或经核对的电表保留分时段 kWh。关联数据集使用 MJ 时才按 1 kWh = 3.6 MJ 换算。制造、返工及验收放行检测的读数区间不得重叠。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 在工厂接收的已备妥钢制承载件，身份可识别，有可追查的客户所有权及原有无传感功能的记录 |
| starting_condition_role | 客户所有的主要转化前景实物投入 |
| product_classification_scope | 明确收费的完整有线力传感器首次制造，至工厂验收并交还 |
| recursive_input_rule | 待用部件、夹具工序及复验均在工单内部处理。货物和服务合并建模时，仅关联一次实际客户来件与适用的背景流。 |
| upstream_dataset_requirement | 服务模型计入可归属的服务商供料、电力及服务商负责的废物处理。在客户货物模型中另行关联来料制造及厂外物流，并保留已损失或报废的客户来件。 |
| disclosure | 声明统计批次和时段、过程及电表覆盖范围、适用部件与放行版本、加工费和两项所有权、物料责任与剩余物去向，以及未量化交换。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_job_gate` | 每个纳入的工单或闭合子批次 | 将来料和成品的所有权及独立加工费凭证与实际进厂接收、首次验收及交还对应。存在缺失关联，或加工服务和货物价款混合且无法查明加工费的工单不纳入。 | `unsd-cpc3-measurement-services-2025`；`unsd-isic4-measuring-equipment` |
| `boundary_factory_records` | 接收、转化和首次放行 | 纳入可归属的接收、搬运、材料、转化、同单返工、首次检测和实际出厂包装。纳入直接能源和有依据的共用能源，将额外实测交换列为独立条目。排除钢制来件的先前制造、厂外运输、现场作业、下游运行及仪器最终报废。 | `pcb-custom-load-2013`；`texense-sgda-catalog`；`force-logic-custom-manufacture`；`eu-pef-method-2021` |
| `boundary_transfer_fates` | 客户财产、拒收件和已收集废物 | 客户实际接管时，将未用件与拒收件登记为实物退回。剩余物进入废物处理路线时，记录实际产生者、接收方和处理方式。保留客户钢材损失的所有权和责任。每项处置只计一次，对归于本服务的处理只关联一次，披露计入客户单独模型的处理责任。 | `unsd-cpc3-measurement-services-2025`；`eu-pef-method-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `member_receipt` | 来件接收和保管 | required | 每个适用工单 | 识别并核对客户钢制来件及未用退回 | 参考流 1 item |
| `factory_conversion` | 转化和同单返工 | required | 每个适用工单 | 核算领用增加材料、物料损失及可归属工厂资源 | 参考流 1 item |
| `factory_release` | 首次检测和验收交还 | required | 每个适用工单 | 查验首次验收放行并登记相应的两项出厂交换 | 参考流 1 item |

各清单条目为跨越工厂交界的交换，归于负责证据的过程。实际新增材料、耗材、包装材料、公用工程、各类废料及直接排放，逐项作为独立交换记录。认定不存在某项交换时须有查验凭证，数量或去向未查清的应作为缺口披露。基本流应根据现场证据识别实际物质和受纳环境介质。

### 过程：来件接收和保管（`member_receipt`）

#### 输入

##### 产品流

###### 接收保管的已备妥钢制承载件（`steel_member_in`）

登记可追溯的客户来件及其已备妥且无传感功能的状态。保留件号、批号、规范及钢材净质量。

- 选定流：已备妥的无传感功能钢制承载件
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属接收净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-measurement-services-2025`；`pcb-custom-load-2013`

#### 输出

##### 产品流

###### 退还的未用钢制承载件（`unused_member_return`）

符合条件的未用件在原客户实际接收时登记退回。未改动且仍在厂内的部件计入期末库存。

- 选定流：未用的已备妥钢制承载件
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属实物退回净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-measurement-services-2025`

### 过程：转化和同单返工（`factory_conversion`）

#### 输入

##### 产品流

###### 金属箔式应变计（`foil_gauge_in`）

依据领料记录，按应变计规范登记净领用量，追查在合格品、返工及拒收件中的实际使用。

- 选定流：金属箔式应变计
- 流属性/单位：物品数量 / item
- 数量规则：领用件数扣除未用退料，按范围内存量调整后归一到每参考流。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`texense-sgda-catalog`

###### 绝缘铜芯信号线缆（`signal_cable_in`）

按线缆规格，用净领用重量或实测长度和经核实的同规格线密度，得到可归属线缆质量。与应变计和其他增加材料分别登记。

- 选定流：绝缘铜芯信号线缆
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属线缆净耗用量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`texense-sgda-catalog`

###### 电网电力（`grid_electricity_in`）

汇总场址可归属的电网用电，有独立读数时包括首次检测及返工。研究中说明供电地域、时段及实际用电点。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流的可归属无重复用电总量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

#### 输出

##### 废物流

###### 送废物处理的分拣钢边角料（`steel_offcut_out`）

用于从客户来件分离并实际按废物处理或回收安排交出的钢材。可用材料退回、混合电子拒收件及留库材料应分别核算。

- 选定流：分拣钢边角废料
- 流属性/单位：质量 / kg
- 数量规则：每参考流的经核实可归属且交往已记录处理方的钢边角料质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

### 过程：首次检测和验收交还（`factory_release`）

#### 输入

##### 产品流

###### 交还用瓦楞纸箱（`handback_carton_in`）

瓦楞纸箱仅在可归属工厂交还时登记。采用实测或经核实的纸箱净质量，内衬和其他包装材料分别计入各自交换。

- 选定流：瓦楞纸箱 `4f197bec-7b3b-11dd-ad8b-0800200c9a66`
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属瓦楞纸箱净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_carton_mass`
- 来源：`eu-pef-method-2021`

#### 输出

##### 产品流

###### 已完成的制造服务（`completed_force_transducer_service`）

对每一计数，关联适用收费约定的完整有线力传感器唯一件号及其首次验收交还。

- 选定流：新制有线工业力传感器的代加工服务
- 流属性/单位：物品数量 / item
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-measurement-services-2025`；`texense-sgda-catalog`

###### 验收并交还客户的仪器实物（`accepted_transducer_out`）

核对仪器序列号和客户实际接管记录。进行物料核对时，另行记录仪器经核实的净质量。

- 选定流：新制有线工业力传感器
- 流属性/单位：物品数量 / item
- 数量规则：每参考流交还 1 台仪器。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`unsd-cpc3-measurement-services-2025`；`texense-sgda-catalog`

##### 废物流

###### 整机拒收后送废物处理的传感器（`rejected_transducer_out`）

实际以混合废物形式交处理方时，登记完整拒收仪器。待返工或退回客户的仪器应按实际库存或实物交接记录。实物拆分的组分另列。

- 选定流：拒收的废弃有线力传感器
- 流属性/单位：质量 / kg
- 数量规则：每参考流的可归属且交往已记录处理方的完整拒收仪器净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-pef-method-2021`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_order_direct` | 专用资源和可归属拒收件 | 将直接资源、首次检测、复验、同单返工以及最终拒收负荷归于实际发生的闭合工单或子批次。先计入上述负荷，再除以验收放行数。未验收放行任何仪器的工单没有服务分母。此类已记录且可归属的失败损失，只可计入同一路线的代表性批次，并披露依据。 | `eu-pef-method-2021` |
| `allocate_shared_equipment` | 共用电表和设备 | 优先以直接读数拆分。对于实际共用且未拆分的余量，可用同一时段实测功率和设备时长，或负荷相近设备经验证的运行时长比例，覆盖纳入和其他工单。核对子表和余量可还原总表。缺少有效分配指标时，将份额作为未解决事项并说明覆盖度。订单价格用于界定服务边界。 | `eu-pef-method-2021` |
| `allocate_custody_and_residuals` | 实物交还、回收钢材与拒收件 | 将验收交还实物作为与服务配对的实物产出。成品实物交还、未用客户钢材和拒收件均不增加服务计数或共产品分配。记录实际接收方，适用的回收或处理路线仅采用一次本研究声明的废物建模方法。只知道进入一般回收渠道时，不计回收抵扣。 | `unsd-cpc3-measurement-services-2025`；`eu-pef-method-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_custody` | `member_receipt` | 适用性与客户来件收支 | 合同、发票和收货凭证 | 工单号、费用行、各交界所有权人、件号、初始状态、接收日期、钢材质量、库存及退回记录 | 将签署条款、单列费用凭证、收货检验按批次或序列号关联，采用扣皮净重或核实的供应商重量 | item、kg | 每个适用工单及流转环节 | 闭合工单日期及期初期末库存截点 | 声明工厂的接收及生产库存范围 | 按工单和件号核对，将客户实物保管单独保留 | 所有权、费用、来料状态凭证、衡器分辨率及有日期的实物交接台账 |
| `cp_conversion_records` | `factory_conversion` | 增加材料、返工和公用工程 | 领料单、工单和电表时段记录 | 工单和零件编号、实际领退料、库存变化、增加材料质量、电表编号、覆盖时段、设备分钟、返工及原因 | 将实际净领用量、电表读数、共用分配指标和返工匹配到各符合条件的工单 | item、kg、kWh、min | 每次作业与计量时段 | 同一匹配批次，含可归属返工及首次检测 | 声明工作站和总表与子表覆盖范围 | 按实际物料种类和互不重叠的用电时段汇总，再归一到已验收服务 | 电表图及核查记录、领料单、工时记录以及共用能源核对 |
| `cp_release_and_fate` | `factory_release` | 验收、交还和剩余物去向 | 序列号放行凭证、实物交接单及处置台账 | 来料和成品件号、适用版本、力输出验收凭证及日期、交还凭证、如有实测的仪器净质量、使用时的瓦楞纸箱净质量、拒收件号、剩余物质量、所有权人、接收方及处理方式 | 按件关联首次检测结果和交还，将实测或票据所列剩余物数量与实际接收方和处置结果核对 | item、kg | 每次检测、交还、退回及废物转移 | 同一工单或子批次直至最终核对，保留迟到票据的日期 | 工厂放行交界和首次有凭证的去向 | 首次验收件号去重，按实际产出和去向仅汇总一次 | 签署的放行或验收凭证、交接凭证及适用的转移或处理单据 |
| `cp_carton_mass` | `factory_release` | 瓦楞纸箱 | 包装领用记录和放行单 | 工单、交还件号、纸箱规格、领用及退回件数、实测纸箱净质量或已验证的单箱净质量 | 称量空纸箱或使用对应规格有凭据的单箱质量，仅归入跨越工厂交界的纸箱 | kg | 每次带包装交还 | 同一制造批次与放行日期 | 声明工厂的包装工位 | 每参考流 | 包装领用与交接记录、衡器核查或已验证的重量规格 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_closed_order_count` | `completed_force_transducer_service`、`accepted_transducer_out` | N = 有匹配记录且首次验收和工厂交还的唯一仪器数量。仅在闭合批次且 N 大于零时，将各可归属交换量除以 N。同一件号重复放行只计一次。 | 适用性字段, 检测及保管记录, 分配后交换总量 | 验收件数 N 以及每参考流清单 | `unsd-cpc3-measurement-services-2025`；`eu-pef-method-2021` |
| `calc_steel_custody_balance` | 主要钢材和服务商增加材料 | 期初钢材加接收钢材等于期末钢材、验收仪器中留存的钢材、未用件或拒收件退回的钢材及实际钢材损失之和。同一批次和称重口径按 kg 比对。完整拒收仪器中的钢材份额从整机质量中单独计入钢材台账。用净领料、使用、剩余物及库存单独核对服务商增加材料。 | 期初期末库存, 接收质量与净重, 退回, 材料耗用及最终去向 | 钢材和增加材料收支及有记录的差额与不确定性 | `eu-pef-method-2021` |
| `calc_site_electricity` | `grid_electricity_in` | 将专用读数与剩余电表时段的可归属份额相加。分配某时段时，将范围内等效设备工时指标除以该时段可比设备总指标，再乘以余量读数。需要时将 kWh 乘以 3.6 得到 MJ。 | 专用及总表读数, 时段, 经核实的设备分配指标, 声明单位 | 每参考流可归属能量及余量覆盖度 | `eu-pef-method-2021` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_complete` | 每个纳入工单 | 证据应明确同一工单的来料和成品所有权、实际费用、原有无传感状态、新增力输出功能和首次工厂验收交还。 | 可关联的订单、费用行、来料证据和签署的验收及交接凭证 |
| `quality_cohort_matched` | 清单和分母 | 分子、验收件数及共用分配指标须匹配版本、场址、库存截点和生产条件。未核实之前，单独报告暂扣件、重启返工和未核对的库存。 | 闭合工单台账、库存截点、唯一件号核对和电表时段图 |
| `quality_missing_data` | 耗用、废物与排放 | 说明计量覆盖度、计量校准与替代数据限制、剩余物责任及未解决的交换身份或数量。只有证据支持时方可记录无此交换，并将不能解释的缺口标为不完整。 | 场址记录、计量不确定性、供应规格、电表和废物记录及缺口登记 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `val_route_eligibility` | 适用性与记录 | 当所有权、独立加工费、原有无传感状态、完整有线力输出、民用工业用途或首次验收交还缺少匹配证据时，判定不符合。仅交付维修或测量读数时，作本规则范围外处理。 | `unsd-cpc3-measurement-services-2025`；`unsd-isic4-measuring-equipment`；`texense-sgda-catalog` |
| `val_service_count` | 参考和归一化 | 参考流须为一项服务产品输出，每件服务对应一项可独立追溯的实物交还。将去重验收件号与 N 及各归一化量核对。标记重复件号、未完成件、遗漏的返工及分母为零。 | `unsd-cpc3-measurement-services-2025`；`eu-pef-method-2021` |
| `val_energy_and_fates` | 物料和能源收支 | 核查验收件、退回件、拒收件和暂扣件的时间顺序、库存及实际去向。以明确的计量不确定性核对物料差额。核对电表总量并扣除重叠量。缺少物料去向、无证据零值、遗漏制造负荷或未解释差额时判为不完整。 | `eu-pef-method-2021` |
| `val_native_and_disclosure` | 数据集发布 | 发布原生格式数据集前，以实际方向、选定流身份、流属性、单位和地域范围核查每项原生流，分别记录未解决项和披露。本规则未提供通用清单范围、认证或使用性能值。 | `eu-pef-method-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 特定场址已完成制造服务的 secondary_dataset |
| downstream_use | 在客户货物模型中将服务与匹配的客户钢来件来源、损失及外部运输合并，实物交还只计一次。 |
| allowed_use | 路线、所有权、边界和用途相同且已测量或披露记录覆盖范围的闭合批次 |
| excluded_use | 产品全生命周期、临时或现场仪器布设、仅校准、自营销售、软件与控制、医疗、航空航天、军事或关键安全用途，以及性能或合规声明 |
| required_metadata | 场址、观测日期、工单与件号关联、钢来料的规范和状态、所有权和费用依据、验收配置和交界，以及服务商和客户责任划分 |
| required_quality_disclosure | 电表覆盖率、共用指标及其核对、质量计量不确定性、返工和拒收份额、剩余物责任和去向、原生身份与前景记录缺口以及替代数据 |
| update_trigger | 边界、费用或所有权条件、来件、验收仪器系列、场址能源或分配方法及剩余物处理路线变更 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-measurement-services-2025 | official_guidance | [联合国统计司《CPC 3.0 版解释性说明》，2025 年 6 月 30 日，第 473、481 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 第 88 部门的服务所有权、费用定义及子类 88745 |
| unsd-cpc3-structure | official_guidance | [联合国统计司《CPC 3.0 版分类结构》](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | 482 组提供完整测量仪器的货物侧分类语境 |
| unsd-isic4-measuring-equipment | official_guidance | [联合国统计司《ISIC Rev. 4 类别 2651：测量、试验、导航及控制设备制造》](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2651) | 测量仪器制造及其与安装活动的划分 |
| pcb-custom-load-2013 | literature | [PCB Load & Torque 定制测力方案，2013 年 9 月 25 日](https://www.pcb.com/about/press-room/2013-press-releases/13_9_25_pcb_load_and_torque_offer_custom_solutions) | 曾将客户提供的螺栓制成测力用途的仪器 |
| texense-sgda-catalog | handbook | [Texys 的 Texense 传感器目录，载荷及力传感器，SGDA，第 76 页](https://catalog.texense.com/texense-catalog.pdf) | 以客户来件制成具有独立力测量信号的有线仪器，并逐件校准 |
| force-logic-custom-manufacture | literature | [Force Logic UK 定制载荷传感器及力测量方案](https://www.force-logic.co.uk/custom-solutions/) | 独立供应商提供基于客户结构来件的制造，以及区别于仅粘贴的完整传感器输出 |
| eu-pef-method-2021 | official_guidance | [欧盟委员会建议 (EU) 2021/2279，附件 I](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02021H2279-20211230) | 清单质量、过程拆分、分配与处理原则 |
