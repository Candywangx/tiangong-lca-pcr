---
pcr_id: pcr.other-transportable-goods-except-metal-products-machinery-and-equipment.glass-and-glass-products-and-other-non-metallic-products-n-e-c.plasters
language: zh-CN
status: candidate
content_maturity: authored_methodology
sync_with: pcr.en-US.md
---

# 天然石膏煅烧制半水建筑熟石膏

## 1. 范围与适用性

从交付中国工厂的天然开采石膏开始，制造袋装、未加水、半水相为主的建筑石膏胶凝粉料，直到首次质量放行，并承接上游负荷。包括接收及真实破碎/筛分、计量给料、天然气热气发生、同步粉磨/干燥/煅烧、动态分级与粗粒返回、过滤、受控冷却、实际所需末端粉磨、料仓均化、装袋及首次验收。代表路线不另投外加剂，不能缩为外购熟石膏再包装。排除脱硫/磷石膏/回收板料、湿法高压釜α制造、特意生产的无水胶凝料、加水/固化砂浆、石膏板及石膏成品。真实身份变化须重新核对适用性和相容证据，不得用熟悉UUID替代。本方法透明综合工业技术、历史过程说明及袋装胶凝料规格，并不证明同一SKU、订单或工厂。来源支持工序及产品区分，不提供通用配方、煅烧温度、收率、相比例、消耗、排放因子或寿命。`epa-gypsum-1993`, `grenzebach-gypsum-solutions`, `grenzebach-hammer-mill`, `knauf-stuckgips-2023`, `bvg-stuckgips-2022`

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.other-transportable-goods-except-metal-products-machinery-and-equipment.glass-and-glass-products-and-other-non-metallic-products-n-e-c.plasters |
| classification_refs | CPC 3.0 37410；narrower；当前接受关系及决定以`classifications/mappings/cpc-3.0-to-pcr.yaml`及其引用ADR为准，不表示整类覆盖或科学/翻译批准 |
| covered_products | 天然石膏干法煅烧、未另配外加剂、半水相为主的建筑胶凝粉料，首次袋装质量放行 |
| excluded_products | 未煅烧原矿; 脱硫或回收原料; α高压釜产品; 特意生产的无水胶凝料; 工厂另配外加剂砂浆; 板材; 凝固石膏; 仅包装供应 |
| representative_product | 天然石膏煅烧制半水建筑熟石膏 |
| production_route | 接收/准备 → 天然气直接锤磨干燥/煅烧 → 分级/过滤/冷却 → 装袋/检测/首次放行; 含治理及资产服务 |
| market_state | 中国厂内未加水袋装粉料; 包装排除在净参考质量之外 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 按实际制造商许可牌号及水化性能供应声明建筑用途的干态煅烧石膏胶凝料; 不宣称跨原矿/相态/制品功能等同 |
| How much | 1 kg |
| How well | 场址和报告期; 天然开采石膏来源及交付中国工厂边界; 天然气热气发生器与锤磨干法直接煅烧路线; 未加水粉末状态; 半水相为主的实测相态分析并含实际AIII/AII及残留二水相; 游离水与结晶水分列; 杂质与实际产品牌号; 细度及声明的凝结/强度试验; 本范围无工厂另加外加剂; 真实袋型及净装量; 唯一首次质量放行及批次追溯; Q排除包装及全部重复放行; 原料/WIP继承向量和已放行FG存量历史; 放行后服务批群及观察时限; 真实公用工程与每种水相; 排放物种和接受子介质; 实际供方/上游负荷所有权; 资产及包材实物存量平衡 |
| How long or cycle | 真实生产批群的一次首次质量放行; 不假定建筑服役寿命 |
| reference_flow_link | `first_release_plaster` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 熟石膏（煅烧石膏，半水石膏），厂内 `e984f1ce-5697-4303-8627-5d7e0a3a5e1b` |
| 参考流属性 | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| 参考单位组 | 质量单位 `93a60a57-a4c8-11da-a746-0800200c9a66` |
| 参考单位 | kg |
| 必需限定信息 | 场址和报告期; 天然开采石膏来源及交付中国工厂边界; 天然气热气发生器与锤磨干法直接煅烧路线; 未加水粉末状态; 半水相为主的实测相态分析并含实际AIII/AII及残留二水相; 游离水与结晶水分列; 杂质与实际产品牌号; 细度及声明的凝结/强度试验; 本范围无工厂另加外加剂; 真实袋型及净装量; 唯一首次质量放行及批次追溯; Q排除包装及全部重复放行; 原料/WIP继承向量和已放行FG存量历史; 放行后服务批群及观察时限; 真实公用工程与每种水相; 排放物种和接受子介质; 实际供方/上游负荷所有权; 资产及包材实物存量平衡 |

所有限定信息须在数据集元数据、过程说明、产品描述或参考流备注中声明。UUID标识中国厂内煅烧半水石膏; 供方、相态分析、装袋与放行规格仍须额外真实限定。原矿、板材和凝固浆体替代品不能采用该参考UUID。

## 4. 计量与单位规则

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_basis | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Q为声明生产批群内独立称量、唯一首次通过验收的净粉总量，由cp_release采集。各卡每1 kg参考流; first_release_plaster = 1千克。排除包装和重复放行; 期末已放行FG已在Q中计一次。 |
| numerator_units | each inventory exchange | 真实原生广延属性 | 逐行kg或MJ或m3或item | 保持各行原生广延单位; Mass/kg不能套到电力MJ、液压液m3或资产计数。计算阶段先换原始单位并归属真实数量，再执行唯一归一化。密度及单件质量须按真实状态/配置独立测量。 |
| phase_basis | gypsum solid and water subledgers | Mass | kg | 游离水、按真实相态的结合水、杂质及整份湿质量分别保留，同批同状态实测。冷却/储存再水化造成相态及质量变化须实际观测，不能假设消失。不设固定配方、收率或水合相比例。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 带负荷的天然开采石膏交付中国熟石膏工厂; 记录实际水分/相态及含运输归属的上游供应 |
| starting_condition_role | supplied_material |
| product_classification_scope | CPC 3.0:37410 (narrower) |
| recursive_input_rule | 不能以外购熟石膏替换制造路线。真实同类别外购投入须分清相态/形态、供方负荷并复核适用性; 厂内返回不是新采购。 |
| upstream_dataset_requirement | 各供给交换及实际废物处理匹配一个相容供方; 核对牌号、路线、地区、年份、包装和门归属。上游不完整明确披露。 |
| disclosure | 场址和报告期; 天然开采石膏来源及交付中国工厂边界; 天然气热气发生器与锤磨干法直接煅烧路线; 未加水粉末状态; 半水相为主的实测相态分析并含实际AIII/AII及残留二水相; 游离水与结晶水分列; 杂质与实际产品牌号; 细度及声明的凝结/强度试验; 本范围无工厂另加外加剂; 真实袋型及净装量; 唯一首次质量放行及批次追溯; Q排除包装及全部重复放行; 原料/WIP继承向量和已放行FG存量历史; 放行后服务批群及观察时限; 真实公用工程与每种水相; 排放物种和接受子介质; 实际供方/上游负荷所有权; 资产及包材实物存量平衡 |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| route_boundary | all processes | 天然石膏、公用工程、包装、维护及资产的供方负荷均进入完整制造路线。到厂天然石膏身份已含矿山到厂运输，另增运输须明确未覆盖路段。不能因其他路线出现转筒干燥机、釜、压蒸设备、锅炉或蒸汽系统就默认加入。保留真实治理、全部失败、零产出、启停、待机、清理、洒漏、样品及获准返工。真实未列物料、能量载体、水相、废物及排放物种均须新增原子行并匹配实际属性单位及供方/去向。 | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| first_release_gate | release; services | Q为生产批群内唯一首次验收通过袋装批次粉料净质量的独立称量总和，首次检测和装袋均在Q之前。期末FG中的首次放行批次已属于Q；不得当作期末WIP扣去其制造负荷，也不得将期末FG再加作生产输出。交付、调库、退回和重验不产生新Q。放行后仓储、搬运、换袋与发运仍保留为真实增量服务，按原批群Q_c及声明观察时限h归属；不新增制造负荷、不猜未来未观测服务。合并数据集抵消内部Q转移。本方法不采用净交付分母。 | `knauf-stuckgips-2023`; `jrc-ilcd-2010` |
| stocks_vectors | all inventory rows | 对期初/期末原料、WIP及尚未分配的非WIP存量逐交换保留继承向量。制造A_i承接期初继承负荷、当期可归属负荷及真实流入负荷移交，仅扣尚未放行的期末存量和正当且只发生一次的不同批群/功能流出负荷移交。已放行FG不参与该制造期末扣除。失败品、样品、破袋、废物、出售和移除均保留原制造及处理负荷，除非有独立正当移交；实物外流本身不是移交理由。不能从负荷向量中扣一个质量标量。 对每项原料、WIP及未分配非WIP存量，独立保留期初期末实物数量以及每个继承交换向量。声明每项源数量是存量调整前的毛接收/入池量还是已扣存量后的净耗用，逐项标明已含修正，同一原料存量修正不得再做一次。 | `jrc-ilcd-2010` |
| mass_phase_energy | receipt; calcine; finish; controls; release; services | 在制造、FG服务及合并门分别闭合gross物理质量和相关Ca/S/H/O/C/N元素账，独立于清单分配。收到态原料、相态/游离水分析、全部湿态存量、干粉及真实物种分别实测。理想纯二水到半水化学计量仅在独立证据成立时作为相态检查，不能当收率或用于一个残差求两个未知。游离水蒸发、结晶水脱出/吸收、燃烧水、大气湿气、冷凝水、液态排放和固体留水独立观测。石膏脱水不是虚构化学反应水，也不自动变为外供蒸汽。天然气载体质量/组分与热MJ分账，上游不能采购两次；电力保持能量属性。若引入真实蒸汽/热合同，须另列原子载体、真实状态、焓及实际液态返供，不能复制不存在的锅炉。 | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| packaging_assets | release; maintenance; services | 每种真实包装制品/材料均保留：期初空包装+附着WIP/FG+可复用存量+有偿采购+首次非采购外部接收+对外退回接收=对应期末存量+随gross实物发运出去的包装+对外退还+废物，厂内回用抵消。供方已含入厂包装仍是真实实物流入，且有一个上游负荷所有者；已供组件不再采购。包装不是产品净Q，也不自动为共产品。每项资产、磨损件和在装液保留：期初+真实供应流入+X_in=期末湿态/在装/备件存量+对外退出/废物+X_out；X仅计未在其他真实流入流出中出现的项。新湿态材料留在期末不消除其真实流入。资产实物存量与当期实测服务负荷份额分账，不设固定寿命或每千克一整机。 包装桥分别记录实际外购P、首次非采购外部入流I、外部退回接收ER，以及毛发运S、对外退还EO和废物W。独立实测材料/水变化X_in加在流入侧，X_out加在流出侧：期初完整湿态存量+P+I+ER+X_in=期末完整湿态存量+S+EO+W+X_out。制造与FG关口间首次放行包装移交只核对一次，不是新增外部接收。X只对其他真实流入/流出FLOW流项去重，绝不对期初期末存量去重：新增留存水料须同时保留真实流入和完整期末湿质量；真实移除与完整期初质量同理。已在整件湿态接收或外流中包含的水料只在该流项计一次，不再额外加X。干组分、游离/结合水、来源、相态、去向、实际修理许可/检测/处置及负荷历史独立记录。数据完成前，为每项确实新增/移除而未被已有流项表示的材料或水相补具体原子交换；不预设维修、吸水、干木材、木种或以残差拟合数量。 X_in/X_out仅对本同一桥中其他同侧流入/流出FLOW项已含的同一实测料水去重，不针对存量、对向流或仅因已有原子卡。留库新增料水同时保留真实流入和完整期末湿存量。整份湿P/I已含内置物质和水只计一次。装配采用互斥组件基准或核对后的整制品基准：整只采购袋已含供方内置liner/缝线/胶/印刷，只有实际另供的现场新增物才另列组件。空组装袋皮重等于实测整采购袋贡献加真实另加liner/缝线/其他料及保留水减真实拆除/损失，排除粉料内容物。组件模式的存量及S/EO/W逐唯一贡献只计一次，不能paper_sack使用整组装皮重又叠另供liner/缝线。整制品模式用配对实测内部交接ID将组件转入该制品，同门的存量/发运组件数由核对后的整制品数替代，并抵消匹配内部转移。内含化学/组件化验仅备查子账，不是新增交换。若只有一个真实混合PE收集出口，pe_waste是唯一真实Waste交换：liner与包膜的独立实测来源W量仅为互斥原始子账/各池支出，其和等于匹配总出口，其他真实来源另识别。同门使用总数或其互斥分解，不能同时叠加；不虚构第二出口或重复处理/provider。真实另有分出口则在完成前另加具体卡。  每次真实P/I/ER接收均按packaging_receipt_basis区分。| `grenzebach-hammer-mill`; `jrc-ilcd-2010` |
| supplier_ownership | all supplied exchanges | 整份外购制剂和供给制品保留完整质量与一次上游供方负荷。分析值、活性组分、载水及在装液含量是子账，不是再次采购。若实际厂内配制，应分别记录每项外购成分、真实混合能耗及损失。本未配外加剂胶凝料范围不能暗加外加剂，也不能将基材、纯组分或原矿身份当作完整成品。后加UUID前须证实来源及原生路线/形态/地区/type和全部相关属性。 | `bvg-stuckgips-2022`; `jrc-ilcd-2010` |
| packaging_receipt_basis | each packaging receipt | 对每个真实包装制品，将每次完整外部接收且仅接收一次归类。P为有偿采购，包括虽无单独发票但已随其他供货付费的包装。I为全部首次非采购外部入流，包括单独赠与、借用、租赁或周转池接收，以及未采购的供方随附包装；随附仅是I的子集。ER必须是本场所先前已向外发出、且能以同一制品或可审计同构型批次匹配原外发记录的真实退回；仅有保管权或他方使用史不证明退回。P、I、ER互斥。已有I卡及其原始协议按相同物理制品覆盖这些I来源，不预设新材料、UUID或数量。X_in/X_out仍仅为互斥的材料或水变化项，不能代替整制品接收。保留毛实物量、所有者/保管者、付费或非采购依据、来源、所需原外发链接、原生状态单位和继承的制造/服务向量。非采购不等于新制造或自动零负荷：实际已用服务和新增运输搬运按正确原批群及其分母归属一次，未用服务另留，不设默认寿命或抵扣。这是声明的守恒前景核算实现，不声称引用原文规定这些变量名称。 | `jrc-ilcd-2010` |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| receipt | 接收与原矿准备 | required | 真实路线; 各条件交换须有实际存在证据 | 前景制造 | 每 1 kg 参考流 |
| calcine | 热气发生与干法磨内煅烧 | required | 真实路线; 各条件交换须有实际存在证据 | 前景制造 | 每 1 kg 参考流 |
| finish | 分级与受控冷却 | required | 真实路线; 各条件交换须有实际存在证据 | 前景制造 | 每 1 kg 参考流 |
| release | 装袋与首次质量验收 | required | 真实路线; 各条件交换须有实际存在证据 | 前景制造 | 每 1 kg 参考流 |
| controls | 排放治理与真实出口核算 | required | 真实路线; 各条件交换须有实际存在证据 | 前景制造 | 每 1 kg 参考流 |
| maintenance | 维护与资产服务 | required | 真实路线; 各条件交换须有实际存在证据 | 前景制造 | 每 1 kg 参考流 |
| services | 放行后库存与发运服务 | required | 真实路线; 各条件交换须有实际存在证据 | 原批群增量服务 | 每 1 kg 参考流 |

