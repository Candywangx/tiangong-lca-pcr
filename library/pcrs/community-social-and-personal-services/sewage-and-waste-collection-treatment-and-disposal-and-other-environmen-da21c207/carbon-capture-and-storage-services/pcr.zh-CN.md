---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.carbon-capture-and-storage-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 木片热电联产尾气碳捕集与地质封存全链服务

## 1. 范围与适用性

本规则适用于一份已生效的全链合同。服务涵盖从一条已声明的木片燃烧热电联产烟气管线末端捕集二氧化碳（CO₂），经调质和液化后装船，运至一个接收终端，再通过管线注入获准使用的海上深层咸水地层。即使码头、承运方或封存运营方接手保管，合同责任方仍对全程交付负责。按一个已完成对账的核证期归集具有唯一标识的货载分配量，以经独立核查并验收的封存质量结算服务。

丹麦能源署的全链采购授标、后续确认合同已签署的评估报告，以及 Ørsted 公布的路线支撑此范围。例示路线始于卡伦堡 Asnæs 电站的木片燃烧烟气源，从卡伦堡装船到 Øygarden，最后经海底管线进入 Aurora 地层。Avedøre 电站燃烧秸秆产生的 CO₂ 以及其他发运方经同一枢纽运输的 CO₂ 均不属于例示源的批组。Ørsted 项目网页列明拟于 2027 年投运。该项目只用于说明合同与路线。挪威政府公布的 Gassnova 报告和 Northern Lights 首批封存证书记录了 2025 年在 Aurora 实际开始注入及按船货核证封存的 Brevik 水泥厂来源 CO₂。这些证据说明了同一封存终点的实际运作及所需证据类型，来气源不同。将本例用于场址数据集前，须取得 Asnæs 来源的表计、保管交接及经核证的封存验收记录。

