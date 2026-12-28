---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-rock-lobster-and-other-sea-crawfish-live-fresh-or-chilled
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 养殖岩龙虾和其他海螯虾，活、鲜或冷藏

## 1. 范围和适用性

本 PCR 用于指导 CPC 3.0 `04322` 中养殖岩龙虾和其他海螯虾的前景数据包构建，产品状态为活、鲜或冷藏。适用范围包括 Palinurus spp.、Panulirus spp.、Jasus spp. 以及其他岩龙虾或海螯虾类群，只要报告方控制孵化、育苗、眼幼体或稚体接收、养成、海笼、池塘、池槽、牧场化、活养、冷藏、包装或交付活动。

覆盖产品包括来自养殖路线、以整只或声明产品基准销售的岩龙虾和海螯虾，可带壳或去壳，状态为活、鲜或冷藏。默认路线覆盖生物起始存量来源、受控孵化或育苗、养成管理、采收、分级、活养或冷藏、包装，以及在声明门点放行。

排除产品包括野生岩龙虾和其他海螯虾、Homarus 龙虾、挪威海螯虾、螃蟹、虾、对虾、不属于本 CPC 类别的淡水螯虾、冷冻、干制、盐渍、盐水浸泡、熟制、罐藏、仅肉制品、预制或保藏产品，作为单独投入销售的苗种，以及作为单独产品建模的壳、蜕壳或加工残渣。

由于商业化刺龙虾和岩龙虾养殖往往依赖区域特定的眼幼体、稚体、孵化或养成供应链，合规数据集必须证明受控养殖活动。仅有野生捕捞后活养、冷藏、分级或发运的系统不属于本 PCR。

## 2. 产品类别身份

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-rock-lobster-and-other-sea-crawfish-live-fresh-or-chilled` |
| classification_refs | CPC 3.0 `04322`, `Farmed rock lobster and other sea crawfish, live, fresh or chilled` |
| covered_products | 来自声明养殖、孵化、育苗、养成、海笼、池塘、池槽、牧场化或增殖系统的 Palinurus spp.、Panulirus spp.、Jasus spp. 以及其他岩龙虾或海螯虾，状态为活、鲜或冷藏 |
| excluded_products | 野生岩龙虾和海螯虾；Homarus 龙虾；挪威海螯虾；不属于 CPC `04322` 的螃蟹、虾、对虾和淡水螯虾；冷冻、干制、盐渍、盐水浸泡、熟制、罐藏、仅肉制品、预制或保藏产品；作为单独产品销售的苗种或稚体；作为单独产品的壳、蜕壳和残渣 |
| representative_product | 达到声明上市规格和声明产品形态的活或冷藏养殖岩龙虾或海螯虾 |
| production_route | 生物起始存量来源、受控孵化或育苗、养成管理、采收、分级、活养或冷藏、包装和声明门点放行 |
| market_state | 活、鲜或冷藏岩龙虾或海螯虾，并声明物种、存量来源、养殖系统、规格等级、产品基准、活养或冷藏状态、包装状态和门点 |

## 3. 参考流

| Field | Value |
| --- | --- |
| What | 作为活、鲜或冷藏市场产品的养殖岩龙虾和其他海螯虾 |
| How much | 1 kg |
| How well | 声明物种或类群、养殖证明、养殖系统、活/鲜/冷藏状态、整只或声明产品基准、规格等级、采收和活养条件以及门点 |
| How long or cycle | 一个养殖生产批次、养成批次、采收批次或报告期，并归一化到可销售产品输出 |
| reference_flow_link | `marketable_farmed_rock_lobster_and_sea_crawfish_reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Farmed rock lobster and other sea crawfish, live, fresh or chilled `5ec1e534-2b3b-4ef7-a934-15d67185b9c7` |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | 物种或类群；眼幼体、后期幼体、稚体、亲体、孵化场、采集者或养成存量来源；养殖系统；养殖证明或受控养殖期；产品状态；整只、活、鲜、冷藏、明确声明的尾部产品或声明产品基准；规格等级、头胸甲长、个体质量或每 kg 只数；适用时的带壳或去壳基准；水分或沥水基准；地理位置和声明门点；活养或冷藏时长；投喂制度或天然饵料声明；水温、盐度和换水；健康、生物安全、许可或认证状态 |

构建前景数据包时，`Required qualifiers` 中的项目必须在数据集元数据、过程注释、参考流说明、产品描述或等效数据包字段中声明。缺少必需限定信息会使该数据包的参考流定义不完整。

质量是主要参考基准。只数、周转箱、活鱼箱、笼、池、池槽、眼幼体、稚体、规格等级、头胸甲长或个体质量记录，只有在保留净质量、每 kg 只数或平均个体质量、产品形态、抽样方法和皮重方法时才能使用。

产品及交付条件　下方参考量和产品流