下列描述属于各可消费交换。条件行既不证明实际存在，也不允许用零填未知。不存在的流须有不存在记录; 真实未列物料、载体相态、排放物种、废水处理及更换制品应分别增加。保持完整制成供货制品，不能仅留原组分。

### 过程：接收与原矿准备 (`receipt`)

#### 输入

##### 产品流

###### 开采天然石膏原料 (`gypsum_feed`)

限中国石膏制品工厂厂门交付的开采天然石膏。整份按收到状态计量，保留真实游离水、结晶水和杂质。矿山与已含入厂运输负荷只承接一次；不能替代为脱硫石膏、硬石膏或熟石膏，供方已含运输不得再次采购。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：天然石膏 `a4be0b17-8763-439c-a818-30b9b4afeed3`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_gypsum_feed对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_gypsum_feed`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 计量电力 (`receipt_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_receipt_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_receipt_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 厂内搬运柴油 (`handling_diesel`)

仅实际使用柴油设备时纳入。按整份燃料质量计；原生未指定牌号、配方、密度、热值、炼制路线、地区和供方，数据生产者须采集。保留碳氢硫、水分及热量子账；供应与燃烧负荷分别记录。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：柴油 `9d258d75-6792-4f1c-9856-81602ed8f816`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_handling_diesel对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_handling_diesel`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

### 过程：热气发生与干法磨内煅烧 (`calcine`)

#### 输入

##### 产品流

###### 计量电力 (`calcine_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_calcine_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_calcine_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 热气发生器天然气 (`natural_gas`)

用于工业炉/热气发生器燃烧的天然气。计量整份供气混合物，不仅是甲烷；独立采集组分、压力、温度、密度及低位热值。原生记录无固定供方、气质或热值；保留的来源分类不替代其气体燃料物理身份。包括点火、停机、待机与失败批次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：天然气 `c536902d-9d84-4984-8504-ab88cdbe8b7a`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_natural_gas对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_natural_gas`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

##### 基本流

###### 大气氧气流入 (`air_o2`)

氧气CAS 7782-44-7，大气可再生元素资源。代表燃烧、输送及冷却空气中真实氧气，不是外购氧气产品。 厂内循环空气/气体抵消；不得再叠加整份空气。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：氧气 `e2fb04b0-6555-11dd-ad8b-0800200c9a66`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_air_o2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air_o2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 大气氮气流入 (`air_n2`)

二氮CAS 7727-37-9，大气资源；gross流入独立于燃烧尾气氮气流出计量。 厂内循环空气/气体抵消；不得再叠加整份空气。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：二氮 `08a91e70-3ddc-11dd-96e4-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_air_n2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air_n2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 大气氩气流入 (`air_ar`)

氩CAS 7440-37-1，大气资源；入口组分与总进气量必须对应相同实测状态。 厂内循环空气/气体抵消；不得再叠加整份空气。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：氩 `fe0acd60-3ddc-11dd-a354-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_air_ar对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air_ar`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 大气二氧化碳流入 (`air_co2`)

燃烧/扫气/冷却空气中真实大气CO2，CAS 124-38-9；不虚构其化石/生物来源。光合吸收或化石资源记录不证明此混合实物流入身份。 厂内循环空气/气体抵消；不得再叠加整份空气。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：大气二氧化碳流入
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_air_co2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air_co2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 大气水蒸气流入 (`air_h2o`)

大气H2O气相，CAS 7732-18-5。实测湿度、干湿基、空气量、压力和温度；不是液态冷却水资源，也不反向使用大气排放UUID。 厂内循环空气/气体抵消；不得再叠加整份空气。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：大气水蒸气流入
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_air_h2o对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_air_h2o`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

#### 输出

##### 产品流

###### 热态煅烧石膏粉料 (`hot_stucco`)

输往冷却/分级的真实未放行中间料；记录质量、温度、相态分析及继承交换向量。不是首次放行Q，也不是额外对外参考产出。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：热态煅烧石膏粉料
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_hot_stucco对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hot_stucco`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

### 过程：分级与受控冷却 (`finish`)

#### 输入

##### 产品流

###### 计量电力 (`finish_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_finish_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_finish_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 接收热态煅烧石膏粉料 (`hot_stucco_received`)

与hot_stucco为同批、同继承负荷的对侧记录；厂内数量抵消一次。独立采集真实滞留与冷却/再水化变化，不新增上游采购。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：接收热态煅烧石膏粉料
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_hot_stucco_received对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hot_stucco_received`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

### 过程：装袋与首次质量验收 (`release`)

#### 输入

##### 产品流

###### 计量电力 (`release_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_release_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_release_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整牛皮纸熟石膏袋 (`paper_sack`)

本P卡记录这一相同物理制品的有偿采购，含单独或随货付费；首次非采购接收及真实退回分别用I和ER。本卡仅报告真实独立外购P输入腿；I/ER/S/EO分别列方向卡。一个真实制成的开口或阀口纸袋，工厂状态；采集组成、尺寸、水分和供方。原生纸袋族包括牛皮纸及原生/再生纸，无固定袋重。供方已含的缝线、胶或衬层归整份外购袋，只计一次并记录组成子账及一个上游负荷所有者，不再采购其中成分。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：纸袋 `0a8faf13-9861-4805-bcee-a212c6dceb04`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_paper_sack对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper_sack`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 单独供给的聚乙烯袋衬 (`separate_liner`)

本P卡记录这一相同物理制品的有偿采购，含单独或随货付费；首次非采购接收及真实退回分别用I和ER。本卡仅报告真实独立外购P输入腿；I/ER/S/EO分别列方向卡。仅单独供给并真实作为袋衬的PE-LD薄膜，且未已归整份外购袋所有时纳入。原生参考Mass/kg；厚度、成形及供方需实证。薄膜身份不能代表聚丙烯编织袋。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_separate_liner对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_separate_liner`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 单独供给的聚乙烯托盘缠绕膜 (`stretch_film`)

本P卡记录这一相同物理制品的有偿采购，含单独或随货付费；首次非采购接收及真实退回分别用I和ER。本卡仅报告真实独立外购P输入腿；I/ER/S/EO分别列方向卡。仅实际单独供给的PE-LD缠绕膜。与袋衬共用供应批次时按实测用途分配，不能重复采购；完整薄膜进入包材存量账，不设每托盘默认质量。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_stretch_film对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stretch_film`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 木板制成品托盘 (`pallet`)

本P卡记录这一相同物理制品的有偿采购，含单独或随货付费；首次非采购接收及真实退回分别用I和ER。本卡仅报告真实独立外购P输入腿；I/ER/S/EO分别列方向卡。一只真实完整已制造木制可携装载平台，限定为声明运输托盘；更宽族还含其他平台/围板形式，不是随件集合。记录设计、木种、紧固件、处理/涂层、湿质量、新旧状态和唯一供方边界。整份供应的内含物质只作组成子账，不另采购。不提供固定尺寸、质量、载荷或复用寿命。原生Mass 93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → kg。

- 选定流：木制托盘、箱式托盘和其他装载板，木制托盘套环 `4b49871e-95be-4e0c-9223-9902f9eaa763`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_pallet对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_pallet`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 单独供给的聚丙烯缝袋线 (`sewing_thread`)

