---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-channel-programmes
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 电视频道节目每日编排

## 1. 范围与适用性

本PCR覆盖供他人分发的电视频道节目与播送每日编排整个UN产品类别，跨品牌题材商业模式及真实录播、直播、混合、文件、信号交接路线。完整对象为一个指定频道编辑区域语言版本真实运营日的全部承诺节目、广告、重播、连续性与直播组成，不是一段节目、仅排表元数据、授权、公众播送或观众日。

参考产出为一个同质完整频道日编排，不默认全天24h；按真实时区UTC日历边界和夏令时消歧，明确实际排播与停播窗、全部接收者合同质量验收及必需支持。不同媒体时长版本端点不可仅按件数假定可比。历史来源制作先完整资源再有限复用；保留全部失败、重试、预取、缓存、日前日间持有、预留与闲置。完整群体与年度吞吐分开。详细日历群体来源实物方程为有记录前景作者方法，非技术规范通用能耗或当前质量默认。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-channel-programmes |
| classification_refs | CPC3.0 84622 |
| covered_products | 完整每日电视频道编排，供他人分发；真实预录直播混合路线 |
| excluded_products | 单节目原作84612；播送84631；订户多频道访问；流内容84332；仅排表占位授权或观众使用 |
| representative_product | 一个指定完整频道日版本及所有约定接收端实际验收支持 |
| production_route | 来源权益接入→排表广告连续性直播组装→仅实际所需画面声音适配→质检→完整分发者交接支持 |
| market_state | 真实完整已验收每日编排，不推公众播出观看法律科学批准 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 向约定他人分发者提供一个指定完整电视频道日编排 |
| How much | 1 Item(s) |
| How well | profile_daily_assembly；准确频道编辑区域语言版本、完整节目广告直播连续性组成、画面帧率音轨同步字幕权益及真实全部接收端质量门槛；非跨质量层自动等同 |
| How long or cycle | 真实运营日本地与UTC边界含时区偏移夏令时、排播停播窗；完整C/P_C或明示年度W吞吐并跨期在制支持，非固定24h |
| reference_flow_link | channel_day |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 指定完整电视频道日节目编排 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 频道编辑区域语言版本；运营日本地始末、IANA时区UTC偏移及UTC时刻含夏令时停播窗；最终排表修订及完整节目广告重播连续性直播组成；真实画面帧率画幅音轨同步字幕元数据权益质量层；文件直播混合路线及全部约定接收者接口验收支持门槛；真实来源制作W_src,c/Y_c及有限复用；C/P_C/D或年度W/D含期初期末跨期失败在制支持；完整日历S原生资源池频道日其他未解份额；供应原生单位阶段实际履约；真实存量持有日期寿命质量全用途资本维修EOL；实际释放物种介质及水组分转移；明确限制不确定 |

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| day_count | channel_day | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 固定1完整同质频道日，D仅实际完整；非节目媒体小时下载权限观众数，参考产品UUID未解决。 |
| native_energy | ingest_power; schedule_power; quality_power; support_power | 净热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | MJ=3.6*kWh；能量组93a60a57-a3c8-11da-a746-0800200c9a66，仅实际<1kV兼容地点年份消费组合终端含损耗边界；不叠已含损耗。 |
| native_time_data | 媒体日历工作存储链路 | 时间与信息量 | s; h; GB; GB*h | 真实UTC经过与媒体时间线工作h分开；GB=10^9字节，GiB=2^30；存储积分真实小时，不固定月日或媒体字节换能耗。 |
| native_mass | 实物水材料 | 质量体积 | kg; m3 | 实测kg/Item(s)及线长kg/m；各流正有限密度及水分数[0,1]，材料内含水与蒸汽直排分开。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 指定频道日版本完整组成源历史真实日历路线质量全部接收端 |
| starting_condition_role | 完整上游来源资源与频道编排实际履约支持，不以既有内容为零 |
| product_classification_scope | 供他人分发的每日电视频道节目编排 |
| recursive_input_rule | 同类既有编排投入须声明来源版本范围及有限份额，准确LCI替代已含阶段一次，不递归双计 |
| upstream_dataset_requirement | 真实历史Y_c及有限复用、来源直播制作、场址设备供应制造使用EOL或缺口；LCI不证履约 |
| disclosure | 频道编辑区域语言版本；运营日本地始末、IANA时区UTC偏移及UTC时刻含夏令时停播窗；最终排表修订及完整节目广告重播连续性直播组成；真实画面帧率画幅音轨同步字幕元数据权益质量层；文件直播混合路线及全部约定接收者接口验收支持门槛；真实来源制作W_src,c/Y_c及有限复用；C/P_C/D或年度W/D含期初期末跨期失败在制支持；完整日历S原生资源池频道日其他未解份额；供应原生单位阶段实际履约；真实存量持有日期寿命质量全用途资本维修EOL；实际释放物种介质及水组分转移；明确限制不确定 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| boundary_category | 全类别 | 覆盖供他人分发的电视频道节目与播送每日编排，跨品牌题材商业模式。一个完整每日编排不是单节目原作84612、播送84631、多频道订户访问或视频流内容84332；编排内排表本身不等于公众播送服务。 | unsd-cpc30-tv-channel |
| boundary_profile_daily | profile_daily_assembly | 一个Item(s)为指定频道编辑区域语言版本真实运营日完整编排，全部承诺节目广告重播连续性直播组成时序提示质量权益及全部接收者验收支持实际兑现。体现可为真实已验收文件信号混合媒体，或合同中实际完整可用已验收控制来源引用包；每引用素材信号须真实可向接收者提供解析，必需支持已履约。仅计划排表EPG未来未履约直播槽位不可用引用非完整；副本表示端点不新增频道日，不同日窗版本质量分层。 | unsd-cpc30-tv-channel; itu-l1410-2024 |
| boundary_day | 真实运营日 | 记录频道运营日本地边界时区规则版本UTC偏移及唯一UTC时刻；真实经过时长由时刻推导，重复缺失本地时刻须消歧，适用时声明闰秒约定，不默认24h。覆盖全部约定排播窗及有据停播段。不同编辑区域语言版本独立声明层，编码副本不新增频道日。 | unsd-cpc30-tv-channel |
| boundary_route | 录播直播混合交接 | 纳入真实接入权益元数据核对、节目广告重播连续性直播排表、仅实际实施的适配转码、预览播放自动化、画面声音同步字幕质检、完整交接必需支持。排表EPG未来直播预留位授权文件字节回执缓存片段本身非承诺编排；直播须实际完整已验收信号时序提示资源接口证据，文件检查不证直播验收。BBC2020历史AS-11文件质检仅条件示例，绝非当前通用或直播默认。 | unsd-cpc30-tv-channel; bbc-file-quality-2020; rfc9111-2022 |
| boundary_sources | 节目广告连续性软件来源 | 采购自有重播档案节目广告连续性软件组成先保留真实历史W_src,c内完整上游制作资源Y_c，再有限守恒复用；含原始能源持有设备资本EOL真实材料出行支持。免费私有已制许可非零资源证明。设备归属与来源受益共享属不同对象各一次；目标新编排工作非另整来源原作。直播制作以匹配自有供应阶段明确纳入或缺口。 | itu-l1410-2024 |
| boundary_frames | 完整群体与年度吞吐 | 真实完整C须每成员真实终局、每约定接收者所选完整频道日门槛及全部实际必需支持履约闭合，并匹配全部期间P_C；截点未知行政关闭供应LCI预测非闭合。期间吞吐仅同年度W资源贡献和实际完成量，含期初末跨期在制未来支持桥接，非跨期完整群体生命周期；两口径均报年度总量零产出期。设备模型寿命EOL另属清单约定。 | itu-l1410-2024 |
| boundary_calendar | 完整原生日历池 | 完整有限S含无请求日前日间来源持有存储备份环境人员IT预留闲置待命故障切换失败任务支持；不重叠原生日历池按全部真实频道日其他未解受益守恒进入单位分子，不能仅年度披露。零活动不删正基线，不虚构未来频道日或无限来源寿命平池；相关未解池时间阻完整生命周期。 | itu-l1410-2024 |
| boundary_supplier | 真实配置供应阶段 | 准确供应环境节目直播制作存储软件链路运输维修等服务仅替代已含自有阶段资源一次；原生h/GB/GB*h质量端点阶段须匹配实际履约。卫星发射地面终端车辆网络设施设备能源EOL完整阶段或缺口。完整供应LCI是资源证据，绝非接收实际验收或未来必需支持证明。 | itu-l1410-2024 |
| boundary_downstream | 合同端点扩展 | 主要门槛为全部约定分发者端点完整每日编排验收且必需支持实际闭合；若端点要求则含真实解码接口核验。公众播送分发观众使用与自主后续档案复用为独立扩展及自身证据；若明示承诺播出后续支持，不能把门槛移到字节而排除。不推已播观看注意。 | unsd-cpc30-tv-channel; itu-l1410-2024 |
| boundary_releases | 真实实物释放 | 全部有据实际许可未许可意外释放按物种数量受纳介质记录，合规另作元数据；外送处理废水为废物产出；产品材料食品废物贮存内含水为组分转移，非空气蒸汽或默认残差；未知质量去向为缺口非零淡水。条件设备材料化学废物须独立实际原子行或明确缺口。 | itu-l1410-2024 |