## 4. 计量和单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 参考流必须表示为声明活、鲜或冷藏产品形态下的 kg 养殖岩龙虾或海螯虾。 |
| `farmed_production_evidence` | all datasets | Record identity and production evidence | declared records | 数据集记录必须证明受控养殖生产，而不是仅有野生捕捞后的活养、冷藏、分级或发运。 |
| `product_form_mass_basis` | whole, live, fresh, chilled, tailed, drained, or packed records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 产品质量必须说明活体整只质量、冷藏整只质量、沥水质量、特殊声明的尾部质量或其他合同声明基准。只有具备实测得率证据时才能转换。 |
| `count_to_mass_conversion` | stocking, mortality, grading, harvest, sales, and count-grade records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | 只数记录在归一化前必须包括每 kg 只数或平均个体质量、头胸甲长或规格等级、抽样方法和产品形态。 |
| `life_stage_identity` | broodstock, pueruli, postlarvae, juveniles, and transferred stock | Mass or count | kg, item, puerulus count, postlarval count, or juvenile count | 生命阶段记录必须保留类群、生命阶段、供应方或孵化场、批次、只数、可计量时的质量、发育阶段、健康状态和转移日期。 |
| `feed_mass_basis` | live feed, trash fish, mussel, formulated feed, supplements, and natural-feed claims | Mass, count, or service basis | kg, g, item, or cage-day | 饲料记录必须说明湿基、干基、投喂基准、活饵、配合饲料或天然饵料基准。声明天然饵料养成系统时，必须证明未添加饲料并保留养成服务基准。 |
| `water_temperature_salinity_and_volume` | hatchery, nursery, grow-out, live holding, washing, chilling, and wastewater | Temperature, salinity, mass, or volume | deg C, ppt, kg, or m3 | 保留受控水量、水温、盐度、换水、循环、补水和排放基准。若能耗依赖冷却或加热，必须声明温控条件。 |
| `energy_and_fuel_inventory` | pumps, aeration, oxygenation, chilling, heating, filtration, lighting, vessels, vehicles, and delivery | Energy or fuel quantity | kWh, MJ, L, or kg | 在归一化到参考流前保留电力、燃料、氧气或能源载体原始单位。 |
| `chemical_and_health_treatment_basis` | disinfectants, probiotics, medicines, water-treatment chemicals, oxygen, anesthetic, and salt | Mass, volume, or active ingredient | kg, L, g active ingredient, or m3 gas | 记录产品用量、适用时的有效成分、处理目的、诊断或健康计划链接、法律状态以及对上市资格的影响。 |
| `packaging_and_ice_basis` | crates, boxes, bags, liners, bands, labels, insulated containers, ice, gel packs, oxygenated bags, and pallets | Mass or item count | kg or item | 包装、冰、活运包装和容器在归一化前必须保留材料类型、件数、皮重或填充质量、重复使用率和目的地。 |

关键产品属性作为前景限定信息与质量参考流一并记录：

| Attribute | Common unit | Required handling |
| --- | --- | --- |
| Species or taxon | scientific and common name | 所有数据集必需 |
| Culture system | hatchery, nursery, pond, tank, RAS, sea cage, suspended cage, ranching area, enhancement area, or declared variant | 用于边界、水、饲料、死亡和排放解释 |
| Biological starting condition | broodstock, hatchery seed, pueruli, postlarvae, juveniles, wild-collected seed, supplier stock, or grow-out transfer | 用于区分养殖生产和野生捕捞 |
| Product form | live whole, fresh whole, chilled whole, shell-on, shell-off, tail-only if exceptionally declared, or declared variant | 用于质量基准解释 |
| Size grade | count per kg, mean individual mass, carapace length, sex, maturity class, or market grade | 使用只数或等级记录时必需 |

## 5. 系统边界

默认边界覆盖受前景控制的养殖岩龙虾和海螯虾生产，直到声明农场、孵化场、采收、包装场、发运或交付门点：

1. 亲体、孵化苗、眼幼体、后期幼体、稚体或养成存量来源，包括报告方控制的现场孵化和育苗活动；若由其他孵化场、渔民、采集者或养殖场供应，则披露采购或采集存量。
2. 孵化、育苗、养成、笼养、池塘、池槽、RAS、牧场化或增殖管理，包括投放、饲料或天然饵料管理、取水和换水、曝气、充氧、过滤、温控、盐度控制、庇护结构、健康管理、生物安全、死亡、蜕壳和直接受控维护。
3. 采收、分级、清洗、活养、冷藏、包装和声明门点放行。
4. 当参考流是交付产品而不是农场、采收、发运或包装场门点产品时，纳入到声明门点的交付。

资本品和长期基础设施仅在声明数据包范围要求时纳入。外购饲料、活饵、生物存量、笼具、网具、庇护结构、包装、冰、氧气、电力、燃料和化学品需要上游数据集，除非同一运营方控制并在前景包中报告其生产。

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | declared_broodstock_hatchery_seed_puerulus_postlarval_juvenile_or_growout_stocking_event |
| starting_condition_role | aquaculture_stock_identity_and_biological_starting_condition |
| product_classification_scope | current CPC 3.0 product category `04322`, `Farmed rock lobster and other sea crawfish, live, fresh or chilled` |
| recursive_input_rule | 用于生产市场产品的养殖岩龙虾亲体、孵化苗、眼幼体、后期幼体、稚体或养成存量，应记录为带有供应方、孵化场、采集者、养殖场、生命阶段、来源和健康披露的生物起始条件，而不是递归作为成品参考产品输出 |
| upstream_dataset_requirement | 亲体、孵化、眼幼体、后期幼体、稚体、养成存量或供应方数据集，或记录来源、物种、批次、只数或质量、生命阶段、健康或生物安全状态、转移许可和认证或许可证据 |
| disclosure | 披露物种或类群、养殖系统、生物起始条件、养殖生产证据、放养密度或笼数、投喂制度或天然饵料声明、水源、水温、盐度和换水、曝气或充氧、健康处理、死亡和蜕壳记录、采收和活养条件、产品形态、包装状态、声明门点以及未解决的 Tiangong UUID 替代 |

## 6. 过程清单结构

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| biological_stock_hatchery_nursery_and_stocking | Biological Stock, Hatchery, Nursery, and Stocking | required | 必须声明生物起始条件；现场孵化和育苗由报告方控制时纳入 | foreground/upstream bridge | 进入养成的可存活眼幼体、后期幼体、稚体或投放岩龙虾 |
| growout_and_husbandry | Grow-out and Husbandry | required | 纳入池塘、池槽、RAS、笼、海笼、牧场化、增殖或声明养成系统 | foreground production | 最终处理前的采收规格岩龙虾或海螯虾 |
| harvest_live_holding_chilling_and_packout | Harvest, Live Holding, Chilling, and Pack-out | required |  | foreground conditioning and gate release | 声明的可销售活、鲜或冷藏岩龙虾或海螯虾 |
| delivery_to_declared_gate | Delivery to Declared Gate | conditional | 当参考流为农场、采收、发运或包装场之外的交付产品时纳入 | foreground transport | 声明门点交付产品 |

### Process: 生物存量、孵化、育苗和投放 (`biological_stock_hatchery_nursery_and_stocking`)

#### Inputs

##### Product flows

###### 亲体、孵化苗、眼幼体、后期幼体或稚体（`biological_stock_input`）