本P卡记录这一相同物理制品的有偿采购，含单独或随货付费；首次非采购接收及真实退回分别用I和ER。本卡仅报告真实独立外购P输入腿；I/ER/S/EO分别列方向卡。仅实际厂内缝袋且有偿单独或随货采购聚丙烯缝线时使用；供方已缝制整袋已包含接缝。明确排除缝线的长丝纱不相容。记录聚合物、整理制剂及供货质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：单独供给的聚丙烯缝袋线
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_sewing_thread对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_sewing_thread`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整牛皮纸熟石膏袋 I (`paper_sack_included_ingress`)

本I卡记录这一相同物理制品的首次非采购接收，包括单独赠与、借用、租赁/周转池或未付费供方随附接收，排除P和真实ER。仅真实可独立识别的首次非采购外部入流制品/组件，一个上游所有者，不另采购。整袋内置liner/缝线/胶/印刷仅其组成子账，不是另行I腿。一个真实制成的开口或阀口纸袋，工厂状态；采集组成、尺寸、水分和供方。原生纸袋族包括牛皮纸及原生/再生纸，无固定袋重。供方已含的缝线、胶或衬层归整份外购袋，只计一次并记录组成子账及一个上游负荷所有者，不再采购其中成分。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：纸袋 `0a8faf13-9861-4805-bcee-a212c6dceb04`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_paper_sack对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_paper_sack
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 完整牛皮纸熟石膏袋 ER (`paper_sack_external_return_received`)

仅真实外部退回接收；区别内部复用及原交付/状态，不作负发运或新制造。一个真实制成的开口或阀口纸袋，工厂状态；采集组成、尺寸、水分和供方。原生纸袋族包括牛皮纸及原生/再生纸，无固定袋重。供方已含的缝线、胶或衬层归整份外购袋，只计一次并记录组成子账及一个上游负荷所有者，不再采购其中成分。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：纸袋 `0a8faf13-9861-4805-bcee-a212c6dceb04`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_paper_sack对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_paper_sack
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯袋衬 I (`separate_liner_included_ingress`)

本I卡记录这一相同物理制品的首次非采购接收，包括单独赠与、借用、租赁/周转池或未付费供方随附接收，排除P和真实ER。仅真实可独立识别的首次非采购外部入流制品/组件，一个上游所有者，不另采购。整袋内置liner/缝线/胶/印刷仅其组成子账，不是另行I腿。仅单独供给并真实作为袋衬的PE-LD薄膜，且未已归整份外购袋所有时纳入。原生参考Mass/kg；厚度、成形及供方需实证。薄膜身份不能代表聚丙烯编织袋。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_separate_liner对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_separate_liner
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯袋衬 ER (`separate_liner_external_return_received`)

仅真实外部退回接收；区别内部复用及原交付/状态，不作负发运或新制造。仅单独供给并真实作为袋衬的PE-LD薄膜，且未已归整份外购袋所有时纳入。原生参考Mass/kg；厚度、成形及供方需实证。薄膜身份不能代表聚丙烯编织袋。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_separate_liner对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_separate_liner
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯托盘缠绕膜 I (`stretch_film_included_ingress`)

本I卡记录这一相同物理制品的首次非采购接收，包括单独赠与、借用、租赁/周转池或未付费供方随附接收，排除P和真实ER。仅真实可独立识别的首次非采购外部入流制品/组件，一个上游所有者，不另采购。整袋内置liner/缝线/胶/印刷仅其组成子账，不是另行I腿。仅实际单独供给的PE-LD缠绕膜。与袋衬共用供应批次时按实测用途分配，不能重复采购；完整薄膜进入包材存量账，不设每托盘默认质量。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_stretch_film对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_stretch_film
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯托盘缠绕膜 ER (`stretch_film_external_return_received`)

仅真实外部退回接收；区别内部复用及原交付/状态，不作负发运或新制造。仅实际单独供给的PE-LD缠绕膜。与袋衬共用供应批次时按实测用途分配，不能重复采购；完整薄膜进入包材存量账，不设每托盘默认质量。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_stretch_film对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_stretch_film
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 木板制成品托盘 I (`pallet_included_ingress`)

本I卡记录这一相同物理制品的首次非采购接收，包括单独赠与、借用、租赁/周转池或未付费供方随附接收，排除P和真实ER。仅真实可独立识别的首次非采购外部入流制品/组件，一个上游所有者，不另采购。整袋内置liner/缝线/胶/印刷仅其组成子账，不是另行I腿。一只真实完整已制造木制可携装载平台，限定为声明运输托盘；更宽族还含其他平台/围板形式，不是随件集合。记录设计、木种、紧固件、处理/涂层、湿质量、新旧状态和唯一供方边界。整份供应的内含物质只作组成子账，不另采购。不提供固定尺寸、质量、载荷或复用寿命。原生Mass 93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → kg。

- 选定流：木制托盘、箱式托盘和其他装载板，木制托盘套环 `4b49871e-95be-4e0c-9223-9902f9eaa763`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_pallet对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_pallet
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 木板制成品托盘 ER (`pallet_external_return_received`)

仅真实外部退回接收；区别内部复用及原交付/状态，不作负发运或新制造。一只真实完整已制造木制可携装载平台，限定为声明运输托盘；更宽族还含其他平台/围板形式，不是随件集合。记录设计、木种、紧固件、处理/涂层、湿质量、新旧状态和唯一供方边界。整份供应的内含物质只作组成子账，不另采购。不提供固定尺寸、质量、载荷或复用寿命。原生Mass 93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → kg。

- 选定流：木制托盘、箱式托盘和其他装载板，木制托盘套环 `4b49871e-95be-4e0c-9223-9902f9eaa763`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_pallet对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_pallet
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚丙烯缝袋线 I (`sewing_thread_included_ingress`)

本I卡记录这一相同物理制品的首次非采购接收，包括单独赠与、借用、租赁/周转池或未付费供方随附接收，排除P和真实ER。仅真实可独立识别的首次非采购外部入流制品/组件，一个上游所有者，不另采购。整袋内置liner/缝线/胶/印刷仅其组成子账，不是另行I腿。仅实际厂内缝袋且单独供给聚丙烯缝线时使用；供方已缝制整袋已包含接缝。明确排除缝线的长丝纱不相容。记录聚合物、整理制剂及供货质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：单独供给的聚丙烯缝袋线
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_sewing_thread对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_sewing_thread
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚丙烯缝袋线 ER (`sewing_thread_external_return_received`)

仅真实外部退回接收；区别内部复用及原交付/状态，不作负发运或新制造。仅实际厂内缝袋且单独供给聚丙烯缝线时使用；供方已缝制整袋已包含接缝。明确排除缝线的长丝纱不相容。记录聚合物、整理制剂及供货质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：单独供给的聚丙烯缝袋线
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_sewing_thread对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_sewing_thread
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

#### 输出

##### 产品流

###### 首次质量放行袋装建筑熟石膏 (`first_release_plaster`)

中国厂内尚未加水的干态煅烧半水相为主石膏胶凝粉料。保留原生完整显示名；原生下游浆料搅拌机备注要求上下游身份名称准确对应，不将其变成已固化板材/浆体。仅适用于真实天然石膏干法煅烧路线、实测相组成（含实际无水相/残留二水相）、牌号及工厂放行规格。不推定纯度或等同品牌。先装袋并首次验收，再进入Q；袋中净粉保留实际残余游离水和相态结合水，包装质量排除。本卡同时保留全部原生及第3节限定信息。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。 必需限定信息：场址和报告期; 天然开采石膏来源及交付中国工厂边界; 天然气热气发生器与锤磨干法直接煅烧路线; 未加水粉末状态; 半水相为主的实测相态分析并含实际AIII/AII及残留二水相; 游离水与结晶水分列; 杂质与实际产品牌号; 细度及声明的凝结/强度试验; 本范围无工厂另加外加剂; 真实袋型及净装量; 唯一首次质量放行及批次追溯; Q排除包装及全部重复放行; 原料/WIP继承向量和已放行FG存量历史; 放行后服务批群及观察时限; 真实公用工程与每种水相; 排放物种和接受子介质; 实际供方/上游负荷所有权; 资产及包材实物存量平衡

- 选定流：熟石膏（煅烧石膏，半水石膏），厂内 `e984f1ce-5697-4303-8627-5d7e0a3a5e1b`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：1 千克
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_release`
- 来源：`epa-gypsum-1993`; `grenzebach-hammer-mill`; `knauf-stuckgips-2023`; `bvg-stuckgips-2022`

### 过程：排放治理与真实出口核算 (`controls`)

#### 输入

##### 产品流

###### 计量电力 (`controls_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_controls_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_controls_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 清理、实验与轴承冷却补充水 (`tap_water`)

实际工厂的处理后自来水供应。清理、实验检测与轴承冷却用水分表核对，不重复同一供水。原生参考属性为Mass/kg；次级Volume系数不是工厂实测密度。液态存量、排污和蒸发独立计量；不默认存在蒸汽或锅炉。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：自来水 `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_tap_water对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_tap_water`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 供方所有的液态冷却水 (`cooling_water_supply`)

仅有真实外部换热水合同时纳入，不代表普通厂内循环。记录入厂液态质量、热状态及供方水能归属约定，并与cooling_water_return配对；不重复自来水供应。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：供方所有的液态冷却水
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_cooling_water_supply对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling_water_supply`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

#### 输出

##### 产品流

###### 返供方液态冷却水 (`cooling_water_return`)

仅按同一水能合同实际对外返供的Product流。实测流出质量、温度、压力及相对约定基准的焓；区分污染与损失。返供量不默认等于供给量，也不自动产生热量抵扣。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：返供方液态冷却水
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_cooling_water_return对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling_water_return`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 石膏过程回收液态冷凝水 (`condensate_export`)

仅实际发生气体冷凝且接收方验收时纳入。记录液相、分析、净质量及焓；不是牛奶冷凝水、蒸汽，也不代表全部结晶水。厂内回用在合并账抵消；真实对外输出保留gross，并记录一次正当负荷移交决定。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：石膏过程回收液态冷凝水
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_condensate_export对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_condensate_export`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

##### 废物流

###### 不合格未煅烧天然石膏 (`raw_reject`)

按真实相态、水分单列原料剔除物及污染；不能称作脱硫残渣或元明粉废物。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：不合格未煅烧天然石膏
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_raw_reject对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_raw_reject`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 未放行煅烧石膏粉废物 (`failed_plaster`)

Q前失败批次、清机排料及不可回用过滤细粉；逐项记录去向和相态。相容细粉厂内回用为平衡项，不能同时作为废物及新购原料。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：未放行煅烧石膏粉废物
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_failed_plaster对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_failed_plaster`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 消耗性石膏质量检测样品 (`quality_sample`)

实际消耗试样，含凝结/强度试验所加水；粉料领用、试验加水及湿废样分账，不混入Q或产品相态水。可复用/留存样品仍为存量。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：消耗性石膏质量检测样品
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_quality_sample对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_quality_sample`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 含石膏清理废水 (`cleaning_water_waste`)

送往明确外部处理方的真实整份湿废水；实测水、悬浮物及溶解物种，不能用一个残差拟硫酸盐/COD物种。原生脱脂清洗排水排放记录不代表本废物移交。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：含石膏清理废水
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_cleaning_water_waste对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cleaning_water_waste`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 冷却回路液态排污废水 (`cooling_blowdown`)

仅真实外送处理的排污；整水质量、溶解添加剂及悬浮固体分账。返供水方用cooling_water_return记录，不再算第二废物去向。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：冷却回路液态排污废水
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_cooling_blowdown对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooling_blowdown`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废纸袋 (`paper_waste`)

