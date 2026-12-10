---
pcr_id: pcr.community-social-and-personal-services.other-services.other-textile-cleaning-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 酒店自有棉质浴巾商业代洗及返送

## 1. 范围与适用性

本 PCR 适用于独立商业洗衣厂受托收取、水洗、离心脱水、滚筒烘干、折叠和返送酒店自有可重复使用的白色棉质毛圈客房浴巾，浴巾仅带普通客用脏污。厂方雇员操作使用市政饮用水的可编程批式洗脱机，在厂内以天然气制备洗涤热水，并采用带排风的天然气滚筒烘干机。排水经厂内实际预处理后进入所接的生活污水管网。商业浴巾专项服务证实客户自有品的代洗产品；公用工程和设备实例支持分别建模供热和处理步骤。各厂应核实真实设备、燃料、洗涤配方及验收规格。［来源：`unsd-cpc3-other-textile-2025`、`long-island-hotel-laundry`、`epa-watersense-laundry-2023`、`doe-loews-laundry-heat`、`unimac-industrial-tumble`、`pwd-commercial-lint-2013`］

排除顾客自己操作的自助设备、溶剂干洗、单独熨烫、私人家庭作为雇主、酒店内部洗衣、布草租赁、泳池或水疗油污、厨用及工业污染、医用和感染控制类纺织品、床单熨平、连续隧道式洗衣机及环境直排。兼营自助洗衣和人员操作的代洗供应者应分别记录客户和批次。承包方返还客户浴巾；本服务不新制浴巾，也不转移替换库存所有权。［来源：`unsd-cpc3-other-textile-2025`、`long-island-hotel-laundry`］

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.other-services.other-textile-cleaning-services |
| classification_refs | CPC 3.0 97130，其他纺织品清洗服务；较窄的酒店受托操作洗涤 |
| covered_products | 独立场外商业洗衣厂洗涤并返送酒店自有带普通脏污的白色棉质毛圈客房浴巾 |
| excluded_products | 自助、溶剂干洗、仅熨烫、家庭雇员、酒店自行操作、租赁、隧道洗涤及特殊脏污或医用路线 |
| representative_product | 已商业洗涤、干燥及折叠且返还至酒店并验收的酒店自有棉质浴巾 |
| production_route | 收取及追踪脏品 → 分类、称重及投料 → 批式洗涤、漂洗和脱水 → 燃气烘干、检查和折叠 → 防护、返送及验收 |
| market_state | 依据独立付费加工合同，将客户自有纺织品洁净干燥返还 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按服务合同将承包方洗涤、干燥并折叠的客房浴巾交还酒店 |
| How much | 在收货终点实测的 1 千克验收调湿后干态浴巾质量 |
| How well | 满足约定可见脏污或残留、干燥、完整性、折叠及数量判据，核对可识别存量，声明未结拒收品 |
| How long or cycle | 从承包方提取并接管至首次返送和验收均完成，含可归属的重复洗烘、防护和返程物流 |
| reference_flow_link | `accepted_towel_service` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 酒店浴巾商业代洗及返送验收服务 |
| 参考流属性 | 质量 `93a60a56-a3c8-11da-a746-0800200b9a66`（验收干态浴巾质量） |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 承包方及客户托管; 酒店和工厂场址及时期; 浴巾品项和成分; 普通脏污和排除污染; 装载质量及洗衣程序; 洗涤温度和化学剂投量; 干燥程序及终点; 热水和烘干机燃料拓扑; 实测干态质量和验收方法; 拒收及重新处理量; 含共用载荷的收取及返送路线; 管网去向及预处理; 用电、供应方边界和资产份额 |

干态质量扣除袋和推车。使用有记录的稳定调湿及复称协议，保存批次称量和收货记录。收费接收重量、脱水后湿重、烘干机容量和吞吐量分别记录。比较时应匹配纺织品和脏污等级、清洁和干燥判据、交付物流、覆盖范围和时间基础。

## 4. 计量与单位规则

