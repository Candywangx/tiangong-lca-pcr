---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.agrochemical-product-manufacturing-services
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 常规非生物草坪除草剂委托制造服务

## 1. 范围与适用性

本规则用于工厂回顾性环境核算，涵盖将客户拥有的实物投入有偿加工为一种完整成品的委托制造服务。所声明产品为已在相应市场合法销售的常规非生物草坪除草剂，面向普通民用销售。委托方须始终拥有主要投入、在制品和成品。核实所建模订单的单列加工收费及相互匹配的保管和验收记录。参考门为完整成品在工厂首次有记录的授权验收。 [unsd-cpc3-2025; scotts-formulation-agreement]

Scotts 公开披露的历史《配制协议》记录了实际为委托方加工商业草坪及园艺成品的有偿服务。第 2.1、9.1.6、9.3.1 和 10.1 节支持约定加工、单列报酬和客户对投入及成品的所有权，并须考虑协议例外。排除另行出售的成品及适用所有权例外的订单。Grotech 从服务商角度区分客户自有实物的委托加工与承制方自行采购的合同供货。欧洲化学品管理局说明了委托加工的一般安排。每项研究须以该订单在当时的合法上市、连续所有权、单独付费和首次验收记录为依据。 [scotts-formulation-agreement; grotech-agrochemical-toll; echa-toll-manufacturer]