厂内产生的一种实际纸包装废物，全球身份。保留水分和污染，原生不规定处置或回收抵扣。附着石膏是组成子账，不能另重复一整份废物质量。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：包装废弃物，纸类 `6b6f1025-cb6a-4c9d-9947-7726c4307a76`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_paper_waste对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_paper_waste`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废聚乙烯薄膜 (`pe_waste`)

厂内产生的真实PE膜废物，保留污物、水和接收方；已在机械回收厂清洗的材料属于另一门。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。 若liner与stretchfilm来源共享本唯一真实PE收集出口，各W量仅是本卡独立实测、互斥的来源/池子账，不是两张新增Waste交换。分量和核对总出口，一个处理/provider所有者；同门不叠总数与分量。

- 选定流：废聚乙烯薄膜
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_pe_waste对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_pe_waste`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废聚丙烯缝线 (`pp_thread_waste`)

实际单独废弃的PP缝线；不能同时在完整废纸袋内重复计量。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：废聚丙烯缝线
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_pp_thread_waste对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_pp_thread_waste`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 报废木托盘 (`pallet_waste`)

整份报废托盘，湿木材、金属附件及污染分子账；可维修/回用托盘保留存量。不假设通用原生生产废木路线。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：报废木托盘
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_pallet_waste对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_pallet_waste`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废轴承润滑油 (`used_oil`)

产生点整份受污染废润滑油；原生废物族允许石油基或合成油。测量水/固体和实际接收方，处理未指定，不能默认再生、燃烧或抵扣。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：废润滑油 `55d93375-7f04-4166-b2a2-88ce929051a5`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_used_oil对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_used_oil`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废液压油 (`used_hydraulic`)

一种完整实际废液压液，须独立解析原生广延属性单位。即使按体积记录仍保留配方、水分及物理质量。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：废液压油
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_used_hydraulic对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_used_hydraulic`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废锂皂基轴承润滑脂 (`used_grease`)

真实整份废润滑脂，保留污染；不是废液态油或蜡溶剂润滑剂。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：废锂皂基轴承润滑脂
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_used_grease对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_used_grease`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 磨损合金钢磨机锤头 (`worn_hammer`)

拆出的整件磨损部件，记录实际水分/覆层及去向。机加工切屑、装配边料和钢生产废料不自动等于磨损设备件。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：磨损合金钢磨机锤头
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_worn_hammer对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_worn_hammer`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废聚酯滤袋 (`spent_filter`)

真实完整废袋，附着矿物/水分为子账；另已取出的粉尘不得再算附着质量。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：废聚酯滤袋
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_spent_filter对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_spent_filter`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 废烧成耐火衬砖 (`spent_refractory`)

真实湿态拆出衬砖；仍在装和可复用旧砖留存量。粉尘/磨耗损失记录真实去向，不设虚构通用寿命。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：废烧成耐火衬砖
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_spent_refractory对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_spent_refractory`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

##### 基本流

###### 余氧排向大气 (`stack_o2`)

氧气CAS 7782-44-7；大气排放，未指定子介质。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：氧 `08a91e70-3ddc-11dd-9745-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_stack_o2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stack_o2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 氮气排向大气 (`stack_n2`)

二氮CAS 7727-37-9；大气排放，未指定子介质。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：二氮 `fe0acd60-3ddc-11dd-aad2-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_stack_n2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stack_n2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 氩气排向大气 (`stack_ar`)

氩CAS 7440-37-1；大气排放，未指定子介质，不用长期排放替代版。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：氩 `fe0acd60-3ddc-11dd-a350-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_stack_ar对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_stack_ar`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 新增化石二氧化碳排向大气 (`fossil_co2`)

化石CO2，CAS 124-38-9；大气排放，未指定子介质。燃料/矿物来源新增碳与大气CO2穿流分账；单纯脱水不产生CO2。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：二氧化碳（化石源） `08a91e70-3ddc-11dd-923d-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_fossil_co2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_fossil_co2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 大气二氧化碳穿流流出 (`passthrough_co2`)

未转化大气CO2，CAS 124-38-9，与单列入口对应；不产生固碳或化石排放抵扣。实测真实变化，不强制进出相等。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：大气二氧化碳穿流流出
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_passthrough_co2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_passthrough_co2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 化石一氧化碳排向大气 (`co`)

化石CO，CAS 630-08-0；大气排放，未指定子介质。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：一氧化碳（化石源） `08a91e70-3ddc-11dd-924e-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_co对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_co`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 一氧化氮排向大气 (`no`)

NO，CAS 10102-43-9；大气排放，未指定子介质。不是N2O或总NOx。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：一氧化氮 `08a91e70-3ddc-11dd-96ee-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_no对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_no`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 二氧化氮排向大气 (`no2`)

NO2，CAS 10102-44-0；大气排放，未指定子介质。以NO2当量报告的NOx是指标，不是该物种质量。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：二氧化氮 `08a91e70-3ddc-11dd-96e5-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_no2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_no2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 二氧化硫排向大气 (`so2`)

SO2，CAS 7446-09-5；大气排放，未指定子介质。硫酸盐分析或总硫氧化物不证明SO2排放量。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：二氧化硫 `fe0acd60-3ddc-11dd-ac48-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_so2对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_so2`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 未燃化石甲烷排向大气 (`methane`)

化石CH4，CAS 74-82-8；大气排放，未指定子介质。本地未燃与泄漏各计一次，不重复供方已含上游泄漏。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：甲烷 (化石源) `08a91e70-3ddc-11dd-9610-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_methane对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_methane`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 水蒸气排向大气 (`water_vapour`)

H2O气相，CAS 7732-18-5；大气排放，未指定子介质。独立观测气相、液态冷凝水和留存水；大气湿气、游离水干燥、结晶脱水、燃料氢氧化及再水化分子账，H2O流不能重复。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_water_vapour对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_water_vapour`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 残余矿物颗粒排向大气 (`pm`)

粒径未特指PM排向大气，未指定子介质。保留真实矿物/相态和粒径证据，不拟为特定硫酸盐分子；此UUID不说明PM10比例，也不允许总PM与重叠粒级相加。收集的产品不是排放PM。 Gross物种量必须匹配采样状态、时间覆盖和实际出口；已知接受子介质冲突时须另解UUID。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：颗粒物，粒径未特指 `0ce3dedb-caca-407b-a856-a90470eb8ec0`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_pm对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_pm`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 一氧化二氮排向大气 (`nitrous_oxide`)

仅实际独立定量的N2O，CAS 10024-97-2；大气排放，未指定子介质。不是NO或NO2当量NOx。按实测出口记录真实燃烧排放；未测物种为未知，不能自动置零。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：一氧化二氮 `08a91e70-3ddc-11dd-94c3-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_nitrous_oxide对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_nitrous_oxide`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

### 过程：维护与资产服务 (`maintenance`)

#### 输入

##### 产品流

###### 计量电力 (`maintenance_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_maintenance_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_maintenance_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 矿物油基轴承润滑油 (`bearing_oil`)

仅实际整份外购轴承润滑油为矿物油基时使用；添加剂保留在整份采购质量与供方负荷中。仅PAO油是另一身份。采集期初期末及设备内油量、实际更换和泄漏。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：矿物油基轴承润滑油
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_bearing_oil对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_bearing_oil`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 矿物油锂皂基轴承润滑脂 (`bearing_grease`)

仅有该真实润滑脂配方记录时使用。蜡/溶剂润滑剂不相容；整份制剂只采购一次，组分分析为子账。实际化学组成不同时另增具体流。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：矿物油锂皂基轴承润滑脂
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_bearing_grease对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_bearing_grease`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 合金钢成品磨机锤头 (`steel_hammer`)

真实新制或翻修完整锤头，记录合金、堆焊、尺寸、供方及实测湿态/安装质量。不能用钢球或原钢材代替整件。安装中及备件实物存量与当期磨耗/服务负荷分账，真实挡板、皮带应另增具体流。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：合金钢成品磨机锤头
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_steel_hammer对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_steel_hammer`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 聚酯成品除尘滤袋 (`filter_bag`)

仅真实完整聚酯滤袋且温度/化学适用性有证据时使用。无纺布基材UUID不代表含缝制及附件的外购成品袋。整份供应只计一次，织物和附件为组成子账。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：聚酯成品除尘滤袋
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_filter_bag对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_filter_bag`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 整份外购液压油 (`hydraulic_fluid`)

仅实际液压设备使用相容的油基完整液压液时纳入。清单按体积（m3）记录，配方可为矿物或合成基油并含性能添加剂；无给定密度。记录测量温度下体积及独立质量/密度，含在装液、库存与损失。 清单属性`93a60a56-a3c8-22da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-12da-a746-0800200c9a66` → 清单单位 m3；保留该广延基准、真实形态及所列供方/路线/介质限定。

此工厂出厂流以质量（kg）为参考属性，体积为次级属性（每 kg 对应 0.00115 m3）。PCR 清单保留 m3。核对质量时，以体积乘以计量温度下独立实测的批次密度。仅在配方、供货路线和体积质量关系均与记录相符时绑定，否则另选相容流。不得从平台系数反推批次密度。

- 选定流：液压油 `eafff56c-3487-4345-9f24-00429f61c556`
- 流属性/单位：体积 `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- 数量规则：复用第8节与cp_hydraulic_fluid对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_hydraulic_fluid`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 烧成耐火衬砖 (`refractory_brick`)

用于热气发生器衬里的一个实际烧成耐火砖牌号。原生制成耐火砖族允许高铝/硅质/镁质材料，不代表普通烧结建筑砖。匹配真实组成、水分、供方与使用条件，不推定通用耐火配方或寿命。新制、翻修、在装和拆出质量分账。 原生参考属性`93a60a56-a3c8-11da-a746-0800200b9a66` → 单位组`93a60a57-a4c8-11da-a746-0800200c9a66` → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：耐火砖 `daa9b8ab-d153-43e0-a265-48e14527f6dc`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_refractory_brick对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_refractory_brick`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整石膏锤式煅烧磨 (`calciner_asset`)

实物购入与退出按配置和序列号进入资产存量账；清单数量仅为记录支持的生产批群服务份额。不设固定寿命、不猜每件质量，也不按每千克熟石膏投入一整台。需要质量时另作实际在装称量；item与Item(s)为同一计数单位，因子1，不能借次级属性推质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：完整石膏锤式煅烧磨
- 流属性/单位：Number of items / item
- 数量规则：复用第8节与cp_calciner_asset对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_calciner_asset`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整石膏破碎机 (`crusher_asset`)

实物购入与退出按配置和序列号进入资产存量账；清单数量仅为记录支持的生产批群服务份额。不设固定寿命、不猜每件质量，也不按每千克熟石膏投入一整台。需要质量时另作实际在装称量；item与Item(s)为同一计数单位，因子1，不能借次级属性推质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：完整石膏破碎机
- 流属性/单位：Number of items / item
- 数量规则：复用第8节与cp_crusher_asset对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_crusher_asset`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整石膏动态分级机 (`classifier_asset`)

实物购入与退出按配置和序列号进入资产存量账；清单数量仅为记录支持的生产批群服务份额。不设固定寿命、不猜每件质量，也不按每千克熟石膏投入一整台。需要质量时另作实际在装称量；item与Item(s)为同一计数单位，因子1，不能借次级属性推质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：完整石膏动态分级机
- 流属性/单位：Number of items / item
- 数量规则：复用第8节与cp_classifier_asset对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_classifier_asset`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整间接管式熟石膏冷却器 (`cooler_asset`)

