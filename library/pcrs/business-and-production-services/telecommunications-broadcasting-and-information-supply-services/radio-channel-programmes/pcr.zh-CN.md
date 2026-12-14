---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.radio-channel-programmes
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 广播频道节目

## 1. 范围与适用性

本PCR覆盖向他人提供用于分发的电台每日完整节目广播编排，含录播直播混合、各实际题材语言、广告宣传台标串联、更新重播指定交接路线；不是单原作接收机抽象排期建议听众下载流媒体或下游播送分发服务。组合运营者须识别实际编辑编排分发方交接功能，不用EBU技术图作CPC归类。

参考为一个指定完整实际电台服务日版本，约定音频素材或可解析引用、实际直播接口贡献、时序技术权益元数据提示、接收验收必需支持；日界时区夏令时UTC偏移实际服务窗限定，不默认24h午夜或互换异构时长版本质量。节目单传输状态未来预订信号单短节目不证明完整每日供给实际播送真人收听。

纳入实际原始内容可复用软件准备制作历史、录音室外勤资源、节目接收排期直播串联播出准备交接必需支持、全部无任务持有预留闲置池及应归属设备设施材料运输维修末期阶段。原始制作复用不同，免费既有重播材料非零、历史设备窗非当前交接窗。实际完整闭合有限群体与同期年度资源完成量吞吐是明确不同不可加口径，分母零未知仅总量。

UN供产品边界；EBU Tech3401(2023)仅供条件广播节目段组件音频工作流元数据背景，不给本PCR通用响度目标强制架构归类裁定。EBU Tech3367(2014)为有年代限制且排除播送分发的制作资源计量概述，未采用旧气候数字案例节约通用因子；ITU-T L.1410(2024)仅支持ICT生命周期年度情景分配背景。详细日界闭合内容复用物理资源公式为须实际证据的声明前景作者方法，不是来源规定广播影响系数或符合证明。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.radio-channel-programmes |
| classification_refs | CPC3.0:84621 |
| covered_products | 向他人供分发的完整每日录播直播混合电台节目广播编排，含实际版本交接义务 |
| excluded_products | 单原作抽象排期咨询接收机制造听众下载流媒体及下游发射订户分发收听，另识别合同交接支持声明扩展除外 |
| representative_product | 实际分发方交接处完整限定每日广播频道节目编排 |
| production_route | 原作准备制作复用、接收核验、排期串联广告处理、实际直播贡献、播出准备接口元数据验收支持、资源生命周期 |
| market_state | 实际完整约定电台服务日版本，可追溯投入时序质量权益接收义务，不假定播送收听 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向另一分发方提供电台指定完整每日节目广播编排 |
| How much | 1 Item(s) |
| How well | profile_daily_assembly及实际录播直播混合路线；指定电台服务日语言地域广告版本，完整音频素材或接受可解析引用直播信号、日程版本提示技术质量权益实际接收门槛全部必需支持；不互换较短日异构版本质量或推听众 |
| How long or cycle | 一个声明本地日界时区UTC偏移重复时刻区分及实际经过服务区间的真实广播日，不假定24h。完整群体C用匹配全P_C至真实必需支持闭合；年度吞吐用同实际UTC W资源实际合格完成跨期账；历史制作保留自身W_prod,c，不移入W |
| reference_flow_link | reference_provision |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整每日广播频道节目编排 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 电台编辑服务；实际广播日期日界时区UTC偏移重复时刻区分H_day/H_service；必需时段节目段组件清单入出点；录播直播混合路线；语言地域广告版本实质版本谱系；有意停播关联方插播责任及替换重播；源内容版本权益及技术格式编码采样率声道响度政策提示；准确供接收接口全部接收义务；实际全日质量验收必需支持闭合；完整实际C/P_C或年度W/D跨期在制；历史W_prod,c原始Y_c有限复用；全部无任务物理日历池其他U；供应重叠唯一设备设施存量持有寿命质量面积EOL运输维修；能源材料流体实际排放；下游范围 |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference_provision | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | profile_daily_assembly一个完整实际电台服务日版本，准确技术权益接收义务核算口径；单节目文件听众重传非另一日，最终产品UUID未验证。 |
| day_time | 实际日群体日历时间 | 时间 | h; s | 实际本地广播日界按有证偏移夏令时重复时刻区分映单调UTC，H_day与必需服务窗并集H_service分开，不默认24h听众小时；使用参考年寿命桥接正且有限，不假定8760固定月。 |
| electricity | 电力 | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实际交流kWh*3.6=MJ一次，官方使用点流不定电压地理结构；完整供应场址总量替代内含电力冷却PoE充电，不对总量另PUE。 |
| storage_transfer | 存储数字传输 | 数字信息或容量时间 | GB; GB*h | 声明匹配层逻辑物理副本基准1GB=10^9字节，真实经过保留及实际接口方向穿越一次，保留真实重试备用；异构单位不相加或默认转音频时长功率。 |
| mass_bridge | 资产材料流体排放 | 质量 | kg | 匹配kg/unit或实际密度组成面积定量桥接实测一次，不固定设备建筑质量或全水蒸发；须实际受纳介质，未知非零淡水。 |
| facility_area | 建筑清洁活动 | 面积 | m2 | 实际建设总楼面几何全部功能持有寿命份额不同实清洁面积事件合计，匹配供应频率阶段有证材料质量面积，不默认kg/m2。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定电台服务日版本及真实源内容准备来源质量权益历史、实际编排交接义务 |
| starting_condition_role | 源原作软件准备即使既有免费内部供应仍为上游前景投入，保留完整制作资源有限有据复用 |
| product_classification_scope | 完整每日广播节目编排供他人分发，以实际接口分原作播送听众功能 |
| recursive_input_rule | 重用早期编排贡献其有证上游资源份额加实际增量工作，不每版本递归重造整原作；匹配原生阶段范围守恒复用一次 |
| upstream_dataset_requirement | 实际内容软件历史外勤录音室设施ICT能源材料运输维修EOL原生供应覆盖、全部无任务池、实际每日时间线权益质量接收支持结果 |
| disclosure | 全日时序版本实际覆盖、完整群体或年度强度、内容制作复用跨期U、供应资源或真实履约、模型有限资源寿命EOL或实际处置、下游分发收听全部未验证身份缺口 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_category | 完整每日频道编排 | 覆盖各格式题材录播直播混合路线的电台完整每日节目广播编排供他人分发，不是单原作抽象排期咨询实体接收机听众流媒体下载或下游播送分发服务。组合运营按实际功能接口拆分，EBU音频工作流阶段不重定CPC。 | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| sb_profile_daily | profile_daily_assembly | 一Item(s)为指定电台编辑服务、实际广播日、语言地域广告版本、技术权益交接规格且全部承诺组件接收方义务实际兑现的完整编排。短篇许可文件传输重试听众非一日，异构实际时长日程版本质量不暗作等价。 | `unsd-cpc3-2025` |
| sb_route_recorded | route_recorded | 录播须完整顺序素材或双方接受可解析引用、准确版本入出点时序元数据提示权益达到接收方约定边界；引用仅在实际指定素材访问义务已兑现时有效，不是仅列名或假定可用。 | `ebu-tech3401-2023`; `unsd-cpc3-2025` |
| sb_route_live | route_live | 直播含至真实日终全部承诺实际直播贡献串联接口表现及必需支持闭合，排期预约未来信号非已完成直播交付；失败迟到取消投入保留资源并须实际结果。 | `ebu-tech3401-2023`; `unsd-cpc3-2025` |
| sb_route_mixed | route_mixed | 混合对录播直播广告宣传台标串联及临时替换应用同完整每日门槛；计划关联分发方插播停播窗须明确上游交付提示时长责任边界，不把缺承诺内容改称获准空白。 | `ebu-tech3401-2023`; `unsd-cpc3-2025` |
| sb_day | 实际广播日时间线 | 记录本地服务日期日界规则、IANA时区或有证地区约定、实际UTC偏移重复时刻区分及单调UTC边界；广播日可非午夜起跨日期受夏令时变化。H_day为实际经过日界时间，H_service为承诺播出交接窗并集，均不默认24h或听众小时。歧义未映射时间未解释缺口重叠留未解。 | `unsd-cpc3-2025` |
| sb_complete | 完整每日交接 | 计数前验证整个声明日版本全部必需素材直播腿时序质量提示权益实际接收验收；核计划实际替换必需交接后支持，静音停播仅有证接受规格中有意安排时成立。仅文件HTTP传输成功节目单行数未来供应预测不证完整每日节目真人收听。 | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| sb_variants | 版本接收表示 | 规范电台服务日地域语言广告版本、承诺交接规格版本谱系；同产品重试镜像备用信号元数据别名行政修订非另一日。另承诺实质不同版本可作限定独立编排但共享资源守恒，多接收方不自动倍增同产品；声明产品全部接收义务须闭合。 | `unsd-cpc3-2025` |
| sb_frames | 实际群体或年度吞吐 | 完整实际有限群体C及匹配全P_C仅在每真实成员具真实终局必需功能支持闭合后采用，截点未知非失败完成，D=N_complete,C。年度吞吐用实际UTC W、仅W已归属活动年度内容资本贡献、D=N_complete(W)及跨年在制支持账，是期间强度而非完整多年任务生命周期；两者均保留年度情景，D零未知仅总量。 | `itu-l1410-2024` |
| sb_history | 历史原作准备 | 自有外供音频音乐新闻广告串联原版目录软件可复用节目准备保留实际制作更新W_prod,c及原始Y_c，含未用拒用录次研究出行材料电力历史设备设施服务资本EOL。既有免费重播非零；再按实际节目日版本其他功能有限有据复用及跨期余量守恒，不每重播重造整原作或当前W代历史设备。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| sb_calendar | 无任务物理日历池 | 纳入任务前间内容持有存储缓存备份、录音编辑播出准备监听预留链路、待机闲置支持失败工作；唯一不重叠原生日历池分至群体画像其他功能未解份额，全部应归属基线入单位分子，不仅另列年表或主动音频秒。实质未解释余量时间阻完整。 | `itu-l1410-2024` |
| sb_supplier_truth | 准确供应阶段真实履约 | 完整原作录音室软件存储播出准备网络设备设施供应仅替代准确内含阶段一次；LCI资源估计不建立实际全日权益质量终局必需支持，也不将预测未来支持变已完成事实。有理模型有限资产建筑寿命EOL另属资源核算，不证未来节目履约。 | `itu-l1410-2024`; `ebu-tech3401-2023` |
| sb_downstream | 下游分发收听 | 主类边界为向另一分发方实际完整编排交接，含承诺接收检查必需支持；组合发射调制分发方适配订户交付及听众播放设备分为明确下游模块。不由日程传输推覆盖受众注意力听众小时，自主后续收听非必需供给支持。 | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| sb_releases | 实际物理排放 | 实际获许可未许可意外物理排放均独立于合规状态纳入；未知种类量受纳介质未解，不零值默认淡水。收集废水为外送处理输出，液态飘水蒸气物料产品带水为独立实际转移，不把全部不明水残差称蒸发。 | `ebu-tech3367-2014`; `itu-l1410-2024` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content_creation | 原始音频可复用准备 | required | 自有外供实际源内容软件准备资源及历史窗，具体外勤录音室路线有条件 | 所选每日编排模块 | 1 Item(s) |
| programme_ingest | 节目接收质量核验 | required | 实际素材直播引用版本权益技术检查持有内容，外供阶段替代一次 | 所选每日编排模块 | 1 Item(s) |
| lineup_assembly | 每日排期串联编排 | required | 整个实际日版本节目段广告提示更新拒用工作 | 所选每日编排模块 | 1 Item(s) |
| live_continuity | 实际直播贡献串联 | conditional | 仅实际直播口播音乐电话连线混音接口工作失败待机 | 所选每日编排模块 | 1 Item(s) |
| playout_handoff | 播出准备验收分发方交接 | required | 声明接口全部承诺每日素材直播信号元数据及必需接收核验支持，具体路线有条件 | 所选每日编排模块 | 1 Item(s) |
| asset_support | 设备录音室设施生命周期支持 | conditional | 完整供应外实际资本物流维修建筑冷却供电清洁 | 所选每日编排模块 | 1 Item(s) |
| site_utilities | 条件性场址公用直接排放 | conditional | 不论许可均按原生数量实际受纳介质计实际备用冷却流体排放 | 所选每日编排模块 | 1 Item(s) |
| channel_provision | 完整每日广播频道节目编排 | required | 一个完整限定实际电台服务日版本及明确群体年度核算口径 | 所选每日编排模块 | 1 Item(s) |