排除独立设备销售或安装、单独捕集、单独销售的运输或暂存服务、非 CO₂ 污染治理、直接空气捕集、提高采收率等 CO₂ 利用和抵销量或证书交易。全链履约可包括注入前的途中暂存。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.carbon-capture-and-storage-services |
| classification_refs | CPC 3.0 `94450` 工业末端碳捕集与封存服务中的较窄全链子范围（`unsd-cpc3-94450`） |
| covered_products | 单一来源经捕集、调质、海运交接、接收及管线注入，直至核证验收的全链合同服务 |
| excluded_products | 宿主热电联产、独立供应的链段、其他污染治理、直接空气捕集、碳利用及抵销交易 |
| representative_product | 木片热电联产尾气碳捕集与地质封存全链服务 |
| production_route | Asnæs 木片热电联产烟气捕集 → 卡伦堡调质与装船交接 → Øygarden 接收 → 海底管线 → Aurora 地质封存验收 |
| market_state | 单一合同下已对账并经独立核证的封存期履约服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 已完成合同履约的全链碳捕集与地质封存服务 |
| How much | 截至核证截点在声明的获准地层中验收封存的、可归属于合格来源的 1 kg 生物源 CO₂ 所对应的服务 |
| How well | 符合合同质量与保管交接要求，核对源份额和注入记录，并取得经独立审查的验收声明与适用的数量更正 |
| How long or cycle | 一个声明的封存验收与核证期，按批和船货关联此前来源与航程记录，库存结转至实际验收期 |
| reference_flow_link | `accepted_ccs_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 木片热电联产尾气碳捕集与地质封存全链服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 合同及履约责任方; 锅炉及烟气捕集界面; 碳来源证据及来源质量份额; 调质与计量点; 海运船段及接收终端; 管线和封存地层及许可编号; 船货与注入量的分配标识; 核证期及截点; 验收封存质量及签署更正; 运营方保管和监测责任; 不确定性与证据引用 |

以质量计量完成的服务。分别识别交接实物、注入质量及台账登记封存去向。验收记录应标明运营方、起讫日期、保管交接与注入证据、来源分配、验收量和当前版本，并有按声明合同或监测方案认可的独立核证方确认。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_service_mass` | 参考产品及保管交接台账 | 质量 | kg | 保留各阶段在统一组成基准上的 CO₂ 实测质量。使用混合流总质量时，乘以同一区间且基准一致的经验证 CO₂ 质量分数。保留表计干湿基准以及配对组成换算记录。使用 1 t = 1000 kg 换算。 |
| `distinguish_mass_stages` | 捕集出口、交接、注入及核证验收 | 质量 | kg | 分别报告声明捕集出口的捕集总量、配对发运和接收量、在获准计量边界内可归属来源的注入量及核证验收量。按实际阶段分配实测排放与库存移动，同一量只扣一次。 |
| `measure_resource_bases` | 电力、交付蒸汽、水、船用燃料和耗材 | 能量及质量 | kWh、MJ、kg | 保留原始表计基准和供应记录日期。适用时采用 1 kWh = 3.6 MJ。蒸汽交付热量按规定界面扣除返还凝结水焓。根据实际燃料和物料记录逐种计入，不采用假定强度。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 一条有标识的木片热电联产烟道，其有记录的分流点向合同捕集单元供气 |
| starting_condition_role | 进入末端服务的宿主烟气，来源有据，宿主热电系统另行核算 |
| product_classification_scope | 一份合同覆盖工业末端捕集、途中调质和运输以及在获准海上咸水地层中的核证封存 |
| recursive_input_rule | 同链再处理、改运、退回、罐内库存和管存量关联原始来源及上期台账。服务汇总时抵消配对内部实物记录。 |
| upstream_dataset_requirement | 按供应方实际边界各链接一次可归属的电力、外供蒸汽、水、调质化学品、燃料、合同资产和下游废物处理。宿主生物质供应和常规烟道运行归于宿主模型。运输和封存采用匹配的供应方前景数据，或在不重叠的活动范围内使用已披露的等效背景数据。 |
| disclosure | 声明合同、权属与保管关系、宿主与 CO₂ 来源、各路线节点、表计与组成基准、地理范围、封存许可和监测截点、损失和废物去向、分配、资本设施与长期覆盖范围及不确定性。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `lock_source_and_contract` | 宿主界面及责任 | 识别单一烟道，记录已生效的运营合同和供应商责任。区分宿主常规供热、发电与生物质供应，按声明界面将捕集引起的实际变化各归属一次。分别核算经核实的生物源份额、化石来源和未查明来源份额。服务分母只计合格来源中经核实的生物源份额。Avedøre 和第三方入站 CO₂ 只参与共用活动分配核对。 | `unsd-cpc3-94450`, `dea-ccs-contract`, `dea-ccs-requirements`, `orsted-kalundborg-route`, `eu-mrr-ccs` |
| `follow_route_to_verified_storage` | 调质、海运与封存边界 | 纳入分离、提纯、压缩、液化、暂存、装载、含可归属调位的航行、卸载、站内暂存、海底输送、注入和核证期监测。保存实际地层的许可与签收记录。说明截点后责任，并披露已排除或另行建模的后续监测、关停和补救。仅有暂存保管、调试或注入记录还不能完成服务验收。 | `dea-ccs-contract`, `orsted-kalundborg-route`, `gassnova-annual-2025`, `northern-lights-certificates` |
| `reconcile_gate_coverage` | 供应商、共用资产和资本设施 | 为纳入的各项公用工程、转运、处理、设备和储层作业标明起终点。按有据的服务基准计入重大可归属的合同专用基础设施，或明确披露缺口。对每个委外环节记录已纳入前景、供应商内含负荷以及排除环节。使用匹配的本地电力和燃料供应。 | `dea-ccs-contract`, `northern-lights-certificates`, `eu-mrr-ccs` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `capture_condition` | 烟气捕集、调质及承运交接 | required | 一个已识别来源和连通的调质设施 | 跟踪捕集质量、资源用量和液态发运 | 1 kg 参考流 |
| `ship_transfer` | 海运及 Øygarden 交付 | required | 装船保管合格并核实接收终端 | 核对交货、船舶负荷、在途库存和损失 | 1 kg 参考流 |
| `storage_acceptance` | 接收、海底输送、注入及核证 | required | 获准封存地和通过独立核证的来源专属验收 | 跟踪接收、注入、监测和已验收服务 | 1 kg 参考流 |