实物购入与退出按配置和序列号进入资产存量账；清单数量仅为记录支持的生产批群服务份额。不设固定寿命、不猜每件质量，也不按每千克熟石膏投入一整台。需要质量时另作实际在装称量；item与Item(s)为同一计数单位，因子1，不能借次级属性推质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：完整间接管式熟石膏冷却器
- 流属性/单位：Number of items / item
- 数量规则：复用第8节与cp_cooler_asset对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_cooler_asset`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 完整熟石膏装袋机 (`bagger_asset`)

实物购入与退出按配置和序列号进入资产存量账；清单数量仅为记录支持的生产批群服务份额。不设固定寿命、不猜每件质量，也不按每千克熟石膏投入一整台。需要质量时另作实际在装称量；item与Item(s)为同一计数单位，因子1，不能借次级属性推质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：完整熟石膏装袋机
- 流属性/单位：Number of items / item
- 数量规则：复用第8节与cp_bagger_asset对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_bagger_asset`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

### 过程：放行后库存与发运服务 (`services`)

#### 输入

##### 产品流

###### 计量电力 (`services_power`)

仅用于用户侧1–35 kV电网平均交流电接口。匹配中国实际地区、年份及供方；低于该电压的变压服务应按需要另计。这是消费供电，不是发电或电压转换服务；分表与总表核对后本过程只归属一次。 原生参考属性`93a60a56-a3c8-11da-a746-0800200c9a66` → 单位组`93a60a57-a3c8-11da-a746-0800200c9a66` → 参考单位MJ；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：交流电 `3d76981f-964a-4865-b588-0e067a2a1163`
- 流属性/单位：Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：复用第8节与cp_services_power对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_services_power`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 真实包装维修木料 (`pack_repair_wood`)

仅真实发生的该包装制品新增维修木料或木制替换件，不假定托盘配方，也不是第二只整托盘。记录木种、处理，必要时另列真实紧固件等材料，以及干物质、游离水、完整湿实物质量、保管及供方所有权。新增物即使留库也保留流入和期末湿存量。只去除同侧其他流入项已计的同一整份供方组件，不因已有存量或原子卡而扣除。 本卡仅在真实分测且不重叠的实物腿时作交换；已在既有供水总表或收集出口中的，仅留互斥原始来源/用途子账，不作另一叠加LCA交换/provider。

- 选定流：真实包装维修木料
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_package_repair对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_package_repair
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 工艺用水 (`pack_repair_water`)

仅真实包装维修或清理所供市政饮用水，按真实状态和供方范围独立测原生Mass/kg。制剂载水及整份湿木料只计一次，内循环不作新供应。独立记录保留水、废水去水及蒸发水；若tap_water计量已含本项，则作为其互斥子腿，一个provider，不作第二采购或新增负荷。 本卡仅在真实分测且不重叠的实物腿时作交换；已在既有供水总表或收集出口中的，仅留互斥原始来源/用途子账，不作另一叠加LCA交换/provider。

- 选定流：自来水 `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_package_repair对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_package_repair
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

##### 基本流

###### 真实包装从空气吸入水分 (`pack_repair_humidity`)

仅真实h内从环境空气进入包装的独立实测普通水分；区别该资源腿、外购工艺水及整份湿包装/木料已含水。不假设空气比例或吸湿量。声明相态、空气资源介质、真实制品/时间/状态及对应湿存量变化。 本卡仅在真实分测且不重叠的实物腿时作交换；已在既有供水总表或收集出口中的，仅留互斥原始来源/用途子账，不作另一叠加LCA交换/provider。 同一实测吸湿流亦涵盖普通包装储存和搬运及任何实际作业，不要求或推定发生维修事件。

- 选定流：真实包装从空气吸入水分
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_package_repair对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_package_repair
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

#### 输出

##### 产品流

###### 完整牛皮纸熟石膏袋 S (`paper_sack_gross_shipped`)

仅随货真实gross对外发运，含再交付，归原Q_c/h。采用互斥组件贡献或配对整制品视图，不用组装皮重叠其另加liner/缝线。不新增Q、供方采购或自动信用。一个真实制成的开口或阀口纸袋，工厂状态；采集组成、尺寸、水分和供方。原生纸袋族包括牛皮纸及原生/再生纸，无固定袋重。供方已含的缝线、胶或衬层归整份外购袋，只计一次并记录组成子账及一个上游负荷所有者，不再采购其中成分。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：纸袋 `0a8faf13-9861-4805-bcee-a212c6dceb04`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_paper_sack对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_paper_sack
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 完整牛皮纸熟石膏袋 EO (`paper_sack_external_return_out`)

仅真实对外返还；区别gross S、Waste和内部配对转移，保留真实状态及原Q_c/h。一个真实制成的开口或阀口纸袋，工厂状态；采集组成、尺寸、水分和供方。原生纸袋族包括牛皮纸及原生/再生纸，无固定袋重。供方已含的缝线、胶或衬层归整份外购袋，只计一次并记录组成子账及一个上游负荷所有者，不再采购其中成分。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：纸袋 `0a8faf13-9861-4805-bcee-a212c6dceb04`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_paper_sack对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_paper_sack
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯袋衬 S (`separate_liner_gross_shipped`)

仅随货真实gross对外发运，含再交付，归原Q_c/h。采用互斥组件贡献或配对整制品视图，不用组装皮重叠其另加liner/缝线。不新增Q、供方采购或自动信用。仅单独供给并真实作为袋衬的PE-LD薄膜，且未已归整份外购袋所有时纳入。原生参考Mass/kg；厚度、成形及供方需实证。薄膜身份不能代表聚丙烯编织袋。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_separate_liner对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_separate_liner
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯袋衬 EO (`separate_liner_external_return_out`)

仅真实对外返还；区别gross S、Waste和内部配对转移，保留真实状态及原Q_c/h。仅单独供给并真实作为袋衬的PE-LD薄膜，且未已归整份外购袋所有时纳入。原生参考Mass/kg；厚度、成形及供方需实证。薄膜身份不能代表聚丙烯编织袋。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_separate_liner对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_separate_liner
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯托盘缠绕膜 S (`stretch_film_gross_shipped`)

仅随货真实gross对外发运，含再交付，归原Q_c/h。采用互斥组件贡献或配对整制品视图，不用组装皮重叠其另加liner/缝线。不新增Q、供方采购或自动信用。仅实际单独供给的PE-LD缠绕膜。与袋衬共用供应批次时按实测用途分配，不能重复采购；完整薄膜进入包材存量账，不设每托盘默认质量。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_stretch_film对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_stretch_film
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚乙烯托盘缠绕膜 EO (`stretch_film_external_return_out`)

仅真实对外返还；区别gross S、Waste和内部配对转移，保留真实状态及原Q_c/h。仅实际单独供给的PE-LD缠绕膜。与袋衬共用供应批次时按实测用途分配，不能重复采购；完整薄膜进入包材存量账，不设每托盘默认质量。 原生参考属性93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → 参考单位kg；保留该广延基准、真实形态及所列供方/路线/介质限定。

- 选定流：低密度聚乙烯薄膜（PE-LD） `2cecd3a7-d90e-44b4-aec5-1d9dfb907477`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_stretch_film对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_stretch_film
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 木板制成品托盘 S (`pallet_gross_shipped`)

仅随货真实gross对外发运，含再交付，归原Q_c/h。采用互斥组件贡献或配对整制品视图，不用组装皮重叠其另加liner/缝线。不新增Q、供方采购或自动信用。一只真实完整已制造木制可携装载平台，限定为声明运输托盘；更宽族还含其他平台/围板形式，不是随件集合。记录设计、木种、紧固件、处理/涂层、湿质量、新旧状态和唯一供方边界。整份供应的内含物质只作组成子账，不另采购。不提供固定尺寸、质量、载荷或复用寿命。原生Mass 93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → kg。

- 选定流：木制托盘、箱式托盘和其他装载板，木制托盘套环 `4b49871e-95be-4e0c-9223-9902f9eaa763`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_pallet对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_pallet
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 木板制成品托盘 EO (`pallet_external_return_out`)

仅真实对外返还；区别gross S、Waste和内部配对转移，保留真实状态及原Q_c/h。一只真实完整已制造木制可携装载平台，限定为声明运输托盘；更宽族还含其他平台/围板形式，不是随件集合。记录设计、木种、紧固件、处理/涂层、湿质量、新旧状态和唯一供方边界。整份供应的内含物质只作组成子账，不另采购。不提供固定尺寸、质量、载荷或复用寿命。原生Mass 93a60a56-a3c8-11da-a746-0800200b9a66 → 单位组93a60a57-a4c8-11da-a746-0800200c9a66 → kg。

- 选定流：木制托盘、箱式托盘和其他装载板，木制托盘套环 `4b49871e-95be-4e0c-9223-9902f9eaa763`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_pallet对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_pallet
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚丙烯缝袋线 S (`sewing_thread_gross_shipped`)

仅随货真实gross对外发运，含再交付，归原Q_c/h。采用互斥组件贡献或配对整制品视图，不用组装皮重叠其另加liner/缝线。不新增Q、供方采购或自动信用。仅实际厂内缝袋且单独供给聚丙烯缝线时使用；供方已缝制整袋已包含接缝。明确排除缝线的长丝纱不相容。记录聚合物、整理制剂及供货质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：单独供给的聚丙烯缝袋线
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_sewing_thread对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_sewing_thread
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 单独供给的聚丙烯缝袋线 EO (`sewing_thread_external_return_out`)

仅真实对外返还；区别gross S、Waste和内部配对转移，保留真实状态及原Q_c/h。仅实际厂内缝袋且单独供给聚丙烯缝线时使用；供方已缝制整袋已包含接缝。明确排除缝线的长丝纱不相容。记录聚合物、整理制剂及供货质量。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：单独供给的聚丙烯缝袋线
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_service_pack_sewing_thread对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_service_pack_sewing_thread
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

##### 废物流

###### 已放行后废弃熟石膏 (`released_plaster_waste`)

过期、受潮、退回或破损的原批群产品，保留制造历史。只有制造商/规格许可且有处理后检测时才可换袋、再干燥或再煅烧；重验不产生新Q。 实物gross及处理负荷保留；出售或外送本身不能扣除原制造负荷。 该具体实物流保持无UUID绑定，直到确认相容原生身份。

- 选定流：已放行后废弃熟石膏
- 流属性/单位：Mass / kg
- 数量规则：复用第8节与cp_released_plaster_waste对应的同一次归一化结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_released_plaster_waste`
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`

###### 真实包装维修拆除木料 (`pack_repair_removed_wood`)

仅真实包装维修拆出的分收旧木料/件gross湿质量，独立测干物质、水、保管、废物状态及处理去向。同一物料不得又计整包装W或同侧其他出口。普通外送或出售不自动转走制造负荷或形成负信用。 本卡仅在真实分测且不重叠的实物腿时作交换；已在既有供水总表或收集出口中的，仅留互斥原始来源/用途子账，不作另一叠加LCA交换/provider。

- 选定流：真实包装维修拆除木料
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_package_repair对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_package_repair
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

###### 真实包装维修废水 (`pack_repair_wastewater`)

仅分测的真实维修/清理gross废水，记录真实水及溶解/悬浮物种、湿质量和处理所有者。收集液体区别留库水和水蒸气。已有服务废水总量包含本项时只列互斥子腿，不作两次采购/处理，不从COD/VOC推水。 本卡仅在真实分测且不重叠的实物腿时作交换；已在既有供水总表或收集出口中的，仅留互斥原始来源/用途子账，不作另一叠加LCA交换/provider。