CPC 3.0 小类 88424 和第 88 部类说明支持该服务的分类。ISIC 第 4 次修订版 2021 类佐证其制造活动，并将其与肥料制造区分。自行生产并出售除草剂属于 CPC 34663 下的货物生产。单独包装、肥料制造和农业施用不属于本规则范围。生物产品、单独委托的产品开发、初级化工制造以及下游活动也在范围之外。 [unsd-cpc3-2025; unsd-isic4-agrochemical]

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.agrochemical-product-manufacturing-services |
| classification_refs | CPC 3.0 88424 农用化学品制造服务的较窄范围，接受决定见规范映射。 |
| covered_products | 将客户自有实物投入有偿加工为一种已在相应市场合法民用销售的常规非生物草坪除草剂完整成品。 |
| excluded_products | 自营供货、单独包装、肥料制造、农业施用、生物产品、单独产品开发、初级化工制造及工厂门后的活动。 |
| representative_product | 一种已上市的常规非生物草坪除草剂，在工厂首次验收时为客户自有的完整成品。 |
| production_route | 对一项单独收费的实物加工服务开展回顾性核算，以有记录的工厂收料和首次授权验收为界。 |
| market_state | 工厂门处完整的客户自有成品，以实际验收湿态的净质量计，排除容器和包装。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按合同完成将客户自有实物投入加工为所声明草坪除草剂完整成品的服务。 |
| How much | 首次获工厂授权验收时，每 1 千克净湿态成品对应的服务。 |
| How well | 按同一订单，对已上市成品的各个独立分份作出有记录的客户验收决定。保存验收决定、授权角色和日期。 |
| How long or cycle | 自订单有记录的收料起，至对应成品分份首次获工厂授权验收。后续环境去向凭证须与其起因所属批组关联。 |
| reference_flow_link | lawn_herbicide_toll_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 验收合格的常规非生物草坪除草剂委托制造服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 订单及单列加工费; 客户的连续所有权; 声明市场和历史合法上市状态; 工厂场址及报告期; 受控记录中的验收成品标识; 首次验收日期及授权角色; 唯一验收分份标识及经校准的净湿质量; 期初和期末保管库存及验收后库存账户; 公用工程归属和环境去向 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_net_mass | lawn_herbicide_toll_service; accepted_article_return | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 将各唯一首次验收分份的实测净湿质量合计为 Q。使用经校准的净重读数，或同一分份配对实测的毛重和实际皮重。排除包装和容器、待定和拒收分份及重复授权。 |
| meter_basis | grid_electricity_lv; tap_water | 各交换的原生流属性 | 分别为 MJ 和 m3 | 保留原始计量单位及边界。以 kWh 记录的电力按 1 kWh = 3.6 MJ 换算一次。自来水采用实测 m3。分别记录的公用工程用量和质量台账按相容基准核对。 |
| cohort_basis | 所有清单行 | 各交换的声明流属性 | 行单位 | 将每项数量与同一场址、成品和验收批组匹配，计入经归属的跨期记录。各批组交换总量只除以正值 Q 一次。开票数量、入厂质量和折干质量具有各自的基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户自有实物投入由工厂登记接收并保管，归于具有单列加工费、符合法定条件且对应所声明成品的订单。 |
| starting_condition_role | foreground_boundary |
| product_classification_scope | CPC 3.0 客户拥有实物投入的农用化学品制造服务中的较窄范围，仅涵盖一种完整的常规非生物草坪除草剂。 |
| recursive_input_rule | 在保管台账中保留内部及跨期移动，既有负荷只随对应记录结转一次，并按实际发生处记录新增负荷。单独供应的产品保留各自的上游记录。 |
| upstream_dataset_requirement | 保管数量与承制方加工服务分别核算。客户产品系统分别链接上游投入和加工服务一次，边界之外实际发生的下游处理另行链接。 |
| disclosure | 保存订单及加工费、所有权及保管、历史上市证据、验收和质量计量基准、加工及验收后库存账户、分配依据、已记录的环境去向和证据缺口。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order_and_title | lawn_herbicide_toll_order | 仅纳入同一订单上单独付费、客户连续拥有物料和成品且有历史合法上市依据的完整成品实物加工。保存匹配的收料、保管和首次验收凭证。排除自营销售和所有权例外。 | unsd-cpc3-2025; scotts-formulation-agreement; grotech-agrochemical-toll; echa-toll-manufacturer |
| b_gate_and_packaging | lawn_herbicide_toll_order; accepted_article_return | 加工核算止于完整成品首次获工厂授权验收，以实测净湿质量计。验收分份仍留在厂内时，记录转入独立的验收后保管账户，两边使用相同分份标识和质量。实物移动须另有证据。分别记录包装皮重和单独发生的包装负荷。将单独包装合同及工厂门后活动分列。捆绑负荷无法厘清时，暂缓给出单独加工结果。 | unsd-cpc3-2025; scotts-formulation-agreement; eu-env-footprint-2021 |
| b_environmental_fate | lawn_herbicide_toll_order | 纳入可归属于批组的公用工程和厂内环境管理负荷。将事后取得的记录关联至产生负荷的事件。区分厂内留存、退还客户、废物或废水外部转移及有记录的直接环境排放。对各去向保留报告基准和不确定性。台账差额在有去向证据前保持未确定状态。 | eu-env-footprint-2021 |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| lawn_herbicide_toll_order | 委托加工与工厂验收 | required | 同一订单内以客户自有实物加工，具备单列加工费、历史合法上市依据、实测且为正的首次验收净湿质量和可归属的环境记录。 | foreground | lawn_herbicide_toll_service |

### 过程：委托加工与工厂验收（`lawn_herbicide_toll_order`）

将工厂作为单一前景过程核算。客户来料保管、未用物料退回、包装皮重及期初期末库存作为各自核对的整批记录保存。公开规则提供适用的完整成品和公用工程交换身份。对未解决的原生交换身份和单独记录的环境去向，在受控记录中保留相应依据供审查。场址正式记录确认直接排放时，分别保存受纳环境介质和不确定性，和交付废物接收方或排入管网的转移独立记录。分别标记有据可查的缺失交换、数量缺口和去向未知。公开来源支持商业范围和核算方法，未确立可移用的场址数量或范围。 [scotts-formulation-agreement; eu-env-footprint-2021]

#### 输入

##### 产品流

###### 低压电网供电（`grid_electricity_lv`）