| rule_id | 适用对象 | required_property | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `measure_accepted` | 参考产品 | 质量 | kg | 用 cp_accept 在声明的干态调湿条件下采集验收浴巾质量，核验校准后的净重和托管链。 |
| `measure_chemistry` | 洗衣剂、碱剂、漂白剂及酸中和剂 | 质量 | kg | 分产品及批次计量按实际投入状态的配制剂质量。用配方特定密度换算体积，仅用实际配方另行计算有效成分。 |
| `measure_heat` | 工艺热水装置和烘干机 | 能量 | kWh; MJ | 在声明标准条件下保留燃气表值并识别供应热值基准。由体积计算燃料能量时使用适用热值，披露高位/低位基准。温度及实测热水能量只用于核对燃气和份额。电力 kWh × 3.6 换算为 MJ。 |
| `measure_water` | 水及污水 | 体积；质量 | L; kg | 可行时实测新水进水和排放体积，回用体积单列。有记录的密度时换算质量和体积；处理需污染物质量时使用实测量。分别保留浓度及相应采样代表体积。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 酒店自有脏浴巾在酒店装货点为承包方提取已隔离分装，记录托管和纺织品类别 |
| starting_condition_role | foreground_start |
| product_classification_scope | 独立商业机构对普通客房浴巾水洗、燃气滚筒干燥及收取返送 |
| recursive_input_rule | 返还的既有客户纺织品按托管循环处理；追溯实际能源、水、化学剂、包装、耐用设备和运输供应含上游负荷 |
| upstream_dataset_requirement | 按所声明工厂和路线匹配电力、天然气供应、水源、各配制化学剂、资产及运输；预处理残余物和管网污水对接实际下游供应方 |
| disclosure | 识别热水装置与烘干机燃料支路、回用和余热回收、发放及返还存量、拒收和返洗去向、处理及许可或接管、能源及物流份额，以及地点与供应方覆盖范围 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `boundary_custody` | 收取、处理和返送 | 追溯承包方提取、脏品隔离运输、接收和分拣、洗涤剂和热水、洗涤、漂洗和脱水、烘干、折叠及检查、防护返送和验收。分别记录首次返送和验收，保留直至两者均完成的可归属工作。既有纺织品制造归原纺织品清单；单独记载实际加工损失及废物处理。排除后续客用和租赁库存。 | long-island-hotel-laundry; unsd-cpc3-other-textile-2025; eu-pef-annex-i |
| `boundary_thermal` | 燃气制备热水和干燥 | 区分热水装置与排风烘干机燃气，并按点位和物种分别计实际燃烧排放。计量洗衣机驱动、泵、烘干机风机和滚筒以及整理用电，有物理关系时归属待机、循环、补风及储存损失。厂内热水及经核实余热回收属内部传热；燃料计一次，回收单独记录。 | epa-watersense-laundry-2023; doe-loews-laundry-heat; unimac-industrial-tumble; epa-natural-gas-combustion |
| `boundary_effluent` | 洗脱机排水及预处理 | 追溯洗涤及漂洗排水，截留绒屑，分别记录已安装的均质或其他预处理、回用液、排污、旁路、渣及出口。管网污水和已核实处理作为技术圈废物流对接，不把未经处理的成分重复列作直接淡水排放。实际筛分、调节药剂或其他处理输入逐项列入。 | pwd-commercial-lint-2013; epa-watersense-laundry-2023 |
| `boundary_drying` | 排风及干燥残余物 | 将蒸发去除的水与燃烧生成水和进风含湿分开追踪。若来源采用以 NO₂ 当量报告的约定，按该基准声明并保留实测燃料相关氮氧化物质量。仅在有物种证据时分别建立 NO 和 NO₂ 基本流，不将同一汇总量再记直接排放。烘干机过滤器捕集绒屑与实测进入空气的纤维及水分分别登记。识别直接排放和采样边界，不假定捕集效率或烟气因子。 | unimac-industrial-tumble; epa-natural-gas-combustion |
| `boundary_logistics` | 包装、物流及资产 | 纳入实际脏品与防护洁品运输、引致空程、包装、周转车清洁维护与报废及各次尝试和退回。不得分配酒店运营负荷；记录丢弃损失，并将随后替换的功能分别划界。 | long-island-hotel-laundry; eu-pef-annex-i |

## 6. 过程清单结构

流卡逐项标识物理交换。实际发生的配方、燃料供应和排气物种、包装部件和废弃材料种类分别建行。各阶段分开可共享公用工程、燃气热水器、洗脱机、预处理及直燃烘干机。内部周转纺织品、回用水和回收热量用批次台账追踪。对接单元过程如列出内部转移，核对其实测转移量，服务边界的供应和处置各计一次。出现其他热源、特殊脏污或处理路线时应先复核适用性。

### 过程图

| process_id | 过程名称 | inclusion | 纳入条件 | role | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| pickup | 收取、追踪并分类脏浴巾 | required | 受托客户自有批次和合格脏污等级 | foreground_production | 每 1 kg 参考流 |
| hotwater | 制备并输送工艺热水 | required | 实际计量的天然气制热水装置 | foreground_support | 每 1 kg 参考流 |
| wash | 投料、批式洗涤、漂洗和脱水 | required | 带配方记录的可编程洗脱机 | foreground_production | 每 1 kg 参考流 |
| pretreat | 预处理、计量并输送用过的水 | required | 实际拦绒且有许可接入管网 | foreground_support | 每 1 kg 参考流 |
| dry | 燃气滚筒烘干及排风管理 | required | 有计量的排风燃气烘干机及水分/固体筛查 | foreground_production | 每 1 kg 参考流 |
| return | 检查、折叠、防护并返还验收浴巾 | required | 核实的返送、验收和托管核对 | foreground_production | 每 1 kg 参考流 |
| assets | 核算耐用设备和共用支持 | required | 确认制造、维护及终端份额 | foreground_support | 每 1 kg 参考流 |

