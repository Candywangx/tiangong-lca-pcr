---
pcr_id: pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 完整原厂箱装有线旋刀家用割草机套件专业实体店零售

## 1. 范围与适用性

本候选方法覆盖含机体/刀片/线缆控制/把手/集草箱/紧固和说明的全新完整原箱非自走市电有线旋刀家用割草机套件，实体专门柜台最终消费者零售，适用受支持的scope及class_scope规则。品牌/型号/系列、割幅、电机额定值、电压插头、实际原装箱单和地区说明/BOM版本为g字段，不设Bosch/Rotak32R/3600H85B/230V/1200W/32cm/2014手册门槛。完整需顾客装配的套件为一原件服务，不是部件数或裸电机；匹配实际供应交付清单/铭牌/原标签，图示不证明完整BOM库存性能。无门店组装通电调试改装修理割草、单件租赁二手或远程配送，保留原柜台POS电子凭证及全部服务失败逆向资源。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。范围仍为分类较窄子集；现场/来源及独立科学完成条件保持明确。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.distributive-trade-services-accommodation-food-and-beverage-serving-ser-18ff339a.retail-trade-services.specialized-store-retail-trade-services-of-agricultural-lawn-and-garden-machinery-and-e-8d7a57cf |
| classification_refs | CPC 3.0 62286; narrower |
| covered_products | 含机体/刀片/线缆控制/把手/集草箱/紧固和说明的全新完整原箱非自走市电有线旋刀家用割草机套件，实体专门柜台最终消费者零售；实际同质g及实体专门柜台路线，不设字面品牌/型号门槛 |
| excluded_products | 电池/汽油/自走/骑乘或其他切割结构；零件租赁二手/组装通电演示调试修理割草；网邮购批发卖家配送顾客出行 |
| representative_product | Rotak 32 R；F 016 L81 167（30.10.14）；实际230 V铭牌匹配配置；仅为证据案例，不是通用产品/数量/LCI或实际现场默认值 |
| production_route | 原厂箱装接收、门店储存、电子结账、柜台取货；不装配通电 |
| market_state | 全新完整原厂封闭箱装；实际供应商清单及标签为准 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| 参考对象 | 专业实体店向最终消费者交付完整匹配箱装套件的零售服务 |
| 数量要求 | 一个最终有效完整套件交付事件 |
| 性能要求 | 符合范围、边界及分母规则；不证明装配后运行或合规 |
| 使用寿命或周期 | 一个完整零售事件及其关联取消、退回和处置历史 |
| reference_flow_link | retail_service |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 市电有线旋刀割草机原厂箱装套件的专业实体店柜台零售 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 实际货号及国家配置; 铭牌及说明书修订版; 完整原厂装箱清单及封闭状态; 专业实体店柜台及最终消费者; pool_ID及完整原件历史; 供应商原生来源及阶段所有权; 全部计量和身份完成状态 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | retail_service | 物品数量 | Item(s) | 参考服务固定1为method_formula；全部其他卡采用独立原始分子/Q，仅一次归一化；Q=0须保留活动并标不完整。 |
| energy_units | electricity | 净热值, 低位热值 | MJ | kWh乘3.6仅为能量单位换算，不是排放因子；依cp_energy同仪器分段计量。 |
| native_units | all |  |  | 逐卡采用其明确流属性/单位：资产Item(s)、表面m2*h、干扫crew*h、卫生person*h、账户/线h、载货t*km、空驶km、废物及完整处理kg；不得互换为Item(s)或按标称7.0 kg换算。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 原供应商边界与门店接收逐原件关联的完整新原箱 |
| starting_condition_role | declared_foreground_start |
| product_classification_scope | 44121草坪割草机是441中的具体机器子类；本零售服务为62286较窄子集 |
| recursive_input_rule | 同类零售外包仅可用明确无重叠的原生服务来源；不得递归重复本服务 |
| upstream_dataset_requirement | 执行source_responsibility及native_services，独立原生B/D和完整V必须可用 |
| disclosure | 披露起点、S/F/T/O、阶段排除、来源不完整、现场/科学/身份待审状态 |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| scope | all | 准入专业实体店最终消费者柜台购买全新完整原箱非自走市电有线旋刀家用割草机套件。实际品牌型号、割幅/电机供电额定值、原交付BOM及地区依g变化，不设Rotak32R/230V/1200W/32cm或具名手册门槛。整套含实际机体刀片线缆控制把手集草箱紧固说明和完整包装，须供应原清单、铭牌序号批次及型号匹配说明核实，商品名图示不证明完整供货BOM；实际地区电气/插头须匹配，额定功率质量不是实测活动。顾客可售后自行装配，零售验收不批准组装运行性能。起于完整原箱收货，终至最终有效柜台验收及实际失败支持退回残余责任。排除其他动力切割架构、批发远程配送租赁二手零件及现场装配通电调试改装修理割草或顾客出行。 品牌/型号/编码/地区及标称尺寸、容量、质量或包装规格均为实际溯源/配置参数，但本物理类别明确固定的结构或参考组别除外。厂家案例不是排他准入。保留现有逐过程采集、分配、质检、退回/损失、来源阶段去重及完整服务与商品责任规则。 | bosch-rotak-manual |
| class_scope | all inventory rows | 可复用类别：含机体/刀片/线缆控制/把手/集草箱/紧固和说明的全新完整原箱非自走市电有线旋刀家用割草机套件，实体专门柜台最终消费者零售。品牌/型号/系列、割幅、电机额定值、电压插头、实际原装箱单和地区说明/BOM版本为g字段，不设Bosch/Rotak32R/3600H85B/230V/1200W/32cm/2014手册门槛。完整需顾客装配的套件为一原件服务，不是部件数或裸电机；匹配实际供应交付清单/铭牌/原标签，图示不证明完整BOM库存性能。无门店组装通电调试改装修理割草、单件租赁二手或远程配送，保留原柜台POS电子凭证及全部服务失败逆向资源。 采集前按制造商/制造场址/地区、实际型号/供货配置、结构及材料BOM、批次/序号、原包装/封签、说明书版本、电气或发动机铭牌、实际内含液体/附件状态、储存和验收要求固定同质配置g。实际整机与含包装毛质量分别实测；不得套用食品配方、物种、密度或保质期字段。每池仅一种g，按g/source_ID/version分开核算；比较不同池时仅汇总实归属分子并除合计正Q一次，披露服务构成，不平均机器/来源。每个准入厂家、型号或规格均须提供自身实际标签/放行、BOM、实测数量及原始来源/供应方/阶段版本；案例尺寸、质量、组成、密度及上游向量均非默认值。按g和来源版本分别保留自身商品/背景W/I、库存和S/F/T/O历史、废物状态、运输与共享支持驱动量，并在各层采用现有固定采集、分配及计算方法。只以实际归属总量除以对应最终有效服务Q一次并披露构成，不使用平均样品或重复归一化。类别证据未知则阻断适用性，数量/身份缺失保持明确未完成，不按零。商业案例不能证明实际当地批次、整叶覆盖或合规限值。 | un-retail-62286; un-mower-44121; bosch-rotak-manual |
| gates | p_retail | 起点为专业门店接收逐一标识的完整原箱，终点为有记录的柜台实物交付及最终消费者接受支付。纳入该服务的接收、储存、咨询、库存控制、结账、电子凭证、退回、拒收、隔离、损失和处置。排除网络或邮购、批发或为转售而采购、租赁、二手商品、仅售零件、门店装配、通电演示、调试、改装、修理、割草及门店边界外的顾客出行。同一原件以后向最终消费者进行符合全部原始状态与验收条件的零售仍可纳入，必须保留其历史。本路线不含零售商送货。 |  |
| denominator | retail_service | 固定包含全部实际分配工作与资源（含失败事件）的服务pool_ID及版本。Q为独立统计并关联取消及退货后仍最终有效的唯一实物交付集合，每事件交付一个完整匹配套件；不得采用营业额、支付授权总次数或入库箱数。分别记录未交付的拒收、实物退回、纯财务冲销、无实物流动的状态纠正、重复咨询和内部转移。单纯价格纠正不删除仍有效验收的销售；合同完全解除即使无实物移动也须删除，但实际资源及原保管历史仍保留。退回的交付从Q中删除；之后合格交付沿用同一original_ID且仅计一次。替换货是新原件，不得假定多一个参考单位。Q=0时保留实际活动并标为不完整、不可归一化。后续证据须沿全部下游替换原Q、分子、去向及版本，不得重开无历史的队列。 |  |
| source_responsibility | failed_kit | 区分当前保管与互斥原始责任状态：S为最终有效零售交付原件；F为零售商负责的报废或确认遗失原件；T为延续库存、退回或内部转移且保留原所有者；O为已证明由其他方负责。S的制造和首次入店运输属于另行声明的商品系统，本服务予以排除；F须仅一次恢复原供应商发货边界处制造W及实际首次入店运输I。T保留历史直至解决，不得当作零或F。逐F原件取得独立供应商原生来源分子B_W、同来源同边界完整套件原生范围D_W及完整向量V_W。按g/source_ID/version先汇总唯一F原件集合，B_W为该组独立匹配F原套件数，每组向量只恢复一次，不得逐F原件重复使用同组B_W；D_W为该来源全部完整原套件数，不是目标销售数，恢复W=(B_W/D_W)*V_W，再由cp_freight计入实际I。不得用Q替代D_W。原厂完整包装已含于W，不另设包装投入。财务抵扣和载体退回既不产生第二次制造，也不自动取得替代产品抵扣。 |  |
| actual_route | all | 本路线采用电子结账和网络服务、电照明及电驱热泵环境调节，须采集实际数据。不宣称已存在合格门店、合同或实测数量。仅接纳原箱封闭搬运、电子凭证且无零售商新增包装的路线；开箱或重新包装需另行审核路线。不得把燃烧、完整环境调节来源之外的制冷剂操作、动力搬运、其他运行资产类别或额外门店IT/安防系统默认为零：须核查完整期间、所有相关区域、房东、共享、临时、待机及闭店资源和合同。发现额外实际交换时，本有限配置须待单独建模并审核后才完整；缺少发票不证明不存在。 |  |
| native_services | p_support | 每张支持卡是一项预先完整定义的服务，不代表已取得供应商，也不是不透明的全支持向量。不可变阶段登记表须把每项实际原始活动、资产、维护/校准、公用工程、材料、运输及最终去向仅一次归给明确source_ID/stage_ID。各原生来源保留完整实际向量V_s，以及以同一单位覆盖全部受益者的独立原生分母D_s，按下列规定包含失败、闲置、中断和已消耗预留资源。采集实际目标原生范围B_s；数量=B_s/Q，向量=(B_s/D_s)*V_s/Q。来源为正但D_s缺失或非正时不完整。原生发票或费用不能单独测得D_s或V_s。所有来源更新须传播至原所有者及Q；纠正某阶段向量仅替换V_s中该阶段，D_s只有经独立范围纠正才改变。 |  |
| service_scopes | p_support | conditioning_service以实测区域m2*h提供电驱热泵运行，包含自身设备与安装、运行电力、实际制冷剂充注/回收/排放、维护、计量和末端去向，排除门店建筑及无关照明/POS。cleaning_service以从实际出动开始至撤回结束的crew*h计专用干式清扫班组运行，包含出行、闲置、中断、失败和部分工作以及自身工具、耗材、公用工程、维护和粉尘残余物最终处理，排除门店建筑制造。每来源固定班组身份及成员配置；时钟仅包含实际消耗预留，不含未来预订。已完成pass_m2仅作质量核对，不是数量或分母。sanitary_service以实际如厕人员使用person*h提供服务，包含水、纸/皂、电力、清洁、污水及固体物去向，排除建筑固定卫生设施；完整来源包含全部使用者及无人使用时的待机资源。network_service为实际预留门店连接h来源，含远程及本地线路设施与后台能源，排除单独自有门店路由器/POS。payment_service为实际收单账户h，含授权、拒付、结算、后台IT及来源资源，排除已分配本地终端/网络。合同及供应商来源须证明完全一致的范围与计量，否则不完整，不得用费用代理。 |  |
| waste_stages | p_waste | 将完整不可用割草机套件作为一个电器废物载体，不视为纯钢，也不重复计其所含物质。发运D kg、实物退回、接收方入场R kg及唯一原始预处理份额最终完全处理U kg为独立实测事件。废物输出为D/Q；完整处理为U/Q，可来自历史库存而出现D=0。跨年保留原所有者、池及Q。接收凭证本身不等于完成。退回须采集portion_ID、实际状态及独立称量kg，不得推定份额或重量不变。留存物预计期末量=open+generated+physical_returns+measured_same_portion_state_change-dispatched-confirmed_missing；实测期末量独立取得，residual=observed_close-predicted_close。正负残差均须解释，不得虚构排放或转移。不自动给予回收抵扣。 |  |
| treatment_sources | p_waste | 固定阶段ID：载体运输采用cp_freight；接收方在最终完成前的准备、等待、中断及部分执行采用专用lineh的treatment_partial；只有匹配唯一已完全处理原始份额的最终处理及后续末端去向采用treatment_complete，D_U为全部已完成U kg。各任务线从开始至停止须物理专属于一个原所有者，以t_end-t_start及误差/缺测覆盖确定实际h，排除未来预订。U=0时仍保留实际正的部分执行资源。V_partial仅含实际部分执行、准备及等待阶段；V_complete排除这些阶段及运输，包含最终完整阶段及其末端去向。原生阶段拆分、line_ID及全所有者时钟必须守恒至供应商完整来源；无法拆分的打包来源不完整。以后完成时仅一次新增完整阶段并保留此前部分执行历史；纠正须替换旧记录。 |  |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| p_retail | 柜台零售 | required | 每个实际服务池 | foreground | 每参考流 |
| p_support | 有界门店支持 | required | 实际使用的明确支持服务 | foreground | 每参考流 |
| p_freight | 责任运输 | required | F入店及实际废物运输 | foreground | 每参考流 |
| p_waste | 报废载体及接收处理 | required | 实际产生及实际历史处理 | foreground | 每参考流 |