### 过程：原始音频可复用准备（`content_creation`）

#### 输入

##### 产品流

###### 音频内容制作电力（`creation_electricity`）

真实W_prod,c实际原始报道表演录音编辑混音台标串联广告修订，含未用录次失败；先建原始Y_c再有限复用，完整外供原版阶段替代一次。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_electricity)
  - 上限：max(H_creation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外供广播节目原作（`radio_original`）

实际已识别内容版本部分及上游录音报道编辑生命周期，含私下委托原作；原作不是整日编排，免费既有重播内容非零负担。

- 选定流：广播节目原作
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 外供音乐录音原版（`sound_recording`）

实际指定录音母版版本及有限守恒复用制作资源贡献；权益付款不量物理制作，内含录音阶段不又全额单购。

- 选定流：音乐录音原版
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 外供广播广告原作（`advert_original`）

完整节目供应外实际广告宣传版本制作清单，含必需更新未成功工作；短内容投入非一份每日产出，关联分发方填充时段须明确责任界面。

- 选定流：广播广告原作
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 分包音频报道（`reporting_service`）

实际委托新闻采访调查任务小时及内含外勤出行设备支持；保留未用拒用材料，新闻供给外供节目仅替代已含自身阶段一次。

- 选定流：音频新闻采集报道服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 条件性现场音乐表演投入（`performance_service`）

真实制作贡献时的实际指定表演者活动小时及舞台资源范围，准确录制表演许可重用范围；不默认每台每天有。

- 选定流：音乐表演服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 条件性制作住宿（`crew_hotel`）

实际制作相关客房占用小时及匹配客房夜供应约定，按有证实际时长换算，不默认每夜24h或每人一间；内含能源馆舍清洁替代一次。

- 选定流：酒店客房住宿服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 条件性制作餐饮（`crew_catering`）

实际指定餐食组成份量及外供餐份单位，明确食材制作包装递送废物阶段；不假定每人每天餐数，自有厨房须真实独立投入或明确缺口。

- 选定流：餐饮配餐服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_crew_catering)
  - 上限：max(H_crew_catering)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 crew_catering
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 原始录音话筒制造份额（`source_microphone`）

真实历史窗原始制作独立存量，含未成功录音全部其他项目；集成设备完整制作供应替代已含组件。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：录音室话筒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 外勤录音机制造份额（`source_recorder`）

真实历史窗原始制作独立存量，含未成功录音全部其他项目；集成设备完整制作供应替代已含组件。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：数字录音机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 音频制作笔记本制造份额（`source_laptop`）

真实历史窗原始制作独立存量，含未成功录音全部其他项目；集成设备完整制作供应替代已含组件。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 制作耳机制造份额（`source_headphones`）

真实历史窗原始制作独立存量，含未成功录音全部其他项目；集成设备完整制作供应替代已含组件。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：头戴式音频耳机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 报道智能手机制造份额（`source_phone`）

真实历史窗原始制作独立存量，含未成功录音全部其他项目；集成设备完整制作供应替代已含组件。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：智能手机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 制作铁路出行（`crew_rail`）

实际相关人公里路线等级地理及真实载客共享行程份额，含未成功出行；完整燃料车辆基础设施供应替代自有已含阶段，不默认行程航空乘数。