### 过程：收取、追踪并分类脏浴巾（`pickup`）

#### 输入

##### 产品流

###### 酒店自有已使用棉质毛圈浴巾（`soiled_towels`）

在酒店月台追踪实际进入的客户自有批次和含水状态。属于托管输入，扣除包装皮重，并在合格加工前分出不合适物品。

- 选定流：酒店自有已使用棉质毛圈浴巾
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_custody`
- 来源：`long-island-hotel-laundry`

###### 柴油刚性车身货车运输（`route_truck`）

实际收取返送使用柴油刚性车身货车时纳入。按有依据的完整行程分配，将归属的洁品、脏品及空程各计一次。其他车辆单列，完整运输供应者清单已含燃料及排放时不再重复。

- 选定流：柴油刚性车身货车运输
- 流属性/单位：车辆距离 / vehicle-km
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_route`
- 来源：`long-island-hotel-laundry`

### 过程：制备并输送工艺热水（`hotwater`）

#### 输入

##### 产品流

###### 供至工艺热水装置的天然气（`heater_gas`）

按实际热值基准记录交付天然气，区分锅炉或热水装置待机及输送损失。厂内热水是支持性转移，不增加采购能源。

- 选定流：供至工艺热水装置的天然气
- 流属性/单位：燃料能量 / MJ
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`doe-loews-laundry-heat`

###### 热水装置泵及控制用厂内电网电力（`heater_aux_electricity`）

记录循环泵和控制的实测支路或份额，包括分配的空闲用电，并与整厂表计核对。

- 选定流：热水装置泵及控制用厂内电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`doe-loews-laundry-heat`

#### 输出

##### 基本流

###### 排入空气的化石二氧化碳（`heater_fossil_co2`）

用直接排气证据或相符场址燃料碳平衡量化化石二氧化碳。识别适用燃烧边界，不与上游供气排放重复。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 排入空气的甲烷（`heater_methane`）

利用与设备相符的观测或有据源专用因子量化实际甲烷逸出。缺乏证据时保留未解决。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 排入空气的一氧化二氮（`heater_nitrous_oxide`）

采用与设备和负荷匹配的实测或有据燃烧一氧化二氮，不与汇总报告的氮氧化物混合。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 排入空气的一氧化碳（`heater_co`）

用与实际运行匹配的方法记录排气边界内一氧化碳。锅炉指南仅用于相符锅炉。

- 选定流：排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

### 过程：投料、批式洗涤、漂洗和脱水（`wash`）

#### 输入

##### 产品流

###### 洗脱机用厂内电网电力（`wash_electricity`）

分表计量控制、投加及洗脱驱动，追踪实际程序并单独记录返洗。燃气制热水另列。

- 选定流：洗脱机用厂内电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-watersense-laundry-2023`

###### 市政饮用工艺用水（`wash_water`）

记录新水总量，含经核对的热水装置进水及冷水入口。覆盖归属于服务的洗涤、漂洗、推车和设备养护及燃气热水系统补水。回用作为内部转移记录。

- 选定流：市政饮用工艺用水
- 流属性/单位：体积 / L
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`epa-watersense-laundry-2023`

###### 配制商用液体洗衣剂（`detergent`）

按投加阶段追踪实际配制洗衣剂质量，含验收批次的重复操作。不同配方分别建行。

- 选定流：配制商用液体洗衣剂
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_chem`
- 来源：`epa-watersense-laundry-2023`

###### 洗衣用氢氧化钠水溶液碱剂（`wash_alkali`）

仅在数据表和校准投量证明使用此具名碱度调节剂时纳入；不得假定各洗涤程序均采用，使用不同碱剂应单列。

- 选定流：洗衣用氢氧化钠水溶液碱剂
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_chem`
- 来源：`epa-watersense-laundry-2023`

###### 洗衣用过氧化氢水溶液漂白剂（`wash_bleach`）

仅在证实为该氧系漂白配方时纳入，浓度和消毒结果不作假定。实际不相符的漂白剂另列。

- 选定流：洗衣用过氧化氢水溶液漂白剂
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_chem`
- 来源：`epa-watersense-laundry-2023`