### 过程：p_retail (`p_retail`)

#### 输入

##### 产品流

###### 零售商负责报废或遗失的完整原厂箱装非自走市电有线旋刀家用割草机套件 (`failed_kit`)

N_F为实际唯一F原件数，不是Q。按source_responsibility逐完整套件关联W来源及首次入店I恢复；遗失可不产生实物废物输出。

- 选定流：零售商负责报废或遗失的完整原厂箱装非自走市电有线旋刀家用割草机套件
- 流属性/单位：物品数量 / Item(s)
- 数量规则：N_F/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_goods`
- 来源：`bosch-rotak-manual`

###### 电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca` (`electricity`)

门店照明、POS、路由器、秤及待机等未被其他来源包含的实际交流电。仅一次扣除实测且证明已含支持服务的阶段；不得由割草机1200 W铭牌推算门店耗电。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 / MJ
- 数量规则：3.6*K_owner/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：

###### 完整专业零售建筑 (`building_asset`)

按asset_history逐实际实例记录独立完整来源及净地面m2*h暴露/寿命。sum_f_building为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整专业零售建筑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_building/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整零售储存货架 (`rack_asset`)

按asset_history逐实际实例记录独立完整来源及各层净支撑m2*h暴露/寿命。sum_f_rack为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整零售储存货架
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_rack/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整零售柜台 (`counter_asset`)