- 选定流：旅客铁路运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_crew_rail)
  - 上限：max(H_crew_rail)
  - 单位：passenger*km
  - 基准：每参考流，按 qa_matched_records 独立核对 crew_rail
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作航空出行（`crew_air`）

实际相关人公里路线等级地理及真实载客共享行程份额，含未成功出行；完整燃料车辆基础设施供应替代自有已含阶段，不默认行程航空乘数。

- 选定流：经济舱航空旅客运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_crew_air)
  - 上限：max(H_crew_air)
  - 单位：passenger*km
  - 基准：每参考流，按 qa_matched_records 独立核对 crew_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作汽车出行（`crew_car`）

实际相关人公里路线等级地理及真实载客共享行程份额，含未成功出行；完整燃料车辆基础设施供应替代自有已含阶段，不默认行程航空乘数。

- 选定流：乘用车旅客运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_crew_car)
  - 上限：max(H_crew_car)
  - 单位：passenger*km
  - 基准：每参考流，按 qa_matched_records 独立核对 crew_car
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 原始录音话筒退役份额（`source_microphone_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废录音室话筒
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_source_microphone_waste)
  - 上限：max(H_source_microphone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 source_microphone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外勤录音机退役份额（`source_recorder_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废数字录音机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_source_recorder_waste)
  - 上限：max(H_source_recorder_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 source_recorder_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音频制作笔记本退役份额（`source_laptop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_source_laptop_waste)
  - 上限：max(H_source_laptop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 source_laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作耳机退役份额（`source_headphones_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废头戴式音频耳机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_source_headphones_waste)
  - 上限：max(H_source_headphones_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 source_headphones_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 报道智能手机退役份额（`source_phone_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_source_phone_waste)
  - 上限：max(H_source_phone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 source_phone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：节目接收质量核验（`programme_ingest`）

#### 输入

##### 产品流

###### 节目接收核验用电（`ingest_electricity`）

完整供应外实际接收传输解码版本权益检查技术质量评估，含重复拒收素材重试无任务准备。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ingest_electricity)
  - 上限：max(H_ingest_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 ingest_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购节目内容存储（`content_storage`）

每日任务前间实际原作草稿版本元数据备份旧料持有，匹配逻辑物理副本等级经过GB*h，不每播一次一存储单位。

- 选定流：托管音频内容对象存储服务
- 流属性/单位：容量时间 / GB*h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 采购接收传输（`ingest_network`）

实际容量路线地理供应小时内含接口上传重试闲置；字节表负荷，不直接能量已验收节目日数，移除完整内容存储供应网络重叠。

- 选定流：限定互联网传输服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ingest_network)
  - 上限：max(H_ingest_network)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 ingest_network
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 内容管理软件贡献（`content_software`）

实际软件版本开发及有限有据复用准确运行阶段，含范围内免费开源贡献；不重复外供托管已含开发。

- 选定流：音频内容管理软件包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_content_software)
  - 上限：max(H_content_software)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 content_software
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收服务器制造份额（`ingest_server`）

外供阶段外实际自有接收质量设备，全部频道任务离线闲置使用共享一个物理存量。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：音频接收服务器计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 接收显示器制造份额（`ingest_display`）

外供阶段外实际自有接收质量设备，全部频道任务离线闲置使用共享一个物理存量。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电脑显示器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

#### 输出

##### 废物流

###### 接收服务器退役份额（`ingest_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废音频接收服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ingest_server_waste)
  - 上限：max(H_ingest_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ingest_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收显示器退役份额（`ingest_display_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ingest_display_waste)
  - 上限：max(H_ingest_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ingest_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：每日排期串联编排（`lineup_assembly`）

#### 输入

##### 产品流

###### 排期串联编排电力（`assembly_electricity`）

实际编辑排期广告提示串联准备更新核验，含放弃拒用每日版本任务前间待机；原始制作Y_c替代，不叠加两次。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_assembly_electricity)
  - 上限：max(H_assembly_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 assembly_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排期工作站制造份额（`scheduler_workstation`）

实际独立排期串联设备，不每份日节目一台；全部版本其他功能份额核对。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：计算机工作站主机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 排期显示器制造份额（`scheduler_display`）

实际独立排期串联设备，不每份日节目一台；全部版本其他功能份额核对。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电脑显示器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 条件性节目单打印机制造份额（`schedule_printer`）

实际独立排期串联设备，不每份日节目一台；全部版本其他功能份额核对。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：激光打印机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 排期软件贡献（`scheduling_software`）

实际排期业务广告插入权益软件开发有限复用，准确版本运行范围；不重复内容管理托管播出已含阶段。

- 选定流：广播排期软件包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scheduling_software)
  - 上限：max(H_scheduling_software)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 scheduling_software
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性纸质节目单（`schedule_paper`）

实际库存质量或张数*area_m2*grammage_g_m2/1000，或实测kg每张；记录失败双面打印损耗跨期，数字节目单不意味着用纸。

- 选定流：未涂布办公纸
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 条件性节目单碳粉（`schedule_toner`）

完整打印墨盒范围外实际准确配方库存使用，其他墨水种类须独立原子身份，不默认本路线。

- 选定流：黑色激光打印机碳粉
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

#### 输出

##### 废物流

###### 排期工作站退役份额（`scheduler_workstation_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废计算机工作站主机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scheduler_workstation_waste)
  - 上限：max(H_scheduler_workstation_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 scheduler_workstation_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排期显示器退役份额（`scheduler_display_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_scheduler_display_waste)
  - 上限：max(H_scheduler_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 scheduler_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性节目单打印机退役份额（`schedule_printer_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废激光打印机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_schedule_printer_waste)
  - 上限：max(H_schedule_printer_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 schedule_printer_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性废节目单纸（`waste_paper`）

实际期处置与群体消耗纸模型未来EOL为同材料阶段另标替代，实际质量处理运输须匹配，不将未来处置称本年。

- 选定流：废办公纸
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_materials`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_paper)
  - 上限：max(H_waste_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：实际直播贡献串联（`live_continuity`）

#### 输入

##### 产品流

###### 直播贡献串联用电（`live_electricity`）

供应交接实际直播口播音乐电话连线混音串联质量支持，含测试失败待机返工；不假定每日直播，不由未来接口预留证明直播节目已交付。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_live_electricity)
  - 上限：max(H_live_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 live_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播话筒制造份额（`live_microphone`）

仅实际独立直播串联硬件，与录播其他职责共享；已集成于计入总成组件不再加。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：录音室话筒
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 直播调音台制造份额（`mix_console`）

仅实际独立直播串联硬件，与录播其他职责共享；已集成于计入总成组件不再加。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：数字音频调音台
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 直播音频接口制造份额（`audio_interface`）

仅实际独立直播串联硬件，与录播其他职责共享；已集成于计入总成组件不再加。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：数字音频接口
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 直播监听耳机制造份额（`live_headphones`）

仅实际独立直播串联硬件，与录播其他职责共享；已集成于计入总成组件不再加。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：头戴式音频耳机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 直播监听扬声器制造份额（`monitor_speaker`）

仅实际独立直播串联硬件，与录播其他职责共享；已集成于计入总成组件不再加。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：录音室监听扬声器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 外供直播节目贡献（`external_live`）

实际限定直播源接口时长质量及上游制作贡献资源阶段，替代准确内部直播阶段，单独不证全日交接或听众接收。

- 选定流：直播音频节目贡献服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

#### 输出

##### 废物流

###### 直播话筒退役份额（`live_microphone_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废录音室话筒
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_live_microphone_waste)
  - 上限：max(H_live_microphone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 live_microphone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播调音台退役份额（`mix_console_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废数字音频调音台
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_mix_console_waste)
  - 上限：max(H_mix_console_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 mix_console_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播音频接口退役份额（`audio_interface_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废数字音频接口
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_audio_interface_waste)
  - 上限：max(H_audio_interface_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 audio_interface_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播监听耳机退役份额（`live_headphones_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废头戴式音频耳机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_live_headphones_waste)
  - 上限：max(H_live_headphones_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 live_headphones_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 直播监听扬声器退役份额（`monitor_speaker_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废录音室监听扬声器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_monitor_speaker_waste)
  - 上限：max(H_monitor_speaker_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 monitor_speaker_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：播出准备验收分发方交接（`playout_handoff`）

#### 输入

##### 产品流

###### 播出准备验收交接电力（`handoff_electricity`）

实际排期文件直播供应接口播出准备、必需处理元数据提示验证、完整接收方验收必需支持，含失败交接重试预留；另分实际下游发射网络听众播放阶段。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_handoff_electricity)
  - 上限：max(H_handoff_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 handoff_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外供节目播出准备运行（`hosted_playout`）

实际容量路线接口可用性原生经过供应小时及全部必需直播文件工作，含无任务预留失败支持；定准计量内含计算存储供电网络设备阶段，完整供应替代一次。

- 选定流：托管音频播出准备服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hosted_playout)
  - 上限：max(H_hosted_playout)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 hosted_playout
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外供贡献链路容量（`contribution_link`）