本行记录进入声明养殖路线的外购、采集或内部生产生物存量。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: Rock lobster broodstock, pueruli, postlarvae, juveniles, or grow-out stock selected from foreground records
- Flow property / unit: Mass or count with life stage / kg, item, puerulus count, postlarval count, or juvenile count
- Amount rule: 进入孵化、育苗、养成、牧场化或笼养的实测只数、可计量质量、生命阶段和验收数量
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_biological_stocking_records`
- Sources: `fao-panulirus-homarus-factsheet`, `qld-spiny-lobster-aquaculture-2009`, `fisheries-puerulus-2026`, `asc-farm-standard-2025`
- Range: 暂定生物存量筛查估算
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.001
  - Upper: 10
  - Unit: kg biological stock live mass/kg marketable product
  - Basis: 亲体、眼幼体、后期幼体或稚体活体质量相对于可销售输出的宽泛首轮估算
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### 配合开口饲料（`nursery_fry_feed`）

保留批次、物种、生命阶段及领用记录。扣除退回量，每项饲料只计一次。

暂定孵化饲料筛查估算（Default estimate (`default_estimate`)）仅用于整组核对，范围为 0 至 5000 kg or feed-unit/1,000 kg marketable product。适用基准为孵化和育苗饲料投入相对于可销售输出的宽泛首轮估算（Process output (`process_output`)），依据为Reasoned estimate (`reasoned_estimate`)。不同量纲分开核对，不得将整组范围重复套用于单项。

原始记录基准　per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 鱼苗饲料 `3b09065d-9675-4dad-8d0e-1035b5cca324`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 仅在物种和生长阶段适配时称量鱼苗饲料。亲体饲料与其他配方分列。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 育苗鲜饵（`nursery_bait`）

仅用于本工序中有独立记录的交换。

原始记录基准　per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 新鲜饵料 `40685ba7-0e7f-41bc-92b0-cec9e6696f19`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按物种和含水基准称量育苗鲜饵，排除冷冻饵料和活饵。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 育苗活饵（`nursery_live_feed`）

仅用于本工序中有独立记录的交换。

原始记录基准　per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 育苗活饵
- Flow property / unit: 质量、体积或数量 / kg、L 或个
- Amount rule: 按物种和交付状态记录丰年虫等活饵。未取得同批实测换算依据时，卵囊数量、体积与质量分开记录。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 孵化育苗 · 交流用电（`nursery_electricity`）

覆盖泵送、过滤、曝气、加热和冷却用电。记录水源、水温和盐度。半咸水取水、外购氧气和外包处理按实际情况逐项单列。按原始作业批次归集，保留每 1,000 kg 可销售产品的核对基准。各投入分别按对应批次的实际参考产品质量归一化，已经归一化的数据不再折算。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按用电点交流表计分摊电量，记录电压、供电来源、损耗边界及共用电表分摊依据。需要时按 1 kWh = 3.6 MJ 换算一次。扣除服务内含电量，避免重复计入自发电负荷。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 孵化育苗 · 柴油消耗（`nursery_diesel`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：柴油 `9d258d75-6792-4f1c-9856-81602ed8f816`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：依据直接运营设备的用油台账与库存变化核算，升数按计量温度下有据可查的批次密度换算。绑定前核实柴油牌号及所列 42.652 MJ/kg 热值基准。排除外购服务已含燃料。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 孵化育苗 · 处理后工艺用水（`nursery_water`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：工艺用水 `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按实测处理水补入量计，排除循环水及海水。体积按记录温度下的密度换算。未处理的取水按来源另列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 孵化育苗 · 未处理海水取用（`nursery_culture_water`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：海水 `30b66d0f-c9ca-4773-ad0d-793190866293`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：仅计受控补入的未处理海水，保留体积、盐度、温度和密度用于换算。排除环境水流与循环水。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

##### Elementary flows

孵化和育苗默认不指定元素投入。只有当选定 Tiangong 身份和场址范围后，才加入场址特定海水取用、水体排放、制冷剂直接损失或海域占用流。

#### Outputs

##### Product flows

###### 进入养成的验收眼幼体、后期幼体或稚体（`accepted_pueruli_postlarvae_or_juveniles_for_growout`）

此行记录在声明的过程和系统边界内选定的交换。

原始记录基准　accepted stock entering grow-out or ranching。

- Selected flow: Pueruli, postlarvae, juveniles, or stocked rock lobster selected from foreground records
- Flow property / unit: Mass or count with mean size / kg, item, puerulus count, postlarval count, or juvenile count
- Amount rule: 接收、孵化、育苗、分级、暂养和转移损失后的验收存量
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biological_stocking_records`
- Range: 存量验收质量平衡 QA 校验
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg biological stock input
  - Basis: 接收、分级和育苗转移后的验收存量比例
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `qld-spiny-lobster-aquaculture-2009`

##### Waste flows

###### 育苗废弃生物质（`nursery_discarded_biomass`）

逐批按物料记录数量、原因及去向。仅计离开本工序的废物，排除内部回用及单独销售的产品。

暂定孵化残渣筛查估算（Default estimate (`default_estimate`)）仅用于整组核对，范围为 0 至 2 kg residue/kg accepted juveniles or postlarvae。适用基准为残渣或死亡质量相对于验收稚体或后期幼体的宽泛首轮估算（Process output (`process_output`)），依据为Reasoned estimate (`reasoned_estimate`)。不同量纲分开核对，不得将整组范围重复套用于单项。

原始记录基准　per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 育苗废弃生物质
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 分别记录死亡数量、剔除苗种及收集的蜕壳等残留物。按组分采用实测湿质量或有凭证的批次数量折算系数。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

###### 分离的处理污泥（`nursery_removed_sludge`）

仅用于本工序中有独立记录的交换。

原始记录基准　per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 污泥 `725c8f6e-7975-4155-a250-1f95ef70c508`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 仅称量实际分离并交接的半固态水处理污泥，注明含固率，扣除已计入废水或生物质的残余。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

### Process: 养成和养殖管理 (`growout_and_husbandry`)

#### Inputs

##### Product flows

###### 养成配合饲料（`growout_feed`）

保留批次、物种、生命阶段及领用记录。扣除退回量，每项饲料只计一次。记录自然摄食、存栏、养殖单元和期间，零投喂须有证据。饲料损失另记。

暂定养成饲料筛查估算（Default estimate (`default_estimate`)）仅用于整组核对，范围为 0 至 10000 kg feed/1,000 kg marketable product。适用基准为添加饲料投入的宽泛首轮估算；只有保留天然饵料系统证据时才可为零（Process output (`process_output`)），依据为Reasoned estimate (`reasoned_estimate`)。不同量纲分开核对，不得将整组范围重复套用于单项。

原始记录基准　per grow-out batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 养成配合饲料
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按配方、水分及养殖批次称量各外购日粮，扣除开口料。药饵分列，全价料已含组分不得重复计入。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `fao-panulirus-homarus-factsheet`, `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 养成鲜饵（`growout_bait`）