###### 配制柠檬酸洗衣中和剂（`wash_sour`）

仅在有证据单独投加柠檬酸配方时纳入。记录实测量及对应工序；已含在其他计入配方中时不再重复。

- 选定流：配制柠檬酸洗衣中和剂
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_chem`
- 来源：`epa-watersense-laundry-2023`

### 过程：预处理、计量并输送用过的水（`pretreat`）

#### 输入

##### 产品流

###### 污水预处理泵用厂内电网电力（`pretreat_electricity`）

实际预处理或循环泵用电时纳入。向有凭证的处理流分配，另行记录无动力设施。

- 选定流：污水预处理泵用厂内电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`pwd-commercial-lint-2013`

#### 输出

##### 废物流

###### 预处理后排入生活污水管网的商业浴巾洗涤污水（`sewer_effluent`）

在厂内实际筛分处理后的污水交接点，记录体积及代表污染负荷。对接已核实的管网输送和处理，残留负荷随同一污水流。

- 选定流：预处理后排入生活污水管网的商业浴巾洗涤污水
- 流属性/单位：体积 / L
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`pwd-commercial-lint-2013`

###### 污水筛分截留的湿浴巾绒屑（`wet_lint`）

称量筛下截留绒屑并记录含水状态和接收处理路线。其他成分或处置不同的污泥/固体单列；湿绒屑不是空气排放颗粒。

- 选定流：污水筛分截留的湿浴巾绒屑
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`pwd-commercial-lint-2013`

### 过程：燃气滚筒烘干及排风管理（`dry`）

#### 输入

##### 产品流

###### 供至直燃滚筒烘干机的天然气（`dryer_gas`）

对烘干机燃气分表计量，纳入实际重复干燥。将燃烧和织物水分关联到实际排风，不以额定输入功率作为燃料量。

- 选定流：供至直燃滚筒烘干机的天然气
- 流属性/单位：燃料能量 / MJ
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`unimac-industrial-tumble`

###### 滚筒烘干机滚筒和风机用厂内电网电力（`dryer_electricity`）

计量风机、滚筒和控制，含边界已识别且电力驱动的必要补风。电量不含燃气。

- 选定流：滚筒烘干机滚筒和风机用厂内电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`unimac-industrial-tumble`

#### 输出

##### 废物流

###### 烘干机过滤器捕集的干态棉绒屑（`dryer_lint`）

追踪实际捕集绒屑质量、状态及去向。不同烘干机或过滤器的产品声称不能确定空气排放比例或颗粒物为零。

- 选定流：烘干机过滤器捕集的干态棉绒屑
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`unimac-industrial-tumble`

##### 基本流

###### 排入空气的化石二氧化碳（`dryer_fossil_co2`）

用直接排气证据或相符场址燃料碳平衡量化化石二氧化碳。识别适用燃烧边界，不与上游供气排放重复。 烘干机排放量须有实际源专用证据。

- 选定流：排入空气的化石二氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 排入空气的甲烷（`dryer_methane`）

利用与设备相符的观测或有据源专用因子量化实际甲烷逸出。缺乏证据时保留未解决。 烘干机排放量须有实际源专用证据。

- 选定流：排入空气的甲烷
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 排入空气的一氧化二氮（`dryer_nitrous_oxide`）

采用与设备和负荷匹配的实测或有据燃烧一氧化二氮，不与汇总报告的氮氧化物混合。 烘干机排放量须有实际源专用证据。

- 选定流：排入空气的一氧化二氮
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 排入空气的一氧化碳（`dryer_co`）

用与实际运行匹配的方法记录排气边界内一氧化碳。锅炉指南仅用于相符锅炉。 烘干机排放量须有实际源专用证据。

- 选定流：排入空气的一氧化碳
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`epa-natural-gas-combustion`

###### 从织物去除进入空气的水蒸气（`dryer_water_vapour`）

仅用相符脱水后和返还干态质量，并扣除已追踪冷凝和滴水，确定织物释放水分。燃烧生成水及进风含湿单列，统一排风边界。

- 选定流：从织物去除进入空气的水蒸气
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water`
- 来源：`unimac-industrial-tumble`

### 过程：检查、折叠、防护并返还验收浴巾（`return`）

#### 输入

##### 产品流

###### 浴巾折叠或包装设备用厂内电网电力（`finish_electricity`）

计量实际自动折叠或包装及待机。手工折叠如实记录，仅分配计量且归属于本服务的辅助用电。

- 选定流：浴巾折叠或包装设备用厂内电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_plant`
- 来源：`eu-pef-annex-i`

###### 低密度聚乙烯防护包装膜（`return_wrap`）

若使用，识别实际低密度聚乙烯膜，与周转车和其他包装分列。称量可归属用膜，追踪随返还品一起交付的部分。

- 选定流：低密度聚乙烯防护包装膜
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_route`
- 来源：`eu-pef-annex-i`