按asset_history逐实际实例记录独立完整来源及净工作台m2*h暴露/寿命。sum_f_counter为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整零售柜台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_counter/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整无动力箱件搬运手推车 (`trolley_asset`)

按asset_history逐实际实例记录独立完整来源及设备h暴露/寿命。sum_f_trolley为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整无动力箱件搬运手推车
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_trolley/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整触屏支付终端 (`pos_asset`)

按asset_history逐实际实例记录独立完整来源及设备h暴露/寿命。sum_f_pos为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整触屏支付终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_pos/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整门店网络路由器 (`router_asset`)

按asset_history逐实际实例记录独立完整来源及设备h暴露/寿命。sum_f_router为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整门店网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_router/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

###### 完整数字平台秤 (`scale_asset`)

按asset_history逐实际实例记录独立完整来源及设备h暴露/寿命。sum_f_scale为本卡各实例e_a/L_a之和，不得采用任意代表资产。

- 选定流：完整数字平台秤
- 流属性/单位：物品数量 / Item(s)
- 数量规则：sum_f_scale/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：

#### 输出

##### 产品流

###### 市电有线旋刀割草机原厂箱装套件的专业实体店柜台零售 (`retail_service`)

一次最终有效柜台交付一个匹配完整原厂套件；Q/Q定义本服务参考，不含S的商品制造。