- 选定流：真实包装维修废水
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_package_repair对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_package_repair
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

##### 基本流

###### 真实包装维修水蒸气排向空气 (`pack_repair_vapour`)

仅真实h内包装维修/干燥排向声明空气介质的独立实测普通分子H2O水蒸气，CAS7732-18-5。区别进气水分、保留水和收集废水。不假定反应水来源、固定蒸发比例、重水身份或同侧重复排放。 本卡仅在真实分测且不重叠的实物腿时作交换；已在既有供水总表或收集出口中的，仅留互斥原始来源/用途子账，不作另一叠加LCA交换/provider。 仅普通H2O CAS7732-18-5、当前未指定空气；不代重水/同位素/冰/醚。原生Mass 93a60a56-a3c8-11da-a746-0800200b9a66 → 93a60a57-a4c8-11da-a746-0800200c9a66 → kg。 同一实测释湿流亦涵盖普通包装储存和搬运中的水分解吸或蒸发，即使没有维修或干燥作业；不要求或推定发生维修事件。

- 选定流：水蒸气 `fe0acd60-3ddc-11dd-ac04-0050c2490048`
- 流属性/单位：Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- 数量规则：复用第8节与cp_package_repair对应的同一次归一结果，不再除分母。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每 1 kg 参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：cp_package_repair
- 来源：`epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill`; `jrc-ilcd-2010`

## 7. 分配与共产品处理

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_scope | all shared burdens | 本层次仅用于目标要求分配而非替代的归因型研究。先将专属工序及交换向量归给真实产品/批群/功能；尽技术可能进行实体或虚拟细分。细分不可行时说明剩余多功能性及精度损失。工业设备证据不构成LCA分配依据。 | `jrc-ilcd-2010` |
| allocation_causality | each residual exchange | 逐项对真实剩余交换识别与共功能的决定性物理因果关系，并论证实测判据。不能将方便的质量、热量、时长或收入比例套到全部交换；物理存在不等于决定性因果。仅剩余无法据此解决的共同过程向量可使用同期市场价值，并对齐同一共同过程出口状态、牌号、水分、数量和门；记录价格、时期、调整及敏感性。不任意选择物理/经济，不设固定份额，不自动给予避免产品抵扣。 | `jrc-ilcd-2010` |
| allocation_losses | waste; services; packaging; returns | 负荷分担之外仍保留全部实物gross、废物处理及原制造负荷。废物出售、普通破损、剔除、样品或送处理本身不能将负荷分走。真实独立的其他批群/功能须有记录支持的一次向量移交与独立实物数量。放行后退回追溯原批群，记录真实新增水/物料、损失及返工许可/检测/去向；不重复产量，不隐含回收抵扣。归因回收决定须明确实际系统边界，不能采用未经核对的D模块抵扣。 | `jrc-ilcd-2010` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

各协议只采集并汇总未归一化原始观测。aggregation_rule列“每1 kg参考流”仅是计算阶段一次生成结果的关联标签，不是采集时除法，也不是再次计算。服务协议保留原批群Q_c及观察时限h; 原始质量、体积、能量与资产计数各保留单位。下列归一化规则为唯一分母运算。

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_gypsum_feed | receipt | 开采天然石膏原料 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 湿质量; 游离水; 实际硫酸钙相/杂质分析; 厂内返回; 粒径检测; 温度；独立原料/WIP/非WIP期初期末实物数量与每个继承交换向量；毛接收或已净耗用基准；每项已含存量修正 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_receipt_power | receipt | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_calcine_power | calcine | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_finish_power | finish | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_release_power | release | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_controls_power | controls | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_maintenance_power | maintenance | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_services_power | services | 计量电力 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 原始kWh电表; 电压; 供电地区/年份; 分过程分表与总表核对 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | MJ | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_handling_diesel | receipt | 厂内搬运柴油 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_natural_gas | calcine | 热气发生器天然气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_tap_water | controls | 清理、实验与轴承冷却补充水 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_cooling_water_supply | controls | 供方所有的液态冷却水 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_cooling_water_return | controls | 返供方液态冷却水 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_condensate_export | controls | 石膏过程回收液态冷凝水 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_bearing_oil | maintenance | 矿物油基轴承润滑油 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_bearing_grease | maintenance | 矿物油锂皂基轴承润滑脂 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_steel_hammer | maintenance | 合金钢成品磨机锤头 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_filter_bag | maintenance | 聚酯成品除尘滤袋 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_hydraulic_fluid | maintenance | 整份外购液压油 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 整液体积; 测量温度; 独立密度/质量; 在装液及泄漏 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | m3 | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_refractory_brick | maintenance | 烧成耐火衬砖 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_calciner_asset | maintenance | 完整石膏锤式煅烧磨 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 配置/序列号; 实物计数; 可得的实测湿态安装质量; 真实能力/服务时数; 购入/退出; 维修及资产供方清单; 实测服务分母 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | item | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_crusher_asset | maintenance | 完整石膏破碎机 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 配置/序列号; 实物计数; 可得的实测湿态安装质量; 真实能力/服务时数; 购入/退出; 维修及资产供方清单; 实测服务分母 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | item | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_classifier_asset | maintenance | 完整石膏动态分级机 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 配置/序列号; 实物计数; 可得的实测湿态安装质量; 真实能力/服务时数; 购入/退出; 维修及资产供方清单; 实测服务分母 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | item | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_cooler_asset | maintenance | 完整间接管式熟石膏冷却器 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 配置/序列号; 实物计数; 可得的实测湿态安装质量; 真实能力/服务时数; 购入/退出; 维修及资产供方清单; 实测服务分母 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | item | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_bagger_asset | maintenance | 完整熟石膏装袋机 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 配置/序列号; 实物计数; 可得的实测湿态安装质量; 真实能力/服务时数; 购入/退出; 维修及资产供方清单; 实测服务分母 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | item | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_air_o2 | calcine | 大气氧气流入 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_air_n2 | calcine | 大气氮气流入 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_air_ar | calcine | 大气氩气流入 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_air_co2 | calcine | 大气二氧化碳流入 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_air_h2o | calcine | 大气水蒸气流入 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_stack_o2 | controls | 余氧排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_stack_n2 | controls | 氮气排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_stack_ar | controls | 氩气排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_fossil_co2 | controls | 新增化石二氧化碳排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_passthrough_co2 | controls | 大气二氧化碳穿流流出 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_co | controls | 化石一氧化碳排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_no | controls | 一氧化氮排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_no2 | controls | 二氧化氮排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_so2 | controls | 二氧化硫排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_methane | controls | 未燃化石甲烷排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_water_vapour | controls | 水蒸气排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_pm | controls | 残余矿物颗粒排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_nitrous_oxide | controls | 一氧化二氮排向大气 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 精确物种/CAS或实测PM粒级基准; 入口/出口; 干湿及标准/实际气体体积; 积分体积或真实流率和时段; 浓度/物种分析; 湿度; 温度; 压力; 液滴夹带; 校准/检出限 | 物种测量和采气状态须与独立测得积分体积或真实时序流率同步，保留检出限；采用真实入口/出口并抵消对应厂内循环。原始体积经独立有记录的换算前不等于物种质量；不能从NOx/VOC/COD或闭合残差拟物种。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_hot_stucco | calcine | 热态煅烧石膏粉料 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 湿质量; 游离水; 实际硫酸钙相/杂质分析; 厂内返回; 粒径检测; 温度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_hot_stucco_received | finish | 接收热态煅烧石膏粉料 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 湿质量; 游离水; 实际硫酸钙相/杂质分析; 厂内返回; 粒径检测; 温度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_paper_sack | release | 完整牛皮纸熟石膏袋 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量; 精确P/I/ER方向及唯一制品/批号; 整采购与另加组件ID; 来源阶段/cohort; 组装皮重及独立组件贡献; 成对内部交接; 完整空包/WIP/FG/复用湿存量; 逐来源池W及匹配收集总量 ；包装P/I/ER来源与付费/非采购依据；同件原外发ID；继承服务所有者及向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 本卡族P/I/ER互斥。采购内含liner/缝线/胶/印刷仅留整袋账；真实另供组合/组件只进一次，不另计整份供方。使用互斥组件或配对转成制品，不能叠两者。  包装接收按packaging_receipt_basis，单独非采购接收归I，不能虚构ER或X。| kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_separate_liner | release | 单独供给的聚乙烯袋衬 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量; 精确P/I/ER方向及唯一制品/批号; 整采购与另加组件ID; 来源阶段/cohort; 组装皮重及独立组件贡献; 成对内部交接; 完整空包/WIP/FG/复用湿存量; 逐来源池W及匹配收集总量 ；包装P/I/ER来源与付费/非采购依据；同件原外发ID；继承服务所有者及向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 本卡族P/I/ER互斥。采购内含liner/缝线/胶/印刷仅留整袋账；真实另供组合/组件只进一次，不另计整份供方。使用互斥组件或配对转成制品，不能叠两者。  包装接收按packaging_receipt_basis，单独非采购接收归I，不能虚构ER或X。| kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_stretch_film | release | 单独供给的聚乙烯托盘缠绕膜 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量; 精确P/I/ER方向及唯一制品/批号; 整采购与另加组件ID; 来源阶段/cohort; 组装皮重及独立组件贡献; 成对内部交接; 完整空包/WIP/FG/复用湿存量; 逐来源池W及匹配收集总量 ；包装P/I/ER来源与付费/非采购依据；同件原外发ID；继承服务所有者及向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 本卡族P/I/ER互斥。采购内含liner/缝线/胶/印刷仅留整袋账；真实另供组合/组件只进一次，不另计整份供方。使用互斥组件或配对转成制品，不能叠两者。  包装接收按packaging_receipt_basis，单独非采购接收归I，不能虚构ER或X。| kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_pallet | release | 木板制成品托盘 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量; 精确P/I/ER方向及唯一制品/批号; 整采购与另加组件ID; 来源阶段/cohort; 组装皮重及独立组件贡献; 成对内部交接; 完整空包/WIP/FG/复用湿存量; 逐来源池W及匹配收集总量 ；包装P/I/ER来源与付费/非采购依据；同件原外发ID；继承服务所有者及向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 本卡族P/I/ER互斥。采购内含liner/缝线/胶/印刷仅留整袋账；真实另供组合/组件只进一次，不另计整份供方。使用互斥组件或配对转成制品，不能叠两者。  包装接收按packaging_receipt_basis，单独非采购接收归I，不能虚构ER或X。| kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_sewing_thread | release | 单独供给的聚丙烯缝袋线 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量; 精确P/I/ER方向及唯一制品/批号; 整采购与另加组件ID; 来源阶段/cohort; 组装皮重及独立组件贡献; 成对内部交接; 完整空包/WIP/FG/复用湿存量; 逐来源池W及匹配收集总量 ；包装P/I/ER来源与付费/非采购依据；同件原外发ID；继承服务所有者及向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 本卡族P/I/ER互斥。采购内含liner/缝线/胶/印刷仅留整袋账；真实另供组合/组件只进一次，不另计整份供方。使用互斥组件或配对转成制品，不能叠两者。  包装接收按packaging_receipt_basis，单独非采购接收归I，不能虚构ER或X。| kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_release | release | 首次质量放行袋装建筑熟石膏 | 原始前景记录 | 唯一批次; 首次验收时间; 袋数; 实际装袋毛质量; 独立实测包装皮重; 验收净粉Q; 牌号; 相态/游离水分析; 原批群; 重复放行标记; 检测结果 | 同一真实袋型经校准的满袋称量及独立可追溯皮重，或独立校准净粉称量后核对。仅汇总唯一首次通过批次，剔除物/样品及全部存量另留账。不能以标称袋重或重复放行生成Q。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_raw_reject | controls | 不合格未煅烧天然石膏 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 湿质量; 游离水; 实际硫酸钙相/杂质分析; 厂内返回; 粒径检测; 温度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_failed_plaster | controls | 未放行煅烧石膏粉废物 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度; 湿质量; 游离水; 实际硫酸钙相/杂质分析; 厂内返回; 粒径检测; 温度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_released_plaster_waste | services | 已放行后废弃熟石膏 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；原首次放行Q_c及实际观察时限h；真实新增/移除部件/材料和游离/结合水数量/相态；返工作业许可/规格；规定作业后检测；验收或废物处置；实际新增原子交换 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_quality_sample | controls | 消耗性石膏质量检测样品 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_cleaning_water_waste | controls | 含石膏清理废水 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_cooling_blowdown | controls | 冷却回路液态排污废水 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_paper_waste | controls | 废纸袋 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_pe_waste | controls | 废聚乙烯薄膜 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量; 混合前独立实测W_liner和W_stretchfilm来源/池支出; 唯一收集出口/时段/cohort; 其他真实PE来源; 实测水分/污物/石膏残留及湿质量; 互斥分量合总量桥 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 一个真实混合出口仍是一项Waste交换及一次处理/provider负荷。来源W分量仅原始披露子账，不作新增LCA交换；不设固定分摊，未知来源量保留未知。实际另有独立出口才另卡。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_pp_thread_waste | controls | 废聚丙烯缝线 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_pallet_waste | controls | 报废木托盘 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度；P/I/ER/S/EO/W毛方向及完整湿态期初期末存量；实际互不重叠的X_in/X_out干材料与游离/结合水变化；来源/相态/去向；只对其他流项去重不与存量抵消；真实修理许可/检测/处置；整件供方负荷所有权和每个继承向量 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_used_oil | controls | 废轴承润滑油 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_used_hydraulic | controls | 废液压油 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_used_grease | controls | 废锂皂基轴承润滑脂 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_worn_hammer | controls | 磨损合金钢磨机锤头 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_spent_filter | controls | 废聚酯滤袋 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_spent_refractory | controls | 废烧成耐火衬砖 | 原始前景记录 | 时间戳; 批次/批群; 方向; 原始表计/称量单位; 期初期末数量; 整份供应数量; 状态和水分; 供方/接收方; 继承交换向量; 存量/移交ID; 测量不确定度 | 原始单位保留未归一化接收、存量/移交及活动记录；校准表计/衡器，仅汇总原始观测；另在计算阶段换单位及归属，采集时不作分母除法。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_service_pack_paper_sack | services | 真实S/EO实物腿：paper_sack | 原始前景记录 | 原Q_c和h; 唯一制品/批次; 真实gross S含再交付及EO对外返还; 真实状态/湿质量及来源; 匹配制造P_Q/内部交接; 互斥组件或组装皮重; 完整实物存量; 唯一真实供方; 来源W及收集总量 | 在真实原cohort h内独立称量追踪逐实物gross方向，不另采购、不作存量修正或经济缩份。保持制品/组件及来源W/收集总量核对。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_service_pack_separate_liner | services | 真实S/EO实物腿：separate_liner | 原始前景记录 | 原Q_c和h; 唯一制品/批次; 真实gross S含再交付及EO对外返还; 真实状态/湿质量及来源; 匹配制造P_Q/内部交接; 互斥组件或组装皮重; 完整实物存量; 唯一真实供方; 来源W及收集总量 | 在真实原cohort h内独立称量追踪逐实物gross方向，不另采购、不作存量修正或经济缩份。保持制品/组件及来源W/收集总量核对。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_service_pack_stretch_film | services | 真实S/EO实物腿：stretch_film | 原始前景记录 | 原Q_c和h; 唯一制品/批次; 真实gross S含再交付及EO对外返还; 真实状态/湿质量及来源; 匹配制造P_Q/内部交接; 互斥组件或组装皮重; 完整实物存量; 唯一真实供方; 来源W及收集总量 | 在真实原cohort h内独立称量追踪逐实物gross方向，不另采购、不作存量修正或经济缩份。保持制品/组件及来源W/收集总量核对。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_service_pack_pallet | services | 真实S/EO实物腿：pallet | 原始前景记录 | 原Q_c和h; 唯一制品/批次; 真实gross S含再交付及EO对外返还; 真实状态/湿质量及来源; 匹配制造P_Q/内部交接; 互斥组件或组装皮重; 完整实物存量; 唯一真实供方; 来源W及收集总量 | 在真实原cohort h内独立称量追踪逐实物gross方向，不另采购、不作存量修正或经济缩份。保持制品/组件及来源W/收集总量核对。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_service_pack_sewing_thread | services | 真实S/EO实物腿：sewing_thread | 原始前景记录 | 原Q_c和h; 唯一制品/批次; 真实gross S含再交付及EO对外返还; 真实状态/湿质量及来源; 匹配制造P_Q/内部交接; 互斥组件或组装皮重; 完整实物存量; 唯一真实供方; 来源W及收集总量 | 在真实原cohort h内独立称量追踪逐实物gross方向，不另采购、不作存量修正或经济缩份。保持制品/组件及来源W/收集总量核对。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |
| cp_package_repair | services | 实际独立维修材料和水方向；普通包装储存/搬运吸湿与释湿 | 原始前景记录 | 原Q_c/h; 维修保管/许可/事件; 真实另供木料/水及拆除旧料; gross干湿质量; 环境普通H2O; 保留水; 分立废水/蒸气; 真实出口和供方; 同侧重叠; 既有总表/收集总量及非叠加子用量；普通储存/搬运观察区间；无论授权或成功与否的实际作业；制造商/规范许可及作业后检测；验收/失败/处置；实际新旧材料/水及保管归属；已执行服务原 Q_c/h | 独立测真实条件维修量/相态/来源；已在同侧另一实际供应或收集总量中时只留来源/用途子账，不加第二交换/provider。留库新增物同时留流入及完整湿存量。不假维修或吸湿。 普通储存/搬运吸湿与释湿无需虚构维修事件。对已声明制造/服务台账内所有实际作业，无论已授权、未授权、失败或被拒收，均记录真实材料/水/能源/排放、废物、保管归属及应归负荷。制造商/规范许可和作业后检测决定作业授权及产品继续合格资格，不得抹除未获批准或失败作业的真实流或负荷。保留原批次 Q_c/h、真实验收/处置及新旧材料/水；不假定恢复、不创建新首放、不增加供应方或信用。 | kg | 逐批/表计时段及存量边界 | 完整声明批群含失败/零产出时段; 服务用原批群观察时限 | 实际中国工厂与明确供方/接收方接口 | 每 1 kg 参考流 | 校准; 可追溯原始原件; 相态/物种检测; 所有权及存量核对 |