实际容量路线接口可用性原生经过供应小时及全部必需直播文件工作，含无任务预留失败支持；定准计量内含计算存储供电网络设备阶段，完整供应替代一次。

- 选定流：限定音频贡献链路服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_contribution_link)
  - 上限：max(H_contribution_link)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 contribution_link
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外供交接传输（`handoff_network`）

实际容量路线接口可用性原生经过供应小时及全部必需直播文件工作，含无任务预留失败支持；定准计量内含计算存储供电网络设备阶段，完整供应替代一次。

- 选定流：限定互联网传输服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_handoff_network)
  - 上限：max(H_handoff_network)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 handoff_network
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 节目播出准备服务器制造份额（`playout_server`）

仅声明边界内完整供应设备范围外实际独立供接收方交接支持设备，不为内嵌软件再计编码接收机；听众设备在下游。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：音频播出准备服务器计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 交接路由器制造份额（`handoff_router`）

仅声明边界内完整供应设备范围外实际独立供接收方交接支持设备，不为内嵌软件再计编码接收机；听众设备在下游。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：互联网协议路由器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 条件性交接编码器制造份额（`audio_encoder`）

仅声明边界内完整供应设备范围外实际独立供接收方交接支持设备，不为内嵌软件再计编码接收机；听众设备在下游。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：音频贡献编码器
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 验收工作站制造份额（`acceptance_workstation`）

仅声明边界内完整供应设备范围外实际独立供接收方交接支持设备，不为内嵌软件再计编码接收机；听众设备在下游。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：计算机工作站主机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

###### 节目存储服务器制造份额（`storage_server`）

仅声明边界内完整供应设备范围外实际独立供接收方交接支持设备，不为内嵌软件再计编码接收机；听众设备在下游。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：存储服务器计算机
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`

#### 输出

##### 废物流

###### 节目播出准备服务器退役份额（`playout_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废音频播出准备服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_playout_server_waste)
  - 上限：max(H_playout_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 playout_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 交接路由器退役份额（`handoff_router_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废互联网协议路由器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_handoff_router_waste)
  - 上限：max(H_handoff_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 handoff_router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性交接编码器退役份额（`audio_encoder_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废音频贡献编码器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_audio_encoder_waste)
  - 上限：max(H_audio_encoder_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 audio_encoder_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 验收工作站退役份额（`acceptance_workstation_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废计算机工作站主机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_acceptance_workstation_waste)
  - 上限：max(H_acceptance_workstation_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 acceptance_workstation_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 节目存储服务器退役份额（`storage_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废存储服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3401-2023`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_storage_server_waste)
  - 上限：max(H_storage_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 storage_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：设备录音室设施生命周期支持（`asset_support`）

#### 输入

##### 产品流

###### 条件性设备初始货运（`initial_freight`）

完整供应外实际初始硬件批货吨数路线km，按同正确历史当前资本份额；EOL收集处理运输须供应证据或明确缺口。

- 选定流：公路货物运输服务
- 流属性/单位：运输绩效 / tonne*km
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 实际电子设备维修（`equipment_repair`）

实际时期维修任务零件出行能量废物范围，直接维修不乘资本寿命因子；准确外供阶段替代已含自身工作。

- 选定流：电子设备维修服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_equipment_repair)
  - 上限：max(H_equipment_repair)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 equipment_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性录音室馆舍建设份额（`studio_building`）

实际建筑原生楼面参考、几何持有存量有证实际模型有限寿命全部功能空间时间份额，不每日新建筑或假定kg/m2；完整录音室设施建设阶段替代一次。

- 选定流：非住宅录音室建筑建设服务
- 流属性/单位：面积 / m2
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 实际录音室设施维护（`facility_maintenance`）

实际期维护任务及准确内含硬件零件化学运输废物阶段，直接维护不再按初始建设摊销；缺实际路线须原子行或明确缺口。

- 选定流：建筑维护服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_facility_maintenance)
  - 上限：max(H_facility_maintenance)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 facility_maintenance
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性外供录音室清洁（`studio_cleaning`）

合计实际清洁面积事件并匹配供应频率参考、准确水化学能量废物范围，不假定静态楼面重复；下列自有清洁水替代供应内含水处理一次。

- 选定流：建筑清洁服务
- 流属性/单位：面积 / m2
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_cleaning)
  - 上限：max(H_studio_cleaning)
  - 单位：m2
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_cleaning
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性实际清洁水（`cleaning_water`）

仅完整服务外实际独立清洁供水，原生m3及各流密度组成水份额库存，不是冷却补水或假定全蒸发；实际清洁剂须具体化学投入或缺口。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cleaning_water)
  - 上限：max(H_cleaning_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cleaning_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性录音室空调制造份额（`studio_air_conditioner`）

仅完整设施供应外实际独立冷却供电设备，路线容量存量实测质量有限寿命有证；集成压缩机控制器电池只计一次，独立表示铅酸电池替代内含电池阶段，不再多加电池。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：空调机组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_air_conditioner)
  - 上限：max(H_studio_air_conditioner)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_air_conditioner
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性冷却塔制造份额（`cooling_tower`）

仅完整设施供应外实际独立冷却供电设备，路线容量存量实测质量有限寿命有证；集成压缩机控制器电池只计一次，独立表示铅酸电池替代内含电池阶段，不再多加电池。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：冷却塔机组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_tower)
  - 上限：max(H_cooling_tower)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_tower
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性不间断电源制造份额（`ups_unit`）

仅完整设施供应外实际独立冷却供电设备，路线容量存量实测质量有限寿命有证；集成压缩机控制器电池只计一次，独立表示铅酸电池替代内含电池阶段，不再多加电池。 核实唯一物理组件、观测持有片、有证实际或模型日历使用寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：不间断电源机组
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ups_unit)
  - 上限：max(H_ups_unit)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 ups_unit
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 条件性录音室混凝土EOL（`building_concrete`）

仅完整建筑供应外模型生命周期EOL，匹配实测材料质量面积同资本时间全部功能份额；实际期拆除为同建筑阶段另标替代不相加，核收集处理运输其他材料去向或披露缺口。

- 选定流：废混凝土
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_building_concrete)
  - 上限：max(H_building_concrete)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 building_concrete
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性录音室钢材EOL（`building_steel`）

仅完整建筑供应外模型生命周期EOL，匹配实测材料质量面积同资本时间全部功能份额；实际期拆除为同建筑阶段另标替代不相加，核收集处理运输其他材料去向或披露缺口。

- 选定流：废碳钢
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_facility`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_building_steel)
  - 上限：max(H_building_steel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 building_steel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性收集清洁废水（`cleaning_wastewater`）

仅作为输出的实际外送处理收集废水，原生m3及自身水份额密度溶质；湿物料产品带出水为独立其他外送水质量，不是蒸发；直接排放须实际介质量。

- 选定流：收集清洁废水
- 流属性/单位：体积 / m3
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cleaning_wastewater)
  - 上限：max(H_cleaning_wastewater)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cleaning_wastewater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性录音室空调退役份额（`studio_air_conditioner_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废空调机组
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_air_conditioner_waste)
  - 上限：max(H_studio_air_conditioner_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_air_conditioner_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性冷却塔退役份额（`cooling_tower_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废冷却塔机组
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_tower_waste)
  - 上限：max(H_cooling_tower_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_tower_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性不间断电源退役份额（`ups_unit_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史音频制作或每日编排时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废不间断电源机组
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ups_unit_waste)
  - 上限：max(H_ups_unit_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 ups_unit_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：条件性场址公用直接排放（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

通过质量库存平衡纳入试机、停电与待机支持实际燃料；升至质量换算须有实测密度和温度。不得把内部发电另当一份采购投入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外部R134a产品到货（`r134a_receipt`）

仅实际R134a系统适用：P_in为所代表设备及相应站内新料回收料仓储接收的外部产品，新料、再生及返还路由分别记录。内部回收复充相抵，不是新生产；外购设备带入充注记I_asset，不再算独立到货。

- 选定流：1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

###### 冷却补水（`cooling_water`）

仅实际水冷或蒸发系统适用：保留原生补水m3及其来源状态。每个含水入口、排污、蒸气、液态飘水、其他转移及储量，采用该流有据温度组成对应密度与水质量分数，统一至水组分质量平衡。其他水源须独立原子身份，不能相加不同状态原始体积。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 铅酸备用电池份额（`backup_battery`）

仅实际铅酸路由适用；保留型号容量、存量、更换历史及含闲置保护的日历使用寿命。其他化学体系须另设卡片及供应LCI。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`

#### 输出

##### 产品流

###### 可用R134a产品对外退回（`r134a_return`）

P_out记录实际对外输出或退回的可用产品，与回收废物及空气损失分开。该量用于闭合平衡，不自动产生避免新料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_return)
  - 上限：max(H_r134a_return)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_return
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 铅酸电池退役份额（`spent_battery`）