## 6. 过程清单结构

每卡仅为实际存在时的一个原子交换；不存在须证据，未列实际材料设备物种须另具体卡或未解缺口。完整供应包替代已含范围，非每频道日必需设备或公用。

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| assembly | 来源接入排表组装 | required | 真实自有或准确供应阶段，含失败闲置；公用仅实际存在 | supporting | 归属后每参考流 |
| quality_handoff | 画面声音质检完整交接 | required | 真实自有或准确供应阶段，含失败闲置；公用仅实际存在 | reference | channel_day |
| support | 日历持有编排支持 | required | 真实自有或准确供应阶段，含失败闲置；公用仅实际存在 | supporting | 归属后每参考流 |
| site_utilities | 条件场址公用释放 | conditional | 真实自有或准确供应阶段，含失败闲置；公用仅实际存在 | supporting | 归属后每参考流 |

### 过程：来源接入排表组装（`assembly`）

#### 输入

##### 产品流

###### 接入组装低压用电（`ingest_power`）

真实节目广告直播连续性素材接入核对文件元数据准备组装工作窗电量，保留失败未用任务及日前闲置预留；仅真实兼容<1kV终端供电，供应已含交付损耗一次。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_ingest_power)
  - 上限：max(H_ingest_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 ingest_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 频道排表组装工作（`scheduling_work`）

指定完整每日电视编排实际排表编辑任务h，含修订失败核对；工作时间不是节目媒体时长公众播出或另一频道日，准确供应资源阶段替代已含自有。

- 选定流：电视频道排表组装服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_creation`
- 来源：`itu-l1410-2024`

###### 采购电视节目原作（`programme_original`）

真实指定预录节目原作版本部分质量，含档案重播内容，上游真实制作清单再有限守恒份额；免费私下未公开授权不证零资源；重复排放复用同原作，不另整制作，不同来源对象范围明确。

- 选定流：供编排的电视节目原作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 供编排的广告内容原作（`advertising_original`）

实际按权益义务纳入的指定广告版本创作范围，含上游真实创作适配资源或准确LCI份额，不以许可费作能源或空占位作已交广告；重复广告位置不另新原作。

- 选定流：电视广告内容原作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_advertising_original)
  - 上限：max(H_advertising_original)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 advertising_original
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 频道连续性图文原作（`continuity_original`）

实际指定连续性台标宣传片过场图形音频组合版本及真实创作来源范围复用；自有新覆盖层与既有素材分开，不同时整原作加直接重复工作；此为一个指定组合，不是集合选择。

- 选定流：电视频道连续性内容原作
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_continuity_original)
  - 上限：max(H_continuity_original)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 continuity_original
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 节目权益元数据访问（`metadata_access`）

声明日真实配置权益元数据节目表访问h及供应资源范围；权限EPG元数据本身不交完整节目编排，不证上游内容制作最终交接。

- 选定流：配置节目权益元数据访问服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 制作笔记本电脑制造份额（`production_laptop`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 制作智能手机制造份额（`production_phone`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 排表交接前播出准备低压用电（`schedule_power`）

真实每日排表预览组装交接前播放自动化连续性及直播集成电量；仅真实配置工作状态，透传不默认转码；保留闲置预留故障切换测试，无媒体分钟字节功率因子，仅兼容真实<1kV。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_schedule_power)
  - 上限：max(H_schedule_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 schedule_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 真实直播节目制作贡献（`live_programme_production`）

频道编排真实采购或合制的上游直播节目制作，按配置任务人员服务h及完整制作阶段资源或明确缺口；这是原作内容制作工作，不同于编排播放工作及媒体播时。已实现直播组成接口权益接收验收必需支持须真实证据，供应LCI不证未来表演。

- 选定流：配置电视直播节目制作服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`

###### 配置编排播放环境可用服务（`assembly_environment`）

真实配置接入排表媒体连续性质检环境预留使用h，含闲置故障零交付；准确设施机架设备软件能源维护EOL替代所含自有；作为交接前编排投入非公众传输，未覆盖生命周期为缺口。

- 选定流：配置电视编排播放环境可用服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_assembly_environment)
  - 上限：max(H_assembly_environment)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 assembly_environment
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 真实直播素材链路（`live_contribution_link`）

