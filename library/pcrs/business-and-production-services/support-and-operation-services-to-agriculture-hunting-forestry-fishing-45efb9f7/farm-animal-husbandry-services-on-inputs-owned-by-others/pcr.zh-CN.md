---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.farm-animal-husbandry-services-on-inputs-owned-by-others
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 客户自有奶牛后备母牛配种前代养服务

## 1. 范围与适用性

本规则适用于受托方在一个申报的养殖单元对客户自有、可逐头识别的断奶后奶牛后备母牛承担全阶段有偿日常代养。受托方负责饲喂、供水、圈舍及日常管理，包括约定的放牧管理（如该场实际采用）。奶牛场客户在整个阶段保留所有权。以受托方于约定入场点接收个体为起点，以同一头牛在约定配种前节点交还、并经客户或其授权代表验收为终点。用合同和现场记录确定实际日龄、代养时长、入场和交还活体重及约定的发育状况证明。

联合国统计司将按收费或合同经营畜牧生产单元列入本子类。本规则限定于上述后备母牛代养阶段，范围窄于该子类。单独提供的牛群照管、清洁、挤奶或人工授精等辅助工作，以及单独提供的兽医服务，均在本服务范围之外。动物购销或售后回购、出生至断奶阶段、配种与妊娠代养、产犊、产奶和交还后的经营也在范围之外。本规则用于环境清单核算。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.farm-animal-husbandry-services-on-inputs-owned-by-others |
| classification_refs | 见清单中的对应项目及正式分类映射。 |
| covered_products | 客户自有奶牛后备母牛配种前代养服务 |
| excluded_products | 单独辅助或兽医服务、活畜交易、出生与断奶、配种及之后的养殖、产奶、独立动物运输。 |
| representative_product | 已验收的断奶后奶牛后备母牛代养阶段服务 |
| production_route | 接收入场个体、运行代养单元并管理日常投入和排泄物、核对约定发育状况、交还同一个体并取得验收、结清可归属的残余物。 |
| market_state | 在申报的配种前交还点完成并验收的服务。 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 已验收的断奶后奶牛后备母牛代养阶段服务 |
| How much | 一头符合条件且以同一个体验收交还的后备母牛完成的一个代养阶段。 |
| How well | 核对个体标识及所有权，提交商定的配种前发育状况和活体重证明，并由授权接收人确认验收。 |
| How long or cycle | 从断奶后实际接收到配种前实际交还的一个完整合同阶段，采用核实的日期及饲养天数。库存和处理结清记录可晚于交还日期。 |
| reference_flow_link | `accepted_rearing_stage` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已验收的断奶后奶牛后备母牛代养阶段服务 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 代养单元和纳入的圈舍或地块; 合同标识和有偿性质; 客户持续所有权与双方职责; 牛只及批次标识; 断奶及配种前状态; 入场与交还点和日期; 分段牛日; 入场与交还活体重及称量方法; 约定发育状况的实测记录; 授权验收和去向记录; 生产方式及适用的运输和残余处理边界。 |

