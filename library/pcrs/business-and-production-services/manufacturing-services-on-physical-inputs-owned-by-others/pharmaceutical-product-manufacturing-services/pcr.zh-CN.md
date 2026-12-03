---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户所有的常规速释片剂受托加工服务

## 1. 范围与适用性

本规则用于对实际付费的商业生产订单进行回顾性环境核算。订单仅涉及一种已确立、合法、非管制、非生物类、非无菌的常规口服固体速释成品片剂。同一客户对主要实物投入及其形成的片剂保有所有权，直至成品首次在工厂放行并获验收。制造方收取可单独识别的加工服务费。订单、持续所有权、首次放行及场址计量记录均须对应同一成品批次，或对应同一场址中同品种的一组已核对批次。

本规则范围排除成品销售、研发以及其他剂型、生物类、无菌或管制产品业务，也排除对已制成品单独进行的灌装、包装、改标、检测或储存。仅有客户规格、实物保管、运输条款或成品发票，无法证明持续所有权、付费制造或符合要求的放行节点。

已签署的历史附件证明客户拥有主要投入并约定加工服务定价，同时记载了放行文件和运输风险的处理方式。与之对应的客户申报文件证明该供应商实际制造了速释成品片剂，并区分了另一项缓释产品后段服务。制造方随后就一般商业服务模式所作的会计回复，另行说明成品归客户所有以及服务在工厂放行时完成。上述公开文件无法证明历史附件下某一具体订单的成品所有权及已经验收的放行事件。另行披露的 Cadista 附件设有购买及所有权转移条款，说明仅凭加工服务费或客户提供材料无法认定成品所有权。每个数据集均须遵守下述订单级证据要求。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services |
| classification_refs | CPC 3.0 药品制造服务的较窄子集。联合国统计司第 88 大类说明要求实物投入属于其他单位、产出不归服务提供方所有，并以服务取得报酬。ISIC Rev. 4 第 2100 类将独立药品包装服务排除在制造之外。 |
| covered_products | 对唯一申报品种的常规口服固体速释成品片剂提供付费制造，客户持续拥有该成品直至有记录的首次工厂放行并获验收。 |
| excluded_products | 由制造方拥有并出售给客户的货物、对成品单独进行的灌装或包装、独立检测或储存、研发、未验收批次，以及生物类、无菌、管制或其他剂型产品业务。 |
| representative_product | 对一个已放行的历史批次提供付费制造，限于唯一申报品种的普通非管制、非生物类、非无菌常规口服固体速释成品片剂。 |
| production_route | 将场址内完整服务作为单一核算单元，依据历史记录进行回顾性核算。 |
| market_state | 归客户所有的成品片剂，已于工厂首次放行并获验收，尚未发运。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 使用客户所有的主要实物投入，为唯一申报品种的片剂提供并完成付费加工服务。 |
| How much | 对应 1 千克验收合格成品片剂净质量的服务量。 |
| How well | 同一订单项下可追溯的成品首次工厂放行，由该订单指定的有权验收方予以确认。 |
| How long or cycle | 单一场址中一个已完成订单的已放行批次，或已核对的同品种批次，自实物接收起至首次工厂放行并获验收。 |
| reference_flow_link | `accepted_service_out` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 通过验收的常规速释片剂受托加工服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 申报的成品片剂品种及适用范围声明; 单一场址及期间; 同一订单与批次的关联; 主要投入及成品的持续所有权; 独立可识别的服务费记录; 经授权的首次工厂放行及正值验收净质量; 可归属的场址公用资源与残余物记录; 适用范围及未解决流身份的披露。 |

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | 参考产品 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 以首次在工厂放行且获验收的 1 千克成品片剂净质量为归一化基准。采用同一已放行批组可追溯称重记录中已核对且为正的净质量。适用时扣除有记录的皮重。验收质量不含包装、留存库存、拒收品及待定量。 |