真实来源至编排或编排至合同交接链路，明确端点容量质量原生预留使用h，保留基线失败；内容制作与运输分开，完整供应终端车辆网络卫星制造发射地面能源EOL仅替代已含，缺证据仍缺口。

- 选定流：配置电视直播素材链路服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_live_contribution_link)
  - 上限：max(H_live_contribution_link)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 live_contribution_link
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作调音台制造份额（`production_mixer`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：音频调音台
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 监听耳机制造份额（`production_headphones`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：监听耳机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 制作铁路出行（`production_rail`）

实际相关人公里，匹配路线等级地理完整燃料车辆基础设施供应范围。保留未成功出行及有据共享行程载客分母；自有行程模型替代匹配完整运输模块，不再加内含燃料资产，不设通用距离航空乘数。

- 选定流：旅客铁路运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_travel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_rail)
  - 上限：max(H_production_rail)
  - 单位：passenger*km
  - 基准：每参考流，按 qa_matched_records 独立核对 production_rail
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作航空出行（`production_air`）

实际相关人公里，匹配路线等级地理完整燃料车辆基础设施供应范围。保留未成功出行及有据共享行程载客分母；自有行程模型替代匹配完整运输模块，不再加内含燃料资产，不设通用距离航空乘数。

- 选定流：航空旅客运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_travel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_air)
  - 上限：max(H_production_air)
  - 单位：passenger*km
  - 基准：每参考流，按 qa_matched_records 独立核对 production_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作汽车出行（`production_car`）

实际相关人公里，匹配路线等级地理完整燃料车辆基础设施供应范围。保留未成功出行及有据共享行程载客分母；自有行程模型替代匹配完整运输模块，不再加内含燃料资产，不设通用距离航空乘数。

- 选定流：乘用车旅客运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_travel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_car)
  - 上限：max(H_production_car)
  - 单位：passenger*km
  - 基准：每参考流，按 qa_matched_records 独立核对 production_car
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作住宿客夜（`accommodation`）

仅实际制作相关客夜，原生一人夜须真实同住日期地点质量完整供应范围；保留未成功出行，不设每节目每人住宿，不重复完整人员出行包。

- 选定流：酒店客夜住宿服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_travel`
- 来源：`itu-l1410-2024`

###### 配置制作餐食供给（`catering_meal`）

仅实际指定餐次菜单份量原生供应计数，含食材包装水废物或缺口；服务替代所含食品材料水废物，不设通用餐或人体代谢因子。食品材料带入带出内含水为材料转移，不推为空气蒸发。

- 选定流：配置制作餐食供给服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_materials`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_catering_meal)
  - 上限：max(H_catering_meal)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 catering_meal
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 制作笔记本电脑退役份额（`production_laptop_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_laptop_waste)
  - 上限：max(H_production_laptop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作智能手机退役份额（`production_phone_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_phone_waste)
  - 上限：max(H_production_phone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_phone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作调音台退役份额（`production_mixer_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废音频调音台
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_mixer_waste)
  - 上限：max(H_production_mixer_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_mixer_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 监听耳机退役份额（`production_headphones_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废监听耳机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_headphones_waste)
  - 上限：max(H_production_headphones_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_headphones_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：画面声音质检完整交接（`quality_handoff`）

#### 输入

##### 产品流

###### 画面声音质检交接低压用电（`quality_power`）

真实画面声音同步字幕元数据符合性检查、真实所需适配及接收交接支持，含失败重做版本完整待命池，不是观众电视用电；仅兼容真实<1kV，不重复供应设施充电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_quality_power)
  - 上限：max(H_quality_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 quality_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置画面声音适配质检（`adaptation_qc`）

实际配置画面音频帧率画幅字幕元数据适配质检任务h及准确供应阶段资源；仅计真实操作，透传文件不虚构转码；保留失败测试返工资源，BBC历史文件检查仅条件例非全球默认阈值。

- 选定流：配置电视画面声音适配质检服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_creation`
- 来源：`itu-l1410-2024`

###### 编排自动化软件贡献（`assembly_software`）

实际排表自动化媒体管理质检软件版本，含原始开发资源来源有限守恒复用或匹配LCI；已含供应整工作站阶段不再叠加，许可费用不证生命周期资源。

- 选定流：配置电视频道编排软件包
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_sources`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_assembly_software)
  - 上限：max(H_assembly_software)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 assembly_software
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 画面声音编排工作站制造份额（`finish_workstation`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：计算机工作站主机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 制作显示器制造份额（`finish_display`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：电脑显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 录音室监听扬声器制造份额（`studio_monitor`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：有源录音室监听扬声器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 视频输入输出接口制造份额（`video_io`）

完整工作站解码器供应范围外真实编排质检独立视频接口卡，实测存量持有寿命全用途份额。

- 选定流：视频输入输出接口卡
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 帧同步器制造份额（`frame_synchronizer`）

仅真实实施直播文件集成时序对齐。 仅完整供应工作站总成外实际独立实物，实测唯一存量持有片寿命全用途及真实阶段日期，不设每频道每日电视观众一台。

- 选定流：视频帧同步器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 素材解码器制造份额（`contribution_decoder`）

真实合同来源客户接收解码核验，不是家庭接收机。 仅完整供应工作站总成外实际独立实物，实测唯一存量持有片寿命全用途及真实阶段日期，不设每频道每日电视观众一台。

- 选定流：专业视频素材解码器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 媒体转码器制造份额（`media_transcoder`）

仅真实独立转码适配硬件，透传不默认此设备。 仅完整供应工作站总成外实际独立实物，实测唯一存量持有片寿命全用途及真实阶段日期，不设每频道每日电视观众一台。

- 选定流：视频转码设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 编排播放服务器制造份额（`playout_server`）

真实交接前自动化播放集成，不计整个公众播送方。 仅完整供应工作站总成外实际独立实物，实测唯一存量持有片寿命全用途及真实阶段日期，不设每频道每日电视观众一台。

- 选定流：电视播放服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 字幕处理器制造份额（`caption_processor`）

真实独立字幕插入或核验硬件，不默认全部路线。 仅完整供应工作站总成外实际独立实物，实测唯一存量持有片寿命全用途及真实阶段日期，不设每频道每日电视观众一台。

- 选定流：隐藏字幕处理设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 视频路由交换机制造份额（`video_router`）

真实基带IP制作路由设备，与另测通用网络路由器区别。 仅完整供应工作站总成外实际独立实物，实测唯一存量持有片寿命全用途及真实阶段日期，不设每频道每日电视观众一台。