仅用于本工序中有独立记录的交换。

原始记录基准　per grow-out batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 养成鲜饵
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按物种和供应状态称量鲜饵，冷冻饵和活饵分列。仅凭育苗饵料记录无法确认养成阶段适配。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `fao-panulirus-homarus-factsheet`, `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 单独供应的饲料补充剂（`growout_supplement`）

仅用于本工序中有独立记录的交换。

原始记录基准　per grow-out batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 单独供应的饲料补充剂
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按制剂及批次称量补充剂或添加剂净投入，扣除饲料供应商已含组分。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `fao-panulirus-homarus-factsheet`, `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 养成 · 交流用电（`growout_electricity`）

按养殖单元分摊泵送、曝气、过滤和增氧用电。换水、盐度、水温、船舶作业及各项外包设备服务分别记录。按原始作业批次归集，保留每 1,000 kg 可销售产品的核对基准。各投入分别按对应批次的实际参考产品质量归一化，已经归一化的数据不再折算。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按用电点交流表计分摊电量，记录电压、供电来源、损耗边界及共用电表分摊依据。需要时按 1 kWh = 3.6 MJ 换算一次。扣除服务内含电量，避免重复计入自发电负荷。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 养成 · 柴油消耗（`growout_diesel`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：柴油 `9d258d75-6792-4f1c-9856-81602ed8f816`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：依据直接运营设备的用油台账与库存变化核算，升数按计量温度下有据可查的批次密度换算。绑定前核实柴油牌号及所列 42.652 MJ/kg 热值基准。排除外购服务已含燃料。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 养成 · 处理后工艺用水（`growout_water`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：工艺用水 `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：按实测处理水补入量计，排除循环水及海水。体积按记录温度下的密度换算。未处理的取水按来源另列。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 养成 · 未处理海水取用（`growout_culture_water`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：海水 `30b66d0f-c9ca-4773-ad0d-793190866293`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：仅计受控补入的未处理海水，保留体积、盐度、温度和密度用于换算。排除环境水流与循环水。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 养成 · 养殖网箱租用服务（`growout_cage`）

仅计独立租用的网箱。逐箱汇总实际占用天数，共用网箱按批群分摊，合计不超过结算网箱日。自有网箱按既定设备边界处理。

- 选定流：养殖网箱租用服务
- 流属性/单位：网箱占用 / cage-day
- 数量规则：按批次分摊占用的网箱日，排除另行核算的自有设备及租赁服务内含的投入。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

###### 健康、生物安全和水处理投入（`health_biosecurity_and_water_treatment_inputs`）

此行记录在声明的过程和系统边界内选定的交换。

原始记录基准　per treatment event and per 1,000 kg marketable reference product after normalization。

- Selected flow: Site-specific health, biosecurity, oxygen, salt, anesthetic, or water-treatment input selected from foreground records
- Flow property / unit: Mass, volume, active ingredient, or gas volume / kg, L, g active ingredient, or m3
- Amount rule: 实测产品用量、适用时的有效成分、处理原因、法律状态和上市资格影响
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment_biosecurity_and_health_records`
- Sources: `asc-farm-standard-2025`
- Range: 暂定处理投入筛查估算
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 500
  - Unit: kg or L product/1,000 kg marketable product
  - Basis: 健康和水处理产品投入的宽泛首轮估算
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Product flows

###### 采收规格养殖岩龙虾和海螯虾（`harvest_size_farmed_rock_lobster_and_sea_crawfish`）

此行记录在声明的过程和系统边界内选定的交换。

原始记录基准　grow-out output entering harvest and final handling。

- Selected flow: Farmed rock lobster and other sea crawfish, live, fresh or chilled `5ec1e534-2b3b-4ef7-a934-15d67185b9c7`
- Flow property / unit: Mass / kg
- Amount rule: 最终处理前实测采收规格活体质量，并保留只数、规格等级和产品基准
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_and_product_mass_records`
- Range: 采收质量平衡 QA 校验
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg stocked biomass plus biomass gain
  - Basis: 扣除死亡、剔除和分级后的可采收生物量比例
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `qld-spiny-lobster-aquaculture-2009`, `asc-farm-standard-2025`

##### Waste flows

###### 养成清除残余物（`growout_discarded_biomass`）

逐批按物料记录数量、原因及去向。仅计离开本工序的废物，排除内部回用及单独销售的产品。

暂定养成残渣筛查估算（Default estimate (`default_estimate`)）仅用于整组核对，范围为 0 至 5 kg residue/kg marketable product。适用基准为死亡、蜕壳、污泥和残渣质量相对于可销售输出的宽泛首轮估算（Process output (`process_output`)），依据为Reasoned estimate (`reasoned_estimate`)。不同量纲分开核对，不得将整组范围重复套用于单项。

原始记录基准　per grow-out batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 养成清除残余物
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 分别称量收集的死亡物、残饵及其他清除的生物质。按适用情况保留贝壳、蜕壳、生物附着物、死亡数量及去向记录。逃逸及未收集损失与外送废物分开记录。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`
- Sources: `asc-farm-standard-2025`

###### 分离的处理污泥（`growout_removed_sludge`）

仅用于本工序中有独立记录的交换。

原始记录基准　per grow-out batch and per 1,000 kg marketable reference product after normalization。