### 计算规则

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| raw_units | all inventory rows | 先将每个原始读数转换为本行广延单位，再作分配：积分读数只求和一次；真实流率在实际时段内积分一次。电力kWh * 3.6换为MJ。气液质量=实测积分体积*对应记录状态的独立适用密度，并明确标准/实际体积校正。气体/油不能套水密度，积分体积不再乘时间，不借次级属性作密度。质量、能量和体积留子账，不能跨单位相加。 | raw_readings; actual_state; independent_density; meter_intervals | converted_raw | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| manufacture_vector | all inventory rows | 逐交换i：A_i = B_open_i + C_i + T_in_i - B_close_i - T_out_i。各项为相同单位的继承交换向量，已完成正当的专属归属/细分及逐交换分配；C_i保留当期全部真实生产/失败/待机/清理/返工与相关处理负荷。B_close_i仅含原料、WIP及未分配非WIP存量，绝不含已放行FG。T_out_i须有真实不同接收批群/功能及一次移交决定，不能是普通废物/出售扣减。Gross实测物理量保持未分配，并记录期初期末批次和每项移交。 C_i须采用这些相同存量修正前的当期毛采购/负荷入池基准。来源若已报存量调整后的净耗用，应以独立接收、存量和移交证据重建相容毛入池量，并明确保留已含修正；不得对该净数量再次作相同存量修正。 对仅作保管流转毛实物披露的卡，包括包装/FG/资产移动及真实热载体供应/返还或验收合格的工艺冷凝液外送，其实物视图覆盖上述负荷库存归属：A_i为该行原生单位下独立实测完整毛腿V_i，不是B_open+C+T_in-B_close-T_out、继承负荷、净消耗或经济份额。真实另列供应/处理/服务负荷向量仍按实际所有者归属一次，不因实物视图另计供方或产生信用。 | B_open_i; C_i; T_in_i; B_close_i; T_out_i | A_i | `jrc-ilcd-2010` |
| service_vector | services | 原已放行批群c及观察时限h的A_service_i_c_h，包含归属该批群的真实增量仓储/搬运/发运/换袋及一切实际发生的放行后返工/处理负荷，无论获准、未批准、未经授权、失败或被拒收，原制造向量另保留。基准用原首次放行Q_c，不是当期发运或重复验收。剩余服务存量与真实批群间移交以继承向量处理一次。未观测服务不宣称未来服务结果；未解服务记录明确披露。 对任何真实发生的放行后换袋、再干燥或再煅烧，保留适用制造商/规格许可、持续路线/牌号适用性、独立实测新增/移除材料和游离/结合水相、规定的作业后检测，以及验收回存或废弃处置。保留原批群和全部实际服务负荷；储存指导或施工阶段干燥不是恢复失败粉体的许可。 已执行服务即使FG留在期末也归原Q_c/h；仅真正未耗用且未归属的服务物料库存结转。追踪维修/改袋保管、真实负责供方、新增及拆除料水、继续适用的粉料等级和原生相态、作业后试验及验收/拒收/处置。不假设受潮、凝结或已水化石膏能恢复为同供货干半水粉。 | original_cohort; Q_c; h; actual_service_records; service_stock_vectors | A_service_i_c_h | `jrc-ilcd-2010` |
| normalize_once | all inventory rows | u_i = A_i / Q; u_i为每1 kg参考流的交换数量。单列服务结果在同一次运算中用A_service_i_c_h与Q_c替换A_i及Q。Q须为正；Q = 0时保留全部原始负荷，不报单位结果。本规则是唯一按产品分母相除的操作。卡片复用u_i，采集汇总标签仅指向同一结果，不执行第二次除法；first_release_plaster恰为1千克净粉。 保管流转实物视图仍用本同一操作，A_i=V_i；真实原cohort服务用A_service_i_c_h=V_i_c_h和原Q_c。不得对已测毛腿再作库存修正或经济缩份、加回继承制造负荷或二次相除。热载体毛kg/状态/焓及真实热MJ是约定同一整份供方供应/服务的不同维度；真实载体/工艺冷凝液返还本身不新增水热采购或信用。内循环及匹配制品/组件内部交接抵消。 | A_i; Q; A_service_i_c_h; Q_c; cp_release | u_i | `jrc-ilcd-2010` |
| physical_gates | manufacture; services; combined | 制造湿态总实物质量：期初原料/WIP/未放行存量/包装/资产/在装液+真实外部流入+送入实际返工的FG物料，无论获准、未批准、未经授权、失败或被拒收=对应未放行及在装期末存量+唯一首次放行净粉Q+随首次放行转入FG的真实包材P_Q+回FG的原批群返工物料及其真实包装+全部其他外部固/液/气出口。每件湿态制品/液体即使留在期末仍计真实流入；物料/物种子账分别保留，资产服务份额不替代实物质量。FG粉料物料另账（包装遵循自己的完整账）：期初FG+Q+客户实物退回R+返工回流F_back+X_in=期末FG+gross发运G+返工领出F_to+FG废物+消耗样品+X_out。X仅含未在其他项计入的实测物料/水。退回量不假设等于原发运量。合并门抵消Q、P_Q及对应F_to/F_back和关联包装内部转移，不抵消外部退回、真实加水或损失。以来源相态/元素分析及独立气液观测核对；不一致是未闭合，不得编值。 X_in/X_out仅对本同一桥中其他同侧流入/流出FLOW项已含的同一实测料水去重，不针对存量、对向流或仅因已有原子卡。留库新增料水同时保留真实流入和完整期末湿存量。整份湿P/I已含内置物质和水只计一次。装配采用互斥组件基准或核对后的整制品基准：整只采购袋已含供方内置liner/缝线/胶/印刷，只有实际另供的现场新增物才另列组件。空组装袋皮重等于实测整采购袋贡献加真实另加liner/缝线/其他料及保留水减真实拆除/损失，排除粉料内容物。组件模式的存量及S/EO/W逐唯一贡献只计一次，不能paper_sack使用整组装皮重又叠另供liner/缝线。整制品模式用配对实测内部交接ID将组件转入该制品，同门的存量/发运组件数由核对后的整制品数替代，并抵消匹配内部转移。内含化学/组件化验仅备查子账，不是新增交换。若只有一个真实混合PE收集出口，pe_waste是唯一真实Waste交换：liner与包膜的独立实测来源W量仅为互斥原始子账/各池支出，其和等于匹配总出口，其他真实来源另识别。同门使用总数或其互斥分解，不能同时叠加；不虚构第二出口或重复处理/provider。真实另有分出口则在完成前另加具体卡。 | opening_stocks; closing_stocks; Q; R; G; F_to; F_back; P_Q; X_in; X_out; phase_assays; species_measurements | gross_gate_balances | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| phase_water_check | gypsum_feed; hot_stucco; first_release_plaster; water_vapour; condensate_export | 按实际硫酸钙各相、杂质及游离水分解实测固体质量。仅在相量独立验证且分子量适用时核算结合水变化，允许真实残留二水/无水相及冷却时实测吸水；再与独立测得气相/冷凝液/留存游离水以及燃料来源水和大气水对照。一个残差不能同时求相转化及蒸发水。不能默认全部水变蒸汽、固定相比例或来源案例收率。 | independent_phase_amounts; free_moisture; fuel_water; ambient_water; vapour; condensate | water_phase_check | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| asset_service | maintenance | 资产/部件/液体真实接收、在装存量、备件、磨耗、退回及处置按原生单位并另保留实测湿质量。仅资本制造负荷按有依据服务记录及逐交换因果，将实测服务能力/使用量归给真实批群，记录所得份额及实测分母。维护耗材与更换件作为分别供给的整件及真实当期负荷，未使用存量保留继承向量；不能按每千克投入新整机，也不能因期末仍在装而删除新实物流入。 | asset_register; wet_mass_measurements; actual_service_logs; unused_stock_vectors | asset_service_share | `grenzebach-hammer-mill`; `jrc-ilcd-2010` |