构建前景数据包时，在数据集元数据、过程说明、参考流备注或等效字段中记录必需限定信息。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| accepted_stage_count | accepted_rearing_stage | 物品数量 | Item(s) | 按合同、个体标识和阶段唯一组合，每个经授权验收的交还阶段计一个。发票头日数及活体重只用于核对和表征。 |
| animal_exposure | 在养个体及其饲养区间 | 时间与头数活动量 | d; animal-day | 以实际在场时段按个体汇总，按圈舍或地块及适用时段拆分。局部天按可追溯时戳折算并维持一致的截点口径。 |
| mass_and_water | 动物和物料的质量、供水体积 | 质量与体积 | kg; m3 | 记录入场和交还的活体重与秤量条件。饲料原状质量和干物质分开，采用同批次经实测或可追溯的干物质比例换算。残余物称量扣除皮重，记录含水状态。供水按水表或经核验容积计，1000 L = 1 m3。 |
| energy_units | 电力和柴油 | 能量与体积 | kWh; MJ; L | 保留归属的用电量，1 kWh = 3.6 MJ。实际柴油用量以 L 记录。选定的数据集使用能量单位时，记录实际燃料的适用热值并只计一次。 |
| reported_gases | 甲烷与氧化亚氮排放 | 质量 | kg | 每种气体按实际排放物质的质量记录。如方法输出为 N2O-N，按 44/28 转换为 N2O 质量。保留气体和路径明细，气候影响表征单独计算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 客户自有、已断奶、尚未配种且可识别的后备母牛依合同交由受托方代养单元接收。 |
| starting_condition_role | 交接记录确定个体、初始状态、所有权及责任期。客户此前的养殖负荷留在客户产品系统。 |
| product_classification_scope | 限于他人自有动物在一个生产单元中的有偿、全日常管理代养阶段。 |
| recursive_input_rule | 若相同作业已由相容的投入或处理数据集覆盖，按实际覆盖范围使用该链接清单一次，并从本过程移除重叠的资源或排放。 |
| upstream_dataset_requirement | 饲料、垫料、电力、燃料和各水源应与实际供应状态、地区、时段及计量属性匹配。依据接收证明连接处理数据，检查运输及材料与排放覆盖。 |
| disclosure | 记录所有权、双方职责以及实际圈舍和放牧范围。明示外部运输、场地和设备资本品、残余物环节、单列服务和重要缺口的覆盖口径。 |

### 边界规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| contract_and_gates | heifer_rearing | 以本合同的接收记录和经授权的配种前交还验收确定个体服务边界。将场内移动、可归属的饲喂供水、圈舍与放牧管理和日常观察、清理及结案纳入受托方作业。另列入场前及交还后场外运输、独立兽医工作、单独辅助服务和繁育。记录共用设备或人员中无法分离的负荷。 | `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| owner_supplied_inputs | heifer_rearing | 纳入现场实际消耗、且归属于本阶段的受托方或客户供应物。同一批饲料的投入及其上游供应负荷只计一次。客户牛只的接收与交还以保管台账记录。 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| residual_cutoff | heifer_rearing | 排泄物按记录分入实际使用的圈舍收集、贮存、处理环节，或按实际放牧地直接沉积记录。将圈舍、贮存和处理归属到相关批次，即使残余物晚于交还才转出。分别记录期末存留、实际转移和排放。链至有证据的接收处理，明确接收边界，并从现场排放中剔除在处理清单中已覆盖的部分。独立作物生产另立边界。 | `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| heifer_rearing | 客户自有奶牛后备母牛配种前代养服务 | required | 一个养殖单元、一个明确的断奶后至配种前合同阶段及可核实的同牛交还。 | 一个服务单元过程，分别保存交接、在养作业、验收与排泄物清单子台账。 | `accepted_rearing_stage` |

以下交换由实际作业、测量与去向记录确定。对于其他实际发生的投入或排放，逐一记录真实物料或排放物种、物理状态、计量属性及处理或接收对象。自种饲草可作为配套上游过程一次计入。场内贮存调拨由内部台账连接。客户牛只进出、未验收活畜转移和重新交还留在保管台账中。

同步核算现场其他实质交换，包括经证实的含氮物质排放、燃烧产生的其他物质和实际进入水体的排放。为每个实际物种及接收介质保存独立记录。已在供水、燃烧或粪污处理链接中覆盖的量只记一次。向独立经营方交付经证实的商品粪肥时，将其作为单独可识别的产品交换并保留合同、过磅和使用证据。

### 过程：客户自有奶牛后备母牛配种前代养服务（`heifer_rearing`）

#### 输入

##### 产品流

###### 禾本科牧草青贮饲料（`grass_silage`）

计入代养阶段实际取用的窖贮或交付禾本科牧草青贮。