- Selected flow: 污泥 `725c8f6e-7975-4155-a250-1f95ef70c508`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 仅称量实际分离并交接的半固态水处理污泥，注明含固率，扣除已计入废水或生物质的残余。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`
- Sources: `asc-farm-standard-2025`

##### Elementary flows

###### 直接水体排放和逃逸（`direct_waterborne_emissions_and_escapes`）

此行记录在声明的过程和系统边界内选定的交换。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: Site-specific waterborne emission or escape flow selected from foreground records
- Flow property / unit: Mass, count, or concentration-load / kg, g, item, or kg nutrient
- Amount rule: 根据水质记录、排水量、处理记录、已知逃逸只数和质量平衡检查实测或计算负荷
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: 参考流（`reference_flow`）
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_energy_and_fuel_records`
- Sources: `asc-farm-standard-2025`
- Range: 暂定直接释放筛查估算
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 500
  - Unit: kg released material/1,000 kg marketable product
  - Basis: 直接水体释放、固体、营养物或逃逸负荷的宽泛首轮估算
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: 采收、活养、冷藏和包装（`harvest_live_holding_chilling_and_packout`）

#### Inputs

##### Product flows

###### 供应的处理工艺用水（`packout_water`）

按本次作业核对实测或分配的领用量。服务方已包含的物资不得重复计入直接采购。

暂定包装材料筛查估算（Default estimate (`default_estimate`)）仅用于整组核对，范围为 0 至 1000 kg material or water/1,000 kg marketable product。适用基准为活养水、冰、氧气和包装投入的宽泛首轮估算（Reference flow (`reference_flow`)），依据为Reasoned estimate (`reasoned_estimate`)。不同量纲分开核对，不得将整组范围重复套用于单项。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 工艺用水 `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 计量新增处理工艺水，按记录温度下的密度折算质量。扣除循环水，海水与直接取水分列。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### 外购气态氧（`packout_oxygen`）

仅用于本工序中有独立记录的交换。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 氧气 `f804eb52-65c3-4db0-9d2d-e463b29e6e4b`
- Flow property / unit: 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: 按记录的温压计量气体体积。由 kg 换算须使用同温压下有凭证的密度。扣除曝气电耗和服务已含氧气。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### 外购冷却冰（`packout_ice`）

仅用于本工序中有独立记录的交换。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 冰 `24f9f87d-3f3e-49cb-9413-c7471f5d290b`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 称量本工序新增常规工业制冷水冰，扣除来料带冰和冷却或运输服务已含冰。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### 耗用包装材料（`packout_packaging`）

仅用于本工序中有独立记录的交换。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 包装材料，未指定 `7336a8ee-9e4d-49a6-9fe5-ce285f613245`
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按材料记录净领用质量。仅在无法辨明初级或次级包装材质时使用未指定流。已知的绑带、箱、衬袋分列。周转箱按有凭证的周转次数和皮重另计。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### 出货处理 · 交流用电（`packout_electricity`）

分摊暂养池泵、曝气、制冷、分级和包装用电。排除外购冰和外包冷却已含能源。按原始作业批次归集，保留每 1,000 kg 可销售产品的核对基准。各投入分别按对应批次的实际参考产品质量归一化，已经归一化的数据不再折算。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- 数量规则：按用电点交流表计分摊电量，记录电压、供电来源、损耗边界及共用电表分摊依据。需要时按 1 kWh = 3.6 MJ 换算一次。扣除服务内含电量，避免重复计入自发电负荷。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`asc-farm-standard-2025`

###### 出货处理 · 柴油消耗（`packout_diesel`）

按实际路线核实本项是否发生，保留批次记录。

- 选定流：柴油 `9d258d75-6792-4f1c-9856-81602ed8f816`
- 流属性/单位：质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：依据直接运营设备的用油台账与库存变化核算，升数按计量温度下有据可查的批次密度换算。绑定前核实柴油牌号及所列 42.652 MJ/kg 热值基准。排除外购服务已含燃料。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每 1 kg 参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`cp_water_energy_and_fuel_records`
- 来源：`asc-farm-standard-2025`

##### Elementary flows

最终处理默认不指定元素流。当研究范围要求或有实测数据时，加入制冷剂损失、废水排放或直接空气排放。

#### Outputs

##### Product flows

###### 可销售养殖岩龙虾和海螯虾参考产品（`marketable_farmed_rock_lobster_and_sea_crawfish_reference_product`）

此行记录在声明的过程和系统边界内选定的交换。

产出计量　分级和包装后的实测净可销售活、鲜或冷藏产品质量。

- Selected flow: Farmed rock lobster and other sea crawfish, live, fresh or chilled `5ec1e534-2b3b-4ef7-a934-15d67185b9c7`
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_and_product_mass_records`
- Range: 参考流身份
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: kg/kg reference product
  - Basis: PCR reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `asc-farm-standard-2025`

##### Waste flows

###### 处理工序废弃剔除物（`packout_discarded_biomass`）

逐批按物料记录数量、原因及去向。仅计离开本工序的废物，排除内部回用及单独销售的产品。

暂定包装废物筛查估算（Default estimate (`default_estimate`)）仅用于整组核对，范围为 0 至 2 kg waste/kg marketable product。适用基准为剔除物、废水固体和使用后包装质量的宽泛首轮估算（Reference flow (`reference_flow`)），依据为Reasoned estimate (`reasoned_estimate`)。不同量纲分开核对，不得将整组范围重复套用于单项。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 处理工序废弃剔除物
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按组分称量废弃生物质。按适用情况分列剔除物、死亡物、修整残余和壳料，保留数量，核对操作损失，扣除已销售副产品。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

###### 转交处理的废水（`packout_wastewater_transfer`）

仅用于本工序中有独立记录的交换。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 转交处理的废水
- Flow property / unit: 体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: 按计量体积或有凭证的水平衡计量，扣除回流、留存和已分流部分。放血水、融冰水及沥水仅在收集时计入。直接排放按物质和受纳区室另列。衔接质量流须有交接时的实测密度。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

###### 废弃包装材料（`packout_discarded_packaging`）

仅用于本工序中有独立记录的交换。

原始记录基准　per 1,000 kg marketable reference product。

- Selected flow: 废弃包装材料
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 在废弃点按材料和处理去向称量废包装，扣除内容物、周转物及前一阶段已计入的包装。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

### Process: 交付至声明门点（`delivery_to_declared_gate`）

#### Inputs

##### Product flows

###### 交付燃料、电力、制冷服务和活运补给（`delivery_fuel_energy_and_live_transport_supplies`）