- 选定流：市电有线旋刀割草机原厂箱装套件的专业实体店柜台零售
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_goods`
- 来源：`bosch-rotak-manual`

### 过程：p_support (`p_support`)

#### 输入

##### 产品流

###### 电驱热泵区域运行服务 (`conditioning_service`)

service_scopes及support_owner规则固定已含阶段、实际原生来源与全所有者分母；候选适用来源不代表已取得合同。

- 选定流：电驱热泵区域运行服务
- 流属性/单位：面积时间 / m2*h
- 数量规则：B_conditioning/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 专用干式地面清扫班组运行服务 (`cleaning_service`)

service_scopes及support_owner规则固定已含阶段、实际原生来源与全所有者分母；候选适用来源不代表已取得合同。

- 选定流：专用干式地面清扫班组运行服务
- 流属性/单位：班组时间 / crew*h
- 数量规则：B_cleaning/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 如厕设施使用运行服务 (`sanitary_service`)

service_scopes及support_owner规则固定已含阶段、实际原生来源与全所有者分母；候选适用来源不代表已取得合同。

- 选定流：如厕设施使用运行服务
- 流属性/单位：人员时间 / person*h
- 数量规则：B_sanitary/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 门店网络连接预留服务 (`network_service`)

service_scopes及support_owner规则固定已含阶段、实际原生来源与全所有者分母；候选适用来源不代表已取得合同。

- 选定流：门店网络连接预留服务
- 流属性/单位：时间 / h
- 数量规则：B_network/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

###### 收单账户运行服务 (`payment_service`)

service_scopes及support_owner规则固定已含阶段、实际原生来源与全所有者分母；候选适用来源不代表已取得合同。

- 选定流：收单账户运行服务
- 流属性/单位：时间 / h
- 数量规则：B_payment/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：

### 过程：p_freight (`p_freight`)

#### 输入

##### 产品流

###### 公路载货运输活动 (`loaded_freight`)

按freight规则计实际归属毛载荷吨公里，仅含载货阶段。

- 选定流：公路载货运输活动
- 流属性/单位：质量距离 / t*km
- 数量规则：T_loaded/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

###### 公路车辆空驶调位 (`empty_freight`)

实际空驶km，与载货运输和发动机静止运行分离。

- 选定流：公路车辆空驶调位
- 流属性/单位：距离 / km
- 数量规则：K_empty/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

###### 公路车辆发动机静止运行 (`idle_freight`)

实际发动机开启静止h，含等待，单独归源且仅一次。

- 选定流：公路车辆发动机静止运行
- 流属性/单位：时间 / h
- 数量规则：H_idle/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_freight`
- 来源：

### 过程：p_waste (`p_waste`)

#### 输入

##### 产品流

###### 不可用箱装电动割草机套件的已完成最终处理 (`treatment_complete`)

来自任意原始期间且已最终完全处理、匹配唯一原始预处理kg；仅含treatment_sources规定完整服务阶段。

- 选定流：不可用箱装电动割草机套件的已完成最终处理
- 流属性/单位：质量 / kg
- 数量规则：U_complete/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

###### 专用电器废物准备及部分处理线运行 (`treatment_partial`)

准备、等待、中断或部分执行实际消耗的专用线h；U=0时仍保留，排除全部完成阶段和运输阶段。

- 选定流：专用电器废物准备及部分处理线运行
- 流属性/单位：时间 / h
- 数量规则：H_partial/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

#### 输出

##### 废物流

###### 完整不可用箱装电动割草机套件 (`waste_kit`)

门店发运边界处完整电器废物载体，含实际在场原包装；不得用说明书标称重量替代。