上游生命周期数据未含时，采用相同日历存量寿命份额、实测电池质量及有记录实际处理回收路径。不得重复完整电池包寿命末期阶段。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_battery)
  - 上限：max(H_spent_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 送处理的冷却排污水（`cooling_blowdown`）

计量实际排污水原生m3，记录其自身温度、组成、密度及水质量分数并送有据处理。其水组分质量仅用于平衡，原生交换不能换算两遍。直接排水须另用匹配受纳介质及污染物卡；收集后送处理的飘水不是空气排放。

- 选定流：冷却排污水
- 流属性/单位：体积 / m3
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 回收R134a外运（`recovered_r134a`）

W_out为离开设备仓储边界送外部再生或处理的回收废物，须有称重与去向。其不是内部回收或直接空气排放，避免与完整供应包处理重叠。

- 选定流：回收1,1,1,2-四氟乙烷制冷剂废物
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r134a)
  - 上限：max(H_recovered_r134a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r134a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 柴油化石CO2排入空气（`diesel_co2`）

按匹配实际发电机运行小时积分经校准工况特定CO2 kg/h，含试机启停及化石来源。测试负载覆盖缺失不等于零因子；其他实际燃烧种类须另设有证据卡片。

- 选定流：二氧化碳，化石，排入空气
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a损失至空气（`r134a_air`）

按calc_utilities闭合所代表设备及相应站内仓储完整质量平衡，外部产品、废物及带充注设备移动只记一次。采购或内部回收本身不等于空气损失。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却水蒸发至空气（`water_evaporation`）

记录水蒸气组分kg，不是湿空气或混合排气总质量。仅在液态飘水、转移、储量等全部其他水质量项有支持时，才可按平衡推导；否则蒸气量仍未解决。清单kg不再换算，不得将未解释体积残差或全部补水当作蒸发。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_evaporation)
  - 上限：max(H_water_evaporation)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_evaporation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 液态冷却飘水进入空气（`water_liquid_drift`）

仅液滴实际离开冷却系统进入空气时适用：基本流量为水组分kg W_drift，由液滴溶液实测质量乘有据水质量分数，或仅一次体积密度桥接取得。蒸气为独立交换；盐及其他夹带种类须各设卡。内部捕集返回不是空气产出；实际进入其他介质时须另设匹配基本流。

- 选定流：水，液态气溶胶，排入空气
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_liquid_drift)
  - 上限：max(H_water_liquid_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_liquid_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性水直接进入淡水（`water_freshwater`）

仅有实际证据的水组分质量直接进入淡水，不是收集废水转移或默认受纳介质。记录实际量流组成位置，含未许可意外排放，许可状态单列。夹带其他污染物须独立原子流，未知去向数量保留未解，不零值或硬归本行。

- 选定流：水，排入淡水
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_freshwater)
  - 上限：max(H_water_freshwater)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_freshwater
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性水直接进入海水（`water_marine`）

仅有实际证据的水组分质量直接进入海水，不是收集废水转移或默认受纳介质。记录实际量流组成位置，含未许可意外排放，许可状态单列。夹带其他污染物须独立原子流，未知去向数量保留未解，不零值或硬归本行。

- 选定流：水，排入海水
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_marine)
  - 上限：max(H_water_marine)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_marine
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性水直接进入土壤（`water_soil`）

仅有实际证据的水组分质量直接进入土壤，不是收集废水转移或默认受纳介质。记录实际量流组成位置，含未许可意外排放，许可状态单列。夹带其他污染物须独立原子流，未知去向数量保留未解，不零值或硬归本行。

- 选定流：水，排入土壤
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整限定每日编排的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`ebu-tech3367-2014`; `itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_soil)
  - 上限：max(H_water_soil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_soil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：完整每日广播频道节目编排（`channel_provision`）

#### 输出

##### 产品流

###### 完整限定每日广播频道节目编排（`reference_provision`）

另一个分发方所接收指定电台服务日版本且全部约定素材直播贡献时序技术元数据提示必需支持已实际兑现的完整编排，恰好1 Item(s)；不是单节目发射日听众重试副本或未履约未来直播预留。

- 选定流：完整每日广播频道节目编排
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_reference`
- 来源：`unsd-cpc3-2025`

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| al_physical | 共享原生物理资源 | 尽可能按独立实测操作供应阶段避免分配，否则用有证物理关系完整实测基线预留及可变工作驱动；物理不可行说明替代敏感性。份额有限[0,1]、使用分母正且有限，全部频道项目离线其他U核对；字节音频秒广告价格受众非通用能量资源代理。 | `itu-l1410-2024` |
| al_content | 原作重播软件复用 | 真实制作窗建完整Y_c，再跨实际受益及其他未解跨期份额守恒有限原作软件准备资源；可论证贡献加权时长真实制作工作驱动，不默认费用播放等分。Y_c内资产份额及Y_c复用不同各一次；不无限寿命虚构未来播次消资源，重播保留实际处理不重造整原作。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| al_variants | 每日版本接收副本 | 共享制作排期持有日历资源按实际不同每日版本功能分一次；节目段组件嵌套与重复文件接收表示不倍增物理池每日产出。可变编辑广告插入交接即使零新增日仍为真实资源，同清单年度完整群体视图替代不可加。 | `ebu-tech3401-2023`; `itu-l1410-2024` |
| al_assets | 设备设施 | 唯一实际物理存量全部功能观测持有日历年片决定设备设施服务制造及匹配EOL初始货运；含闲置关机保护，寿命有证实际或明确模型有限日历寿命，不用通电时间已过年龄。实际维修直接运输不乘资本因子；完整供应生命周期替代、实测期处置模型EOL替代防重复。 | `itu-l1410-2024` |