- 选定流：专业视频路由交换机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 完整电视频道日编排（`channel_day`）

选定质量路线口径中，一个指定频道编辑区域语言版本及真实运营日范围，全部承诺节目直播广告连续性组成与交接支持义务实际兑现的恰好1 Item(s)，非单节目仅排表占位、默认24h、重复表示公众播出或观众日。

- 选定流：指定完整电视频道日节目编排
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_day`
- 来源：`unsd-cpc30-tv-channel`

##### 废物流

###### 画面声音编排工作站退役份额（`finish_workstation_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废计算机工作站主机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_finish_workstation_waste)
  - 上限：max(H_finish_workstation_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 finish_workstation_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作显示器退役份额（`finish_display_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_finish_display_waste)
  - 上限：max(H_finish_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 finish_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 录音室监听扬声器退役份额（`studio_monitor_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废有源录音室监听扬声器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_monitor_waste)
  - 上限：max(H_studio_monitor_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_monitor_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 视频输入输出接口退役份额（`video_io_waste`）

同真实视频接口卡，实测kg/Item(s)及匹配持有寿命份额；同资产阶段模型EOL实处置互斥，完整供应处理替代已含。

- 选定流：废视频输入输出接口卡
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_video_io_waste)
  - 上限：max(H_video_io_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 video_io_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 帧同步器退役份额（`frame_synchronizer_waste`）

同实物配置，模型EOL用实测kg/Item(s)及匹配持有寿命份额一次，或同资产阶段有日期实退役贮存处理互斥替代；完整供应运输防重。

- 选定流：废视频帧同步器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_frame_synchronizer_waste)
  - 上限：max(H_frame_synchronizer_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 frame_synchronizer_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 素材解码器退役份额（`contribution_decoder_waste`）

同实物配置，模型EOL用实测kg/Item(s)及匹配持有寿命份额一次，或同资产阶段有日期实退役贮存处理互斥替代；完整供应运输防重。

- 选定流：废专业视频素材解码器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_contribution_decoder_waste)
  - 上限：max(H_contribution_decoder_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 contribution_decoder_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 媒体转码器退役份额（`media_transcoder_waste`）

同实物配置，模型EOL用实测kg/Item(s)及匹配持有寿命份额一次，或同资产阶段有日期实退役贮存处理互斥替代；完整供应运输防重。

- 选定流：废视频转码设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_media_transcoder_waste)
  - 上限：max(H_media_transcoder_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 media_transcoder_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 编排播放服务器退役份额（`playout_server_waste`）

同实物配置，模型EOL用实测kg/Item(s)及匹配持有寿命份额一次，或同资产阶段有日期实退役贮存处理互斥替代；完整供应运输防重。

- 选定流：废电视播放服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_playout_server_waste)
  - 上限：max(H_playout_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 playout_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 字幕处理器退役份额（`caption_processor_waste`）

同实物配置，模型EOL用实测kg/Item(s)及匹配持有寿命份额一次，或同资产阶段有日期实退役贮存处理互斥替代；完整供应运输防重。

- 选定流：废隐藏字幕处理设备
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_caption_processor_waste)
  - 上限：max(H_caption_processor_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 caption_processor_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 视频路由交换机退役份额（`video_router_waste`）

同实物配置，模型EOL用实测kg/Item(s)及匹配持有寿命份额一次，或同资产阶段有日期实退役贮存处理互斥替代；完整供应运输防重。

- 选定流：废专业视频路由交换机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_video_router_waste)
  - 上限：max(H_video_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 video_router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：日历持有编排支持（`support`）

#### 输入

##### 产品流

###### 频道编排支持低压用电（`support_power`）

前述计量之外真实频道编排办公IT存储验收支持及全部无日任务无请求预留闲置，与其他功能核对；仅真实兼容<1kV终端供电，不重复已含损耗PUE。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_support_power)
  - 上限：max(H_support_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 support_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作存储服务器制造份额（`production_server`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 制作网络路由器制造份额（`production_router`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：网络路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 供应频道编排存储（`managed_storage`）

真实来源节目广告版本字幕排表母版备份持有字节小时，含日前日间缓存失败未用素材必需留存；准确副本原生时间质量供应范围，不固定月长、不重叠自有完整存储LCI。

- 选定流：托管电视频道编排对象存储服务
- 流属性/单位：容量时间 / GB*h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 频道编排文件数据传输（`delivery_transport`）

声明接口层方向的真实接入广告元数据来源母版接收交接字节，保留重试预取失败段；GB=该层10^9真实字节，同传输两端观测不两段，不同真实素材交付段保留；不是h或默认媒体时长换算。

- 选定流：限定电视编排数据传输服务
- 流属性/单位：信息量 / GB
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 条件性排表校样纸（`script_paper`）

真实排表提示笔记校样纸张，实测质量或面积定量，双面页不等两张，库存损耗退回废物保留失败未用稿，不强制实物载体。

- 选定流：未涂布办公纸
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_materials`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_script_paper)
  - 上限：max(H_script_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 script_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性黑色碳粉（`black_toner`）

仅实际激光校样笔记打印，记录库存消耗废物；完整墨盒打印模块替代内含材料，其他墨水须独立原子身份。

- 选定流：黑色激光打印机碳粉
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_materials`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_black_toner)
  - 上限：max(H_black_toner)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 black_toner
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性视频录制磁带（`audio_tape`）

仅实际模拟或数字磁性视频录制母版路线，实测准确类型长度卷至kg库存复用耗用废物份额，不用摄影胶片质量或每数字原作一磁带，完整处理载体包替代所含材料阶段。

- 选定流：磁性视频录制带
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_materials`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_audio_tape)
  - 上限：max(H_audio_tape)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 audio_tape
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性制作母版快递（`production_courier`）

仅真实来源母版排表实体交接载荷质量路线，含真实退回及准确包装运输LCI，不是公众副本分发，不重叠初始设备货运。

- 选定流：公路货物运输服务
- 流属性/单位：运输绩效 / tonne*km
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_resources`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_courier)
  - 上限：max(H_production_courier)
  - 单位：tonne*km
  - 基准：每参考流，按 qa_matched_records 独立核对 production_courier
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性设备初始货运（`initial_freight`）

完整设备LCI外实际初始硬件批货质量*路线km，采用同适用历史制作运行资本因子；EOL收集运输须自身覆盖或明确缺口。

- 选定流：公路货物运输服务
- 流属性/单位：运输绩效 / tonne*km
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性实际设备维修（`equipment_repair`）

实际期维修及内含零件出行能量废物范围，直接维修不乘资本因子，外供阶段替代一次。