- 选定流：禾本科牧草青贮饲料
- 流属性/单位：质量 / kg
- 数量规则：该批次领用青贮原状质量扣除未用退料后的 kg。分别记录场内饲料损耗和动物采食量，并保留批次干物质证据。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### 奶牛后备母牛配合饲料（`heifer_compound_feed`）

本流用于采购的配合饲料成品。场内自行配料时分列实际采购的原料。

- 选定流：奶牛后备母牛配合饲料
- 流属性/单位：质量 / kg
- 数量规则：按已识别的采购配方记录边界内耗用或损耗的原状 kg。分开不同采购产品，混合过程只计一次。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### 放牧采食的多年生黑麦草（`grazed_ryegrass`）

仅对有证据表明确实采食该牧草的地块及时段使用此流。若牧草生产清单位于代养单元外，将其作为配套投入连接。

- 选定流：放牧采食的多年生黑麦草
- 流属性/单位：质量 / kg DM
- 数量规则：仅用于有记录的实际黑麦草饲草来源。依据可追溯的地块和牧草记录及注明的方法估算可归属的采食干物质。未采食的留茬及已单独核算的青贮不计入本量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### 市政管网供水（`piped_water`）

计入归属于合同代养阶段的实际公共管网取水。

- 选定流：市政管网供水
- 流属性/单位：体积 / m3
- 数量规则：按该水源记录归属的饮水及清洗供水 m3。台账分记用途，本供水交换只计一项不重叠的供水量；自取水另列。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`

###### 小麦秸秆垫料（`wheat_straw_bedding`）

小麦秸秆用作合同牛群垫料时，与饲草分别记录。

- 选定流：小麦秸秆垫料
- 流属性/单位：质量 / kg
- 数量规则：测量纳入阶段中实际铺用的小麦秸秆原状 kg，核对期初库存、进货和未用库存。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`

###### 购入电网电力（`grid_electricity`）

涵盖申报代养单元为本服务购买的电力。

- 选定流：购入电网电力
- 流属性/单位：能量 / kWh
- 数量规则：计量实际照明、通风、泵水、饲料或粪污操作用电的归属 kWh。将共用设备用电与整体计量区间核对。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`

###### 柴油（`diesel_fuel`）

计入向本服务用设备供应并实际消耗的购入燃料。

- 选定流：柴油
- 流属性/单位：体积 / L
- 数量规则：记录纳入设备的实际 L 数。已由关联供应过程核算的饲草生产耗油及场外运牛用油单列。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`

##### 基本流

###### 现场井抽取的淡地下水（`well_groundwater`）

受托方使用自有水井取水时，在水源处记录资源抽取。

- 选定流：现场井抽取的淡地下水
- 流属性/单位：体积 / m3
- 数量规则：由井口计量该阶段实际抽取体积 m3，并与管网供水分开。记录含水层来源，并单独归属泵水能耗。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`

#### 输出

##### 产品流

###### 已验收的断奶后奶牛后备母牛代养阶段服务（`accepted_rearing_stage`）

同一合同和阶段的同一可识别个体经验收交还后计一次。

- 选定流：已验收的断奶后奶牛后备母牛代养阶段服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`

##### 废物流

###### 送处理的牛粪污浆液（`cattle_slurry_to_treatment`）

仅对已记录且实际移交处理的收集浆液使用此废物路径。

- 选定流：送处理的牛粪污浆液
- 流属性/单位：质量 / kg
- 数量规则：按可核实的物理状态和实际去向记录浆液转移净重 kg，扣除留存量及其他批次库存。由体积折质量时记录适用密度。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`ipcc-2019-livestock-manure`

###### 送处理的含牛粪废秸秆垫层（`spent_straw_manure_to_treatment`）

将已清出的垫料与牛粪物理混合物作为一个物流核算。