## 8. 前景数据采集计算及质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reference | channel_provision | 完整每日产品 | 限定功能身份 | 电台服务日期日界时区UTC偏移重复时刻区分；语言地域广告版本；日程版本谱系；录播直播比例；接收义务；技术权益提示门槛；口径C/P_C/W/D | 计数前声明同质实际日版本交接功能，异构时长规格不等价，最终产品UUID未验证。 | Item(s); h | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_schedule | lineup_assembly; live_continuity; playout_handoff | 实际每日时间线 | 计划实际交付核对 | 本地日UTC区间映射；必需窗节目段组件入出点；实际素材直播腿广告提示；计划替换重播停播插播；实际时长重叠缺口；时区规则证据 | 按单调UTC实际偏移映射完整承诺日，解夏令时歧义，区分有意接受窗口缺内容；不默认24h或累加嵌套段重复。 | s; h; 状态 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_acceptance | programme_ingest; live_continuity; playout_handoff | 完整功能验收 | 接收质量证据 | 规范日版本接收方集合；完整清单可解析素材；实际直播信号；格式编码采样率声道响度政策；时序提示；实际权益；门槛结果时间戳；必需支持版本闭合 | 验证全部必需接收方实际完整承诺载荷接口质量权益，技术状态LCI预测单独非履约；保留全部失败重试未解义务。 | Item(s); s; 状态 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_cohort | channel_provision; lineup_assembly; playout_handoff | 真实群体年度桥接 | 实际结果跨期账 | 有限实际C成员全P_C；每真实终局；必需支持边界闭合；实际W完成量；在制跨期开放资源；分子范围D | 每实际成员终局必需支持闭合后方完整群体，截点未知非失败；年度W资源完成量仅期间强度，不一年分子除多年数量。 | Item(s); h; 状态 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_creation | content_creation; lineup_assembly | 历史音频准备制作 | 原始制作清单 | 原作音乐广告新闻串联软件准备c版本；W_prod,c；原始电力材料出行住宿餐食；未用录次；设备建筑持有寿命资本EOL；供应范围Y_c | 有限复用前用真实制作更新资源历史资产窗，含未成功工作；完整供应准确替代，权益费用既有免费内容不证零。 | 原生单位; h; 日历日期 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_reuse | content_creation; programme_ingest; lineup_assembly | 有限内容软件受益 | 复用跨期守恒 | Y_c；原版段出现版本；完整实际受益日版本平台功能；alpha驱动；有限有据边界；其他U跨期；已代表阶段 | 全部份额核1，分原始资产份额内容复用，不虚构未来播放无限寿命；缺受益余量明确不完整。 | 份额; 原生单位 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_calendar | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support; site_utilities | 无任务日历资源 | 唯一物理池账 | 池b交换x不重叠区间Z_x,b；内容持有存储缓存备份；录音室播出准备链路预留闲置支持；基线可变全部功能驱动；群体其他U份额P_C/W | 全部应归属区间入所选单位分子，归一前核实际实测总量正且有限驱动，实质U未覆盖期不丢。 | 原生单位; h; 份额 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_energy | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support | 交流供电损耗 | 不重叠能源计量 | 计量层级kWh历史当前时间戳；B/V负载预留全部用户；待机冷却照明校准；场址PUE/PoE充电；供应阶段 | kWh*3.6=MJ一次，场址总供电不再乘PUE；共享录音室网络供电不两计，原始制作电力先Y_c。 | kWh; MJ; h | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_assets | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support; site_utilities | 物理设备生命周期 | 存量持有年记录 | 唯一设备组件型号N不重叠存量年片；实际持有时间口径；实际模型有限日历L；kg/unit；全部使用份额；初始批货直接维修；模型EOL或实际处置运输处理 | 历史当前观测交集含闲置关机保护，有证同单位质量寿命全部功能分母，不默认每日一机或同资产阶段EOL替代叠加。 | Item(s); kg; h; year; tonne*km | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_facility | asset_support | 录音室建筑服务 | 几何寿命面积活动记录 | 总楼面A_B结构实际材料质量；持有年寿命；实际录音室共享空间时间驱动；建设LCI参考阶段；维护清洁面积事件频率；EOL运输 | 实测几何材料桥接及有限实际模型日历寿命，完整供应仅替代内含资本暖通EOL一次；清洁原生事件面积不同静态楼面。 | m2; kg; h; year; 活动量 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_materials | lineup_assembly; asset_support | 实际耗材废物 | 库存质量配方记录 | 纸碳粉种类期初到货期末退回；张数双面失败损耗面积定量kg每张；实际处理运输或模型群体EOL；其他实际化学品缺口 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 质量或有证张数*面积*定量/1000一次，实测期模型未来废物为同材料阶段替代，不两者本年。 | kg; m2; g/m2; 张 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_supplier | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support | 准确外供阶段数字工作 | 原生参考重叠矩阵 | 原作录音室软件存储播出准备链路网络维修清洁原生范围；实际字节保留副本经过时间容量SLA；地理供应者；内含电力资产设施材料EOL运输；阶段替代 | 匹配实际供应单位阶段字节层一次，不通用GB音频小时能量因子；完整LCI仅资源证据，不证真实全日支持履约真人收听。 | Item(s); h; GB; GB*h; m2 | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_utilities | asset_support; site_utilities | 实际场址流体排放 | 库存种类受纳介质 | 柴油质量库存密度；校准发电机CO2负荷时间；R134a设备新回收仓储B0/B1/P_in/P_out/W_out/I_asset/O_asset预充内部流动；各水流V/m/rho/f_water相库存物料转移；实际种类量介质；许可独立 | 物理库存流不同独立材料生产；按各水组分流平衡，含外送废水输出物料带水不假定蒸气；未知种类量介质未解，不论许可不零值默认淡水。 | kg; kg/h; h; m3; kg/m3; kg/kg | 事件状态及日历核对 | 明确实际历史制作开发运行区间，全C边界或同年度W | 全部物理池内容软件受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |


### 计算规则