#### 输出

##### 产品流

###### 酒店浴巾商业代洗及返送验收服务（`accepted_towel_service`）

每 1 千克由验收调湿干态浴巾质量表示的洗涤及返送服务。纺织品仍属客户，失败及重复产出不增加验收质量。

- 选定流：酒店浴巾商业代洗及返送验收服务
- 流属性/单位：质量 / kg
- 数量规则：1 千克
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_accept`
- 来源：`long-island-hotel-laundry`

##### 废物流

###### 丢弃的不可修复损坏棉质浴巾（`damaged_towels`）

纳入有记录的实际服务致损丢弃量及废物路线；可恢复、返洗或拒收后返还客户的另行分类，丢弃质量不计入验收。

- 选定流：丢弃的不可修复损坏棉质浴巾
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_custody`
- 来源：`eu-pef-annex-i`

### 过程：核算耐用设备和共用支持（`assets`）

#### 输入

##### 产品流

###### 可编程批式洗脱机（`washer_asset`）

采用实际在用设备，以实际可比洗涤周期，并核验装载和磨损为可论证的初始驱动量。对接相符的制造、维护和报废清单，维修替换零件分别建模。

- 选定流：可编程批式洗脱机
- 流属性/单位：件数 / 件
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

###### 燃气工艺热水器总成（`heater_asset`）

采用实际在用设备，以实测热负荷或可比使用的有据燃烧小时为可论证的初始驱动量。对接相符的制造、维护和报废清单，维修替换零件分别建模。

- 选定流：燃气工艺热水器总成
- 流属性/单位：件数 / 件
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

###### 排风式天然气滚筒烘干机（`dryer_asset`）

采用实际在用设备，以实测可比燃烧/干燥小时或周期，纳入磨损和重烘为可论证的初始驱动量。对接相符的制造、维护和报废清单，维修替换零件分别建模。

- 选定流：排风式天然气滚筒烘干机
- 流属性/单位：件数 / 件
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

###### 洗衣污水绒屑拦截装置（`screen_asset`）

采用实际在用设备，以具有代表性的实际污水处理量及维护负荷为可论证的初始驱动量。对接相符的制造、维护和报废清单，维修替换零件分别建模。

- 选定流：洗衣污水绒屑拦截装置
- 流属性/单位：件数 / 件
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

###### 可重复使用带轮洗衣周转车（`cart_asset`）

采用实际在用设备，以实际归属的车次及有依据的全用户寿命车次为可论证的初始驱动量。对接相符的制造、维护和报废清单，维修替换零件分别建模。

- 选定流：可重复使用带轮洗衣周转车
- 流属性/单位：件数 / 件
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

#### 输出

##### 废物流

###### 退役商用洗脱机（`retired_washer`）

采用该设备实际记录或有适当依据的预计处理及可归属份额。设备清单已含报废处理时，不通过单独废物流重复计入。