流卡列明具体交换角色。对每种实际化学品、制冷剂、独立处理物流及基本排放分别添加原子交换卡，注明每项排放所进入的环境介质。对重大基础设施和辅助活动补齐边界相符且覆盖范围明确的供应记录。烟气接口与储层去向列入质量台账。宿主剩余烟道排放在宿主清单中核对，服务链实际放空或泄漏计入其出界的阶段和环境介质。单元过程按发出与接收配对内部实物流并核对实测差额，汇总时抵消内部转移。大宗实物流和计量已验收服务的产出承担不同角色。

### 过程：烟气捕集、调质及承运交接（`capture_condition`）

#### 输入

##### 产品流

###### 电网电力（`capture_grid_electricity`）

采用校准表计的辅助设备、压缩及液化用电量。由电网供电时使用本卡，实际自供电另列流。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

###### 工艺蒸汽（`capture_process_steam`）

按净热量计入合同服务实测交付蒸汽，在供热和宿主平衡中用同基准记录凝结水回收。

- 选定流：工艺蒸汽
- 流属性/单位：能量 / MJ
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

###### 工艺补给水（`capture_makeup_water`）

存在进入捕集过程的补给水时，采用实测值。核实供水类型并排除内部循环的重复计量。

- 选定流：工艺补给水
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

###### 单乙醇胺（`capture_mea_makeup`）

仅在场址物料记录指明实际供应的交换为单乙醇胺时，按实测质量与纯度基准使用。替代试剂或配方物料须有自己的身份与数量基准。

- 选定流：单乙醇胺
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

#### 输出

##### 产品流

###### 液化捕集二氧化碳（`capture_liquid_co2_dispatch`）

记录卡伦堡发运液态货载的实测 CO₂ 质量，将货批及质量检验与来源和承运输入关联。

- 选定流：液化捕集二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

##### 废物流

###### 废单乙醇胺水溶液（`spent_mea_waste`）

仅用于场址确认该组成且实际发交处理的废物流。记录含水净质量、组成、处理方及接收交接。

- 选定流：废单乙醇胺水溶液
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

##### 基本流

###### 排入空气的生物源二氧化碳（`capture_biogenic_co2_air`）

在实际进入大气的释放点计入已记录的生物源捕集流放空或泄漏。另行核对宿主烟道剩余 CO₂，并拆分实际存在的其他来源份额。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`eu-mrr-ccs`

### 过程：海运及 Øygarden 交付（`ship_transfer`）

#### 输入

##### 产品流

###### 液化捕集二氧化碳（`ship_loaded_liquid_co2`）

在装载点按调质发运确认承运保管量。处理或披露配对计量差额和来源拆分。

- 选定流：液化捕集二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `eu-mrr-ccs`

###### 船用轻柴油（`ship_marine_gas_oil`）

实际消耗船用轻柴油时，按航次与加油记录计入。其他船舶燃料分别列为交换，并将返回或调位仅归属一次。

- 选定流：船用轻柴油
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`northern-lights-certificates`, `eu-mrr-ccs`

#### 输出

##### 产品流

###### 液化捕集二氧化碳（`ship_delivered_liquid_co2`）

记录 Øygarden 保管交接界面实际卸载的液态 CO₂，并匹配船货、装船及终端接收。

- 选定流：液化捕集二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `northern-lights-certificates`, `eu-mrr-ccs`

##### 基本流

###### 排入空气的生物源二氧化碳（`ship_biogenic_co2_air`）

记录运输期间有证据的货载 CO₂ 大气释放。归属生物源份额，并将其他来源或进入其他环境介质的排放按需要另列。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`northern-lights-certificates`, `eu-mrr-ccs`

###### 排入空气的化石源二氧化碳（`ship_fossil_co2_air`）

采用经核验的推进直接化石排放，或使用匹配的实际燃料与有据因子计算。若使用已含同一直接排放的供应过程，不再重复列此基本流。

- 选定流：排入空气的化石源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`northern-lights-certificates`, `eu-mrr-ccs`