全部投入权重有限，使用的分母寿命支持复用窗换算正且有限，份额在[0,1]。未知零分母未解资源不默认零；展开公式为同次最终归属归一。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | reference_provision | 声明profile_daily_assembly、完整实际电台服务日版本交接义务及accounting_frame。完整真实有限C仅每成员实际终局必需功能支持闭合后用D=N_complete,C及匹配全P_C，截点未知不变失败完成。年度吞吐用实际UTC W=[t0,t1)、H_ref经过时间及W内实际完整交接D=N_complete(W)，仅W活动年度生命周期内容份额及跨期在制支持；这是期间强度非完整多年群体生命周期。两者均留年度运行情景，不年度资源除多年数。固定产出1 Item(s)排除分母归一；D正且有限，零未知仅总量。异构实际日时长版本质量不等价1。 | cp_reference; cp_cohort; cp_acceptance; C/P_C或W; D | 限定分母及固定产出 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| calc_day | 实际广播日时间线 | 以有证实际时区规则偏移重复时刻区分，将声明本地广播日界及各必需时段节目段直播插播区间映为无歧义单调UTC。H_day=(t1_UTC-t0_UTC)/3600；H_service=duration(承诺窗在W_day并集)/3600，各底层承诺节目音频腿仍另核。不固定24h午夜月份长度听众小时换算；嵌套节目段组件表示不再累加时长，不同时间真实重复出现仍为实际排期工作。核批准计划实际替换有意停播关联方责任及意外缺口重叠，缺时钟映射承诺覆盖留未解，不自动零或接受静音。 | cp_schedule; 实际本地UTC偏移重复时刻映射; 计划实际区间 | 实际H_day/H_service及覆盖账 | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| calc_complete | 完整每日功能门槛 | 每规范电台服务日版本先验证全部必需组件录音素材或实际可解析引用、实际承诺直播贡献接口、准确时序权益质量提示及接收义务必需支持；合格为全部承诺端到端功能要求的交集，任意可用片段并集不完成一日。随后同产品重试镜像副本备用腿元数据别名行政版本去重。实质不同委托版本须明确产品身份资源守恒，不每修订一产出。仅年度按实际合格完成t落W计，未来直播排期通用传输回执非完成。全C每真实成员支持实际闭合，全部失败拒用部分工作仍入匹配分子。 | cp_reference; cp_acceptance; cp_schedule; cp_cohort; 真实结果支持账 | N_complete,C或N_complete(W) | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| calc_calendar | 无任务物理日历池 | 每唯一原生交换池x,b在不重叠实际区间测Z_x,b，含内容持有存储备份缓存、录音室播出准备链路预留闲置监听支持未成功工作。核Z_x,b=sum_C a_b,C*Z_x,b+a_b,other*Z_x,b+a_b,U*Z_x,b，完整有限非负份额合计1。基础预留可变负荷分别用有理完整正且有限驱动，不仅完成日数音频秒；C含全P_C全部应归属b及任务前间，年度仅W交集有证边界跨期账；实质U未覆盖期阻完整。历史制作池先Y_c，不又当前运行。 | cp_calendar; Z_x,b; 完整份额驱动; P_C/W | 守恒原生资源 | `itu-l1410-2024` |
| calc_creation | 历史原作准备 | 各实际原作音乐广告新闻串联软件更新准备c定真实W_prod,c，按源研究录音编辑未成功未用录次及全部实际电力材料出行住宿餐饮运输、设备建筑服务制造初始货运EOL建原始Y_x,c。内容复用前算历史存量持有窗寿命贡献，不用当前交付W设备。物理源池跨全部原作当前运行其他U分一次，完整供应替代准确已含阶段；既有免费重复内容非零也非每日重造整原作。缺实际制作范围历史留缺口不零。 | cp_creation; 原始活动; W_prod,c; cp_assets; cp_facility; 供应 | 有限复用前原始Y_x,c | `ebu-tech3367-2014`; `itu-l1410-2024` |
| calc_reuse | 原作重播软件复用 | Y_c跨完整实际原版版本段在日版本平台功能使用、其他U及跨期守恒，sum alpha=1且有限有据边界驱动。X_x,C含sum_c alpha_c,C*Y_x,c；年度仅有据W受益份额，不每年整Y_c或W分母配全群体资源。专属完整C资源配全C分母，年度子集跨年核余份额；原始Y_c内设备设施份额与Y_c的alpha不同各一次。不无限寿命虚构未来重播零价捷径，实际重复处理存储是仅一次额外真实工作。 | cp_reuse; Y_c; 有限完整受益驱动alpha跨期; 口径D | 守恒原作准备贡献 | `itu-l1410-2024`; `ebu-tech3367-2014` |
| calc_energy | 交流供电损耗 | 各不重叠实际供电计量池在正确历史所选口径，以有证基线预留可变工作按全部功能分；E_ref,MJ=3.6*sum_b 已分E_b,kWh/D。实测场址投入已含冷却照明供电损耗，不再PUE或重复设备供电PoE充电。采购完整云录音室网络阶段核一次，音频秒GB单独不证能量；W_prod,c电力先Y_c，不默认功率24h日。 | cp_energy; 校准kWh层级; 实际完整驱动; 口径D | 每声明的参考流的MJ | `itu-l1410-2024` |
| calc_storage | 实际内容存储 | 存储GB*h=integral 匹配保留字节(t)/10^9*dt_h，按实际逻辑物理副本复制备份等级保留约定。含旧拒用任务前间持有及有限支持义务，供应已物理副本不再复制因子；原生供应价格流量容量单独不证保留能量每日完成。历史内容池适用时经Y_c复用，完整运行池经所选日历归属，除D一次。 | cp_supplier; cp_calendar; 字节副本保留时间; 口径D | 每声明的参考流的GB*h | `itu-l1410-2024` |
| calc_transfer | 贡献交接实体运输 | 每实际数字接口方向定义一次计数层终点边界，同穿越跨路由计量重复观测去重，保留全部真实上传重试备用直播文件字节；仅供应参考匹配时GB=sum实际原生层字节/10^9，不应用字节帧混用传输供应重叠或推能量。实体货运tonne*km=实际匹配kg/1000*路线km，人公里用实际人数距离及有理载客共享换算一次。资本初始货运按同持有寿命份额，真实制作直接维修运输留实际口径不又资本化，处理运输有证或缺口。 | cp_supplier; cp_creation; cp_assets; 字节kg/km载客; 口径D | 每声明的参考流的原生传输运输 | `itu-l1410-2024`; `ebu-tech3367-2014` |
| calc_handoff | 实际交接必需支持 | 实际独立供接收设备状态监听必需检查支持按全部主动离线并发功能用完整正且有限驱动分，实际待机准备作日历基线。通用网络成功文件回执不证完整每日载荷直播权益质量义务；内嵌集成完整供应设备供电损耗移除一次。兑现承诺编排必需支持属主范围，自主下游分发收听另声明扩展，不推真人听众小时。 | cp_acceptance; cp_assets; cp_calendar; 实际设备支持范围D | 每声明的参考流的原生交接资源 | `ebu-tech3401-2023`; `itu-l1410-2024` |
| calc_normalize | 全部非参考行 | 各原生交换x按准确完整实际C/P_C或年度W，以守恒原始内容准备贡献加全部应归属直接日历供应资产设施材料资源且准确阶段替代建X_x，A_x=X_x/D。展开式为同次最终归属归一，不又除或重复复用资本份额；固定产出1 Item(s)排除。量份额有限，使用D年寿命复用窗密度换算负荷载客全部使用分母正且有限、份额[0,1]。D零未知仅总量，实质未解范围阻完整，不作零负担；全群体年度吞吐不可加不暗作等价。 | 全部采集协议; 所选口径; 守恒资源D | 每声明的参考流的最终原生数量 | `itu-l1410-2024` |
| calc_variants | 每日版本接收副本 | 规范日身份含实际电台服务日版本规格，保留关联修订接收义务组件清单；仅整必需功能路线合格后对重复表示取并集。独立委托版本留实际增量工作及分配共同Y_c日历资源，同等重传备用元数据副本不新增日但保留物理工作；完整受益份额含未选失败版本其他U，不每版本独立全额共同原作。 | cp_reference; cp_schedule; cp_acceptance; cp_reuse; 身份份额账 | 唯一限定每日版本及守恒贡献 | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| calc_assets | 设备设施 | 唯一实际资产g在正确历史有限期任务F内按存量变化日历年拆不重叠s；t_g,s=duration_hours(F与held_g与s之交)/actual_hours_in_reference_year_s。L_g为同约定有证正且有限实际或明确模型日历使用寿命，不用通电年已过年龄持续电台运营。等效制造=sum_s N_g,s*t_g,s/L_g，含持有闲置关机保护，全部角色一次分。初始设备货运用同因子实际tonne*km批货份额。模型EOL用实测匹配kg每件及处理运输一次，实测期处置为同资产阶段另标替代不相加。完整供应已摊EOL阶段替代所含资源，最终量除D一次。资源寿命EOL模型不证明未来节目服务实际履约。 | cp_assets; 实际持有/年片; N/t/L; kg/unit; 批货; 全部使用; 核算窗; D | 每声明的参考流的Item(s)、kg或tonne*km | `itu-l1410-2024`; `ebu-tech3367-2014` |
| calc_utilities | 实际场址流体排放 | 柴油按实际库存质量桥接，化石CO2=sum校准负荷特定kg/h*实际匹配h，含测试启动。R134a边界为所代表设备及场内新料回收仓储：E=B0+P_in+I_asset-B1-P_out-W_out-O_asset。B0/B1含设备仓储库存，P_in外部散装产品，P_out外运可用散装产品，W_out外运散装回收废物，I_asset/O_asset进出设备内含充注。完整设备LCI内工厂预充是库存I_asset但不再独立制冷剂生产投入，随设备外运充注不又算散装P_out/W_out。已抽出充注从O_asset扣除，内部回收复充转移抵消。不由采购推空气损失，负残差不闭合须调查。水用水组分kg：W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage。各液流分别W_i=V_i*rho_i*f_water,i，采用自身温度组成、正且有限密度及[0,1]有限份额；原生液质量用m_i*f_water,i，原生蒸气飘水水kg已是W_i。库存状态分别求。投入排污原生m3与基本流水kg分开，各桥接仅转一次，不原体积混加后套单密度或把未知残差全作蒸气。夹带溶质另设种类。每实际公用行进适用阶段日历池，再按所选口径归属除D一次。 收集清洁废水为外送处理输出，不是供水投入直接水排放；湿物料产品各带自身W_other_out水质量，不自动归蒸发。 | cp_utilities; 库存预充; 校准实际排放; 各流水质量; 日历份额D | 每声明的参考流的kg或m3 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| calc_facility | 录音室建筑服务 | 实际建筑B用实测总建筑面积A_B及准确建设LCI范围，在F内不重叠持有年片求f_B,p=sum_s duration_hours(F与held_B与s之交)/actual_year_hours_s/L_B*a_p,s，L_B为正且有限有证实际模型日历寿命。建设资源量=A_B*f_B,p；独立EOL材料i=M_i,B*f_B,p，用实测匹配总材料质量或一次有证质量面积桥接。有据物理空间时间状态相关a_p,s按各片核全部建筑功能其他U，不通用kg/m2或每份每日编排一建筑。完整生命周期供应替代内含资本EOL暖通阶段；实际期拆除另标替代，不与模型EOL相加，退役收集处理运输须覆盖或缺口。实际维护任务、实清洁面积事件合计为直接期活动，匹配供应频率单位不再乘两次；最终所选窗资源除D一次。 | cp_facility; 实际A_B/M_i,B/持有/年/L_B; a_p,s; 供应范围; 直接活动; D | 每声明的参考流的原生m2、kg或活动量 | `ebu-tech3367-2014` |
| calc_materials | 实际耗材废物 | 完整供应外用碳粉节目单纸实际实测质量库存配方。纸kg=实际张数*area_m2*grammage_g_m2/1000或有证kg每张，双面失败页不自动等于纸张数。期初+到货+未用调入−期末−退回−未用调出与使用损耗废物核对，干湿添加剂面积桥接须实际组成几何。同材料阶段实测期废物与群体消耗交付材料模型未来EOL替代，不把模型未来处置称本年或两者加，也不由模型推实际支持履约。其他实际处理化学种类包装缺失须原子行或缺口。按正确历史期间任务贡献归属除D一次。 在同一批次、计量状态和期间内，收货、退回与未用调拨互斥。完整调拨不计耗用或损失，接收方承接原数量、已记账历史及未记制造负担。控制边界内的调拨相抵。 | cp_materials; 库存/质量/配方/张数/面积/定量; EOL情景; 核算窗; D | 每声明的参考流的原生材料量 | `ebu-tech3367-2014` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_function | 全日版本实际质量 | 匹配实际电台服务日界UTC夏令时重复时刻区分、时长完整组件直播提示权益技术义务全部必需接收方；异构日版本质量不等价。节目单文件传输成功单独不证全日真人收听。 | cp_reference; cp_schedule; cp_acceptance |
| dq_scope | 实际群体历史日历完整性 | 完整C须每真实成员终局必需支持实际闭合，截点未知供应LCI预测非履约；仅年度W强度有跨期在制匹配内容资本份额。真实历史Y_c有限复用全部无任务日历池核入单位；缺实质历史质量支持资源阻完整。 | cp_cohort; cp_creation; cp_reuse; cp_calendar |
| dq_physical | 实际原生物理资源 | 实测唯一设备设施存量持有年寿命质量面积、原生能源材料运输维修EOL准确供应替代。同资产阶段实测处置模型EOL替代；完整制冷剂预充各水流质量含废水物料带水。实际未许可意外排放纳入，未知种类量介质不零值默认淡水蒸发。 | 声明采集协议 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_reference | 限定每日编排 | 须一个实际完整同质电台服务日版本质量权益交接及固定1 Item(s)，不节目文件接收方重试听众倍数24h默认未限定日等价；参考产品UUID未验证。 | `unsd-cpc3-2025` |
| vr_time | 实际每日时间线 | 解决本地日UTC夏令时重复时刻映射及实际完整必需时段直播腿素材提示、计划替换有意缺口实际时长；任意可用片段预订信号传输回执单独不通过全日门槛。 | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| vr_frames | 实际结果口径闭合 | 完整C每实际成员终局必需支持闭合，截点未知非失败完成，供应LCI未来预测非表现；仅年度W资源完成年度内容资本份额须跨期在制，不作全群体生命周期；D零未知仅总量。 | `itu-l1410-2024` |
| vr_history | 制作复用日历守恒 | 真实历史原始Y_c后有限复用，完整全部功能受益跨期U，且全部任务前间闲置预留池入单位分子；不当前W代历史制作设备、无限原作寿命、虚构未来播次或每重播整原作重复；缺实质范围历史时间阻完整。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| vr_units | 有限原生资源阶段 | 量份额有限，使用D年寿命复用换算密度载客全部使用负荷分母正且有限、份额[0,1]；原生字节保留实体质量面积供应阶段匹配一次。观测持有存量片、初始资本货运或实际维修、同资产阶段模型EOL或实际处置分开。 | `itu-l1410-2024` |
| vr_releases | 实际流体排放 | 核设备仓储预充制冷剂库存及各流水组分质量，含实际液态飘水蒸气废水物料带水其他转移；实际未许可意外排放纳入，未知种类量介质未解，不零值淡水蒸发。 | `ebu-tech3367-2014`; `itu-l1410-2024` |
| vr_claims | 声明来源限制 | 结构检查技术元数据不建立科学法律EBU/ITU批准、技术图精确归类、任意字节每日完成实际播送真人收听；来源供有限背景非通用音质功率复用寿命因子，未验证UUID历史质量支持资源缺口明确。 | `unsd-cpc3-2025`; `ebu-tech3401-2023`; `itu-l1410-2024` |
| verify_stock_transfers | calc_materials | 逐批核对调出与接收记录，查明差额后再结账，不得把未解释差额当成损耗。 | `unsd-cpc3-2025`; `ebu-tech3401-2023`; `itu-l1410-2024` |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 完整限定每日广播频道编排生命周期清单，明确完整实际群体或年度吞吐口径 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 实际匹配电台服务日时长源直播广告版本技术权益接收质量交接边界，声明时链接独立下游分发收听 |
| excluded_use | 单原作歌曲短篇通用日小时等价、发射覆盖订户交付听众小时足迹真人注意力；历史支持实质资源未解时整生命周期 |
| required_metadata | 全部参考限定、实际日时间线门槛义务结果、口径C/P_C/W/D跨期在制、真实Y_c有限复用日历其他U、原生供应阶段实际模型设备设施材料运输EOL实际排放 |
| required_quality_disclosure | 实际模型资源范围不确定性、时序夏令时必需内容质量权益支持证据、缺历史日历份额、未解身份介质、重叠下游来源限制 |
| update_trigger | 实际电台日版本格式权益质量直播混合交接义务、历史原作版本复用支持情景、硬件设施供应能源材料冷却实际排放变化 |


## 11. 数据来源

| 来源标识 | 类型 | 参考 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025,PDF444,84611–84631. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 每日广播编排供他人分发及原作播送分发邻类边界，不给环境数量系数 |
| ebu-tech3401-2023 | official_guidance | EBU Tech3401 Guidelines for Radio production and distribution in accordance with EBU R128,November2023,1.2,2/Figure4,3 and4opening,PDF6–8. https://tech.ebu.ch/docs/tech/tech3401.pdf | 条件节目段组件文件直播工作流元数据背景，内部制作分发图非CPC归类；未采用通用响度目标架构能量表现因子 |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production Overview,November2014,Scope PDF5,2.2opening PDF7 and3.1 PDF8. https://tech.ebu.ch/docs/tech/tech3367.pdf | 仅有年代限制制作资源类别计量过程背景，明确非播送分发；未采用旧气候数字削减案例能量质量寿命因子，详细生命周期公式为前景作者方法 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 仅ICT年度情景设备软件服务生命周期分配背景，每日完整性时间内容资源公式为声明前景作者方法，不是整广播运营符合通用因子 |