数量、标称单件质量、订单量、含包装毛重或发票金额均不能代替有记录的验收净质量。参考流所关联的清单行表示付费服务。对应的片剂实物交付单独列入实物核算，不重复计入已交付服务量。

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 申报场址在已记录的历史服务之前接收同一订单的主要实物投入，接收后由该场址代客户保管并可追溯。 |
| starting_condition_role | 有记录的客户所有实物保管投入，单独列示，与付费服务产出区分。 |
| product_classification_scope | 符合所有权及付费条件，仅限一种已确立的常规非管制、非生物类、非无菌口服固体速释成品片剂。 |
| recursive_input_rule | 分列接收库存、退回库存与服务参考流。扩展研究时，对另有记录的上游负荷仅关联一次。 |
| upstream_dataset_requirement | 场址服务数据不包含客户材料的上游历史。开展更宽范围的建模时，应取得单独记录来源的兼容上游数据集，并核查关联以避免重复核算。 |
| disclosure | 披露接收和放行事件、所有权和服务费证据、实物台账、可归属的场址公用资源覆盖范围、残余物去向及数据缺口。披露限于环境核算所需信息。 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualifying_order` | `factory_service` | 订单须同时证实客户对主要投入及形成的产出拥有持续所有权、已实际完成制造并单独收取可识别的费用，以及成品属于申报的片剂品种。所有权有争议或未经验证、报酬性质不明、缺少场址来源证据，或仅对已制成品提供服务的订单不得纳入。 | `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `unsd-isic4-pharmaceutical-manufacture`, `sec-patheon-manufacture-exhibit-2005`, `sec-cornerstone-quarterly-2009`, `sec-patheon-service-accounting-2011`, `sec-cadista-title-exhibit-2011` |
| `boundary_first_release` | `factory_service` | 场址边界始于有记录的客户所有实物保管接收，止于同一订单项下成品批次经授权在场址首次放行并获验收。开票、承运人装载或交付较晚时，仍须保留独立的放行事件标识和日期。无法配对的订单或批次暂不纳入。 | `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011` |
| `boundary_site_ledger` | `factory_service` | 纳入与批组直接关联的历史场址资源记录、实物保管和废物记录。上游材料生产与后续储存、运输及下游活动在场址核算边界之外。可归属的残余物处理单独关联至已核实的去向，并仅纳入一次。 | `ghg-protocol-product-standard` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `factory_service` | 历史工厂加工服务 | required | 已完成且符合范围的订单，具备直至首次工厂放行并获验收的同一场址配套证据。 | 单一场址核算单元 | `accepted_service_out` |

对研究有显著影响的其他公用资源和废物流，应按各自确切身份单独记录。未解决的实物流身份和数量应列为清单缺口，另行保留可取得的汇总质量和环境记录。即使较宽边界的清单尚不完整，有证据支持的验收净质量仍可用于计量参考流。实际场址排放仅在身份、排放介质、数量及批组归属均有独立记录时列入。确认确实未发生某项交换前，应核查计量及去向记录的覆盖范围。

### 过程：历史工厂加工服务（`factory_service`）

#### 输入

##### 产品流

###### 接收并代为保管的主要投入（`principal_solid_in`）

此单一库存项进入申报场址边界时，以客户所有的接收实物入账。

- 选定流：申报片剂品种的客户自有主要固体投入
- 流属性/单位：质量 / kg
- 数量规则：使用批组可归属的单一主要库存项的有记录接收净质量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

###### 计量电网供电（`grid_electricity_in`）

记录为申报计量边界供电的电网电力。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：存在电网供电时，采用场址对应期间经计量且可归属的电量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

###### 计量市政供水（`mains_water_in`）

记录申报场址边界内独立计量的市政供水。

- 选定流：市政供水
- 流属性/单位：体积 / m3
- 数量规则：存在市政供水时，采用场址对应期间经计量且可归属的供水体积。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

#### 输出

##### 产品流

###### 已完成的付费加工服务（`accepted_service_out`）

以同一订单首次工厂放行并获验收的实物净质量计量已完成服务。

- 选定流：通过验收的常规速释片剂受托加工服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

###### 已验收的客户所有片剂（`accepted_tablet_transfer_out`）

在放行节点记录同一批次的实物台账，该批次已纳入服务参考流。

- 选定流：已验收的常规速释成品片剂
- 流属性/单位：质量 / kg
- 数量规则：以同批成品片剂经核对的验收净质量进行实物核算，不重复计入服务量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

###### 退回的未使用主要库存（`principal_solid_return_out`）

未使用库存退回应与成品产出及其加工服务费分开记录。

- 选定流：退回客户的未使用自有主要固体投入
- 流属性/单位：质量 / kg
- 数量规则：同一库存如未使用即退回客户，应按实测数量单列，并保留保管处置证据。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

##### 废物流

###### 废弃的完整片剂（`intact_tablet_waste_out`）

区分实际废弃的完整拒收片剂与仍在保管中的实物。

- 选定流：废弃的完整常规速释片剂
- 流属性/单位：质量 / kg
- 数量规则：采用已分开记录且具有废弃及去向证据的完整片剂净质量。待定或留存的片剂继续列于保管台账中。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

###### 送往处理的废水（`wastewater_to_treatment_out`）

具有证据的废水移交应与购入供水及处理清单分开记录。