- 选定流：电子设备维修服务
- 流属性/单位：物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345`；单位组：数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_equipment_repair)
  - 上限：max(H_equipment_repair)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 equipment_repair
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性制作设备安装（`initial_installation`）

完整设备交付之外实际安装任务小时，明确设备工具能源人员供应范围；原资本阶段数量按对应资产持有寿命共享份额一次，整任务已测不再乘设备件数，区别年度维护。

- 选定流：配置电视编排设备安装服务
- 流属性/单位：时间 / h
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_initial_installation)
  - 上限：max(H_initial_installation)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 initial_installation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性设备寿命终结货运（`retirement_freight`）

实际匹配退役路线载荷质量距离，tkm=kg/1000*km及货运返程份额。模型寿命终结按对应资产因子一次；实测有日期处置运输是同资产阶段单独替代不叠加。排完整供应处理已含运输。

- 选定流：道路货物运输服务
- 流属性/单位：运输绩效 / tonne*km
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 排表校样打印机制造份额（`script_printer`）

本频道编排阶段实际独立设备，不设每节目每人每播次一台。 实测唯一存量持有日期交集含闲置关机维修、有限总日历寿命及全部用途份额。完整录音室服务总成LCI替代所含组件，制作日期匹配本阶段，不用后续播出日期。

- 选定流：激光打印机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

##### 废物流

###### 制作存储服务器退役份额（`production_server_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_server_waste)
  - 上限：max(H_production_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作网络路由器退役份额（`production_router_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废网络路由器
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_router_waste)
  - 上限：max(H_production_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 排表校样打印机退役份额（`script_printer_waste`）

仅匹配实物设备配置。模型生命周期寿命终结用实测kg/Item(s)及相同持有寿命全用途因子一次，有据处理运输范围。同设备阶段实测有日期处置贮存处理为替代，不叠加模型或完整供应阶段。

- 选定流：废激光打印机
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_script_printer_waste)
  - 上限：max(H_script_printer_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 script_printer_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废排表校样纸（`waste_script_paper`）

实际期纸处置与所选群体消耗交付纸的模型未来EOL按同材料阶段另标替代；记录实际质量处理收集运输，不把模型未来废物称本年处置或两者相加。

- 选定流：废办公纸
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_materials`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_script_paper)
  - 上限：max(H_waste_script_paper)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_script_paper
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废视频录制磁带（`waste_audio_tape`）

实际匹配耗用退役磁带质量处置范围，核对复用贮存，不将同材料阶段模型未来寿命终结与实测期处置相加。

- 选定流：废磁性视频录制带
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_materials`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_audio_tape)
  - 上限：max(H_waste_audio_tape)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_audio_tape
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

### 过程：条件场址公用释放（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

通过质量库存平衡纳入试机、停电与待机支持实际燃料；升至质量换算须有实测密度和温度。不得把内部发电另当一份采购投入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`

###### 频道编排场址自来水（`cooling_water`）

所代表编排支持场址真实自来水原生m3，含实际使用时冷却清洁等用途，各真实来源流分别追踪；其他水质来源须独立身份。核共同水组分质量，不加不同原体积或自动空气蒸发。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

##### 废物流

##### 基本流

#### 输出

##### 产品流

###### 可用R134a产品对外退回（`r134a_return`）

P_out记录实际对外输出或退回的可用产品，与回收废物及空气损失分开。该量用于闭合平衡，不自动产生避免新料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_spent_battery)
  - 上限：max(H_spent_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 spent_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 外送处理的频道编排冷却排污废水（`cooling_blowdown`）

计量实际排污水原生m3，记录其自身温度、组成、密度及水质量分数并送有据处理。其水组分质量仅用于平衡，原生交换不能换算两遍。直接排水须另用匹配受纳介质及污染物卡；收集后送处理的飘水不是空气排放。

- 选定流：外送处理的电视频道编排冷却排污废水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### R134a损失至空气（`r134a_air`）

按utility_balances闭合所代表设备及相应站内仓储完整质量平衡，外部产品、废物及带充注设备移动只记一次。采购或内部回收本身不等于空气损失。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_r134a_air)
  - 上限：max(H_r134a_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 r134a_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却水蒸发至空气（`water_evaporation`）

记录水蒸气组分kg，不是湿空气或混合排气总质量。仅在液态飘水、转移、储量等全部其他水质量项有支持时，才可按平衡推导；否则蒸气量仍未解决。清单kg不再换算，不得将未解释体积残差或全部补水当作蒸发。 仅有据实际以蒸汽释放到空气的水；食品材料产品废物保留外送水分为转移，绝不自动蒸发。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：按关联采集协议及计算规则取得实际原生资源；完整归属后除D一次，同资产阶段模型EOL与实处置互斥，完整供应已含不叠加。
- 数值来源模式：`foreground_record`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`collected_record`
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_soil)
  - 上限：max(H_water_soil)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_soil
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）
## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| allocation_physical | 共享原生池 | 先拆直接阶段供应资源，再按全部真实频道日编排其他功能完整实物驱动，基线活动分开；保留失败未用闲置，守恒日历池进分子，不以免费费用零化。 | itu-l1410-2024 |
| allocation_lifecycle | 历史来源目标编排 | 历史来源设备资源归属与后续有限复用属不同对象各一次；目标真实新编排及共同版本资源只计一次，不以未来播次观众摊薄。完整供应防重，同资产同阶段模型EOL与实测期处置互斥。非参考行最终D归一一次；不自动避免生产播送抵扣。 | itu-l1410-2024 |