### 过程：接收、海底输送、注入及核证（`storage_acceptance`）

#### 输入

##### 产品流

###### 液化捕集二氧化碳（`terminal_received_liquid_co2`）

采用与船舶交付配对的 Øygarden 实测来源接收量，通过终端库存、管存和注入追踪该份额，直至验收。

- 选定流：液化捕集二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`orsted-kalundborg-route`, `northern-lights-certificates`, `eu-mrr-ccs`

###### 电网电力（`storage_grid_electricity`）

使用适用的终端接收、泵输、注入及核证监测的电网实测用电。采用互不重叠的供应商计量，每项独立负荷只计一次。

- 选定流：电网电力
- 流属性/单位：能量 / kWh
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`northern-lights-certificates`, `eu-mrr-ccs`

#### 输出

##### 产品流

###### 木片热电联产尾气碳捕集与地质封存全链服务（`accepted_ccs_service`）

以独立核证、已验收且归属于合格来源的生物源 CO₂ 封存质量计量合同服务。注入质量及实物保管量在场址台账中另存。

- 选定流：木片热电联产尾气碳捕集与地质封存全链服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`dea-ccs-contract`, `northern-lights-certificates`, `gassnova-annual-2025`, `eu-mrr-ccs`

##### 基本流

###### 排入空气的生物源二氧化碳（`storage_biogenic_co2_air`）

采用纳入的接收、注入或已监测封存环节有据的直接大气释放，归于实际来源。单列已确认的其他环境介质，包括适用的水体，并披露未明去向。