仅当场址和供电方记录证实电网以 220 V 或 380 V 交流电向终端用户供电，且供应边界包含中压至低压配电变压器损耗及末端配电线损时采用。将归属读数与供电计量表核对。电压等级不同或损耗边界未经证实时，保留实际观测数据，待相容身份核实后再绑定。

仅在记录证实终端电网交流供电低于 1 kV、实际为 220 V 或 380 V 且已含输配电和变压损耗时绑定此 UUID。损耗只计一次。其他供电情形另选匹配的当地流。

- 选定流：低压交流电网电力（<=1 kV终端级） `61076dd1-4ccb-5298-89df-6a5d318f1eeb`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：归属该批组的实测电量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：基于采集记录的计算（`calculated_from_collection`）
- 采集协议：`cp_electricity`
- 来源：eu-env-footprint-2021

###### 自来水（`tap_water`）

仅用于有计量记录、经处理达到饮用水标准的市政管网供水，并核实实际供水方、所在地和交付边界与所用数据集相容。实测 m3 使用原生附加体积属性（槽位 1），原生参考属性（槽位 0）为质量。外部计量读数与内部循环水和废水分别核算。其他供水或相容性未经证实时，保留实际观测数据，待相容身份核实后再绑定。

- 选定流：自来水 `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- 流属性/单位：体积 / m3
- 数量规则：归属该批组的实测自来水量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：基于采集记录的计算（`calculated_from_collection`）
- 采集协议：`cp_tap_water`
- 来源：eu-env-footprint-2021

#### 输出

##### 产品流

###### 验收合格的常规非生物草坪除草剂委托制造服务（`lawn_herbicide_toll_service`）

将单列收费的加工服务作为唯一定量参考，以验收成品的千克当量计。实物质量台账排除该服务项。

- 选定流：验收合格的常规非生物草坪除草剂委托制造服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; scotts-formulation-agreement

###### 验收合格的常规非生物草坪除草剂（`accepted_article_return`）

将整批验收成品作为转出加工边界的客户自有库存。将首次授权、唯一分份标识及实测净湿质量与实物交接凭证匹配。验收后仍在厂内的库存则与独立的验收后账户入账记录匹配。实际移动凭独立的保管交接证据记录。转出质量从加工期末库存中排除，配对的服务参考单独核算，不计入实物质量核对。

- 选定流：验收合格的常规非生物草坪除草剂
- 流属性/单位：质量 / kg
- 数量规则：实测验收净湿质量 Q 除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：unsd-cpc3-2025; scotts-formulation-agreement

##### 废物流

###### 交付处理的拒收草坪除草剂成品（`rejected_article_to_treatment`）

用于有凭证确认已交给有资质废物接收方的整批拒收成品。记录废物净质量和已查明的去向。留存库存或实物退还客户应记入保管台账，并跟踪其实际去向。

- 选定流：交付处理的拒收草坪除草剂成品
- 流属性/单位：质量 / kg
- 数量规则：有记录且归属该批组的废物净质量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-env-footprint-2021

###### 转交外部处理的废水（`offsite_wastewater`）

适用于一条有独立记录、通向外部处理接收方的废水交接界面。保存实际计量的移交体积、去向及接收凭证。直接排入环境的情形另行记录。

- 选定流：转交外部处理的废水
- 流属性/单位：体积 / m3
- 数量规则：有记录且归属该批组的外部废水移交量除以 Q
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：过程输出（`process_output`）
- 证据类型：方法公式（`method_formula`）
- 来源：eu-env-footprint-2021

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_shared_site_loads | 场址公用工程及环境管理 | 将可直接观察的负荷归属到对应订单。对共用负荷，先依据有记录的计量或保管边界进行细分。对剩余共用负荷使用有证据的因果指标分配，将包括闲置和不合格用途在内的各份额与实测总量核对，并披露不确定性。重大共用负荷缺乏归属依据时，暂缓给出可比较结果。 | eu-env-footprint-2021 |
| a_stock_and_rework | 待定分份、返工及未成功订单 | 按记录将库存及其负荷随来源或接收订单保留。内部移动在外部平衡中抵销。发生的各项负荷和各首次验收分份分别只计一次。未成功订单的负荷保留其有凭证的归属原因。验收质量为零的批组无每千克结果。 | eu-env-footprint-2021 |
| a_service_and_article | 加工服务、实物成品和残余物 | 将可归属订单的加工负荷计入服务。成品及其他退回作为实物保管交接，客户既有库存的交接不产生重复分配或收益抵扣。对存在的独立有用产出记录其依据，并在比较数据集前明确边界。按实际去向记录废物处理，处理负荷只计一次。 | unsd-cpc3-2025; scotts-formulation-agreement; eu-env-footprint-2021 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_custody | lawn_herbicide_toll_order | 适用性及库存保管 | 签署合同、收费记录、上市依据和保管台账 | 订单标识、单列加工费、所有权条款、声明市场及合法状态凭证、场址、收料与退回凭证、带日期的加工库存和验收后库存、验收账户转移及单独记录的整批移动 | 将订单、合法状态证据与同一成品和期间匹配。依据合同与批次保管总量核查连续所有权。按唯一分份、净湿质量及日期，将各验收库存转移与首次验收和接收账户匹配。 | 订单、kg | 每一匹配订单及有日期的库存结算 | 从收料到验收，附跨期库存关联 | 指定工厂及保管范围 | 按订单、批次及账户核对所有权与有日期的库存。已转入验收后保管账户的分份从加工期末库存中排除。确认 Q 后，将可归属的实物交换归一化到每 1 kg 参考流。 | 已签协议、发票或结算凭证、正式上市证据和匹配台账 |
| cp_first_acceptance | lawn_herbicide_toll_order | 首次验收净质量 | 授权验收及称重记录 | 订单、唯一分份标识、日期、验收状态、授权、实测净质量或配对实测毛重和实际皮重、秤具记录 | 核对同一分份和配置的真实验收与称重记录。排除已作废的状态记录、重复授权及仍留存待定或已拒收的分份。 | kg | 每个验收分份 | 匹配批组的首次验收，追溯至来料 | 工厂验收门 | 汇总各唯一首次验收分份的净湿质量为 Q，并按每 1 kg 参考流报告。 | 签署的验收凭证、关联的称重读数和校准记录 |
| cp_electricity | lawn_herbicide_toll_order | 电网供电 | 公用工程仪表及归属台账 | 仪表和计费边界、供电方及场址、交付电压、变压器及末端配电线损边界、时段、读数、原始单位、订单关联和归属记录 | 根据供电方和场址记录核实终端供电及纳入的损耗。将实测供电量与可归属的订单记录核对，保存计量边界、排除项和原始单位。合计归属电量，将全部份额与实测供电总量核对，所需 kWh 至 MJ 的换算只做一次。 | kWh 或 MJ | 每个记录时段及每次核对 | 匹配订单批组所涉及的时段及可追溯的后续归属负荷 | 声明的终端供电边界 | 每 1 kg 参考流 | 供电方和场址供电记录、仪表读数、分配核对及单位记录 |
| cp_tap_water | lawn_herbicide_toll_order | 自来水 | 公用工程仪表及归属台账 | 供水方、所在地、经处理的市政管网供水依据、交付边界、仪表、时段、体积、订单关联和归属记录 | 核实实际供水方、所在地及供水交付边界与所用数据集相容。将实测外部供水量与可归属记录核对，并保留水源与边界。合计可归属的实测供水量，并与外部计量读数核对全部份额。 | m3 | 每个记录时段及每次核对 | 匹配订单批组所涉及的时段及可追溯的后续归属负荷 | 声明的市政管网交付边界 | 每 1 kg 参考流 | 供水方和交付记录、仪表读数及归属核对 |
| cp_environmental_fate | lawn_herbicide_toll_order | 残余物去向和报告覆盖 | 库存处置、移交、处理和正式环境记录 | 关联订单或批组、记录日期、处置类别、报告量及基准、接收方或环境介质、接收凭证或正式报告、不确定性 | 将各记录去向与来源批组、实测量或正式报告量匹配。查验接收记录，分列外部处理和直接排放，保留证据缺口。 | 按记录为 kg 或 m3 | 每个归属事件和期末核对 | 批组期间，后续去向与来源关联 | 工厂环境边界和首个有记录的接收去向 | 按不同去向合计相容数量并将归属量归一化到每 1 kg 参考流。分别保留数量缺失和去向未知。 | 关联记录、实测量、接收凭证及不确定性评估 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_acceptance | lawn_herbicide_toll_service; accepted_article_return | Q 为符合条件且唯一的首次验收分份的实测净湿质量之和，单位为 kg。对同一批组确认连续所有权和单列加工费。仅在 Q 为正时归一化。 | cp_order_custody; cp_first_acceptance | 验收净湿质量 Q | unsd-cpc3-2025; scotts-formulation-agreement |
| calc_custody_reconcile | 实物保管台账及环境去向 | 按相容的质量和状态，将加工期初库存和外部收料同验收转移、其他有记录的出界质量及加工期末库存核对。将各验收转移与实物交接凭证或独立的验收后库存入账记录匹配。核对分份标识及净湿质量，并将该质量从加工期末库存中排除。全厂实物台账将内部账户转移与实际移动分别记录，并保留仍在厂内的验收库存。避免重复计入废物转移及有报告的直接排放。先核实时间差和不确定性，再归属差额的去向。 | cp_order_custody; cp_first_acceptance; cp_environmental_fate | 经核对的实物库存总量及明确列出的未归属差值 | eu-env-footprint-2021 |
| calc_attribution_normalize | 所有清单行 | 将各批组归属交换量除以同一正值 Q。保留各分子的实测属性和单位。验收整件成品为 Q 除以 Q，配对服务为 1 千克。实物平衡只记成品。 | cp_order_custody; cp_first_acceptance; cp_electricity; cp_tap_water; cp_environmental_fate | 每 1 kg 参考流对应的各项交换 | unsd-cpc3-2025; eu-env-footprint-2021 |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligible_order | 订单、合法状态和所有权 | 证明同一建模订单和完整成品实际发生有偿加工、具备历史合法上市状态且客户连续拥有所有权。 | 已签合同、加工费结算、上市凭证和匹配保管台账 |
| dq_first_mass | 验收和分母 | 核实首次授权及唯一验收分份、关联的经校准净湿质量、实际皮重或直接净重记录。将验收批组与来料保管、验收转移及归属记录匹配。 | 验收凭证、秤具数据、校准与核对记录 |
| dq_environmental_coverage | 公用工程、库存和环境记录 | 报告实测公用工程、库存及去向记录的覆盖度。核对共用数量，保留测量不确定性，将未解释损耗、缺失数量及未知去向保留为待查项。 | 仪表台账、库存及去向核对、实际去向证据及不确定性记录 |
| dq_native_identity | 参考流、保管及环境交换 | 在声明原生数据集可用前，验证独立的服务产品流身份及相容的原生质量属性和单位。验证每项适用实物或环境交换的原生身份，并明确列出未解决交换和场址证据。 | 原生记录和访问受控的场址依据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_order_eligibility | 订单、加工费和所有权 | 要求匹配证据证明单独付费的加工、客户连续所有权，以及历史订单期间合法上市的完整非生物成品。排除自营销售、所有权例外、单独包装记录和超出范围的成品类别或服务。 | unsd-cpc3-2025; unsd-isic4-agrochemical; scotts-formulation-agreement; grotech-agrochemical-toll |
| v_measured_reference | lawn_herbicide_toll_service; accepted_article_return | 要求唯一的 1 千克参考服务，依据首次获授权的唯一分份和实测净湿质量。标记毛重或带包装重量、重复验收、缺少授权和批组匹配不全。分母非正时暂缓归一化。 | scotts-formulation-agreement; eu-env-footprint-2021 |
| v_boundary_reconcile | 保管、公用工程、废物和直接排放 | 核查期初期末库存、有据可查的跨期负荷和可归属的共用负荷是否一致。检查转入验收后保管账户的各分份有成对的台账记录，且不再计入加工期末库存。实物移动需要独立的保管交接凭证。分别保留外部处理、直接排放和未解释差额。避免重复计入服务、实物保管和外部处理。 | unsd-cpc3-2025; eu-env-footprint-2021 |
| v_native_and_coverage | 交换身份和发布画像 | 应用两项公用工程原生绑定前，核实电力交付电压和损耗边界，并核实市政自来水供水方、所在地及交付边界。标记不相容或缺失的原生绑定、缺少转移或排放证据及观测覆盖不全。将覆盖度与已证实不存在的交换分开报告。待身份、数量和必需凭证核实后，方可声明形成可用的原生前景数据集。 | eu-env-footprint-2021 |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 门到门的回顾性前景服务清单，以每 1 千克验收净湿态草坪除草剂成品为准。 |
| downstream_use | 场址证据和原生身份核实后可作为二手数据集（`secondary_dataset`）使用。将加工服务一次链接至相应客户的产品模型，同时分别保留实物保管、上游投入和实际外部处理。 |
| allowed_use | 用于有据可查的相同成品、合法市场、所有权及收费模式、场址、工厂门和批组的历史环境核算。 |
| excluded_use | 场址作业、自营供货、单独包装、其他成品或市场状态、农业服务，以及将本场址结果用于通用或未经核实的场址。 |
| required_metadata | 订单及收费、所有权、历史合法上市状态、场址、期间、唯一首次验收、实测质量基准、保管核对、可归属公用工程记录、残余物去向及原生交换绑定。 |
| required_quality_disclosure | 测量与共用负荷归属的不确定性、已知和未知去向、覆盖缺口、未解决的原生身份和保密限制。公开路线佐证没有提供场址数量或可移用的范围。 |
| update_trigger | 所有权或加工费条款、历史适用性依据、参考门或称重基准、批组负荷归属、公用工程范围、环境去向或原生身份绑定发生变化。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [联合国统计司，CPC 3.0 说明，2025 年 6 月 30 日，第 473、478 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | 小类 88424 及第 88 部类关于服务收费及投入和成品归客户所有的边界。 |
| unsd-isic4-agrochemical | official_guidance | [联合国统计司，ISIC 第 4 次修订版 2021 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2021) | 佐证农用化学品制造活动和与肥料制造的区别。 |
| scotts-formulation-agreement | literature | [Scotts 投资者披露，已签署的历史《配制协议》，第 2.1、9.1.6、9.3.1 和 10.1 节](https://investor.scotts.com/static-files/6eaa9976-9f21-488a-a72c-2a5a31a4d332#page=194) | 实际商业草坪和园艺产品加工安排、收费、客户所有权及例外。 |
| grotech-agrochemical-toll | literature | [Grotech Production，农用化学品合同制造与委托制造](https://www.grotechproduction.co.uk/general-chemicals/contract-vs-toll-manufacturing-for-agrochemicals/) | 服务商区分客户自有物料的委托加工和制造商自行采购的合同供货。 |
| echa-toll-manufacturer | official_guidance | [欧洲化学品管理局，REACH 法规下的委托加工方](https://echa.europa.eu/documents/10162/17226/factsheet_toll_manufacturer_en.pdf) | 客户所有权和独立委托加工关系的一般背景。 |
| eu-env-footprint-2021 | method_factor | [欧盟委员会建议 (EU) 2021/2279，附件 I，第 4.5 至 4.6 节](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | 多功能性、基于实物的归属、清单证据和数据质量原则。 |