## 8. 前景数据采集计算质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_day | assembly; quality_handoff | 完整频道日身份验收 | 版本日历组成接收者终局账 | 频道编辑区域语言版本；运营日本地时区UTC偏移与UTC始末及夏令时消歧；排播停播窗；每节目广告重播连续性直播版本源段时序提示；真实画音同步字幕权益；全部接收接口验收必需支持；失败跨期在制；C/P_C或W/D | 逐项核对全部承诺日窗组成和每个接收端实际合同验收支持。直播须实际信号完整时间线提示监测接口质量；文件须真实完整对象及实际约定QC；合同采用控制来源引用包时，须全部素材信号真实可供解析、时序提示完整、实际接收验收支持闭合，不等于计划排表。不以排表占位字节回执预测LCI当完成。 | Item(s); s; h | 每事件修订状态及期间核对 | 真实运营日及完整C/P_C或同年度W，全部S明确 | 全部承诺接收者及实际来源编排质检交接场址 | 每参考流 | 原始排表组成校验、实际信号文件验收支持终局及时间消歧证据 |
| cp_creation | assembly; quality_handoff | 频道编排任务 | 真实工作制作原始资源 | 接入排表广告连续性直播适配质检交接任务日期；真实文件直播混合编排操作；失败未用工作；自有能源设备出行材料；供应所含；历史或新制作 | 先按真实阶段窗建立频道编排原始资源再共有编排分配，不以成品媒体时间付款人数假定工作。 | h; Item(s); 原生单位 | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_sources | assembly; quality_handoff | 历史组成软件 | 原稿来源受益台账 | 来源版本部分权益；真实历史W_src,c；原始能源设备资本EOL出行材料Y_c；真实受益者全用途失败跨期残差；有限复用驱动 | 保留私下未公开免费来源，先历史设备资源清单再独立组成复用份额，不每选段播次整造来源，不以未来观众摊本新编排。 | Item(s); h; 份额 | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_calendar | assembly; quality_handoff; support | 无项目原生资源池 | 不重叠真实日历账 | 有限S；池ID资源原生单位时间；项目前间持有环境人员IT预留闲置待机；全部项目其他未解驱动份额；匹配C/P_C/W | 计量整池，按完整实物相关受益者分配份额和1；贡献进分子，零活动不删正基线，未解份额时间阻完整覆盖。 | 原生单位; h; 份额 | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_energy | assembly; quality_handoff; support | 电力实际状态 | 计量层级状态记录 | 真实<1kV地点年份组合损耗；计量拓扑kWh；活动闲置预留关机失败充电；设施PUE部件包含；全用途驱动；供应范围 | 不重叠实测kWh积分或标记配置特定实测功率时间，无通用分钟字节因子；已含交付设施充电损耗一次。 | kWh; MJ; h | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_assets | assembly; quality_handoff; support; site_utilities | 设备资本EOL | 存量持有日期质量阶段账 | 唯一组件配置；存量变化真实持有入退闲置关机维修；真实阶段F；有限日历寿命L_h；kg/Item(s)及适用kg/m；全用途份额；初始货运安装原生整任务；维修；模型实测EOL及退役贮存运输处理日期 | 观测持有交集实测匹配质量，不用年末存量乘整年；同资产阶段模型EOL实处置互斥，完整供应总成替代已含组件。 | Item(s); kg; h; tonne*km | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_supplier | assembly; quality_handoff; support | 准确原生供应服务 | 合同配置阶段矩阵 | 实际编排播放直播链路适配软件存储网络模块；预留使用h或字节GBh；端点层方向地理质量；完整制造使用EOL及资源重叠；真实已履约服务 | 匹配原生服务计数质量基线变动范围，保留零使用；LCI替代资源不证明完成，缺卫星场所网络终端生命周期阶段明确缺口。 | h; GB; GB*h; Item(s) | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_travel | assembly | 出行住宿 | 真实行程人夜记录 | 实际方式路线旅客载客等级地理距离；共享行程驱动；酒店日期同住客夜；自有供应燃料车辆基础设施覆盖 | 保留失败未用行程，不每节目固定行程；原生人公里LCI载客不再除，自有车辆替代与完整供应模块互斥。 | passenger*km; km; Item(s) | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_materials | support; assembly | 纸碳粉磁带餐食废物 | 原生质量库存供应账 | 纸张面积定量kg每张；碳粉kg；准确视频磁带类型长度卷质量复用；真实餐次菜单份量包装水；到货期初末退回使用废物水分；材料EOL供应阶段 库存控制边界、批号、未用调入与调出数量、时间、对方、配对单号、退回分类和制造负担记账状态。 | 真实原生量及分阶段寿命处置替代；完整餐食处理供应替代内含食品水废物，材料水分外送贮存仍转移不蒸发；额外真实材料化学须独立原子行或缺口。 | kg; m2; g/m2; Item(s) | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_utilities | site_utilities | 燃料冷却制冷剂释放 | 全边界质量体积充注状态 | 柴油期初进期末出实际测试负荷；标定物种；各水源流质量体积密度水分数；设备库存制冷剂及外部散装预充设备入带充设备出产品废物外运；全部实际释放去向；其他材料水分 | 闭合真实共同水组分和设备库存制冷剂平衡，不重复内部转移预充；废水外送处理不同于直排蒸汽漂滴；未知残差去向未解，不默认蒸发零淡水。 | kg; m3; h | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |
| cp_resources | support | 实体母版来源交接 | 货运物流记录 | 实际对象载体货运kg距离退回包装生命周期供应原生参考；直接制作交接或初始资本货运 | 匹配实际实体交接，不假定观众副本分发；完整供应阶段防重，不匹配原生单位为缺口。 | kg; km; tonne*km | 真实事件状态变化及期间核对 | 真实来源制作阶段、完整目标P_C或同年度W，完整日历S明确 | 真实频道编排场址供应阶段完整受益者 | 每参考流 | 真实原生记录校准来源阶段闭合证据，使用分母有限正 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| day_denominator | channel_day | 选同质频道编辑区域语言版本及运营日排播窗质量路线全部接收端门槛；完整C的D=N_actual_complete,C仅在每成员真实终局和必需支持实际闭合并匹配全P_C时可用。同年度W吞吐D=N_actual_complete(W)，分子仅W贡献，桥接期初末跨期在制失败未来支持，非完整群体生命周期。D有限非负整数，单位结果须正；零未知报总量不完整。固定channel_day=1 Item(s)不除D。 | cp_day；C/P_C/W；实际全部接收端质量支持；D | 选定频道日分母及固定产出 | unsd-cpc30-tv-channel; itu-l1410-2024 |
| day_acceptance | 实际运营日完整组成全部接收端 | UTC_elapsed_h=(t_endUTC-t_startUTC)/3600，按声明时间标准处理，解析IANA时区UTC偏移及重复缺失时刻，非固定24h；停播须有据。按最终排表每节目广告重播连续性直播版本及准确内容源段时长/提示，核实际排播窗无未解间隙重叠。每约定接收者须真实接受全部约定组成画音同步音轨字幕元数据权益及必要支持；直播用实际已验收信号与时序提示监测接口记录，文件用完整对象约定QC；混合两者齐备。合同采用控制来源引用包时，全部引用须真实可用可解析至相应接收者、完整时序提示及实际验收支持闭合，不以未来槽位或元数据代替。合并接受时间区间须保留频道/版本/节目位置，重复表示或重试不另计；重播保留排表位置但复用同来源。304缓存验证不新完整体，部分HTTP范围字节不自动完整编排。编码副本多接收端不额外频道日；未来槽位中断占位未解不完成。不推公众播出观看。 | cp_day；最终排表全部组成/UTC/提示；每端真实验收支持 | 真实完整频道日结果及实际时长 | unsd-cpc30-tv-channel; bbc-file-quality-2020; rfc9111-2022 |
| calendar_pools | 原生制作日历池 | 每原生资源池p完整有限日历S含全部项目前间预留闲置存储支持，不重叠片保留Z_p=sum_j Z_p*f_p,j+Z_p*f_other+Z_p*f_unresolved，有限非负份额和1。驱动完整分母基于全部真实功能实物关系，基线活动分开。目标池资源加不重叠直接项目工作，不仅活动窗重归一。相关未明份额未覆盖期即使D>0也阻完整，不虚构未来频道日或无据其他桶。 | cp_calendar；真实Z_p/S；完整驱动份额；D | 归一前守恒项目群体资源 | itu-l1410-2024 |
| source_component_attribution | 历史来源原稿软件 | 每历史来源c先按真实W_src,c建完整Y_c，含实际上游创作录制电量持有设备服务资本EOL出行材料失败工作；再取有据有限组成份额alpha_c,target，跨版本渠道时期全部真实受益其他未解守恒Y_c，不每选段整造或将既有免费零化。设备和来源复用因子属不同对象各一次。准确供应组成LCI仅替代所含阶段。这是投入来源共享，新目标编排自有工作不以未来播次观众或假定无限内容寿命摊薄。 | cp_sources；真实W_src,c/Y_c；完整alpha账；来源阶段 | 目标制作来源贡献 | itu-l1410-2024 |
| creation_inventory | 新目标频道编排 | 按真实接入排表广告连续性直播集成适配质检交接窗建立原始清单，含失败取消未用重试预取及完整归属日历池。历史来源原作先自身真实制作资源再有限份额；新的编排不再整造已含原作。实际新制直播原作与编排阶段区分、完整纳入或缺口，供应完整阶段互斥替代，不以文件规范强加未做转码。真实共同版本共享一次，期间W不每年整多年批次。 | cp_creation；cp_calendar；cp_sources；真实原生活动供应阶段；D | 完整编排或限定期间资源 | itu-l1410-2024 |
| electricity_attribution | 四电力行 | MJ=实测kWh*3.6。核不重叠计量拓扑，基线预留与实际变动负荷按完整实物驱动，含闲置关机失败。配置特定实测功率时间明确估算情景，不设通用节目分钟GB因子。设施总表不额外PUE、不重复供应终端已含充电PoE电网损耗。电量按真实制作历史来源阶段一次，最终归属除D一次。 | cp_energy；计量状态；完整份额；D | 每参考流MJ | itu-l1410-2024 |
| asset_attribution | 实物硬件资本EOL | 真实存量按不重叠变化片j。overlap_h=max(0,min(实际持有退,F_end)-max(实际持有入,F_start))，持续持有须证据，含闲置关机维修。原生制造当量=sum_j q_stock,j*overlap_h/L_h，有限正总日历寿命L_h兼容年龄，再施尚未应用全用途份额一次。整初始货运安装任务原生量随关联资产因子一次，不二次乘设备件数；维修为直接实测期。模型EOL同因子及实测kg/Item(s)，真实线性资产用m*实际kg/m，原生kg同质量基准。实测有日期处置贮存运输处理是同资产阶段互斥替代。完整供应总成防重，无虚构重量寿命。历史资产用真实来源制作F，不用目标发送日期；最终原生量除D一次。 | cp_assets；存量日期F/L_h；真实质量；全用途阶段图；D | 原生硬件阶段当量 | itu-l1410-2024 |
| native_supplier_activity | 存储网络录音室远程服务 | 声明层接口方向GB=实测字节/10^9，区别GiB重复表示；存储GB*h=按真实经过小时积分stored_bytes/10^9，明确副本备份来源母版留存等级。预留服务h为真实配置墙钟范围含闲置故障，不是媒体时长公众播时。同传输发送接收观测不两段，不同来源制作验收段保留。整全包及基线变动供应与自有设备能源内容互斥；原生生命周期不匹配保留缺口，活动归日历项目后D一次。 | cp_supplier；真实字节时间预留；阶段矩阵；D | 匹配原生服务数量 | itu-l1410-2024 |
| materials_balance | 纸碳粉视频磁带餐食废物 | 原生耗用=期初+外部收货+未用调入-期末-退回-未用调出，含有据损耗复用贮存及匹配废物。纸kg=张数*真实面积m2*定量g/m2/1000或实测kg每张，双面图文页不两张；视频磁带按准确类型长度卷质量，不通用卷重或摄影胶片因子。完整餐食服务仅覆盖有记录食材材料水废物；材料产品食品废物内含水另记水分转移平衡。材料实测期处置与模型未来EOL为同材料阶段替代，不相加不误日期。其他真实投入化学包装废物须独立原子卡缺口，最终原生量归属除一次。 在同一批次、计量状态和期间内，收货、退回与未用调拨互斥。完整调拨不计耗用或损失，接收方承接原数量、已记账历史及未记制造负担。控制边界内的调拨相抵。 | cp_materials；库存原生质量面积卷菜单废物；水分；阶段；D | 原生材料废物数量 | itu-l1410-2024 |
| utility_balances | 燃料制冷剂水释放 | 柴油实燃按库存平衡；化石CO2为标定负荷特定物种质量率*真实匹配h，含测试启动，不以采购或CO2e作实物质量。R134a设备库存全边界释放E=B0+外部散装入+预充设备入-B1-外运可用产品-外运回收废物-带充设备出-其他有据外出，内部充注回收抵消。出厂设备内充注为库存入但设备LCI已含时不再散装生产投入；设备退出与抽出散装外运不重叠。水按共同纯水kg：期初水+全部外部水入=期末水+向空气蒸汽+向空气液漂+外送处理废水内含水+真实直接水排放+其他全部水出，明确每材料食品产品废物水分贮存转移。各流水质量=m_stream*f_water或体积*rho_stream*f_water，rho有限正、份额[0,1]，纯水kg同基准。废水原生m3保持废物产出及自身质量桥接，处理不是直接向受纳水排放。仅有据实际向空气蒸汽为蒸发，未知残差绝不分蒸汽。负不闭合平衡未知质量介质须复核缺口，不零淡水；全部真实物种介质独立原子行不论合规，最终资源归属D一次。 | cp_utilities；真实库存充注各流物种去向；水分；D | 分别原生公用废物排放数量 | itu-l1410-2024 |
| travel_activity | 出行住宿快递 | 人公里=真实相关旅客*距离及路线等级有据共乘份额；原生人均LCI已含声明载客不再除。自有车辆km须真实载客完整燃料车辆范围，与完整供应互斥。酒店原生Item(s)=一个真实客夜，不假定住宿同住；直接来源母版货运tkm=实载kg/1000*路线km及有据返程份额，初始设备货运安装另随资产因子。保留未成功行程，排已含餐食人员车辆重叠，再真实制作日历归属D一次。 | cp_travel；cp_resources；真实路线原生载客阶段；D | 原生出行客夜运输数量 | itu-l1410-2024 |
| normalize_day | 全部非参考清单行 | 来源设备阶段及完整日历共有编排归属后A_x=X_attributable,target_or_frame/D仅一次，展开公式同结果不再重复因子除数。固定channel_day保持1 Item(s)。全部数量日期时长功率质量份额有限、数量份额非负；所用D,L_h,驱动和,换算比,密度分母有限正，份额[0,1]、完整去向组成和1。空持有窗交集可零。无效未知分母单位时间不兼容相关未解池负残差须失败人工复核，仅限定总量。频道日计数质量层来源复用年度吞吐不暗等同。 | 全部采集协议；完整已归属原生X；D | 每1 Item(s)所选频道日口径原生数量 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_day | 完整频道日类别门槛 | 整个UN每日频道编排范围，真实日历夏令时停播组成节目广告重播连续性直播版本质量及全部接收端验收支持；文件直播混合实际路线齐全。排表权限回执预留未来槽位非完成，副本端点不额外产出，BBC历史文件QC非当前通用直播规范。 | cp_day；day_acceptance；实际排表组成信号文件全部端点质量支持 |
| dq_frames | 真实群体期间日历闭合 | 完整C每成员真实终局必需支持实际履约闭合，匹配全部期间及项目前间资源。年度吞吐仅同W资源完成量并跨期在制；供应LCI预测不证履约，实质未解池阻完整生命周期。 | cp_day；cp_calendar；真实终局支持资源账 |
| dq_sources | 历史来源新编排区别 | 历史原始Y_c先实际W_src,c再有限守恒来源份额；私下免费既有非零，不以未来播次观众摊目标自有制作。完整供应实际共同编排共享一次，来源资源缺口显式。 | cp_sources；cp_creation；编排来源受益阶段 |
| dq_physical | 实测资源原生阶段 | 真实电力资产持有寿命kg、录音室远程供应生命周期、原生出行载客客夜餐食纸视频磁带材料质量资本维修EOL替代须有据；无通用因子或虚构UUID，Count/Energy支持不证产品身份科学。 | 全部采集协议；真实供应实物记录 |
| dq_releases | 实际释放共同水质量 | 所有有据释放不论合规保留数量物种介质或未解缺口；废水外送为废物产出，材料水分非空气蒸发；设备库存预充制冷剂与逐流水组分质量平衡闭合，不默认残差零淡水。 | cp_utilities；cp_materials；真实库存各流去向平衡 |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| validation_day | 完整频道日实际门槛 | 须真实运营日本地UTC含夏令时停播窗、完整节目广告重播连续性直播组成及全部约定接收端质量验收必需支持。固定1 Item(s)，不同版本日长质量不可自动可比；排表授权字节回执未来占位副本不能替代实际完整编排，文件示例不能证明直播或当前通用符合。 | unsd-cpc30-tv-channel; bbc-file-quality-2020; rfc9111-2022 |
| validation_frames | C/P_C；W；日历池 | 全C每成员终局必需支持真实闭合；截点未知行政关闭LCI预测非闭合。年度W吞吐另限定跨期在制支持桥接，相关未解日历来源池即使D>0阻完整生命周期，模型设备EOL独立。 | itu-l1410-2024 |
| validation_once | 守恒有限一次数量 | 全部原生量有限非负，所用分母寿命密度换算驱动有限正，份额[0,1]完整划分闭合。真实存量日期交集、历史来源新制作、供应总成替代和一次最终归一须核对，不以未来播次观众摊创作，不自动避免生产播出替代抵扣，须另有据情景。 | itu-l1410-2024 |
| validation_release | 真实物种废物水 | 不按合规过滤实际释放，不将外送处理废水误作产品投入；完整充注共同水组分平衡含真实材料贮存转移，未知残差非蒸发。须实际受纳介质，未知质量介质未解非零淡水；其他真实材料化学设备物种须独立具体卡缺口。 | itu-l1410-2024 |
| verify_stock_transfers | materials_balance | 逐批核对调出与接收记录，查明差额后再结账，不得把未解释差额当成损耗。 | itu-l1410-2024 |



## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 指定完整电视频道日编排，真实闭合群体或明示限定年度吞吐口径 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配频道版本真实日窗组成质量路线全部接收端及真实来源日历生命周期支持范围 |
| excluded_use | 未限定每节目媒体h下载权限观众或固定24h；推公众播出观看；仅期间吞吐推完整生命周期；来源未解当零 |
| required_metadata | 频道编辑区域语言版本；运营日本地始末、IANA时区UTC偏移及UTC时刻含夏令时停播窗；最终排表修订及完整节目广告重播连续性直播组成；真实画面帧率画幅音轨同步字幕元数据权益质量层；文件直播混合路线及全部约定接收者接口验收支持门槛；真实来源制作W_src,c/Y_c及有限复用；C/P_C/D或年度W/D含期初期末跨期失败在制支持；完整日历S原生资源池频道日其他未解份额；供应原生单位阶段实际履约；真实存量持有日期寿命质量全用途资本维修EOL；实际释放物种介质及水组分转移；明确限制不确定 |
| required_quality_disclosure | 实测情景及身份来源日历供应物理去向缺口、群体期间跨期在制支持不完整、质量日长路线可比限制 |
| update_trigger | 频道日版本组成日历质量权益端点支持、历史来源复用、供应设备阶段资源实际释放变化 |

## 11. 数据源

| Source id | Type | 参考 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc30-tv-channel | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444,84622 and84612/84631 context; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整供他人分发每日频道编排类别及相邻原作播送边界；无默认日长或能耗质量因子 |
| bbc-file-quality-2020 | official_guidance | BBC File v5.1.0-2020,Technical Specification for Delivery of Television Programmes as AS-11 Files,PDF22,3.3–3.5; https://downloads.bbc.co.uk/scotland/commissioning/TechnicalDeliveryStandardsBBCFile.pdf | 仅历史有条件AS-11文件自动画音质检及接收前符合性检查示例；非当前通用阈值、全部类别、直播接口或实际履约证明 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 条件性ICT支持设备服务生命周期共享原生资源年度情景语境；详细日历DST群体来源材料水实物公式为前景作者方法，非全标准符合或通用频道日因子 |
| rfc9111-2022 | standard | RFC9111,June2022,3.3–3.4 and4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | 仅HTTP文件路线部分响应合并缓存验证区别；非直播时序节目完整性全部接收者验收能耗因子 |