- 选定流：排入空气的生物源二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：按参考流归一化的可归属数量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：来源规则（`source_rule`）
- 来源：`northern-lights-certificates`, `eu-mrr-ccs`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_causal_resources` | 捕集、热电联产和共用终端公用工程 | 直接分表的捕集辅助负荷归于服务。热电联产共用蒸汽应记录蒸汽量、交付净热量和宿主供热发电的实际变化。与全厂能量对账，并在关联模型中对同一抽热仅归属一次。其余公用工程优先实测，按作业因果关系分摊并记录合计与不确定性。蒸汽主管数据、因果分配或实际宿主负荷变化证据重要而缺失时，报告覆盖不完整。 | `orsted-kalundborg-route`, `eu-mrr-ccs` |
| `allocate_disjoint_transport` | 共用船程、终端及注入 | 先拆分可归属活动，包括调位、等候、失败运行和退回。在不能进一步拆分的航次中，按实走各航段核对后的载运 CO₂ 质量分配，须能代表运输负荷。对同一时段内固定或共用的终端和管线负荷，以具有因果意义的实测占用时间、运行时长或周转量分配。核对各来源份额并对重要分配开展敏感性分析。同一边界的供应商过程数据只使用一次。 | `northern-lights-certificates`, `eu-mrr-ccs` |
| `avoid_transfer_and_claim_duplicates` | 验收服务、CO₂ 实物、宿主产出和证书 | 按船货、源批和配对交接点对实物转移进行对账。以核证后的来源份额作为服务分母。宿主联产热和电在宿主系统单独识别。仅在用途及实际使用有据时记录可独立使用的服务共产品，并说明归属。登记、收款及气候主张分别记录。服务完成不产生通用避免排放、抵销或推定持久性。 | `dea-ccs-contract`, `northern-lights-certificates`, `eu-mrr-ccs` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

为同一经核证的来源批组保存这些一手记录。未验证的原生交换应待流身份与属性得到证实后才建立链接。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_capture_and_origin` | `capture_condition` | 碳来源、捕集总量及装船液态 CO₂ | 烟道历史、场址测量记录、化验和装载签收 | 管线、批号、合同、时间戳、来源证据、混合流实测质量、CO₂ 组成及基准、表计编号、装载质量、期初期末罐存、返工和放空事件 | 对账经校准的读数和配对的代表性组成。依照来料及混合流需要提供的检验记录确认来源。按同批或经核对的汇流台账关联装载。 | kg 和 CO₂ 质量分数 | 每次表计时段、取样、库存截点和装载 | 来源批次至装船的全过程 | 烟气分流点至调质和装船交接点 | 分别保留捕集和装船小计，各可归属交换按参考流归一化。 | 来源投入记录、校准与代表性、装载签收和罐存核对 |
| `record_capture_utilities_and_waste` | `capture_condition` | 能源、水、补充化学品和废物 | 分表、供应、存货及废物交接记录 | 时间、表计层级、电量、供电区域和电压、蒸汽流量和焓、凝结水返回、用水、化学品标识、日期、领用质量、废物标识、质量和去向 | 读取相匹配且互不重叠的表计时段和领用记录，保留供应商身份及实际处置或回收凭证。 | kWh、MJ、kg | 每个匹配用能时段、领用和废物发运 | 同一捕集调质批组，含留置和返工 | 宿主界面、捕集设备、罐区及发运设施 | 对账直接与共用总量，逐项将可归属交换按参考流归一化。 | 公用计量核验、库存与废物凭证、资源分配核对 |
| `record_ship_custody` | `ship_transfer` | 配对交接、航行和船舶资源 | 发运及接收单、航次燃料和状态日志 | 船货编号及各源份额、配对时间、启运和接收表计、载舱库存、装卸质量及组成、实到港口、航段距离、燃料质量及油种、放空、等候和调位 | 配对交接事件并核实承运方记录及终端回执。根据实际航段的可归属活动计算适用航次份额。 | kg、km 和 CO₂ 质量分数 | 每船货、航段、货载转移或报告事件 | 匹配验收批组的航行、调位及接收边界 | 卡伦堡装载点、船舱和 Øygarden 接收点 | 分开跟踪连续交接，逐项将可归属负荷按参考流归一化。 | 签署交接单、油耗日志及因子出处、校准及差异处理记录 |
| `record_storage_and_acceptance` | `storage_acceptance` | 封存接收、注入、监测及核证服务 | 许可、运营方计量与监测、船货证书及独立核证 | 接收和注入编号、来源及货载分配、罐存和管存、注入表计及组成、起止日期、损失及环境介质、验收量、更正、签字方和核证引用 | 将验收货载份额与运营方注入表计、许可边界监测及现行签署验收核对。每项更正仅记一次，延迟验收按实际截点归集。 | kg 和 CO₂ 质量分数 | 每次接收、注入时段、事件及核证截点 | 封存核证期并关联前序来源行程和上期库存 | Øygarden 终端、海底管线、Aurora 注入点及许可监测范围 | 各来源分配量的验收质量只合计一次，另存原始数量及签署更正。 | 有效许可、校准记录、货载来源分配、证书及独立核证 |
| `record_storage_resources` | `storage_acceptance` | 接收、管输、注入及监测资源 | 设施分表与供应方活动报告 | 表计层级、终端与泵站及注入用电、监测活动、供应方环节、设施时段、覆盖和归属 | 核对不重叠的表计及供应方过程边界。将实际运行和监测用量关联到验收批组。 | kWh 和 MJ | 每个计量时段、作业和供应交付 | 匹配注入及纳入的监测期 | 接收终端、海底管线、封存及监测设施 | 将互不重叠的可归属资源量按参考流汇总。 | 表计对账、供应商边界声明和分摊记录 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_co2_at_each_gate` | 捕集、海运交接和注入 | 以同一基准的经验证组成将各实测混合流总质量转换为 CO₂ 质量。直接计量的 CO₂ 质量不重复作组成修正。按核对后的来源投入、适用时点与库存分配汇流质量。 | 表计合计, 直接计量或匹配质量分数, 汇流和库存台账 | 各交接点、时段及来源的 CO₂ 质量 | `eu-mrr-ccs`, `northern-lights-certificates` |
| `close_stage_balance` | 调质、船货及封存环节记录 | 按来源和阶段比较期初库存与实测流入之和，以及期末库存与实测流出之和。后者包括封存阶段符合条件的注入、实际拒收转移、放空和泄漏。分别记录单独计量的去向。罐存和管存附来源结转，汇总时抵消配对内部流转，保留带符号差额并与有据的计量不确定性核对。 | 流入流出, 期初期末库存, 注入, 实际去向及不确定性 | 以 kg 计的分段质量闭合及待解释差额 | `eu-mrr-ccs`, `northern-lights-certificates` |
| `derive_accepted_service_mass` | 参考产出与更正 | 仅对声明期内合格来源且可归属的生物源 CO₂ 现行独立核证和验收分配量去重求和。签署的数量更正仅使用一次，保留版本及已经计入的标记。与可归属注入和许可封存证据核对。延后尚未验收或有争议的量。后期更正应重述受影响批组，或按已记录的约定列为有链接的更正，避免二次计量。 | 来源与船货关联, 注入质量, 验收与更正台账 | 本期以 kg 计的正值来源专属验收封存量 | `dea-ccs-contract`, `dea-ccs-requirements`, `northern-lights-certificates`, `gassnova-annual-2025` |
| `normalize_attributable_exchanges` | 全链清单 | 以匹配来源批组的验收封存正质量为分母，对各项可归属总量相除。纳入失败批次与返工、待机、重复转运、应归属的调位和清理份额。未匹配余额延至可支持合格分配的时点。 | 可归属交换总量, 供应商覆盖, 匹配批组与验收封存质量 | 每 1 kg 参考流的范围内交换量 | `dea-ccs-contract`, `northern-lights-certificates` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_origin_and_time` | 来源及保管连续性 | 通过来源至货载再到注入的各条关联保存出处、保管关系和日期。汇流核验各来源分配并与来源平衡核对，分别记录外部来源及不在本期的份额。 | 宿主记录、抽样、配对交接、库存记录及签署封存台账 |
| `quality_uncertainty_and_corrections` | 实测及验收封存量 | 提供校准、代表性、计量不确定性及有据对账容差。每项调整追溯至签署方和记录，明确重大未解差额、缺测和不合格交接，录入零值前应有实际无交换或合理排除的凭证。 | 校准及不确定性评估、来源份额凭证、事件与更正记录、独立签署 |
| `quality_utility_and_boundary` | 资源、处理及供应商覆盖 | 将资源记录和计算负荷与阶段及时段匹配。避免表计合计和供应商背景重复，核实残余物去向和责任，重要缺口未解决时报告不完整。 | 能量对账、供应过程覆盖矩阵、联单或接收单和不确定性评估 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_contract_and_storage_gate` | 适用性和履约完成 | 核实单一木片热电联产来源、有效全链合同、实证海运和终点、许可与运营记录及独立核证。仅有捕集、运输或调试证据时不得作为已完成服务。 | `unsd-cpc3-94450`, `dea-award-2023`, `dea-tender-evaluation`, `orsted-kalundborg-route`, `gassnova-annual-2025` |
| `validate_amount_and_cutoff` | 参考质量、平衡及验收数量 | 从独立验收来源份额重算已更正的 kg 正值分母。核查组成、库存结转、配对交接、签署更正和来源注入量。对超额分配及超过有据不确定性的重大质量差额提交复核。已验收批组须有实际启运、收货及注入记录。 | `eu-mrr-ccs`, `northern-lights-certificates` |
| `validate_exchange_identities_and_coverage` | 捕集产线、船舶、封存和模型链接 | 审核计量资源、分段排放、实际处置与供应覆盖，包括处理和基础设施。原生链接前分别验证服务流和实物流的身份、属性与单位。每项已纳入活动核查只链接一次，并记录失败、跳过和待解检查。经核证的验收、重要流身份或批组证据缺失时，数据不得用于经资格核实的复用。 | `dea-ccs-contract`, `eu-mrr-ccs`, `northern-lights-certificates` |
| `validate_claim_boundary` | 封存与气候报告 | 核实验收资料用于确认服务产出。另行核算气候净效应须建立独立边界，核实来源归属、宿主及上游排放、监测条件和主张权属。不得由每千克验收量推定避免排放、长期封存表现或负排放。 | `dea-ccs-contract`, `northern-lights-certificates`, `eu-mrr-ccs` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 通过来源、清单及核证质量检查后的路线专用二级数据集（`secondary_dataset`） |
| downstream_use | 按每千克验收封存 CO₂ 的匹配合同服务链接一次，宿主供热、发电和实物交接分别记录。 |
| allowed_use | 归因型服务清单，适用于同类单一木片热电联产来源、匹配调质与海运路线、获准咸水地层及可比边界，并具有经独立核证的服务验收 |
| excluded_use | 单独捕集、暂存、利用、未经重新核定的其他来源或路线、碳抵销、监管鉴证、净移除和避免排放主张 |
| required_metadata | 来源与合同、碳来源、物质状态、各交接和计量点、许可、批组及截点、验收与更正、供应商端点、基础设施基准和监测边界 |
| required_quality_disclosure | 提交实测覆盖、签署验收及更正、库存与共用资源核对、去向、排除和不确定性。捕集负荷、损失、公用工程及燃料强度和核证封存结果的路线专属区间须有匹配前景数据。 |
| update_trigger | 来源或追溯性、合同、路线节点、许可、计量基准、供应商覆盖、验收和更正或重要监测证据变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-94450 | official_guidance | [联合国统计司《CPC 3.0 解释说明》，2025 年 6 月 30 日，PDF 第 517 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517) | 94450 工业末端碳捕集与封存范围，以及与 94440 非 CO₂ 污染治理的排除关系 |
| dea-ccs-contract | official_guidance | [丹麦能源署《碳捕集、运输与封存补贴合同》招标草案，第 1.3、3、5.7–5.8 与 11 条](https://ens.dk/media/4679/download) | 招标合同结构、运营方全链职责、对计量和封存的审计，以及按质量支付的机制 |
| dea-ccs-requirements | official_guidance | [丹麦能源署 CCS 合同附件 3，R-19 及 R-20](https://ens.dk/media/4652/download) | 独立核证封存计量、期间交付量、捕集至封存的追溯及其他来源 CO₂ 份额调整的合同要求 |
| dea-award-2023 | official_guidance | [丹麦能源署向 Ørsted 授予全规模 CCS 合同公告，2023 年 5 月 15 日](https://ens.dk/en/press/first-tender-ccus-subsidy-scheme-has-been-finalized-danish-energy-agency-awards-contract) | 全链合同授标证据，公告量属合同承诺 |
| dea-tender-evaluation | literature | [BDO 为丹麦能源署编制的首轮 CCUS 招标评估，2024 年 3 月，第 2 及 4.1.5 节](https://ens.dk/media/440/download) | 确认已签署授标的全链合同，并为公开规范设计提供独立评估 |
| orsted-kalundborg-route | literature | [Ørsted 卡伦堡 CO₂ 枢纽，路线第 1–3 环节](https://orsted.com/en/other-energy-sources/bioenergy/carbon-capture-and-storage) | 木片燃烧的 Asnæs 来源、独立的 Avedøre 来源、调质、卡伦堡至 Øygarden 海运和 Aurora 海底管线，及运营方时间表 |
| gassnova-annual-2025 | official_guidance | [Gassnova 2025 年年度报告，Northern Lights 部分](https://www.regjeringen.no/contentassets/98bccb1372ab47c99cc0a08e25752066/2026/arsrapport-gassnova-for-2025.pdf) | 共用终点最初收到的实际 Brevik 交付、8 月注入验收测试、第四季度全链测试和保管证书记录 |
| northern-lights-certificates | literature | [Northern Lights 首批 CO₂ 封存证书公告，2025 年 12 月 8 日](https://norlights.com/news/northern-lights-has-issued-first-co%E2%82%82-storage-certificates/) | Brevik 分船货的实测封存证据及关联生命周期排放披露，支持区分运输、注入与验收记录 |
| eu-mrr-ccs | official_guidance | [欧盟实施条例 2018/2066，2025 年 5 月 27 日合订版，第 40–46 及 49 条与附件四第 21–23 节](https://eur-lex.europa.eu/eli/reg_impl/2018/2066/2025-05-27/eng/pdf) | CO₂ 交接、运输端点、计量不确定性和封存场址排放的技术背景，采用研究所涉实际获准监测方案 |