- 选定流：移交处理的废水
- 流属性/单位：体积 / m3
- 数量规则：采用场址排放仪表或该单一废物流的移交记录所证实的可归属体积，并核实去向。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`ghg-protocol-product-standard`

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_attribution` | `factory_service` | 专用计量记录直接归属。共享仪表仅在分子与完整分母可比、可追溯且能与总量核对时，采用同一仪表边界、同一期间内有证据支持的实物份额。记录份额、覆盖范围和未分配的余量。与批组缺乏可靠关联的重要共享负荷保留为待核实项。服务费、生产目标或名义产量均不足以作为分配依据。 | `ghg-protocol-product-standard` |
| `allocation_retained_title` | `factory_service` | 在台账中分列付费服务、客户所有投入、验收实物交付、未使用库存退回及废弃量。扩展研究时保留客户所有材料的上游负荷，只关联一次。实物返还和废物转交不产生第二份服务产出或假定的替代收益。 | `unsd-cpc3-division-88`, `ghg-protocol-product-standard` |
| `allocation_unaccepted_lots` | `factory_service` | 合格成品质量在首次获验收的放行时仅计算一次。已完成订单中有记录的重复工作或未验收工作，其可归属的实测负荷列入该订单分子。拒收量、待定量和退回量不计入验收质量。单独披露无法配对的工作，不得为补足缺口而将其负荷移入合格批组。 | `ghg-protocol-product-standard` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_release` | `factory_service` | 适用性及参考流分母 | 订单、保管、费用、放行和称重记录摘录 | 订单及批次标识、场址、合格品种声明、投入和成品所有权证据、独立费用编号、接收日、放行权限和事件、净质量及皮重记录 | 核对同一订单和成品批次的受控记录摘录，保留可追溯的净重及首次放行并获验收的记录。 | kg | 每次放行 | 从接收到首次工厂放行并获验收 | 单一申报场址 | 汇总对应批组符合条件且未重复的已放行净质量。 | 已签署的所有权文件、核对后的费用记录、经授权的放行和称重记录 |
| `cp_custody` | `factory_service` | 实物质量核算 | 保管台账及称重记录 | 订单及批次关联、期初与期末库存、有记录的到货及流转汇总量、验收质量、退回及废弃量、未解释差额 | 对照可追溯的库存和去向记录与验收产出台账，保留各项不同去向及可比的称重范围。 | kg | 每次库存流转和期末核对 | 从接收到首次工厂放行并获验收 | 同一场址和保管边界 | 核对批组各项实物流转，单独保留未解释差额。 | 库存记录、皮重核验、放行编号和去向确认 |
| `cp_site_utility` | `factory_service` | 计量的场址公用资源投入 | 按资源分别保存的电表与水表记录 | 仪表标识、资源类别、单位、期间、读数、场址覆盖范围、归属数量及适用时记录的份额 | 根据对应批组与仪表覆盖范围核对读数，保留原始单位及同一期间共享仪表的对账记录。 | 电力 kWh；市政供水 m3 | 每个对应的读数期间 | 对应批组的场址活动截至首次放行 | 同一场址及已申报的计量边界 | 按资源分别加总，用可归属数量除以验收净质量。 | 仪表读数、校准或核验依据及共享总量对账 |
| `cp_residual` | `factory_service` | 残余物移交及处理关联 | 废物称重记录、排放记录与接收凭证 | 批次或可归属期间、单一废物流、计量数量与单位、处置、去向、关联数量及日期 | 将各项移交与有记录的称重或排放记录配对，并核实接收场址及处置证据。 | 废弃完整片剂 kg；废水 m3 | 每次纳入核算的移交 | 批组产生的废物直至有记录的处置 | 申报工厂及接收去向 | 按每个实物流分别加总，处理证据仅关联一次。 | 实测移交记录与接收或处理确认单 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | 所有清单行 | 用各交换行可归属的非负数量除以相同批组的正值片剂验收净质量，分子保留交换行原计量单位，分母单位为千克。参考服务的分子采用相同的验收净质量。 | `cp_order_release`, `cp_custody`, `cp_site_utility`, `cp_residual` | 每 1 kg 参考流的交换量 | `ghg-protocol-product-standard` |
| `reconcile_custody` | `factory_service` | 在可比的净质量边界内，根据验收产出、剩余库存以及各项有记录的退回、废弃和其他实测去向，对账期初和累计接收实物质量。分开库存流转与最终去向的记录号，报告每项剩余差额及测量不确定性。 | `cp_order_release`, `cp_custody`, `cp_residual` | 可追溯的质量对账和未解释差额 | `ghg-protocol-product-standard` |
| `reconcile_shared_meter` | `grid_electricity_in`, `mains_water_in` | 无法直接归属且配对测量可证实实物份额时，将计量总量乘以该份额。对照同一仪表总量核对所有已分配份额和未分配余量。 | `cp_site_utility` | 各项公用资源的可归属数量与已记录余量 | `ghg-protocol-product-standard` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_match` | `factory_service` | 要求具备一个关联订单及合格品种声明，并证实客户持续拥有所有权、可单独识别的加工费、首次工厂放行且获验收以及正值净质量。 | `cp_order_release` |
| `quality_utility_match` | `factory_service` | 记录仪表覆盖范围、归属依据及未覆盖的资源或期间。关键证据缺失时保留未核实状态。 | `cp_site_utility` |
| `quality_disposition_match` | `factory_service` | 对账各项单列的实物去向，并保留实测不确定性、接收凭证及缺口。仅有废物移交记录不足以证实特定处理结果。 | `cp_custody`, `cp_residual` |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_exact_order` | `factory_service` | 申报品种或实际付费制造超出范围时，判定不适用。持续所有权、独立制造服务费、经授权的首次放行并获验收，或场址与批次的对应关系缺失或矛盾时，保留为不完整。仅有发运日期和发票日期不能代替放行。 | `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011` |
| `validation_positive_mass` | `accepted_service_out` | 关联的服务行如未以批组首次放行的正值验收净质量为基准计量 1 千克服务，则归一化验证失败。检查皮重、拒收、退回及待定项，并拒绝批次或服务的重复计量。 | `ghg-protocol-product-standard` |
| `validation_reconciled_inventory` | `factory_service` | 要求保留原始单位，在适用时匹配同一场址和报告期间，使用非负交换量，在有记录的测量不确定性内完成实物台账对账，并确保公用资源归属可追溯。流身份未解决、处理去向缺乏证据、存在重大无记录差额或缺少投入时，报告为不完整。未解释差额、未覆盖的仪表或未核实的去向不得记为零。 | `ghg-protocol-product-standard` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 符合条件的某次历史付费服务的场址特定门到门清单。 |
| downstream_use | 用作较宽环境模型的组成部分，客户所有投入和其他边界外阶段另行核算。 |
| allowed_use | 对相符场址、期间、申报成品品种及有证据支持的合格订单进行环境核算。 |
| excluded_use | 产品制造指导、产品使用指导、独立的成品环境足迹，或在没有独立的代表性证据时移用于其他品种、场址、期间或交易模式。 |
| required_metadata | 非识别性订单和批次代号、场址和期间、品种及范围声明、持续所有权证据、费用编号、首次放行并获验收记录、净质量、公用资源归属及处置证据。 |
| required_quality_disclosure | 说明实物质量、场址公用资源及处理的覆盖完整性、测量不确定性以及流身份、证据和归属缺口。历史公开披露无法提供可移用的数量范围。 |
| update_trigger | 所有权模式、计费基础、纳入的场址或成品品种、放行边界、计量覆盖边界、处置或环境记录覆盖范围变化。再次使用前重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pharmaceutical-service` | official_guidance | [联合国统计司 CPC 3.0 药品制造服务](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88430) | 正式子类范围及其所援引的大类说明。 |
| `unsd-cpc3-division-88` | official_guidance | [联合国统计司 CPC 3.0 第 88 大类](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88) | 实物投入归其他单位、成品不归服务方及以服务费为基础的分类条件。 |
| `unsd-isic4-pharmaceutical-manufacture` | official_guidance | [联合国统计司 ISIC Rev. 4 第 2100 类](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2100) | 区分制造与独立包装服务的行业分类背景。 |
| `sec-patheon-manufacture-exhibit-2005` | dataset | [Critical Therapeutics 与 Patheon 签署的制造服务协议附件（2005 年），第 3.1–3.2、4.1、5.4–5.6 节及附表 G 第 3 条和附表 A](https://www.sec.gov/Archives/edgar/data/1145404/000095013505004696/b55537ctexv10w3.txt) | 历史主要投入所有权、加工服务费、放行文件及单独约定的运输风险。 |
| `sec-cornerstone-quarterly-2009` | dataset | [Cornerstone Therapeutics 季报 10-Q（2009 年），第 16 页](https://www.sec.gov/Archives/edgar/data/1145404/000095013509003667/b75218cte10vq.htm) | 速释成品片剂的实际商业制造，与独立的后段业务相区分。 |
| `sec-patheon-service-accounting-2011` | dataset | [Patheon 致美国证交会工作人员的回复（2011 年），第 9–10 页](https://www.sec.gov/Archives/edgar/data/1400431/000119312511096601/filename7.htm) | 制造方一般服务费会计处理、成品归客户所有及工厂完工模式。 |
| `sec-cadista-title-exhibit-2011` | dataset | [Cadista 与 Jubilant 签署的受托加工协议附件（2011 年），第 2.1、3.2、5.1 和 6.1(g) 节](https://www.sec.gov/Archives/edgar/data/1521762/000114420411040250/v228012_ex10-29.htm) | 独立交易案例，说明仅凭客户提供材料及收费条件无法证实客户持续拥有成品。 |
| `ghg-protocol-product-standard` | standard | [温室气体核算体系产品生命周期核算与报告标准，第 7–9 章](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | 原始数据可追溯性、边界记录、优先直接归属及有依据的实物分配。 |