此行记录在声明的过程和系统边界内选定的交换。

原始记录基准　per delivered 1,000 kg reference product or tonne-km where transport is modelled as service。

- Selected flow: Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`; electricity, ice, oxygen, water, refrigerant, or transport service selected from route records
- Flow property / unit: Fuel, energy, mass, volume, or transport service / L, kg, kWh, MJ, m3, or tonne-km
- Amount rule: 路线特定的实测燃料、能源、运输服务或补给用量，并保留距离、装载率、活运条件和分配基准
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Transport service (`transport_service`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_and_route_records`
- Range: 暂定交付筛查估算
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 5000
  - Unit: tonne-km/1,000 kg delivered product
  - Basis: 交付运输服务的宽泛首轮估算
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Elementary flows

交付默认不指定元素流。仅当建模方法要求在前景记录车辆直接排放，而不是通过上游燃料或运输过程记录时，加入直接车辆排放。

#### Outputs

##### Product flows

###### 已交付养殖岩龙虾和海螯虾（`delivered_farmed_rock_lobster_and_sea_crawfish`）

此行记录在声明的过程和系统边界内选定的交换。

- Selected flow: Farmed rock lobster and other sea crawfish, live, fresh or chilled `5ec1e534-2b3b-4ef7-a934-15d67185b9c7`
- Flow property / unit: Mass / kg
- Amount rule: 声明门点的交付净可销售质量
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_and_route_records`
- Range: 交付质量平衡 QA 校验
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg packed product loaded for delivery
  - Basis: 扣除路线损失后的交付产品比例
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `asc-farm-standard-2025`

##### Waste flows

###### 交付废弃拒收品（`delivery_discarded_biomass`）

逐批按物料记录数量、原因及去向。仅计离开本工序的废物，排除内部回用及单独销售的产品。

原始记录基准　per delivered 1,000 kg reference product。

- Selected flow: 交付废弃拒收品
- Flow property / unit: 质量 `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: 按批次和去向计量交付废弃损失。保留死亡数量、拒收原因及运输残留记录。扣除退回再售的产品。
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: 每 1 kg 参考流
- Basis kind: Transport service (`transport_service`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_and_route_records`
- Range: 暂定交付损失筛查估算
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 0.5
  - Unit: kg loss/kg delivered product
  - Basis: 路线损失相对于交付产品的宽泛首轮估算
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. 分配和共产品处理

应尽可能通过分别采集批次、池塘、池槽、笼、孵化、育苗、活养和包装记录来避免分配。同一前景系统生产多个可销售物种、规格等级、苗种、稚体、市场产品、壳、蜕壳或其他产品时，按以下层级处理：

1. 当记录可识别独立养殖单元、批次、物种、规格等级或处理批次时，使用物理拆分。
2. 当资源使用由实测生物量、只数、笼具占用、摄食量、水量、活养时长、吨公里或活养服务驱动时，使用因果物理分配。
3. 只有当物理拆分和因果物理分配不可行时，才使用经济分配；必须披露价格、期间、市场和敏感性。
4. 死亡、剔除物、蜕壳、废水、污泥和废包装默认作为废物流；只有在带有市场价值并作为可销售共产品离开系统时，才作为共产品处理。

野生岩龙虾、Homarus 龙虾、挪威海螯虾、不属于本 CPC 类别的淡水螯虾，以及加工甲壳类产品必须分离到各自 PCR 类别，或作为共产品进行明确分类披露。

## 8. 前景数据采集、计算和质量规则

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_biological_stocking_records` | `biological_stock_hatchery_nursery_and_stocking` | biological starting stock, accepted stock, stocking, transfers | hatchery logs, supplier invoices, collection records, movement permits, batch records | species, life stage, source, batch id, count, mass where available, mean size, health status, movement date, accepted count, rejected count | 从孵化、育苗、供应方、采集者、投放和转移记录采集。按物种、生命阶段和批次汇总验收存量和损失后归一化到参考产品 | kg, item, puerulus count, postlarval count, juvenile count | 每批次或每次转移 | 完整生产批次或报告期 | 进入声明生产路线的所有生物存量 | 每 1 kg 参考流 | supplier document, hatchery log, collector record, health certificate, movement permit, count or weighing record |
| `cp_feed_records` | `biological_stock_hatchery_nursery_and_stocking`; `growout_and_husbandry` | feed, bait, live feed, natural-feed claim | feed invoices, recipes, feeding logs, cage or pond records | feed type, supplier, batch, wet/dry/as-fed basis, live-feed counts, quantity, feeding date, target life stage, zero-added-feed evidence where claimed | 从发票、孵化配方、投喂日志和养成记录采集。按饲料类型和基准汇总；仅用实测水分或供应商数据转换 | kg, g, L, item, cage-day, pond-day, tank-day | 每次投喂或批次汇总 | 完整生产批次或报告期 | 纳入生产单元的所有饲料和天然饵料证据 | 每 1 kg 参考流 | invoice, recipe, feed log, natural-feed system record, mass or count measurement |
| `cp_water_energy_and_fuel_records` | all foreground processes | water, temperature, salinity, discharge, electricity, fuel, oxygenation, direct releases, escapes | water meter, pump log, salinity and temperature records, water-quality tests, energy invoices, fuel receipts, discharge records, escape logs | intake volume, exchange volume, recirculation, temperature, salinity, dissolved oxygen where measured, energy carrier, quantity, equipment or process, effluent volume, nutrient or solids concentration, escape count、分项投入标识、原始数量及单位、电表起止读数、分摊依据、外包服务包含项、网箱租约、箱号、占用日期及批群分摊比例 | 从仪表、监测日志、实验室测试、发票、设备日志和事件记录采集。将取水、排放、能源、燃料和计算负荷归一化到参考产品；保留盐度和温度基准 | m3, kg, deg C, ppt, mg/L, kg load, kWh, MJ, L, item, cage-day | 至少每批次，以及排放或逃逸事件发生时 | 完整生产批次或报告期 | 所有受控水、能源、燃料和直接释放系统 | 每 1 kg 参考流 | meter records, monitoring sheets, lab reports, invoice, fuel receipt, incident report |
| `cp_treatment_biosecurity_and_health_records` | `growout_and_husbandry` | health, disinfectant, treatment, biosecurity | treatment logs, veterinary records, chemical invoices, health plans | product name, active ingredient, dose, quantity, target unit, diagnosis or reason, legal status, date, withdrawal or harvest eligibility | 从处理记录、处方、健康计划和发票采集。按产品和有效成分汇总，并保留事件目的和法律状态 | kg, L, g active ingredient, m3 gas | 每次处理事件 | 完整生产批次或报告期 | 所有纳入养殖单元和活养系统 | 每 1 kg 参考流 | treatment log, health plan, veterinary record, invoice |
| `cp_mortality_molt_residue_and_sludge_records` | all foreground processes | mortality, molts, shells, sludge, culls, residues, rejects | mortality logs, grading records, cleaning logs, waste transfer notes | count, mass, life stage, process, reason, disposal route, recovery route, date | 从死亡、清洗、分级和废物记录采集。按残渣类型和去向汇总；计算相对验收或可销售质量的损失比例 | kg, item, m3 | 每次事件或批次汇总 | 完整生产批次或报告期 | 所有纳入生产和处理单元 | 每 1 kg 参考流 | mortality log, waste note, weighing record, disposal certificate |
| `cp_harvest_and_product_mass_records` | `growout_and_husbandry`; `harvest_live_holding_chilling_and_packout` | harvest-size output, reference product, product grade | harvest records, grading logs, sales records, packing records | harvest date, species, count, net mass, size grade, product state, mortality, culls, packed mass, gate | 从采收称重、分级、包装和销售记录采集。归一化前核对采收、包装、剔除和交付质量 | kg, item, count per kg | 每次采收或包装批次 | 完整生产批次或报告期 | 参考流包括的所有产品批次 | 每 1 kg 参考流 | scale ticket, packing record, sales note, batch reconciliation |
| `cp_packaging_live_holding_and_chilling_records` | `harvest_live_holding_chilling_and_packout` | packaging, holding water, ice, oxygen, live transport preparation | packaging inventory, live tank logs, ice logs, oxygen logs | material type, item count, mass, reuse rate, water volume, oxygen quantity, ice mass, holding duration | 从库存、活养箱日志和包装记录采集。按产品批次质量、活养时长或直接领用记录分摊 | kg, item, m3, L, m3 gas, hour | 每个包装批次 | 完整生产批次或报告期 | 所有最终处理和包装活动 | 每 1 kg 参考流 | inventory issue, live tank log, weighing record, oxygen invoice |
| `cp_delivery_and_route_records` | `delivery_to_declared_gate` | delivery transport and route losses | delivery log, vehicle record, fuel receipt, customer receipt | origin, destination, distance, product mass, vehicle or service, fuel, electricity, ice, oxygen, delivery condition, loss count or mass | 从交付、车辆、货运和签收记录采集。计算吨公里或直接路线清单，并归一化到交付质量 | km, tonne-km, L, kg, kWh, item | 每条交付路线 | 报告期内交付 | 纳入声明门点的所有交付路线 | 每 1 kg 参考流 | route log, fuel receipt, freight invoice, delivery receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_reference_product_mass` | reference product | 净可销售产品质量 = 声明产品边界内包装或交付合格质量减去剔除和死亡 | `cp_harvest_and_product_mass_records`; `cp_packaging_live_holding_and_chilling_records`; `cp_delivery_and_route_records` when delivery is included | kg reference product |  |
| `calc_count_to_mass` | count-based records | mass = count x measured mean individual mass, 或 count / measured count per kg；保留抽样方法和等级 | `cp_biological_stocking_records`; `cp_harvest_and_product_mass_records` | kg equivalent mass |  |
| `calc_stock_acceptance_and_survival` | biological stock and grow-out | 验收或存活比例 = 同一生命阶段和批次的验收或存活只数/生物量除以输入只数/生物量 | `cp_biological_stocking_records`; `cp_mortality_molt_residue_and_sludge_records`; `cp_harvest_and_product_mass_records` | accepted stock, survival, loss, and residue indicators | `qld-spiny-lobster-aquaculture-2009`; `fisheries-puerulus-2026` |
| `calc_waterborne_load` | discharge and direct releases | load = discharge volume x measured concentration，并按记录进行单位和背景修正 | `cp_water_energy_and_fuel_records` | kg nutrient, solids, treatment residue, or other load | `asc-farm-standard-2025` |
| `calc_energy_allocation` | shared energy systems | 优先用直接仪表；否则按设备小时、批次时长、水量、笼具占用或产品质量分摊，并披露所选分摊键 | `cp_water_energy_and_fuel_records`; `cp_harvest_and_product_mass_records` | kWh, MJ, or fuel per reference flow | `asc-farm-standard-2025` |
| `calc_delivery_transport_service` | delivery | tonne-km = 交付产品吨数 x 路线距离 km；有直接路线记录时可用路线特定燃料替代吨公里 | `cp_delivery_and_route_records` | tonne-km or direct delivery inventory per reference flow |  |
| `calc_stage_to_reference` | 按工序计量的交换量 | 工序强度按原计量基准乘实际活动量还原总量，保留实测收率和损耗。已有实测总量时直接采用。申报量 = 归属总量 / 同批次或同期的以 kg 计的最终合格产量，分母须为正。分配仅执行一次，已按声明基准计量的交换量不再折算。 | 工序强度与对应活动量或实测总量；分配依据；最终产量 | 每 1 kg 参考流的交换量 |  |
| `calc_tonne_to_kg` | 同一最终产品每 1,000 kg 的核算结果 | 申报每 1 kg 结果时仅除以 1,000 一次。核对范围保留原基准。工序强度、批次总量及已按每千克申报的结果均不使用此换算。 | 每 1,000 kg 最终产品的交换量 | 每 1 kg 最终产品的交换量 |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_species_and_category_identity` | all datasets | 数据集必须识别物种或类群，并证明参考产品属于 CPC `04322`，而不是野生岩龙虾、Homarus 龙虾、挪威海螯虾或加工甲壳类类别。 | species records, classification mapping, product description, sales record |
| `dq_farmed_proof` | all datasets | 数据集必须通过孵化、育苗、养成、笼、池塘、池槽、牧场化或增殖记录证明受控养殖生产。 | stocking log, hatchery record, grow-out record, permit, production plan |
| `dq_mass_balance` | biological stock, harvest, reference product | 生物投入、死亡、剔除、残渣、采收、包装和交付产品记录必须在批次或报告期层面核对。 | batch reconciliation, scale tickets, mortality logs, packing records |
| `dq_water_and_energy_completeness` | water, discharge, energy, fuel | 水、水温、盐度、排放、电力、燃料、充氧和温控记录必须覆盖范围内全部前景过程。 | meter logs, invoices, monitoring records, allocation worksheet |
| `dq_treatment_and_biosecurity_traceability` | health and treatment inputs | 处理剂、消毒剂、麻醉剂、氧气、盐和水质投入必须保留目的、适用时的有效成分、法律状态和上市资格影响。 | treatment log, health plan, veterinary record |
| `dq_live_product_handling` | final product and delivery | 活养、冷藏、包装、交付时长以及死亡或拒收必须可追溯到最终产品批次。 | live tank log, pack-out record, delivery receipt |
| `dq_unresolved_uuid_disclosure` | any row with site-specific flow selection | 任何空白或通用流身份都必须在评审发布前披露，并在可用时替换为选定 Tiangong UUID。 | manifest review metadata, UUID review record |

## 9. 验证规则

| validation_id | Severity | Rule |
| --- | --- | --- |
| `val_reference_flow_uuid` | error | 参考产品流必须使用 `5ec1e534-2b3b-4ef7-a934-15d67185b9c7`，除非记录了同等 CPC `04322` 含义的已批准 Tiangong 替代。 |
| `val_reference_unit` | error | 参考量必须以 kg 表示，并使用 Mass `93a60a56-a3c8-11da-a746-0800200b9a66` 和 Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`。 |
| `val_farmed_not_wild` | error | 仅基于野生捕捞、野生卸港或捕捞后活养而无受控养殖生产的数据集不合规。 |
| `val_adjacent_categories` | error | Homarus 龙虾、挪威海螯虾、野生岩龙虾、冷冻、干制、盐渍、盐水浸泡、熟制、罐藏或其他加工甲壳类产品不得作为主参考产品报告在本 PCR 下。 |
| `val_required_qualifiers` | error | 必须提供物种或类群、养殖系统、生物起始条件、产品状态、规格或只数基准、声明门点和养殖证明。 |
| `val_collection_protocol_coverage` | error | 每个 `foreground_record` 或 `calculated_value` 前景清单行必须链接采集协议或计算规则。 |
| `val_mass_balance` | warning | 生物存量、死亡、残渣、采收、包装、剔除和交付质量应核对；无法解释的不平衡必须披露。 |
| `val_range_review` | warning | 推理估算范围是候选 QA 筛查，评审或发布使用前必须替换或说明。 |

## 10. 发布数据集画像

| Field | Value |
| --- | --- |
| dataset_role | 养殖岩龙虾和其他海螯虾前景生产数据集 |
| downstream_use | secondary_dataset; background_dataset when reviewed and geographically representative |
| allowed_use | 对声明门点的活、鲜或冷藏养殖岩龙虾和其他海螯虾进行 LCA 建模，并披露生产路线、产品状态和质量限定信息 |
| excluded_use | 野生岩龙虾和海螯虾；Homarus 龙虾；挪威海螯虾；冷冻、干制、盐渍、盐水浸泡、熟制、罐藏、仅肉制品、预制或保藏甲壳类产品；仅苗种生产；无单独建模的壳、蜕壳或残渣共产品 |
| required_metadata | canonical PCR id; CPC code; species or taxon group; culture system; biological starting condition; farmed production evidence; product form; size grade; mass basis; water temperature and salinity basis; feed regime or natural-feed claim; health and treatment disclosure; packaging state; declared gate; geography; reporting period; allocation method; unresolved UUID substitutions |
| required_quality_disclosure | 生物存量、饲料、水、能源、健康处理、死亡、残渣、产品质量、包装、交付和分配记录的来源与完整性；推理估算范围使用；缺失 Tiangong UUID；对默认边界的偏离 |
| update_trigger | 当 Tiangong 流身份、CPC 映射、已评审岩龙虾养殖证据、来源支撑范围或生产路线发生实质变化时更新 |

## 11. 数据来源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `fao-panulirus-homarus-factsheet` | official_guidance | FAO Fisheries and Aquaculture. Cultured Aquatic Species Information Programme: Panulirus homarus. https://www.fao.org/fishery/culturedspecies/panulirus_homarus/en | 物种范围、刺龙虾养殖路线、苗种、养成和产品身份背景 |
| `qld-spiny-lobster-aquaculture-2009` | literature | Jones, C. et al. Spiny lobster aquaculture development in Indonesia, Vietnam and Australia. Queensland Department of Primary Industries and Fisheries. https://era.dpi.qld.gov.au/id/eprint/2291/1/pr145-main_report-web-final.pdf | 眼幼体和稚体供应、育苗、养成系统、饲料、笼具和生产路线证据 |
| `fisheries-puerulus-2026` | literature | Sustainability of Puerulus Fisheries Supporting Spiny Lobster Aquaculture in Southeast Asia. Fishes 2026. https://www.mdpi.com/2410-3888/11/3/182 | 野外采集眼幼体依赖、苗种来源披露以及渔业-养殖接口风险 |
| `codex-cxc-52-2003` | standard | Codex Alimentarius. Code of Practice for Fish and Fishery Products, CXC 52-2003. https://www.fao.org/input/download/standards/10273/CXP_052e.pdf | 处理、卫生、活/鲜/冷藏水产品范围、贮存、运输和零售处理背景 |
| `asc-farm-standard-2025` | standard | Aquaculture Stewardship Council. ASC Farm Standard, ASC-STD-001, Version 1.0.1, 2025. https://programme-centre.asc-aqua.org/app/uploads/2025/08/ASC-STD-001-ASC-Farm-Standard-V1.0.1-Aug-2025.pdf | 水产养殖数据质量、环境管理、水质、能源、饲料、健康、福利、逃逸、生物固体和认证相关采集规则 |