### 数据质量要求

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | reference; all inventory | 保留来源、相态、形态、供方、原生限定、限定信息、单位链及真实方向/介质。宽泛相容制成品族不证明品牌或供方等同。 | 分析与规格; 精确身份支撑; 供方记录 |
| dq_measurement | each raw field | 保留转换/分配/归一化前原始记录、校准、检出限、不确定度、采样时点及干湿/标准状态基准。不编数值配方、相比例、单件质量或寿命。 | 表计与衡器校准; 实验方法; 时间戳 |
| dq_completeness | all processes | 保留失败和零产出时段、启停、待机/清理、实际逸散泄漏、治理、样品、返工和存量；真实漏项逐行增加，未知不等于零或不存在。处理、上游及未来服务覆盖分别披露。 | 全期日志; 差异台账; 存量及服务账 |
| dq_sources | all source-dependent claims | EPA为历史路线/治理上下文，不是当前中国工厂排放数据。Grenzebach描述技术选项，不是本厂配方。Knauf是德国袋装胶凝料质量示例，不是所选中国SKU。BVG为德国行业且参考为未包装产品，仅采用定性相态/产品区分，不转用德国清单/结果、包装排除、D模块抵扣、寿命或施工耗量。ILCD仅用于有理由的归因分配问题。 | 来源范围及反例; 真实前景代表性 |
| dq_translation | both renderings | 保留规则ID顺序、原子行ID、UUID正式中文名、参考门、全部限定信息、公式、来源列表及实际单位。aligned不代表独立科学或翻译复核。 | 双语全字段核对 |

## 9. 校验规则

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| identity_gate | first_release_plaster; all bound rows | 核对半水粉料身份，不能替为二水原矿、无水胶凝料、板材或已固化浆体。完整核对原生Product参考流、每个采用UUID限定及参考属性/单位组链；宽族许可不能覆盖硬相态/CAS/路线/形态/介质/type冲突。确认中国厂内参考状态和正式中文名。普通未解辅助流仍具体命名披露；核心参考身份未解则阻止方法可用。 | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| denominator_gate | all inventory rows | Q须为唯一且独立实测的首次放行粉料净量，与first_release_plaster、cp_release及双语基准一致。检查存量/向量，不能从制造中扣期末FG、不能把Q与期末FG相加作产出、不能将退回/重验当产量，归一化一次并保留零产出负荷。Q为零保留原始负荷，不出单位结果。新的净交付数据集须另有记录支持的分母及完整原交付逆转，本方法未验证它。 | `jrc-ilcd-2010` |
| balance_gate | manufacture; FG; combined | 利用独立测量及不确定度核对三个物理门、各包装制品、资产、在装液、气体物种、水相及相关元素。不能用一个残差闭合两个未知，也不能用次级系数强推密度/相态/冷凝水。已知与未知、不存在与实测零、已检与未检分别保留。积分气液体积不再乘时间，真实流率仅积分一次。返工品验收前核对许可、处理后检测及处置。 | `epa-gypsum-1993`; `grenzebach-gypsum-solutions`; `grenzebach-hammer-mill` |
| coverage_gate | foreground package | 每张适用卡须有真实分子单位、时期/批次对应、继承向量、供方/去向、数据质量及来源适用性。真实遗漏交换均新增原子行；not_applicable须有不存在的证据。未知量保持未知，不编配方、收率、相比例、排放因子、价格或寿命。机械投影/计量检查不构成科学/翻译批准，也不证明未来工厂清单完整。 | `jrc-ilcd-2010` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 具有完整路线和首次放行基准的声明中国天然石膏半水建筑胶凝料供应 |
| allowed_use | 仅限实测未加水产品牌号及门; 原批群放行后服务增量另披露 |
| excluded_use | 原二水石膏、脱硫等同、α/无水替代、已凝固砂浆/板材/制品性能、仅包装制造、未测净交付结果、通用配方/因子或假定寿命 |
| required_metadata | 场址和报告期; 天然开采石膏来源及交付中国工厂边界; 天然气热气发生器与锤磨干法直接煅烧路线; 未加水粉末状态; 半水相为主的实测相态分析并含实际AIII/AII及残留二水相; 游离水与结晶水分列; 杂质与实际产品牌号; 细度及声明的凝结/强度试验; 本范围无工厂另加外加剂; 真实袋型及净装量; 唯一首次质量放行及批次追溯; Q排除包装及全部重复放行; 原料/WIP继承向量和已放行FG存量历史; 放行后服务批群及观察时限; 真实公用工程与每种水相; 排放物种和接受子介质; 实际供方/上游负荷所有权; 资产及包材实物存量平衡; 实物披露与真实负荷/provider清单分界; 组件/整制品及PE来源W/单出口口径; 实际成对交接及总表/收集ID; 来源用途总量不得与其子项叠加 |
| required_quality_disclosure | 来源范围、供方缺口、原生限定、未解辅助身份、存量/负荷所有权、真实相态/水/元素闭合、不确定度和未观测服务范围; 机械检查不代表科学或翻译批准 |
| update_trigger | 原料来源、相态、外加剂、路线、燃料、公用工程接口、牌号、包装、门、存量/服务模型、供方、治理或证据适用性变化 |

## 11. 数据源

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| epa-gypsum-1993 | official_guidance | US EPA, AP-42 §11.16 Gypsum Manufacturing, July 1993 (reformatted January 1995), https://www.epa.gov/sites/default/files/2020-10/documents/c11s16.pdf | 完整9页primary PDF；§11.16.1、图11.16-1、§11.16.2及相邻治理表脚注用于区分原矿、熟料、袋装熟石膏和板材及实际治理/气体来源。不采用数量因子、收率或温度。 |
| grenzebach-gypsum-solutions | literature | Grenzebach, Gypsum Solutions, edition unspecified, https://www.grenzebach.com/fileadmin/Grenzebach_Group/Gips/Grenzebach_Gypsum_Solutions_EN.pdf | 完整primary brochure；第3–6页区分袋装熟石膏、干燥/煅烧选项及湿法高压釜α路线；α流程蒸汽/冷凝液/药剂图为反例，不是本干法清单。 |
| grenzebach-hammer-mill | literature | Grenzebach, Stucco Production with Hammer Mill, edition unspecified, https://www.grenzebach.com/fileadmin/Grenzebach_Group/Gips/Gipsputz_Kalzinierung/Grenzebach_Data_Sheet_Stucco_Production_with_Hammer_Mill_en.pdf | 完整两页primary原件及图；天然石膏可用性、同步粉磨/干燥/煅烧、分级/粗粒返回、过滤、天然气热气发生器、间接冷却、真实水蒸气接触及轴承/冷却/磨耗。不采用产能、循环比例或默认工厂配方。 |
| knauf-stuckgips-2023 | literature | Knauf, P155.de Stuckgips – Schnell abbindender Baugips, March 2023, https://knauf.com/api/download-center/v1/assets/cc62c8ac-8c8e-4191-84c2-db8d7ec74567?country=de&download=true | 通过web工具取得完整两页primary PDF原生文本；袋装供应及工厂检测/控制仅作产品状态与质量示例。不声称本地publisher PDF或OCR；不把德国SKU性能、凝结时间、袋重或保管期强加给中国代表产品。 |
| bvg-stuckgips-2022 | dataset | Bundesverband der Gipsindustrie e.V./IBU, Stuckgips EPD-BVG-20210318-IBE1-DE, 2022-04-04, §§2.1–2.9 and 3, https://knauf.com/api/download-center/v1/assets/c6496b24-b984-475d-8a4c-ffc46be9e686?country=de&download=true | 完整12页PDF工具原生文本，含相邻用途、水合相、粉料/袋装/散装、可选外加剂及德国EPD未包装边界。仅作定性产品区分，不采用数值清单、相比例、施工水、寿命、法规结论或D模块结果。 |
| jrc-ilcd-2010 | official_guidance | European Commission JRC, ILCD Handbook: General guide for Life Cycle Assessment—Detailed guidance, first edition March 2010, §§7.9.2–7.9.3, printed pp.255–272, https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf | 有理由的归因多功能性问题：专属归属、实体/虚拟细分、逐交换决定性物理因果，以及仅剩余共同过程按真实出口状态同期市场价值。不是工业过程或数量证据。 |