- 选定流：退役商用洗脱机
- 流属性/单位：质量 / kg
- 数量规则：每 1 kg 参考流实际可归属交换量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`eu-pef-annex-i`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `allocate_plant` | 共用洗涤、干燥、燃料及支持 | 尽可能按设备和程序分拆计量。按记录的配方和批次归属新水、洗涤剂和合并排水。不可分拆且处理要求和脏污兼容的批次，按干态装载及有记录的配方阶段需求分配洗涤，按可归属去除水量及可比程序分配烘干。共用热水采用实测流量和温升，归属实际输送或闲置损失并与燃气总量核对。介质损耗和支持份额须可物理追溯。显式保留其他路线及份额。 | epa-watersense-laundry-2023; doe-loews-laundry-heat; eu-pef-annex-i |
| `allocate_accepted` | 返送验收 | 归属所有重试、首轮拒收、返工及可归属丢失或丢弃库存至正确队列。核实交付时干态验收质量只计一次，首轮和未结数量保留为证据。仅合并路线可比批次。丢弃和绒屑处理按实际耗用计，不自动抵扣避免生产纺织品或回收热量。 | long-island-hotel-laundry; eu-pef-annex-i |
| `allocate_assets` | 机械、预处理、周转车和复用防护物 | 追踪持续资产身份，分别分配相应制造、安装、使用支持、维修和报废且不重叠。使用有依据的全寿命驱动量，如可比周期、运行热时、处理水量及周转车或袋运输次数，含其他客户、产品路线、历史及剩余使用。历史和本期已分配与未分配寿命份额之和为 1。报废时跨时期和用户核对实际分配至 1，记录修正及预期寿命敏感性，不因新研究重置。 | eu-pef-annex-i |
| `allocate_routes` | 收取及返送运输 | 将专用道路运输及由服务引致的空返归属批次；对共用路线按实际载运路段及实物载荷质量距离，或已证实的体积限制分配，空程按成因归属。核对完整车辆行程所有份额，避免对洁污合运重复计数。含单独测量脏污或水分的运输质量与归一化验收干净质量区分。 | long-island-hotel-laundry; eu-pef-annex-i |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | pickup; return | soiled_towels; damaged_towels | 托管记录 | 合同；所有者；批次/车质量和皮重；浴巾数量及成分；脏污等级；期初未结作业；替换、拒收、遗失及处置 | 称量识别批次，划分脏污并隔离或拒收范围外物品，核对期初、收到、返还、遗失、拒收及期末各项 | kg; item | 每次收取、批次及处置 | 收取、返送、纠正和跟踪未结批次 | 客户月台及洗衣厂收发点 | 每 1 kg 参考流 | 托管签收、皮重及存量记录 |
| cp_accept | return | accepted_towel_service | 干态返还和验收 | 批次编号；装载与交付关联；皮重；复称间隔及读数；环境条件；干态终点容差；损坏、洁净、残留及折叠检查；返还与验收时刻 | 核验所声明方法下的稳定调湿质量、经检查的质量条件、完成及客户验收；记录失败、重做及任何受限验收的约定范围 | kg | 每次完成交付及重试 | 直至验收和返还均完成 | 工厂核实产出及酒店收货 | 每 1 kg 参考流 | 已校准秤、检查及返送凭证、独立验收记录 |
| cp_plant | hotwater; wash; dry; pretreat; return | 燃气与电力 | 计量及热量日志 | 表计、燃料量和热值基准、温度和热水流量、初末读数、洗脱机和烘干机占用、待机、冷凝和回收热、排气读数及来源指引 | 分表计量交付燃料及设备能源。以设备及支持记录核对场址燃气电力总量。按实际燃烧源和技术采用实测或适用证据量化燃料相关排放。区分供应燃料、实际燃烧和回收热 | kWh; MJ; kg | 每程序或计量间隔，以及每次采样 | 整个处理队列、待机支持和返工 | 热水器、洗脱机、烘干机、整理区及实际公用工程连接 | 每 1 kg 参考流 | 校准、账单、带表计的运行记录、温度、热值基准及排放控制配置 |
| cp_water | wash; pretreat; dry | wash_water; sewer_effluent; wet_lint; dryer_water_vapour; dryer_lint | 水量和处理日志 | 新水及回用水计量、污水去向/入口/出口、洗涤配方和批次，体积、采样及 pH、相关时 COD/BOD 和悬浮固体、脱水后及最终质量、排风含湿、绒屑、排污及残渣质量 | 按进水、排水和回用计量。在实际交接点对代表体积取污水样，区分捕集绒屑、留在纺织品中的水及从负荷释向空气的水；识别实质性直接排放时采用适配方法测未捕集颗粒或纤维 | L; kg; mg/L | 每批或班次及代表性采样期 | 相符的观测窗及批次，含重复及漂洗 | 洗脱机、循环回用和预处理、厂内排水交接口及烘干机排风 | 每 1 kg 参考流 | 水平衡、接管或厂商资料、校准、采样质控及处理接收凭证 |
| cp_chem | wash; pretreat | detergent; wash_alkali; wash_bleach; wash_sour | 配方投加和库存日志 | 配方及安全数据表、阶段实测剂量、浓度/密度、泵校准、库存批号、损失、实际预处理剂 | 称量投加量或以核实密度换算校准后的体积；核对采购、发放、退回和未用存量及意外损失，分别追踪各实际配方 | kg | 每批、程序及库存核对周期 | 队列内所有批次及返洗 | 洗衣厂仓库、投加及预处理点 | 每 1 kg 参考流 | 投加计量核验、配方资料、库存及工艺核对记录 |
| cp_route | pickup; return | route_truck; return_wrap | 物流和防护材料 | 行程、分段、车辆燃料、载荷、实距和空程；份额；承运方资料；防护膜质量和复用品 | 追踪有记录的停靠、脏品与防护洁品运输和返回；核对路线、供应者服务及发放、重用或处置的包装 | vehicle-km; tonne-km; kg | 每次收取、返送、包装及收货 | 收取至最终交付及验收纠正 | 客户月台、运输及洗衣厂发货 | 每 1 kg 参考流 | 路线凭证、装载记录、空程计算及包装称量 |
| cp_assets | assets | 分配的厂内设备及周转车 | 持续资产台账 | 清单、编号、权属、维修、实际负荷/时间/周期、寿命证据、历史/本期/剩余份额及处置路线 | 按批次及全场用途记录设备贡献；对接实际制造及专用安装，有依据的全寿命分母只分配一次支持、维护及实际报废 | item; cycle; h; m³; trip | 每次使用期、维修、移交和报废 | 有据的实际或预期全寿命 | 工厂、装运辅助具及供应方 | 每 1 kg 参考流 | 资产登记、核实的全用户活动、分配及修订、匹配的供应方链接 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_delivered` | 所有清单行 | 同一可比队列的可归属交换量合计除以该队列经核实验收的调湿干态千克合计，包括返工和防护返程。组合时用合计值之比，不采用批次比率平均、吞吐归一化或将失败批次计入分母。 | cp_accept; cp_custody; 归属交换量合计 | 每 1 kg 参考流的交换量 | eu-pef-annex-i |
| `reconcile_heat` | 热水装置及烘干机 | 按分表或已核对实测支路拆分燃气，确认供应热值及基准。共用热水器按实测热水质量、比热及进水至使用的实测温升，记录热回收和损失份额并核对；有效热不得另计燃料。按需用实测流量及浓度区分烘干排风中织物水分和燃烧水。 | cp_plant; cp_water | 每 1 kg 参考流归属的公用工程及分配排放 | epa-watersense-laundry-2023; doe-loews-laundry-heat; unimac-industrial-tumble |
| `reconcile_liquor` | 新水、污水及截留残渣 | 将新水、带入含水及外供液体与管网排水、蒸发、残留和存储量核对，内部回用量相消。采用相符体积和代表性浓度换算污染负荷质量。筛分残余物和其他截留固体分别路由。 | cp_water; cp_custody; cp_chem | 每 1 kg 参考流各去向的量 | pwd-commercial-lint-2013; epa-watersense-laundry-2023 |
| `reconcile_assets_routes` | 耐用资产及运输 | 将资产清单乘以核实的寿命驱动量份额，核对含尚未分配部分的累计份额，并仅计一次处理。共用物流仅按可追溯路段及有物理依据的用量份额分配，使用吨公里时以有据载荷乘距离。 | cp_assets; cp_route | 每 1 kg 参考流的资产及路线量 | eu-pef-annex-i |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_delivered` | 验收和周转 | 匹配客户托管、装载和核实的洁净干态返送。分别保留首次处理、返工、拒收、缺失物品和正验收总量。合同验收容差和卫生或法律声明分开。 | cp_custody; cp_accept |
| `quality_thermal` | 供水、电和燃料 | 声明校准、运行/待机、燃气压力和热值基准、源类别匹配性及热量核算；拒绝用设备额定值或公开平均基准代替实测。 | cp_plant; cp_water |
| `quality_destination` | 化学剂、处理和物流 | 记录实际投量、场址预处理、公用工程覆盖、筛分固体及路线、日期、地区及供应者、取样代表性和分配敏感性。费城示例仅作参考时不得假设其要求、性能或处理适用于本场址。 | cp_chem; cp_water; cp_route; cp_assets; pwd-commercial-lint-2013; eu-pef-annex-i |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | 服务资格 | 要求由独立承包方操作、受托收费处理客户自有浴巾，并符合声明燃料、纺织品、清洗和管网路线。拒绝自助、溶剂、仅熨烫、家庭雇佣及不合格纺织品或脏污。拆分合并账簿；拒绝未识别的混合工艺或托管。 | unsd-cpc3-other-textile-2025; long-island-hotel-laundry |
| `validate_output` | accepted_towel_service | 要求已返送且核实验收干重严格为正、必需限定信息齐全及实际终点时间。拒绝接收毛重、篮筐、湿重、机器额定值、收费质量、重试产出及无证据验收作为分母。 | long-island-hotel-laundry; eu-pef-annex-i |
| `validate_treatment` | 洗涤和烘干流 | 要求实际水量、预处理、接受管网及处理对接。拒绝未入账旁路或缺失的实质处理及平衡。筛分残渣和绒屑与污水、成分质量和实际直接排放区分。拒绝把整股原污水视作基本流排放或套用他地处置规则。 | pwd-commercial-lint-2013; epa-watersense-laundry-2023 |
| `validate_fuel` | 供热、公用工程和烟气核算 | 拒绝重复燃气和有效热、无物理归属的整厂分配、笼统认定没有直接燃烧排放及用无关锅炉因子代替烘干机因子。要求实际燃料表现及已确认的上游和前景排放边界。 | epa-natural-gas-combustion; unimac-industrial-tumble; eu-pef-annex-i |
| `validate_shares` | 资产、循环和覆盖 | 核验实际路线、返洗、返送、资产寿命份额及供应者范围记录。拒绝重置资产份额、重复计入货车和供应方运输，或在缺少实质交换、供应者、排放及处理对接时声称生命周期完整。 | eu-pef-annex-i |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | commercial_hotel_cotton_towel_washing_and_return |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 将酒店自有浴巾的使用/再洗场景与声明的服务路径、纺织品及脏污类、能源公用设施、质量、交付范围、地域和时间相匹配 |
| excluded_use | 通用洗衣缺省值、浴巾制造、租赁或库存管理、干洗、专门熨烫、医疗声明、厂内自营或自助洗衣 |
| required_metadata | 参考限定信息，付费承包方和所有权记录，验收和吞吐量，公用工程和实际计量，供应者和处理链接，返送路线和资产 |
| required_quality_disclosure | 返洗及拒收计数，未分配或未解决交换，水量和能源闭合，排放和处理证据，寿命估计，分配及采样不确定性 |
| update_trigger | 承包方、品项或脏污分类、工艺配方、漂洗和干燥制度、热源、水回用或处理、交付范围、公用工程或工厂资产存量变化 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-other-textile-2025 | official_guidance | 联合国统计司《CPC 3.0 解释性注释》，2025 年 6 月 30 日，PDF 第 530–531 和 534 页，97110、97120、97130、97140 及 98000。https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 区分独立操作纺织品清洗、收费设备自助洗衣、干洗、熨烫和家庭雇员；无工艺因子 |
| long-island-hotel-laundry | literature | Long Island Laundry Company，酒店洗衣服务，浴巾专项、所有权模式及常见问题。https://longislandlaundry.com/service/hotel-laundry-service/ | 第一方独立加工客户自有品，可仅洗浴巾并收取及返送；不能证明其燃料、化学剂或验收因子 |
| epa-watersense-laundry-2023 | official_guidance | 美国环保局 WaterSense at Work，第 3.5 节洗衣设备，2023 年 5 月，EPA 832-F-23-003，“Washer Extractors”和“Water Reuse/Recycling Systems”，PDF 第 7 和 10–11 页（印刷第 5 和 8–9 页）。https://www.epa.gov/system/files/documents/2023-06/ws-commercial-watersense-at-work_Section_3.5_Laundry_Equipment.pdf | 可编程批式洗涤、高速脱水、子循环差异及内部回用；支持过程结构，不采用其用量 |
| doe-loews-laundry-heat | official_guidance | 美国能源部 Better Buildings，Loews Santa Monica Beach Hotel，“Solutions”和“Other Benefits”。https://betterbuildingssolutioncenter.energy.gov/showcase-projects/loews-santa-monica-beach-hotel | 实际洗衣热水制热与天然气耗用及余热留存；为内部运营热源用例，不作 97130 承包实例或节约率来源 |
| unimac-industrial-tumble | handbook | UniMac 55 磅工业滚筒烘干机设备页，“Heat Input Power”和“Lint Capture”。https://unimac.com/product/tumble-dryers/industrial-tumble-dryers/55lb-capacity/ ；UniMac OPL Laundry Example 公用工程表，第 1 页，UT075N 的“Gas Requirements”和“Exhaust/Vent Requirements”。https://unimac.com/wp-content/uploads/2019/08/unimac-utility-schedule.pdf | 工业烘干机绒屑控制以及另一工业型号有记录的天然气和排风配置；不采用额定值、尺寸及试验结果 |
| pwd-commercial-lint-2013 | official_guidance | 费城水务局《工业废水预处理指引》，2013 年 10 月 21 日，PDF 第 4–6 页，“Required Treatment of Lint”和“Commercial Laundry”。https://water.phila.gov/wp-content/uploads/files/industrial-wastes-pretreatment-guidelines.pdf | 污水接管与拦截或筛分绒屑的公用工程实例；尺寸及法律要求限该辖区 |
| epa-natural-gas-combustion | official_guidance | 美国环保局 AP-42《大气排放因子汇编》，第一卷，第 1.4 节天然气燃烧，第 1.4.1–1.4.3 节。https://www.epa.gov/sites/default/files/2020-09/documents/1.4_natural_gas_combustion.pdf | 直接燃烧物种及源类型差异；该节介绍锅炉及炉具，不提供适用于本 PCR 的烘干机因子或采用数值 |
| eu-pef-annex-i | official_guidance | 欧盟委员会第 (EU) 2021/2279 号建议更正后附件 I，第 4.2、4.5、4.6.5 节，PDF 第 39–40、87–88、100 页。https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230 | 物理分拆后分配、生命周期边界及数据质量；专用驱动量需实际场址证据 |