- 选定流：完整不可用箱装电动割草机套件
- 流属性/单位：质量 / kg
- 数量规则：D_dispatch/Q
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_waste`
- 来源：

## 7. 分配与共产品处理

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| shared_driver | all | 优先直接物理细分。保留共享门店资源层采用固定全受益者预留驱动：建筑/照明/环境调节/清扫按实测分配净地面m2*h；货架按各层净支撑m2*h；柜台按净工作台支撑m2*h；手推车、POS、路由器及秤按实际设备预留h。包含占用、失败、空置、闲置、预留和闭店所有者，明确映射剩余容量。每区间在同一共同单位下所有者份额和为一；正来源若缺分母或存在未分配余额即不完整。不得重归一化已知份额或用收入。一般员工行政按原始班次实际person*h分配；全部实际工作、休息与支持预留须映射所有者并闭合完整时间轴；人工是驱动，不是工资排放因子。 |  |
| asset_history | building_asset; rack_asset; counter_asset; trolley_asset; pos_asset; router_asset; scale_asset | 对每个实际资产a关联不可变asset_ID、确切卡、配置/BOM、完整原生生命周期来源V_a、独立证据支持的预期总暴露寿命L_a及全所有者原始历史。建筑含结构、固定布线、照明、计量与卫生设施，排除另列的设施及环境调节设备。其他卡仅含各自完整命名对象。来源包含制造、安装、实际维修件、校准/参考仪器及其人工/能源/运输和末端去向，各阶段仅一次；运行电力仍列electricity，除非明确已含于其他来源。不接纳来自待售库存的运行资产；全部运行资产须独立购置。区间duration_h=(end-start)/3600。表面类暴露e_a=sum_i(duration_h_i*net_area_ai*share_ai)，设备类e_a=sum_i(duration_h_i*share_ai)。仅用一个外层对象时钟，不得在i内部重复。货架多边形须在每个shelf_level_ID内部求并集并扣孔，再相加不同层，XY重叠不影响跨层相加。L_a采用完全相同维度及层集合。f_a=e_a/L_a；各资产卡数量=sum_a f_a/Q Item(s)，向量=sum_a(f_a*V_a)/Q，不得用单个代表向量。跨全部所有者和期间须sum f_a<=1，预期L_a>=实际累计暴露。实际最终寿命或来源变更须替换完整历史，保留有符号纠正和原Q。末端责任在同一生命周期分配中仅一次承担，不得再次乘制造比例或全推给退役所有者。 |  |
| support_owner | p_support | 环境调节原生D_s=sum全部区域净m2*duration_h，目标B_s按原始地面预留取得。清扫原生D_s=sum全部原任务独立计时的实际消耗crew*h，含出动/出行/等待/中断/失败/部分阶段。目标B_s按直接专用任务时钟取得，确实共享的任务仅一次按全部原受益者实际预留净地面m2*h分配。即使已完成pass_m2=0也保留实际消耗阶段，不得再乘完成面积。卫生原生D_s=sum全部设施实际使用者占用h；目标B_s须匹配实际accessor_ID：员工关联原shift_ID/person_ID并按完整班次时间轴分配，访客/顾客关联其自身实际服务池，不能借用员工班次。网络与支付原生D_s=sum全部连接/账户的实际预留h，含中断和无交易区间；目标B_s先按实际门店账户小时，再按闭合的POS/路由器预留所有者图分配。纯未来预订不是已消耗容量。这些来源阶段已含的专用公用工程/资产部分须从本地electricity/assets排除；其他所有共享层仍须分配。 |  |
| freight | p_freight | 仅对F原件实际首次入店运输及零售商负责的废物运输，分别采用独立实测载货t*km、空驶调位km及发动机开启静止h原生阶段。固定采用空间限制分配：逐载货段测全部托运货的实际占用包络体积m3，含不可分预留空位；以目标预留m3除全部预留m3，再仅一次作用于完整载货来源及实际毛载荷t*km。皮重/包装跟随原载体所有者，不另乘假定质量比例。空驶km及静止h按全部原路线请求从接受至最终路线释放（含取消/失败预留）的预留envelope_m3*request_duration_h分配；优先直接专用细分。全部路段里程及原路线时钟闭合，不得忽略未用容量。完整原生向量V_loaded/V_empty/V_idle及独立D_loaded t*km/D_empty km/D_idle h须为互斥燃料/车辆/维护/末端阶段份额，不得另加打包运输。S/T/O首次入店运输只有责任证据充分才在此排除；废物实际运输按当前保管责任，即使与原W责任不同亦须独立处理。 |  |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_goods | p_retail | failed_kit; retail_service | primary_records | original_ID; g; manufacturer; manufacturing_site; model; lot_serial; original_supply_BOM_hash; electrical_nameplate; instruction_revision; packed_gross_kg; machine_net_kg; Q; original_F_set; article_ID; label_photo; country; manual_revision; packing_list_ID; seal_state; original_owner; pool_ID; version; event_ID; event_time; event_type; physical_gate; accepted; payment_link; return_link; S_F_T_O; N_F; handover_ID; B_W; D_W; V_W; source_ID | 库存责任人在接收/柜台/隔离逐原件记录全部实物、状态及财务事件。将原件身份、购买者最终消费目的、完整装箱声明及最终交付集合与支付台账分别对账；供应商提供独立原生套件来源B_W/D_W/V_W。 Q=count唯一最终有效handover_ID；N_F=count唯一实际F original_ID；原始状态及来源历史守恒。 | Item(s) | 逐事件；期末及后续每次纠正 | 从原接收起全部分配工作，含后续退回 | 确切门店及原供应商边界 | 每参考流 | 原始记录、标签/合同、校准、不确定度、全所有者对账及历史纠正 |
| cp_energy | p_retail | electricity | primary_records | meter_ID; segment_ID; start_time; end_time; start_kWh; end_kWh; signed_correction_kWh; reset_endpoint; replacement_endpoint; included_submeter_ID; contained_stage_ID; owner_driver; K_owner | 能源责任人采集各边界及实际复位/更换端点处的同仪器无复位分段。K_raw=sum(end_kWh-start_kWh+signed_correction_kWh)，不得跨表相减或另加复位纠正。仅一次扣除证明包含于母表的分表阶段，不扣独立互斥电表；其余确切来源按原驱动台账分配。 分别保留K_raw、已含排除及全所有者归属K_owner；electricity=3.6*K_owner/Q且仅归一化一次。 | kWh | 逐区间边界及复位/更换 | 完整期间含闭店 | 全部实际门店供电及支持分表边界 | 每参考流 | 原始记录、标签/合同、校准、不确定度、全所有者对账及历史纠正 |
| cp_assets | p_retail | building_asset; rack_asset; counter_asset; trolley_asset; pos_asset; router_asset; scale_asset | primary_records | ledger_ID; record_ID; asset_ID; row_id; BOM_ID; source_ID; stage_ID; V_a; L_a; life_evidence; interval_ID; start; end; duration_h; shelf_level_ID; net_area; share; owner_ID; cumulative_e; prior_Q; version | 资产责任人与测绘人员保留逐实际对象配置、独立完整来源及全寿命证据。用已校准测绘仪器测多边形，逐货架层求并集并扣孔。记录逐实际预留区间和原所有者；校准/参考/测绘/时钟资源须连同原生来源和所有者保留于确切已含资产阶段。 严格执行asset_history：sum_f_row=sum逐实际实例e_a/L_a；向量=sum f_a*V_a。各视图读取逐原区间同一不可变ledger_ID/record_ID。 | m2*h; h; Item(s) | 逐购置/维修/校准及区间边界 | 跨全部所有者和期间的完整寿命 | 逐实际建筑/对象及原供应商 | 每参考流 | 原始记录、标签/合同、校准、不确定度、全所有者对账及历史纠正 |
| cp_support | p_support | conditioning_service; cleaning_service; sanitary_service; network_service; payment_service | primary_records | service_ID; source_ID; stage_ID; contract_scope; V_s; D_s; B_s; native_unit; all_owner_ID; zone_ID; net_m2; start; end; pass_ID; completed_pass_m2; accessor_ID; person_ID; shift_ID; account_ID; reservation_h; crew_ID; crew_configuration; mobilisation_start; demobilisation_end; consumed_crew_h; incomplete_attempt; contained_meter_ID; native_record_ID | 各命名供应商按service_scopes测完整原生活动与V_s；操作者按实际区域预留、专用清扫出动/班组时钟及清扫面积质量核对、实际如厕使用时钟及门店/账户预留时钟采集目标B_s。按support_owner独立采集全部受益者原生范围D_s，不能假定为B_s或Q。员工卫生关联实际使用者及原班次，访客采用其自身池。不要求摄像或医疗个人细节，假名ID即可。 B_s/Q为卡数量；环境向量=(B_s/D_s)*V_s/Q。阶段登记表仅一次排除确切证明已含的本地电力/资产。原生来源保留部分/闲置/失败资源，D_s=0报告为不可归一化。 | m2*h; crew*h; person*h; h | 逐原始服务/区间/清扫/使用事件；各来源期末对账 | 完整供应商来源期间及目标原历史 | 命名供应商阶段及实际门店账户/区域 | 每参考流 | 原始记录、标签/合同、校准、不确定度、全所有者对账及历史纠正 |
| cp_freight | p_freight | loaded_freight; empty_freight; idle_freight | primary_records | consignment_ID; original_ID; carrier_owner; request_ID; source_ID; stage_ID; segment_ID; loaded_km; gross_load_t; envelope_m3; reserved_m3; request_start; request_end; empty_km; engine_start; engine_end; D_loaded; D_empty; D_idle; V_loaded; V_empty; V_idle; owner_ID; original_Q | 承运人记录实际路段、已校准毛重/皮重、全部请求包络几何、里程表/GPS距离及发动机开启静止时钟。分别匹配F入店原件责任与实际废物载体保管责任。保留原请求预留时钟、取消、闲置/空驶阶段及完整全所有者图。 T_loaded=sum目标空间份额*gross_load_t*loaded_km；K_empty/H_idle=sum实际原生活动*原请求m3*h份额。V_target=sum B_stage/D_stage*V_stage；仅除Q一次。 | t*km; km; h | 逐路段/请求变更及停车 | 完整实际路线含失败路程 | 原供应商至门店接收；门店至废物接收方及实物退回 | 每参考流 | 原始记录、标签/合同、校准、不确定度、全所有者对账及历史纠正 |
| cp_waste | p_waste | waste_kit; treatment_complete; treatment_partial | primary_records | carrier_ID; original_ID; portion_ID; source_ID; stage_ID; event_ID; event_time; original_pool; original_Q; state; gross_kg; tare_kg; signed_correction_kg; D_dispatch; physical_returns; R_intake; U_complete; open; generated; measured_same_portion_state_change; dispatched; confirmed_missing; observed_close; line_ID; t_start; t_end; H_partial; D_U; D_partial_h; V_complete; V_partial; all_owner_ID; version | 门店责任人称量实际总移动；接收方独立称量入场/退回子集及原始预处理份额。接收方提供最终完成证明及实际准备/等待/部分工作的已校准专用线时钟，并按treatment_sources保留完整误差/缺测覆盖与阶段分离。发运、入场、完成及生产线各记录保留各自出处并关联载体/份额ID；仅同一实物事件的视图采用同一不可变record_ID。 D_dispatch=sum实际发运kg；U_complete=sum唯一已完全处理原始份额kg；H_partial=sum专用(t_end-t_start)/3600。V_treatment=(U_complete/D_U)*V_complete+(H_partial/D_partial_h)*V_partial；各项仅按原Q归一化一次，不采用本期发运Q。 | kg; h | 逐移动/份额完成/生产线边界及独立库存期末测量 | 原载体产生至实际最终去向，跨期间 | 门店、运输交接及实际接收方处理线边界 | 每参考流 | 原始记录、标签/合同、校准、不确定度、全所有者对账及历史纠正 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| q | retail_service | 逐唯一最终有效handover_ID计数；reference=Q/Q=1 | handover_ID; event_type; accepted; return_link; physical_gate | Q; reference |  |
| failed | failed_kit | N_F为唯一F original_ID数；数量=N_F/Q；W_total=sum (B_W/D_W)*V_W；由cp_freight仅一次加入I | original_ID; S_F_T_O; B_W; D_W; V_W; Q | N_F/Q; W_total/Q |  |
| ac | electricity | K_raw=sum(end_kWh-start_kWh+signed_correction_kWh)；K_owner为分配后的未含K_raw；数量=3.6*K_owner/Q | start_kWh; end_kWh; signed_correction_kWh; contained_stage_ID; owner_driver; Q | MJ 每参考流 |  |
| asset | building_asset; rack_asset; counter_asset; trolley_asset; pos_asset; router_asset; scale_asset | duration_h=(end-start)/3600；表面e_a=sum duration_h_i*net_area_ai*share_ai，设备e_a=sum duration_h_i*share_ai；f_a=e_a/L_a；sum_f_row=sum实际实例f_a；数量=sum_f_row/Q；向量=sum f_a*V_a/Q | start; end; net_area; share; L_a; V_a; asset_ID; Q | Item(s)及生命周期向量 每参考流 |  |
| support | conditioning_service; cleaning_service; sanitary_service; network_service; payment_service | 数量=B_s/Q；向量=(B_s/D_s)*V_s/Q；采用service_scopes和support_owner固定计量 | B_s; D_s; V_s; native_unit; Q | 原生服务单位及向量 每参考流 |  |
| freight_calc | loaded_freight; empty_freight; idle_freight | 实际阶段采用freight空间/请求规则；数量=T_loaded/Q、K_empty/Q、H_idle/Q；向量=sum B_stage/D_stage*V_stage/Q | gross_load_t; loaded_km; reserved_m3; request_start; request_end; empty_km; engine_start; engine_end; D_loaded; D_empty; D_idle; V_loaded; V_empty; V_idle; Q | t*km; km; h及向量 每参考流 |  |
| waste_calc | waste_kit; treatment_complete; treatment_partial | 废物数量=D_dispatch/Q；完成服务=U_complete/Q；部分执行=H_partial/Q；处理向量=(U_complete/D_U)*V_complete/Q+(H_partial/D_partial_h)*V_partial/Q；predicted_close=open+generated+physical_returns+measured_same_portion_state_change-dispatched-confirmed_missing；residual=observed_close-predicted_close | D_dispatch; U_complete; H_partial; D_U; D_partial_h; V_complete; V_partial; original_Q; open; generated; physical_returns; measured_same_portion_state_change; dispatched; confirmed_missing; observed_close | kg; h及独立残差 |  |
| support_aliases | conditioning_service; cleaning_service; sanitary_service; network_service; payment_service | 逐不可变service_ID/source_ID/owner_ID：B_conditioning为conditioning_service的B_s；B_cleaning为cleaning_service的B_s；B_sanitary为sanitary_service的B_s；B_network为network_service的B_s；B_payment为payment_service的B_s。这些别名读取同一实际B_s记录，不是新增活动。逐D_s/V_s关联同一原生来源、期间及单位。 | service_ID; source_ID; all_owner_ID; B_s; D_s; V_s | B_conditioning; B_cleaning; B_sanitary; B_network; B_payment |  |

### 数据质量要求

| requirement_id | 适用对象 | 质量要求 | 证据 |
| --- | --- | --- | --- |
| complete_fields | all | 全部原始字段、原生分母、完整来源、去重、仪器状态、责任及历史须可重算；未知不得为零。 | 逐协议原件及独立对账 |
| candidate_limits | all | 现场合格性、供应商来源、流绑定及科学审核仍待完成；本方法不报告任何实际门店数值或批准。 | 逐卡完成记录及公开限制 |
| identity_failed_kit | failed_kit | 完成条件：独立确认零售商负责报废或遗失的完整原厂箱装非自走市电有线旋刀家用割草机套件的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_goods及数量规则N_F/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_building_asset | building_asset | 完成条件：独立确认完整专业零售建筑的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_building/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_rack_asset | rack_asset | 完成条件：独立确认完整零售储存货架的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_rack/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_counter_asset | counter_asset | 完成条件：独立确认完整零售柜台的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_counter/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_trolley_asset | trolley_asset | 完成条件：独立确认完整无动力箱件搬运手推车的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_trolley/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_pos_asset | pos_asset | 完成条件：独立确认完整触屏支付终端的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_pos/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_router_asset | router_asset | 完成条件：独立确认完整门店网络路由器的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_router/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_scale_asset | scale_asset | 完成条件：独立确认完整数字平台秤的确切对象/状态、输入/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_assets及数量规则sum_f_scale/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_retail_service | retail_service | 完成条件：独立确认市电有线旋刀割草机原厂箱装套件的专业实体店柜台零售的确切对象/状态、输出/产品流、物品数量/Item(s)及官方双语名称；实核其原生来源、协议cp_goods及数量规则1 Item(s)。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_conditioning_service | conditioning_service | 完成条件：独立确认电驱热泵区域运行服务的确切对象/状态、输入/产品流、面积时间/m2*h及官方双语名称；实核其原生来源、协议cp_support及数量规则B_conditioning/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_cleaning_service | cleaning_service | 完成条件：独立确认专用干式地面清扫班组运行服务的确切对象/状态、输入/产品流、班组时间/crew*h及官方双语名称；实核其原生来源、协议cp_support及数量规则B_cleaning/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_sanitary_service | sanitary_service | 完成条件：独立确认如厕设施使用运行服务的确切对象/状态、输入/产品流、人员时间/person*h及官方双语名称；实核其原生来源、协议cp_support及数量规则B_sanitary/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_network_service | network_service | 完成条件：独立确认门店网络连接预留服务的确切对象/状态、输入/产品流、时间/h及官方双语名称；实核其原生来源、协议cp_support及数量规则B_network/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_payment_service | payment_service | 完成条件：独立确认收单账户运行服务的确切对象/状态、输入/产品流、时间/h及官方双语名称；实核其原生来源、协议cp_support及数量规则B_payment/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_loaded_freight | loaded_freight | 完成条件：独立确认公路载货运输活动的确切对象/状态、输入/产品流、质量距离/t*km及官方双语名称；实核其原生来源、协议cp_freight及数量规则T_loaded/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_empty_freight | empty_freight | 完成条件：独立确认公路车辆空驶调位的确切对象/状态、输入/产品流、距离/km及官方双语名称；实核其原生来源、协议cp_freight及数量规则K_empty/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_idle_freight | idle_freight | 完成条件：独立确认公路车辆发动机静止运行的确切对象/状态、输入/产品流、时间/h及官方双语名称；实核其原生来源、协议cp_freight及数量规则H_idle/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_waste_kit | waste_kit | 完成条件：独立确认完整不可用箱装电动割草机套件的确切对象/状态、输出/废物流、质量/kg及官方双语名称；实核其原生来源、协议cp_waste及数量规则D_dispatch/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_treatment_complete | treatment_complete | 完成条件：独立确认不可用箱装电动割草机套件的已完成最终处理的确切对象/状态、输入/产品流、质量/kg及官方双语名称；实核其原生来源、协议cp_waste及数量规则U_complete/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |
| identity_treatment_partial | treatment_partial | 完成条件：独立确认专用电器废物准备及部分处理线运行的确切对象/状态、输入/产品流、时间/h及官方双语名称；实核其原生来源、协议cp_waste及数量规则H_partial/Q。未完成前保留未绑定候选。 | 官方原响应及原始现场/供应商证据 |

## 9. 校验规则

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| acceptance | all | 使用前须核对原供应商装箱清单及实际标签/说明书/状态；厂家来源不证明当前门店库存、交易、实测重量、寿命、LCI或合规。以实际最终验收证据确定Q，保留全部失败、内部、退回历史及S/F/T/O闭合。本候选不代表方法学或现场批准。 |  |
| identity | all | 仅electricity采用留存的历史官方流绑定：使用点交流电产品流，供应方/电压未特指，NCV参考1 MJ，无基本流介质。其他逐卡身份均明确为未绑定候选。完成时须独立确认确切对象/状态/方向/类型/属性/单位及官方双语名称；数量或质量支持链本身不绑定具体流。不得编UUID或借用相近机器/纯材料身份。 |  |
| metrology | all | 责任操作者须保留每台秤、表、测绘和时钟的原始已校准instrument_ID、量程、分辨率、校准有效期、不确定度、前后检查及全部缺测。毛重/皮重须属于同一载体、状态和时间；真值减示值的有符号纠正仅应用一次。时钟端点及误差覆盖须能辨识每专用区间；缺测区间不完整，不得当零或默认补齐。常规校准/参考/测绘/时钟资源须有实际完整原生来源阶段、独立实测D及所有者；须证明含于资产/支持来源，否则须新增审核后的交换才可声称完整。背景记录仪不证明连续合规；本方法不虚构任何数值验收限值或宽限。 |  |
| closure | all | 逐实际source_ID/stage_ID核对仅归一张卡或明确已含阶段排除。所有正来源须有有限原生D及完整全所有者闭合。对账资产累计历史、运输、同状态载体平衡、处理U及部分执行线时钟、支持B/D及实际电表分段。未知数量、供应商、排放物种/介质、来源阶段或身份均不完整并须报告；不存在须有积极证据。残差不确定排放物种。缺少必要阶段的来源不得用通用零或费用替代。 |  |
| projection | all | 双语须保留相同卡/协议/规则ID、限定信息、单位、公式、义务及例外。由Markdown生成structured，须读取两语实际支持数组及完整单元格，确认全部规则/来源/卡/协议已投影且无孤立引用。翻译对齐、有限检查及身份标记仅为观察，不是科学或发布批准。 |  |
| occurrence_proof | all inventory rows | 每个条件活动/不发生结论须保留责任人、原始完整覆盖期/场地/共享房东范围、开闭端点、设备/采购/活动台账和独立观察；以完整事件集合及两端库存/仪表/状态证据对账，不能把无发票、无记录或未知当零。实际正来源且原生D缺失/非正、身份/阶段不全或Q=0时保留全部活动并标不完整。逐g/source版本保留完整W/I与原件状态责任，不得以案例数据覆盖新型号。 | |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | secondary_dataset; background_dataset |
| downstream_use | 相同机器配置及零售路线的增量零售服务；仅在全部完成条件满足后使用 |
| allowed_use | 单独报告服务及F原件负担；与商品系统组合时逐原件检查S/F/T/O |
| excluded_use | 不得推及所有农林机器、整机制造、使用阶段、批发、网购、通电/调试或未完成来源 |
| required_metadata | 全部参考限定信息；原pool_ID/Q/版本；原生来源及阶段登记；全部所有者/时期/卡与协议 |
| required_quality_disclosure | 逐卡未绑定身份；现场/科学待审；缺测/不确定度/生命周期及来源更新 |
| update_trigger | 规格/状态/路线/资源/合同/计量/寿命/来源/退回/处理完成/身份变化均重算原历史 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| un-retail-62286 | official_guidance | UN CPC 3.0 62286; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/62286 | 原注释仅指441，不证明所有机器都在本方法范围。 |
| un-mower-44121 | official_guidance | UN CPC 3.0 44121; https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/44121 | 确认草坪/公园/运动场割草机为441内机器类别，不等同手工具。 |
| bosch-rotak-manual | handbook | Bosch Rotak 32 R Original instructions F 016 L81 167 (30.10.14), pp.5–6,9; https://www.bosch-diy.com/storage/pl-pl/rotak-32-r-100048325-original-pdf-195110-pl-pl.pdf | 用于具体机器用途、230 V适用规格及交付/装配图。标称重量与额定功率不是实测运输量、门店耗电、LCI、寿命或现行合规批准。实际国家/货号/修订版须匹配。 |