- 选定流：送处理的含牛粪废秸秆垫层
- 流属性/单位：质量 / kg
- 数量规则：记录已转移并由处理方接收的废垫层混合物净重 kg，作为一个实际物流归属一次，与液态粪污浆液分开。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### 送污水处理的圈舍清洗废水（`washwater_to_treatment`）

仅计入单独收集且有去向记录的清洗废水。

- 选定流：送污水处理的圈舍清洗废水
- 流属性/单位：体积 / m3
- 数量规则：记录经独立污水路径收集的实际 m3。纳入浆液计量的清洗水归入该浆液物流。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`

###### 送处理的死亡后备母牛尸体（`carcass_to_treatment`）

对边界内死亡个体按实际记录归属其处理去向。

- 选定流：送处理的死亡后备母牛尸体
- 流属性/单位：质量 / kg
- 数量规则：对范围内死亡事件记录经证实的尸体处理净重 kg 和接收方。死亡头数及未经称量的去向保留在事件台账，明示缺失的质量。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`

##### 基本流

###### 肠道发酵排向空气的生物源甲烷（`enteric_methane_air`）

将动物消化过程产生的甲烷与粪污排放分开。

- 选定流：肠道发酵排向空气的生物源甲烷
- 流属性/单位：质量 / kg CH4
- 数量规则：将实测或方法计算的 CH4 质量归属于适用后备母牛类别的实际在养区间，保留活动数据及因子口径。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`ipcc-2019-livestock-manure`

###### 牛粪污排向空气的生物源甲烷（`manure_methane_air`）

在方法台账中将实际各粪污管理或沉积路径产生的甲烷与肠道甲烷分开。

- 选定流：牛粪污排向空气的生物源甲烷
- 流属性/单位：质量 / kg CH4
- 数量规则：按实际纳入的粪污路径及时段实测或计算 CH4 质量，分别核算贮存、放牧沉积及接收方处理的归属。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`ipcc-2019-livestock-manure`

###### 牛粪污排向空气的氧化亚氮（`manure_nitrous_oxide_air`）

按原生物质和环境介质聚合前，在活动台账中分别记录管理粪污和放牧路径的 N2O。

- 选定流：牛粪污排向空气的氧化亚氮
- 流属性/单位：质量 / kg N2O
- 数量规则：记录归属的 N2O 质量，注明氮去向。区分管理系统和实际放牧沉积，并在正确排放过程及环境介质记录直接及可归属的间接部分。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 来源：`ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils`

###### 现场柴油燃烧排向空气的化石源二氧化碳（`diesel_carbon_dioxide_air`）

将燃烧排放归属到服务边界内实际设备作业。

- 选定流：现场柴油燃烧排向空气的化石源二氧化碳
- 流属性/单位：质量 / kg CO2
- 数量规则：对关联设备或燃料数据集将燃烧留在本边界的情况，记录实际纳入燃烧的实测或计算化石源 CO2。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| direct_and_shared | heifer_rearing | 先按分表、饲料及垫料领用、设备活动及残余物流向直接归属。共同作业先尽量切分。用电按实测负荷和同期设备工时归属；用量强度可比的牛栏可按牛日分摊基础负荷。对强度有差异的工作分层核算，保留总量、各使用方份额及未归属量。驱动量证据不足时标明覆盖不全。 | `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| retain_failed_work | heifer_rearing | 保留已结案批次中未验收、提前移出及死亡个体在实际在养期间的各项投入、残余物和排放。延养与再次交还沿用原阶段标识。未结案个体及其负荷一并结转，无法一致结转共同负荷时推迟归一化。 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| allocate_service_output | accepted_rearing_stage | 将归属的运营负荷计入服务，客户自有活畜交还记入保管台账，无共产品份额。实际处理和排放均计入，并且不计替代抵扣。若有证据证明独立商品粪肥产出，先切分实际活动，并单列剩余共同负荷的分配、因果证据及敏感性供单独方法评审。 | `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |

## 8. 前景数据采集、计算与质量规则

以下现场台账通过合同、批次、个体和时段关联。交换身份核实后才能与交换正式绑定。

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | heifer_rearing | 合同、牛只标识、保管与验收 | 合同及个体事件台账 | contract_id; owner_id; rearer_id; cohort_id; animal_id; age; weaning_record; entry_gate; entry_time; pen_or_parcel; body_weight_kg; scale_id; weight_time; development_method; development_result; exit_gate; exit_time; exit_status; disposition_id; receiver_id; acceptance_id; linked_attempt | 核对所有权人、受托方和逐头标识。使用匹配的入场及交还活体重和实际发育测量核实在养区间及合同标准。记录授权验收或实际异常去向，并关联再次交还。 | Item(s); kg; d | 每次入场、移动、秤量、异常及交还 | 自入场生效至交还验收或其他结案 | 申报代养单元及对应交还点 | 按批次核对分类结案及不重叠的牛日 | 已签合同、牛只标识、秤具核验及验收或其他去向凭证 |
| cp_feed_bedding | heifer_rearing | 饲料及垫料供用 | 物料及库存台账 | cohort_id; interval; pen_or_parcel; supplier; provider_party; product; lot_id; mass_as_fed; dm_fraction; refusal; loss; opening_stock; received; returns; closing_stock; bedding_used; forage_method | 对每种实际物料采用称量、供应商及库存记录。分开领料、采食和损耗，并记录可追溯的同批干物质比例。放牧时记录牧草供应及各物料的采食估算和计算依据。 | kg 原状；kg DM | 每次物料变动、测量及放牧区间 | 匹配的在养批次及归属供料区间 | 纳入的牛栏、地块与关联饲草活动 | 各批次物料独立对账，再按在养批次和用途汇总。 | 过磅单、供料单、干物质证据、库存及地块记录 |
| cp_site_utilities | heifer_rearing | 水、电、燃料及共用负荷 | 仪表及设备台账 | cohort_id; site_id; source; meter_id; reading_start; reading_end; time_start; time_end; multiplier; fuel_grade; litres; task; measured_pool; causal_driver; other_share | 核对区间表计或经核验的设备记录。共用电力记录实测设备功率和时长。根据设备用量核对燃料领用，各水源分别记录。 | m3; kWh; L | 每一匹配区间及燃料领用 | 实际在养及归属的准备和结案期间 | 纳入设备及有记录的共用资源范围 | 叠加独用量和不重叠的共用分摊量 | 仪表图与读数、燃料记录、作业台账及总量核对 |
| cp_fates_emissions | heifer_rearing | 残余物去向及排放实测或估算 | 路径、库存及排放台账 | cohort_id; interval; housing_or_pasture; stream_id; state; opening_stock; generation; closing_stock; gross; tare; volume; density; animal_days; volatile_solids; nitrogen_basis; receiving_stage; receipt_id; gas; compartment; method_version; factor_scope; uncertainty | 记录并核对动物去向、残余物产生及场内流转、库存、实测转移和接收方。表征实际粪污路径并记录排放实测或适用计算的证据，按所选方法记录现场条件、时段、氮和挥发性固体。 | kg；m3；牛日；按排放物质记 kg | 每次转移、库存截点及排放区间 | 在养期间及可追溯的后续归属处理或排放 | 实际圈舍、地块、贮存及处理环节和接收点 | 按物流、路径、物种及介质核对，实际转移只计一次 | 库存和接收记录，直接实测或可核实的活动数据和适用因子 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| reconcile_animals | accepted_rearing_stage | 对已接收的唯一合同个体阶段核对 T = N + U + D + P。其中 T 为接收数，N 为同牛交还并验收数，U 为其他已结案活畜去向，D 为在养死亡，P 为未结案项。入场接收前拒收另记，延养和再次交还仍归同一事件。在 N > 0 时才对已结案批次归一化，未结案个体和负荷一并结转。 | cp_custody | 匹配的验收量 N 和批次去向平衡 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| animal_days_by_stratum | heifer_rearing | 将实际不重叠的在养区间按圈舍或地块及时段汇总为牛日，部分天按可追溯起止时间折算。计入后来死亡、提前移出或未验收个体的实际在场区间，未结案个体保留跨期关联。 | cp_custody | 按牛群、路线及区间的牛日 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| derive_resource_quantities | heifer_rearing | 按实际投入与库存状态对账。饲料用原状质量乘同批次干物质比例求干物质质量，并区分损耗与采食。仪表区间量为读数差乘核验倍率。共用量的归属份额为该时段实测总量乘以该批次驱动量占同期总量的比例。归属、排除和未分配份额与实测量核对。 | cp_feed_bedding; cp_site_utilities; cp_custody | 批次各项交换的实际可归属用量 | `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| derive_emission_pathways | heifer_rearing | 采用实测肠道 CH4，或按适用类别及时段将实际牛日乘以有依据的逐日因子后求和。使用年因子时按该因子参照的年度天数折算。按合适的方法及各实际路径的活动量实测或计算粪污 CH4 和 N2O，按适用性留存挥发性固体及氮的证据。放牧实际沉积的 N2O 采用管理土壤核算。各排放环节和相关间接路径只归入一个实际过程，并与关联处理清单去重。 | cp_custody; cp_feed_bedding; cp_fates_emissions | 批次气体按路径及介质的排放量 | `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |
| reconcile_residuals | heifer_rearing | 按物流及状态核对期初及期末库存、产生量、内转、实际外运及纳入的处理。实称净重为毛重减皮重。体积折质量须记录密度。保留去向未核实或未经称量的物流，由接收记录独立核实外运量。 | cp_custody; cp_fates_emissions | 核实的残余物流转、库存与路径覆盖 | `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |
| normalize_service | accepted_rearing_stage | 用同一已结案批次的 N 对每项可归属的交换量归一化一次。计入适用运营、未成功结案及残余物结清。合并相容批次时以交换总量之和除以不重叠的验收数总和。保留未归一化总量及区间证据。 | cp_custody; cp_feed_bedding; cp_site_utilities; cp_fates_emissions | 每个经验收的代养阶段清单量 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_same_animal | 合同与逐头记录 | 核实持续所有权、同牛交还、前后称重及约定的发育状况证据。保留授权、未达标、提前结案及再次交还记录。 | 合同、个体移动链、同期观察及验收或其他去向凭证 |
| dq_cohort_attribution | 前景来源及负荷 | 确认现场观测及采集覆盖与批次一致。记录供料、圈舍、放牧、水源、库存和路径差异及归属不确定性。说明观测缺失的事项及其对覆盖的影响。 | 秤具与仪表核验、批次与事件台账、共用量核对及清单边界 |
| dq_fate_and_emissions | 残余物及排放 | 区别气体实测、场址计算及按因子估算，核实时间覆盖、介质、接收方和处理路径。区别有证据的零值、缺测或未知去向。 | 接收与库存记录、监测、相容的方法及因子和覆盖说明 |
| dq_quantity_evidence | 所有阶段与交换 | 采用实际阶段及场址证据提供数量和比率。列明来源不提供经验收阶段的通用数量范围、增长或饲喂默认目标及死亡限值。 | 实际时长、实测活体重及现场量值、损失去向、排放方法和不确定性 |

## 9. 验证规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| check_contract_scope | heifer_rearing | 核实相关代养单元由受托方实际进行有偿全日常运营，并核实客户持续所有权、断奶入场及配种前交还节点。检查单列兽医、交易、运输及辅助活动与边界的重叠。 | `unsd-cpc-3-0-explanatory-notes-2025`; `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| check_gate_count | accepted_rearing_stage | 要求参考流为 1 Item(s)，具有唯一的同牛交还、授权验收及核对后的正值 N。用实际记录检查活体重、阶段日期、发育观察、损失、其他结案及在养时长。发票作旁证。 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020` |
| check_cohort_totals | heifer_rearing | 核对各交换分子与批次及其验收或其他结案个体实际纳入活动、残余物流一致。核对共用量和各投入以及归一化次数。标记未知覆盖与未匹配的跨期负荷。 | `penn-state-heifer-contracting-2025`; `cafre-contract-heifer-rearing-2020`; `ipcc-2019-livestock-manure` |
| check_fate_emissions | heifer_rearing | 要求保留实际转移或库存凭证，对肠道与粪污路径分别按适用方法核算。复核接收处理节点、气体质量单位及直接、间接和关联环节排放的覆盖。缺失或重叠的重要路径均视为清单缺口。 | `ipcc-2019-livestock-manure`; `ipcc-2019-managed-soils` |
| check_native_identity | accepted_rearing_stage | 在发布本服务原生数据前，核实选定的产品服务流、数量属性兼容性及各实际交换的身份、单位和适用介质。证据用于申报的环境清单边界。 |  |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 场址特定的前景服务单元过程，以经配种前交还验收的一个合同代养阶段为基准。 |
| downstream_use | 作为客户更广泛牛群或牛奶研究中的一个关联服务投入。 |
| allowed_use | 用于阶段、批次、范围、实际代养与处理路径相符的核算。仅对交接点、资源数据和质量覆盖等效的情况开展比较。 |
| excluded_use | 完整活畜或牛奶足迹、其他阶段或场址，以及饲喂、兽医、福利、繁育或法规评估。 |
| required_metadata | 参考流限定信息、实际物料与处理证据、观测区间和责任方、个体去向及关联数据集覆盖。 |
| required_quality_disclosure | 场址与批次完整性、损失与未结案、共同负荷归属、运输及资本品、排放与处理覆盖、交换和去向缺口。 |
| update_trigger | 阶段或交接点变化、场址或粪污管理发生实质变动，或取得经核实的活动、处理或交换证据。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [联合国统计司《中心产品分类 3.0 解释性说明》，2025 年 6 月 30 日，第 463 页](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=463) | 畜牧生产单元有偿经营，与单列畜牧辅助和兽医服务的区别。 |
| penn-state-heifer-contracting-2025 | extension_guidance | [宾夕法尼亚州立大学推广部门《后备母牛代养合同基础》，2025 年更新，合同类型和内容](https://extension.psu.edu/dairy-heifer-contracting-fundamentals) | 全阶段有偿合同与售后回购的差别，个体识别、交接、体况与时长证据、死亡及其他异常。 |
| cafre-contract-heifer-rearing-2020 | extension_guidance | [北爱尔兰农业、食品和农村企业学院《奶牛后备母牛代养》，2020 年 5 月 19 日，合同职责及交还日期](https://www.cafre.ac.uk/2020/05/19/contract-dairy-heifer-rearing/) | 日常牛群管理、饲料、供水、圈舍及用电、合同交还和发育证明。 |
| ipcc-2019-livestock-manure | method_factor | [IPCC 2019 年细化指南，第 4 卷第 10 章《畜禽及粪污管理排放》，第 10.2–10.5 节](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch10_Livestock.pdf) | 生长期奶牛后备母牛类别、实际牛只活动量、肠道及粪污甲烷、粪污氧化亚氮及与管理土壤核算的衔接。 |
| ipcc-2019-managed-soils | method_factor | [IPCC 2019 年细化指南，第 4 卷第 11 章管理土壤排放，第 11.2 节](https://www.ipcc-nggip.iges.or.jp/public/2019rf/pdf/4_Volume4/19R_V4_Ch11_Soils_N2O_CO2.pdf) | 放牧沉积的氧化亚氮路径，与圈舍收集及粪污管理过程区分。 |
