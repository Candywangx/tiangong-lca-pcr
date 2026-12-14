---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.films-and-other-video-downloads
language: zh-CN
status: candidate
content_maturity: authored_methodology
translation_status: aligned
sync_with: pcr.en-US.md
---

# 电影和其他视频下载

## 1. 范围与适用性

本PCR跨品牌格式时长实际商业模式覆盖可下载本地存储的电子电影及其他录制视频，含完整长短片剧集教学等限定录制内容，以及明确供给许可限定片段本身的完整对象。网络分段不自动是这种对象。实际本地副本功能版次剪辑发行音轨完整性质量权益到期状态定义参考，一笔销售许可GB播放观众不定义参考。

采用明确完整群体或年度吞吐核算口径。完整群体资源含全支持边界的准备请求前请求间持有闲置预留，仅年报列负荷不证明进单位。历史原内容先在真实制作窗建清单再守恒分复用，本地验收定义交付完成事件，兑现承诺下载权益功能所必需的合同支持即使接收后发生也在主核算口径内，完整群体须闭合；自主后续本地留存播放为单独可选扩展。

UNSD区分可本地下载录制与流内容及软件游戏成人等产出。RFC9317为Informational且聚焦高码率流，其下载播放端点缓存示例仅条件技术证据，不定义整个类别或功率模型。RFC9111支持实际HTTP缓存部分响应解释，二者均不提供每GB通用能量或全球视频制作因子。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.films-and-other-video-downloads |
| classification_refs | CPC 3.0: 84331 |
| covered_products | 供下载本地存储且具备完整声明限定内容的电影其他录制视频电子文件 |
| excluded_products | 仅流缓冲内容；通用接入实体媒介；原始IP转让作为最终产出；适用的软件游戏特定84393内容；未判明混合产出 |
| representative_product | 一个明确核算口径可选使用范围的指定版次发行质量已验收完整本地视频交付 |
| production_route | 原内容制作复用、版本授权、持有存储缓存、传输、本地写入验证、条件后续使用及生命周期支持 |
| market_state | 核实可本地存储完整内容，不假定永久所有权年度权益或已观看 |


## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 将指定完整限定录制视频对象交付为已验收本地副本 |
| How much | 1 Item(s) |
| How well | 内容原版ID版次剪辑发行音轨分段清单，时长编解码封装分辨率帧率音频字幕实际质量，本地可读完整兼容及声明许可到期验收，同质比较类别 |
| How long or cycle | 一次完整本地交付周期。cohort_complete保留C/P_C全期资源结果，calendar_throughput用同年度UTC W资源W完成量。原制作W_prod,c另列，兑现承诺下载权益功能所必需的接收后合同支持仍纳入主口径且完整C须闭合；自主后续本地留存播放仅属另述可选扩展 |
| reference_flow_link | reference_download |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整本地视频录制内容下载交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 内容版次剪辑发行音轨质量兼容；限定完整清单权益到期；规范请求接收副本身份；本地终点完成；核算口径D/C/P_C或W/H_ref；原制作W_prod,c/Y_c复用账；全部含闲置持有日历池其他未解份额；供应阶段所有权；资产寿命质量货运维修EOL；主口径下载权益合同必需支持或可选本地使用留存，支持边界闭合分别明确 |


## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| reference_count | reference_download | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | 一件为完整声明本地内容交付，不是分段许可播放真人；完整或片段音轨质量核算口径区别明确。 |
| frame_time | Calendar/cohort | 时间 | h | 用实际UTC区间及正且有限参考年桥接，不假定8760。年度资源完成事件裁剪W，完整C含跨年实际支持期。 |
| electricity | Electricity | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 实测交流kWh*3.6=MJ，使用点流未指定电压地理供应发电结构；匹配供电LCI，DC充电PoE损耗桥接一次。 |
| byte_activity | Storage/transfer | 信息容量时间 | GB; GB*h | 同声明层1GB=10^9字节，积分实存字节经过小时；GiB/月副本压缩需证据。时长码率描述内容工作，不是能量等质量。 |
| mass_bridge | Assets/fluids | 质量 | kg | 实测匹配kg每台、实际吨km及各流密度组成，原生质量不转两次；无通用设备质量寿命或影片质量。 |


## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 已识别原内容制作复用贡献及实际完整本地下载服务核算口径 |
| starting_condition_role | 完整上游创作链接及准备持有交付和下载权益合同必需支持，自主本地使用扩展另述 |
| product_classification_scope | 完整可下载本地存储录制视频类别及具体邻类功能排除 |
| recursive_input_rule | 匹配精确原版发行技术供应功能单位阶段，完整阶段替代自有副本并保留上游负担 |
| upstream_dataset_requirement | 原始制作、匹配电力ICT设备运输维修EOL、存储CDN网络及实际场址端点资源，未知范围仍不完整 |
| disclosure | 完整C或年度吞吐、日历余量前后支持、历史制作、原内容自有重叠、交付使用范围及未验证身份 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| sb_category | 类别 | 覆盖可下载并本地存储的电影及其他视频录制电子文件，包含实际长短片剧集教学及其他录制内容，不设通用类型格式时长分辨率商业模式。按实际功能区分仅流媒体84332、音频、游戏软件及特定成人内容84393，普通视频格式不推翻更具体类别；混合产出不明须待审。 | `unsd-cpc3-2025` |
| sb_profile_download | 下载画像 | 一份Item(s)为声明限定内容版本、发行版本或明确多版本包、剪辑、所选音轨字幕、编解码封装质量兼容及权益到期状态的一次验收完整本地交付。另指定许可片段是其自身限定对象而非整部影片，任意块范围不是完整产出。购买租赁订阅零价不创造或等同交付，不假定年度权益。 | `unsd-cpc3-2025` |
| sb_frame_cohort | cohort_complete | 完整下载足迹采用有限已识别群体C、全部实际成功失败放弃请求及匹配全期支持资源边界，含应归属请求前请求间持有闲置预留准备及兑现承诺下载权益功能的后续合同必需支持，不是所有未来本地播放。D=N_success,C。全部日历池及创作复用份额向C其他功能未解池核对。每成员须有证真实终局成功失败放弃状态及必需支持闭合，报告截点或观测缺失不是失败放弃，不能使待定成员闭合。部分开放群体可报总量或明确受限分析，不得称完整群体足迹。未来支持结果缺失或实质未解池使完整结果不可确立，不虚构未来交付或无限内容寿命。 | `itu-l1410-2024` |
| sb_frame_calendar | calendar_throughput | 可另报明确受限的同年吞吐均值X_p(W)/N_success,p(W)，W为实际UTC年度，按W内本地验收完成计。保留年度情景总量跨年在制及匹配资源分配。它不是完整请求群体生命周期，不能一年分子除多期完成量，或将全部专属制作塞入仅部分完成的一年。虽同用Item(s)两口径仍分开。 | `itu-l1410-2024` |
| sb_creation | 原内容制作 | 通过匹配完整母版制作清单或W_prod,c实际原始资源纳入创作更新，包括电力设备服务资本EOL、制作运输及相关材料。既有免费历史原版不为零。先把物理制作资源归Y_c，再把内容复用向版本渠道群体分一次；历史设备用W_prod,c而非当前交付W，完整外供原版替代已含自有阶段。 | `itu-l1410-2024` |
| sb_calendar_pools | 日历资源 | 覆盖无请求日历区间及任务执行，包括内容持有存储副本缓存预热更新授权支持设备闲置网络预留。各不重叠原生单位池的群体份额加其他功能未解份额须守恒实测总量。仅年报附列闲置不证明已进单位结果。实质未解份额明确并阻止完整性，不以虚构零或未来受益者消除。 | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| sb_acceptance | 本地完整性 | 核实约定完整本地内容音轨分段清单版本及实际可读存储终点，离线许可解密状态仅按交付功能要求检查。恢复范围多码率表示仅在内容版本一致且有支持验证时合并，全部真实尝试保留资源。HTTP200/206/304或单一校验和不证明完整可播放内容实际播放或观众。临时流缓存不是核实完整本地下载，提前播放时点本身不定供给产品边界。 | `unsd-cpc3-2025`; `ietf-rfc9111-2022`; `ietf-rfc9317-2022` |
| sb_profile_use | 可选本地使用扩展 | 指定本地写入验收定义完成，主清单仍含此后兑现承诺下载权益功能所必需的合同支持，完整C须有实际范围闭合证据；这不把所有未来播放变成必需。另述自主本地留存播放扩展采用相同已交付副本群体及实际或有证模型接收后留存解码显示音频待机支持终点。接收播放区间共享设备使用仅划分一次。播放分钟次数许可观众人时不同，均不是额外下载；实测零播放须覆盖完整，未知未来播放仍为缺口。仅交付结果不能宣称完整使用生命周期。 | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| sb_supplier | 供应原子阶段 | 映射实际原版编码DRM源站存储CDN骨干接入及本地设备所有权阶段。完整供应硬件能量退役阶段替代另列副本。纳入失败重试广告软件支持及实际场址公用工程；缺失具体材料出行方式道具外设废物基本种类逐项另列，否则上游原版明确不完整。不提供通用码率GB至能量寿命缓存节能工厂排放因子。 | `itu-l1410-2024`; `ietf-rfc9317-2022` |


## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| source_creation | 原内容创作更新 | required | 实际原内容制作清单，自有或匹配完整上游，单项拍摄设备有条件 | 所选下载口径模块 | 1 Item(s) |
| rendition_preparation | 发行版本授权准备 | required | 实际版次编解码音轨封装授权工作，具体操作有条件 | 所选下载口径模块 | 1 Item(s) |
| storage_distribution | 存储源站分发 | required | 实际存储缓存传输含无请求支持 | 所选下载口径模块 | 1 Item(s) |
| user_endpoints | 本地接收及条件后续使用 | required | 实际本地验收及下载权益合同必需支持，自主后续本地留存播放仅声明扩展时纳入 | 所选下载口径模块 | 1 Item(s) |
| asset_support | 条件性设备部署维修 | conditional | 完整供应阶段外实际运输维修 | 所选下载口径模块 | 1 Item(s) |
| site_utilities | 条件性冷却备用 | conditional | 完整供应范围外实际场址技术 | 所选下载口径模块 | 1 Item(s) |
| video_delivery | 完整本地下载交付 | required | 一个声明限定内容对象及核算口径 | 所选下载口径模块 | 1 Item(s) |


### 过程：原内容创作更新（`source_creation`）

#### 输入

##### 产品流

###### 原内容制作用电（`creation_electricity`）

在真实制作窗W_prod,c采集拍摄编辑渲染音轨字幕及制作支持电量，先建立完整原始内容清单Y_c再分配内容复用份额，不是当前下载运行电量。采购完整原内容阶段替代已含自有工作。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_electricity)
  - 上限：max(H_creation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购原版母版内容（`source_original`）

仅实际供应且明确原版版次、创作资源范围、内含制作设备EOL及复用权益的母版。免费历史母版不视为零，完整供应制作清单替代已含自有创作行而非叠加。

- 选定流：已识别视频录制原版母版
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`itu-l1410-2024`

###### 制作摄像机制造份额（`production_camera`）

仅实际拍摄设备，不要求所有动画渲染内容都有摄像机。 先按历史制作窗核算，再分原内容复用份额，不用当前交付窗代替。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：视频摄像录制设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 制作麦克风制造份额（`production_microphone`）

仅完整音频包外实际单独录音麦克风。 先按历史制作窗核算，再分原内容复用份额，不用当前交付窗代替。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：麦克风
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_microphone)
  - 上限：max(H_production_microphone)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 production_microphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作灯具制造份额（`production_light`）

仅实际制作照明，明确内含灯源驱动组件范围。 先按历史制作窗核算，再分原内容复用份额，不用当前交付窗代替。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：视频制作照明灯具
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 编辑工作站制造份额（`editing_computer`）

仅实际编辑配音字幕工作站，包外独立显示器另计。 先按历史制作窗核算，再分原内容复用份额，不用当前交付窗代替。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：视频编辑计算机主机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_editing_computer)
  - 上限：max(H_editing_computer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 editing_computer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 编辑显示器制造份额（`editing_display`）

仅实际独立制作显示器。 先按历史制作窗核算，再分原内容复用份额，不用当前交付窗代替。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电脑显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 原内容渲染服务器制造份额（`render_server`）

仅实际原内容渲染存量，明确CPU/GPU配置；发行版本编码为另角色，同机硬件计一次。 先按历史制作窗核算，再分原内容复用份额，不用当前交付窗代替。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：视频渲染服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性制作铁路出行（`production_rail`）

制作窗内实际制作支持人公里，匹配路线等级地理；其他实际方式另设原子流或由完整原制作包覆盖。

- 选定流：旅客铁路运输服务
- 流属性/单位：运输绩效 / passenger*km
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_creation`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 制作摄像机退役份额（`production_camera_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废视频摄像录制设备
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_camera_waste)
  - 上限：max(H_production_camera_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_camera_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作麦克风退役份额（`production_microphone_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废麦克风
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_microphone_waste)
  - 上限：max(H_production_microphone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_microphone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 制作灯具退役份额（`production_light_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废视频制作照明灯具
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_production_light_waste)
  - 上限：max(H_production_light_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 production_light_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 编辑工作站退役份额（`editing_computer_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废视频编辑计算机主机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_editing_computer_waste)
  - 上限：max(H_editing_computer_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 editing_computer_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 编辑显示器退役份额（`editing_display_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_editing_display_waste)
  - 上限：max(H_editing_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 editing_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 原内容渲染服务器退役份额（`render_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废视频渲染服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_render_server_waste)
  - 上限：max(H_render_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 render_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：发行版本授权准备（`rendition_preparation`）

#### 输入

##### 产品流

###### 发行版本准备用电（`preparation_electricity`）

实测编码转码封装所选音轨字幕转换完整性测试DRM授权支持，含失败任务更新；首请求前准备日历基线保留。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_preparation_electricity)
  - 上限：max(H_preparation_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 preparation_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 发行版本服务器制造份额（`transcode_server`）

仅实际自有版本封装存量，原内容渲染存储同机角色分配而非重复设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：视频转码服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_transcode_server)
  - 上限：max(H_transcode_server)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 transcode_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购发行版本编码（`encoding_service`）

匹配实际原版发行版本任务类别编解码质量算力时间单位及内含能量设备阶段。完整外供处理替代已含自有行，视频时长码率不是功率。

- 选定流：限定视频编码处理服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_encoding_service)
  - 上限：max(H_encoding_service)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 encoding_service
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购授权处理（`authorization_service`）

仅实际限定容量时间单位的授权DRM处理，保留失败检查持续支持。许可销售不等于完成下载，不推法律审批。

- 选定流：数字内容授权处理服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 发行版本服务器退役份额（`transcode_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废视频转码服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_transcode_server_waste)
  - 上限：max(H_transcode_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 transcode_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：存储源站分发（`storage_distribution`）

#### 输入

##### 产品流

###### 自有存储分发用电（`distribution_electricity`）

计量实际源站存储缓存路由资源、副本持有、缓存填充预取验证闲置预留及全部传输尝试。核对不重叠电表供应阶段，不把缓存命中视为免费。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_distribution_electricity)
  - 上限：max(H_distribution_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 distribution_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 源站服务器制造份额（`origin_server`）

仅完整托管CDN网络数据未含的实际自有物理存量，共享角色全部用户仅划分一次。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：内容源站服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 缓存服务器制造份额（`cache_server`）

仅完整托管CDN网络数据未含的实际自有物理存量，共享角色全部用户仅划分一次。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：内容缓存服务器计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 分发路由器制造份额（`network_router`）

仅完整托管CDN网络数据未含的实际自有物理存量，共享角色全部用户仅划分一次。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：互联网协议路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 采购对象存储（`managed_storage`）

匹配逻辑物理副本基准等级地理备份及完整供应范围。实际字节小时含请求前请求间持有旧版所需副本，不设每影片固定字节副本因子。

- 选定流：托管数字对象存储服务
- 流属性/单位：容量时间 / GB*h
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 采购CDN分发（`cdn_distribution`）

使用匹配实际出网字节单位接口层及内含填充缓存处理资产阶段。保留重试预取并替代已含自有行，计费GB不是通用能量因子。

- 选定流：内容分发网络分发服务
- 流属性/单位：数字信息 / GB
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cdn_distribution)
  - 上限：max(H_cdn_distribution)
  - 单位：GB
  - 基准：每参考流，按 qa_matched_records 独立核对 cdn_distribution
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 采购互联网传输（`provider_transport`）

匹配容量路线地理可用时间生命周期阶段，含闲置预留失败，避免完整CDN接入模块已含网络阶段。

- 选定流：限定互联网传输服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 源站服务器退役份额（`origin_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废内容源站服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_origin_server_waste)
  - 上限：max(H_origin_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 origin_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 缓存服务器退役份额（`cache_server_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废内容缓存服务器计算机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cache_server_waste)
  - 上限：max(H_cache_server_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 cache_server_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 分发路由器退役份额（`network_router_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废互联网协议路由器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_router_waste)
  - 上限：max(H_network_router_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 network_router_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：本地接收及条件后续使用（`user_endpoints`）

#### 输入

##### 产品流

###### 本地接收及必需支持用电（`receipt_electricity`）

实测接收、必要解密、写入及至声明本地验收点的完整性校验，含失败恢复；兑现承诺下载权益的合同必需支持接收后仍属主口径，自主后续本地播放留存不自动纳入。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receipt_electricity)
  - 上限：max(H_receipt_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 receipt_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 条件性本地留存播放用电（`local_use_electricity`）

仅另述自主接收后使用扩展（主口径下载权益合同必需支持另计且不重复）：实际存储留存状态解码显示音频播放待机支持及明确时长覆盖。接收播放区间并行使用仅核对一次，不推完整观看人数；未知未来使用为缺口而非零。

- 选定流：电力，交流电 `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66`；单位组：能量 `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_local_use_electricity)
  - 上限：max(H_local_use_electricity)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 local_use_electricity
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收笔记本电脑制造份额（`receiver_laptop`）

仅选定接收使用边界内实际独立设备，集成组件完整设备包替代所含部分；账户观众媒体流下载不各增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：笔记本电脑
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 接收台式电脑制造份额（`receiver_desktop`）

仅选定接收使用边界内实际独立设备，集成组件完整设备包替代所含部分；账户观众媒体流下载不各增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：台式电脑主机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 接收显示器制造份额（`receiver_display`）

仅选定接收使用边界内实际独立设备，集成组件完整设备包替代所含部分；账户观众媒体流下载不各增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电脑显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 接收智能手机制造份额（`receiver_smartphone`）

仅选定接收使用边界内实际独立设备，集成组件完整设备包替代所含部分；账户观众媒体流下载不各增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 接收电视机制造份额（`receiver_television`）

仅选定接收使用边界内实际独立设备，集成组件完整设备包替代所含部分；账户观众媒体流下载不各增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：电视机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 本地视频播放器制造份额（`receiver_player`）

仅选定接收使用边界内实际独立设备，集成组件完整设备包替代所含部分；账户观众媒体流下载不各增加物理设备。 核实唯一物理组件、观测持有片、实际日历寿命及全部使用份额；完整供应阶段替代所含设备。

- 选定流：数字视频播放设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性接收接入（`subscriber_access`）

纳入声明本地交付边界所需实际订户接入份额容量技术地理及已开通时间，含闲置停机；匹配供应范围并去除供应传输CDN重叠。

- 选定流：限定零售互联网接入服务
- 流属性/单位：时间 / h
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 接收笔记本电脑退役份额（`receiver_laptop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废笔记本电脑
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiver_laptop_waste)
  - 上限：max(H_receiver_laptop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 receiver_laptop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收台式电脑退役份额（`receiver_desktop_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废台式电脑主机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiver_desktop_waste)
  - 上限：max(H_receiver_desktop_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 receiver_desktop_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收显示器退役份额（`receiver_display_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电脑显示器
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiver_display_waste)
  - 上限：max(H_receiver_display_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 receiver_display_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收智能手机退役份额（`receiver_smartphone_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiver_smartphone_waste)
  - 上限：max(H_receiver_smartphone_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 receiver_smartphone_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 接收电视机退役份额（`receiver_television_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废电视机
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiver_television_waste)
  - 上限：max(H_receiver_television_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 receiver_television_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 本地视频播放器退役份额（`receiver_player_waste`）

仅完整供应包未含的单独模型生命周期末期阶段：采用实测证明匹配整机kg、相同观测持有日历寿命及全部使用份额和有据处理。这是适用历史制作或交付时段的生命周期归属，不声称设备当时实际丢弃；实测处置为单独标明替代口径，同设备阶段不叠加。

- 选定流：废数字视频播放设备
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_receiver_player_waste)
  - 上限：max(H_receiver_player_waste)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 receiver_player_waste
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

### 过程：条件性设备部署维修（`asset_support`）

#### 输入

##### 产品流

###### 条件性设备初始货运（`initial_freight`）

完整设备包外实际初始部署，实测批货吨数*路线km及设备至批货份额。采用资产适用制作运行窗生命周期份额，不把当前交付数量套历史设备。退役运输须自身供应覆盖或明确实测缺口。

- 选定流：公路货物运输服务
- 流属性/单位：运输绩效 / tonne*km
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 条件性实际设备维修（`equipment_repair`）

适用制作运行期实际限定维修任务，明确换件出行能量处理范围。它是直接活动，不是制造摊销；完整维修模块替代已含组件出行一次。

- 选定流：电子设备维修服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

### 过程：条件性冷却备用（`site_utilities`）

#### 输入

##### 产品流

###### 备用发电机柴油（`backup_diesel`）

通过质量库存平衡纳入试机、停电与待机支持实际燃料；升至质量换算须有实测密度和温度。不得把内部发电另当一份采购投入。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`

###### 冷却补水（`cooling_water`）

仅实际水冷或蒸发系统适用：保留原生补水m3及其来源状态。每个含水入口、排污、蒸气、液态飘水、其他转移及储量，采用该流有据温度组成对应密度与水质量分数，统一至水组分质量平衡。其他水源须独立原子身份，不能相加不同状态原始体积。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 流属性/单位：物品数量 / Item(s)
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 可用R134a产品对外退回（`r134a_return`）

P_out记录实际对外输出或退回的可用产品，与回收废物及空气损失分开。该量用于闭合平衡，不自动产生避免新料生产抵扣。

- 选定流：可再用1,1,1,2-四氟乙烷制冷剂
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

上游生命周期数据未含时，采用相同日历存量寿命份额、实测电池质量及实际合格处理回收路径。不得重复完整电池包寿命末期阶段。

- 选定流：废铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_utilities`
- 来源：`itu-l1410-2024`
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
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

按calc_utilities闭合所代表设备及相应站内仓储完整质量平衡，外部产品、废物及带充注设备移动只记一次。采购或内部回收本身不等于空气损失。

- 选定流：1,1,1,2-四氟乙烷，排入空气
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

记录水蒸气组分kg，不是湿空气或混合排气总质量。仅在液态飘水、转移、储量等全部其他水质量项有支持时，才可按平衡推导；否则蒸气量仍未解决。清单kg不再换算，不得将未解释体积残差或全部补水当作蒸发。

- 选定流：水蒸气，排入空气
- 流属性/单位：质量 / kg
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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
- 数量规则：所选核算口径一个完整交付的最终应归属原生数量；每声明的参考流。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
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

### 过程：完整本地下载交付（`video_delivery`）

#### 输出

##### 产品流

###### 完整本地视频交付（`reference_download`）

所选核算口径下恰好一个验收完整范围本地视频下载对象，许可字节范围分段播放次数观众均不是另一个参考产出。

- 选定流：完整本地视频录制内容下载交付
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：固定值（`fixed_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每声明的参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：方法公式（`method_formula`）
- 采集协议：`cp_reference`
- 来源：`itu-l1410-2024`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| al_physical | 物理池 | 先拆直接活动，再按有据物理预留工作使用关系跨全部角色产品分配。基础可变资源含闲置预取失败核对各类资源相应计量记录。有限份额在[0,1]且含其他未解份额合计一，不把字节时长许可数等异量纲相加作驱动。 | `itu-l1410-2024` |
| al_content | 原版发行复用 | 每原版发行制作批次有限清单跨实际版本渠道群体其他使用未解余量守恒。专属整群体Y_c须匹配全期资源结果D_C，年度子集须有据份额及跨年余量闭合。Y_c内物理资产服务分配与Y_c内容复用是不同对象，各一次；不设未来副本或无限复用寿命。 | `itu-l1410-2024` |
| al_endpoint | 端点使用 | 按有据使用数据及有理由预留存储替代口径，将物理设备能量分至接收接收后使用及全部其他主动离线并发功能。账户流副本数不创造设备真人。充电PoE损耗及场址已含端点供电仅计一次。 | `itu-l1410-2024` |
| al_eol | 资本处置 | 初始部署随资产生命周期份额，实际维修是自身时期活动。评估ITU7.3.3.6并匹配供应回收约定。模型EOL与实际期处置为每资产阶段替代表示，不叠加；核实退役收集运输处理覆盖或保留缺口，不自动给复用回收避免流媒体抵扣。 | `itu-l1410-2024` |


## 8. 前景数据采集计算及质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reference | video_delivery | 参考及口径 | 内容规格记录 | 内容原版版次发行剪辑；音轨语言质量兼容；完整限定对象清单；权益到期；本地终点；核算口径；年度W及群体C边界；仅交付或使用扩展 | 核实实际供给功能及同质比较限定，不仅价格格式；记录一完整单位及所选分子分母口径。 | Item(s); h | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_cohort | video_delivery; storage_distribution | 请求及时段闭合 | 群体在制账 | 唯一请求授权接收副本ID；资格重试；全部成功失败放弃；制作至下载权益合同必需支持时期；区别可选本地使用支持；请求前请求间支持；跨年在制；N_success,C及N_success(W)；未解未来承诺 | 全群体归一前逐一以有证真实终局及兑现下载权益的合同必需支持（不是所有未来播放）闭合实际有限成员及全部应归属日历资源，截点未知不作失败放弃。年度吞吐严格用W资源W完成量并列未解份额在制，不虚构未来产出。 | request; delivery; h | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_creation | source_creation | 原始内容制作 | 历史制作清单 | 原版批次c；真实W_prod,c；拍摄编辑渲染音轨字幕更新资源；原电力材料出行；物理设备身份窗寿命服务份额EOL；完整外供原版范围；Y_c及未解制作阶段 | 先由实际制作窗资源和守恒物理池建Y_c，历史制作硬件区别当前交付资产；供应覆盖替代精确原始阶段，既有免费母版不消除缺失创作负担。 | native resource units; h; passenger*km | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_reuse | source_creation; rendition_preparation | 内容复用账 | 原版版本受益分配 | Y_c；版本渠道群体全部其他受益者；有据alpha；专属群体全期分母；年度子集跨年余量；有限实际复用支持窗；未知未来未分配余量 | 生产清单跨全部受益者核对一次，不用未来销售假设当前年下载数抹历史制作；实质未分配Y_c使完整产品结果不可确立。 | fraction; native inventory units | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_jobs | rendition_preparation | 版本授权工作 | 任务状态图 | 原版发行音轨ID；编码封装测试DRM任务；失败重复更新工作；实际CPU/GPU时间能量；验收产物；供应内含范围 | 区分实际工作完整内容对象，同机角色共享设备，编解码码率标签媒体时长不定能量。 | h; bytes; measured work | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_delivery | storage_distribution; user_endpoints; video_delivery | 本地完成 | 清单范围回执证据 | 规范请求接收副本；预期完整发行音轨清单；版本强验证；字节范围块多码率恢复图；本地存储覆盖解析完整兼容；所需许可状态；终点完成t；失败重试别名 | 先用完整应用本地验收标准再计一次交付，仅按一致内容身份合并重复表示，保留全部网络工作。有证本地缓存可满足声明任务，但命中HTTP代码本身不新增下载。 | delivery; bytes; s | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_calendar | source_creation; rendition_preparation; storage_distribution; user_endpoints; asset_support; site_utilities | 守恒日历池 | 时段资源所有权账 | 唯一物理原生单位池b；含无请求期不重叠UTC区间；实测Z_x,b；基础可变预留存储缓存支持状态；群体C份额；其他功能；未解余量；完整权重分母；前后支持边界 | 各池总量核对群体分配+其他+未解，含请求前请求间闲置。全期分配链至群体单位，仅W分配链至吞吐单位；残余是明确完整性问题，不是可排除能量。 | native units; h; fractions | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_energy | source_creation; rendition_preparation; storage_distribution; user_endpoints | 实际能量 | 电表负荷测试 | 交流表层级kWh；制作或运行窗；基础可变状态；全部任务角色用户；冷却PUE；充电PoE损耗桥接；日历闲置覆盖；供应重叠 | 校准核对不重叠实际供电池，设施总表已含开销，外供原版处理CDN阶段内含能量不再加。 | kWh; h | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_assets | source_creation; rendition_preparation; storage_distribution; user_endpoints; asset_support; site_utilities | 资产运输 | 存量寿命维修处理记录 | 唯一设备型号组件；适用W_prod,c或运行窗；持有在役边界不重叠存量片；实际日历寿命年桥接；kg每台；全部角色使用；初始批货吨km份额；实际期维修任务换件出行；模型EOL或处置；退役运输覆盖 | 用适用阶段观测持有交集而非年龄通电年，历史制作设备先在Y_c内核算再分内容复用。初始货运随资本份额，实际维修直接计，完整供应阶段替代副本。 | Item(s); kg; h; year; tonne*km | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_supplier | source_creation; rendition_preparation; storage_distribution; user_endpoints | 供应模块 | 限定范围单位矩阵 | 原版编码授权存储CDN网络接入功能；原生单位容量地理质量；字节层接口；逻辑物理副本；内含制作能量资产EOL运输；所有者阶段重复 | 匹配实际单位功能阶段，钱h/GB/GB*h许可不是可互换功率数量因子。替代已含自有阶段，保留无支持供应缺口。 | Item(s); h; GB; GB*h | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_endpoint | user_endpoints | 接收及后续使用 | 设备副本状态时间线 | 副本设备图；接收写入校验区间；下载权益合同必需支持边界与自主本地留存播放支持之别；实际留存删除支持终止日期；解码显示音频播放状态质量；存储预留；全部其他主动离线并发使用；插座充电PoE边界；实测零与未知未来 | 物理使用能量只划分一次，主口径下载权益合同支持及可选自主本地使用范围分开。播放器状态不是真人注意，完整扩展须相同交付群体及全部声明支持覆盖，否则明确未解余量。 | s; h; bytes; kWh | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |
| cp_utilities | site_utilities | 燃料流体基本平衡 | 库存、计量及回收测试 | 柴油库存密度校准CO2速率时间；R134a设备新料回收仓储B0/B1；外部产品P_in/P_out；散装废物W_out；设备内预充I_asset/O_asset；工厂LCI覆盖内部转移；各水流相态V_i/m_i温度组成rho_i/f_water,i；蒸气飘水库存 | 物理库存与环境归属分别闭合，工厂预充设备改变场址库存但不另造制冷剂生产投入；抽出量不又算随设备外运，内部转移抵消。 | kg; kg/h; h; m3; kg/m3; kg/kg | 事件状态及日历核对 | 明确实际制作运行区间，全C边界或同年度W | 全部物理池内容受益者供应阶段 | 每声明的参考流 | 归一前原始身份时期覆盖单位桥接正且有限分母余量闭合 |


### 计算规则

全部投入权重有限，使用的分母寿命支持复用窗换算正且有限，份额在[0,1]。未知零分母未解资源不默认零；展开公式为同次最终归属归一。

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | reference_download | 归一前选核算口径。cohort_complete明确有限实际群体C及全期资源支持边界P_C，每实际成员具备有证真实终局且兑现承诺下载权益功能的合同必需支持闭合后D=N_success,C（不是所有未来本地播放）；失败放弃必须为实际结果，不由截点观测缺失推断。即使部分成功可计，开放部分成员仍阻止完整群体结果。纳入请求前请求间及至P_C必要支持池，未来结果支持未闭合则不能成完整群体结果。calendar_throughput用实际UTC年度W=[t0,t1)、H_ref经过小时，D=N_success,p(W)，严格按W内本地完成量。其分子是已归属W活动及匹配年度生命周期内容份额，不是多期全部资源。两口径均留年度情景资源表，不一年资源除多期数量或虚构年度权益。参考产出固定1 Item(s)而非D，D零未知仅报总量。 | cp_reference; cp_cohort; cp_delivery; P_C; W; D | Selected-frame denominator and fixed output | `itu-l1410-2024` |
| calc_complete | 本地内容验收 | 每规范请求接收副本任务在实际本地终点验证完整声明限定内容及所需发行音轨组件。应用版本剪辑质量兼容和许可标准后，对同任务重试恢复范围多码率别名去重。仅内容版本强验证应用范围一致时，重叠字节范围在完整性中计一次，实际全部尝试仍为资源。独立另终点请求或新定义任务可按明确身份规则不同，不逐块许可观众计。仅吞吐按完成t落W计，完整C用全部结果账。临时缓冲宣称长度HTTP状态不能单独创完成。 | cp_delivery; content/track manifest; version; endpoint; completion t | N_success,C or N_success,p(W) | `unsd-cpc3-2025`; `ietf-rfc9111-2022` |
| calc_calendar | 日历池守恒 | 每原生交换x及唯一物理日历池b按不重叠区间实测Z_x,b，含无任务闲置预留存储持有缓存支持。核对Z_x,b=sum_C a_b,C*Z_x,b+a_b,other*Z_x,b+a_b,U*Z_x,b，全部受益者有限非负份额合计1。采用有据基础预留及可变工作负载关系，不仅产出数量；驱动分母正且有限。群体分子纳入P_C全部应归属b，含请求前请求间而非仅请求主动时间。吞吐仅用b与W之交并有据边界计量比例和跨年账。实质U或未覆盖区间明确不完整，不能在完整单位中删掉。其他功能份额需证据，不作平账垃圾桶；制作池先入Y_c，不又直接加C。 | cp_calendar; measured Z_x,b; a_b,C/other/U; P_C; W | Conserved native-unit cohort/calendar resources | `itu-l1410-2024` |
| calc_creation | 历史原始内容 | 每原版更新c识别真实W_prod,c，由实际电力材料出行完整供应阶段及制作设备服务制造初始货运EOL建原始清单Y_x,c。跨原版运行角色共享物理制作池仅分一次，资产先按calc_assets在W_prod,c的持有寿命份额进入Y_c，再按calc_reuse分内容复用alpha。不得用当前交付W算历史设备、对完整Y_c再摊硬件，或同原始制作直接计又进外供母版。即使免费既有原版，历史资源范围缺失仍缺口；实际当前分发运行另计。 | cp_creation; W_prod,c; production pools; cp_assets; supplier scope | Raw original inventory Y_x,c | `itu-l1410-2024` |
| calc_reuse | 内容发行分配 | 各有限Y_c按有据alpha向实际版本渠道群体其他功能及未解未来余量守恒，sum alpha=1。全专属群体Y_c仅进匹配全期资源账且群体身份结果D_C完整。年度子集用Y_c*sum alpha_c,p,W，须完整受益账支持含跨年失败放弃残余，不每年或部分完成子集都放全部Y_c。如有据有限复用时间窗，可另选实际边界及完整版本功能份额的时间分配，不设无限寿命。受益窗证据缺失保留U并阻止完整性。Y_c内资产服务份额与Y_c的alpha各一次，可复用发行编码批次同理，不能又全额费用化入直接运行。 | cp_reuse; Y_c; alpha; C; W; residual and other-function accounts | Content/rendition contribution to selected frame | `itu-l1410-2024` |
| calc_energy | 电力行 | 实测交流kWh*3.6=MJ。各适用阶段日历池核对基础B_b+可变V_b与实际电表。B按有据预留可用性驱动，V按全部用户角色实测工作负荷关系，保留闲置失败预取区间。驱动总量缺失零值须另有理划分或待审，不删除正电量。设施总表不再加PUE，充电PoE供电桥接一次。原内容制作电量先入Y_c再分复用，当前分发接收使用电量进自身守恒池，最终所选口径归属量仅除D一次。 | cp_energy; cp_calendar; stage/window; B_b; V_b; drivers; D | MJ per declared reference flow | `itu-l1410-2024` |
| calc_assets | 硬件资本货运 | 唯一资产g用适用日历窗F：制作取历史W_prod,c，交付使用取实际运行池区间。拆不重叠存量变化片s；T_g,s=duration_hours(F与持有在役_g与s之交)/H_ref,F，H_ref,F为实际有证参考年小时年桥接。L_g为同约定正且有限日历寿命，不用通电年历史年龄。原始等效制造=sum_s N_g,s*T_g,s/L_g，保留持有闲置关机停机保护，重叠角色共享物理资产一次。初始部署吨数*实际路线km用相同资本份额及实测批货份额。模型EOL用该因子乘实测匹配整机kg及有据处理份额去向；实测期处置与模型生命周期EOL是替代口径，同一资产同一阶段不得叠加。核实EOL收集运输处理供应范围，否则另留实际流质量距离缺口。实际维修任务是直接时期活动，完整换件出行模块替代所含阶段。制作阶段先入Y_c再分alpha，运行阶段进日历池，然后只归一D一次，完整外供数据内不再重复资产份额。 | cp_assets; applicable F; H_ref,F; N/T/L; kg/unit; freight; treatment; D | Item(s), kg or tonne*km per declared reference flow | `itu-l1410-2024` |
| calc_storage | managed_storage及本地留存 | 各匹配存储等级在自身日历区间按实际小时积分stored_bytes(t)/10^9，含请求前请求间原版发行版副本旧版，逻辑物理副本供应基准匹配一次。群体在P_C合计有据归属区间，吞吐只积分W并保留跨年持有。GiB/月须实际字节日历证据，不定固定月份副本。按承诺功能区分接收后存储：有证下载权益合同必需留存支持仍在主口径及其群体闭合中，自主本地留存仅属另述可选使用扩展及同交付群体，不预设所有未来存储播放均为合同必需；未知未来留存不作零或无限摊销窗。 | cp_supplier; cp_calendar; cp_endpoint; storage timeline; P_C/W; D | GB*h per declared reference flow | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| calc_transfer | CDN网络活动 | 用指定接口方向层实际原生字节计量，按匹配供应单位保留重试填充预取授权广告验证及传输开销。GB=10^9字节仅同层使用，压缩载荷解压内容帧及有用接收内容不同。传输图去重同一交接观测但保留真实不同腿和重传工作，不设码率流量至功率换算。归所选日历群体账仅除D一次。 | cp_supplier; cp_delivery; cp_calendar; measured interface bytes; D | Matched GB/activity per declared reference flow | `itu-l1410-2024`; `ietf-rfc9111-2022` |
| calc_endpoint | 接收可选使用 | 按有据完整分母将实际物理设备状态分至接收写入检查、接收后留存播放及全部其他主动离线并发功能。实测供电损耗桥接一次，不加场址路由已含端点供电。扩展中同播放器设备状态重复表示取并集，真实重播不同设备作为资源保留，但不按播放人数倍增下载产出。保持同副本群体及实际或声明模型支持边界，未来留存使用缺失明确为扩展不完整，主口径合同必需支持仍另行纳入，仅交付不预设自主未来播放。 | cp_endpoint; cp_calendar; cp_assets; measured device states; D | Native endpoint resources per declared reference flow | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| calc_utilities | site_utilities | 柴油按实际库存质量桥接，化石CO2=sum校准负荷特定kg/h*实际匹配h，含测试启动。R134a边界为所代表设备及场内新料回收仓储：E=B0+P_in+I_asset-B1-P_out-W_out-O_asset。B0/B1含设备仓储库存，P_in外部散装产品，P_out外运可用散装产品，W_out外运散装回收废物，I_asset/O_asset进出设备内含充注。完整设备LCI内工厂预充是库存I_asset但不再独立制冷剂生产投入，随设备外运充注不又算散装P_out/W_out。已抽出充注从O_asset扣除，内部回收复充转移抵消。不由采购推空气损失，负残差不闭合须调查。水用水组分kg：W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage。各液流分别W_i=V_i*rho_i*f_water,i，采用自身温度组成、正且有限密度及[0,1]有限份额；原生液质量用m_i*f_water,i，原生蒸气飘水水kg已是W_i。库存状态分别求。投入排污原生m3与基本流水kg分开，各桥接仅转一次，不原体积混加后套单密度或把未知残差全作蒸气。夹带溶质另设种类。每实际公用行进适用阶段日历池，再按所选口径归属除D一次。 | cp_utilities; stocks and equipment charge; calibrated emissions; native streams/rho/f_water; calendar allocation; D | kg or m3 per declared reference flow | `itu-l1410-2024` |
| calc_normalize | 全部非参考行 | 每原生行x所选口径分子X_x为守恒原版发行贡献加该口径全部应归属直接日历供应资产资源并完成阶段替代。A_x=X_x/D，展开能量资产内容公用公式已是同一结果，不再次分配除分母。固定参考产出1 Item(s)排除。全部数量份额有限，使用的D参考年桥接寿命复用窗负荷全部使用分母正且有限，份额在[0,1]。零D或实质未解池报总量不完整，不给零单位负担；完整群体值与年度吞吐均值不暗作等价生命周期比较。 | All collection protocols; frame; conserved resources; D | Native amount per declared reference flow | `itu-l1410-2024` |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |


### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_content | Content/frame | 比较前匹配内容发行音轨质量权益核算口径，不把异构影片平均为未限定一件。 | cp_reference; cp_delivery |
| dq_temporal | Period closure | 保留年度表群体结果跨年在制全部日历池原内容复用余量，支持制作证据缺失明确为完整性缺口。 | cp_cohort; cp_calendar; cp_creation; cp_reuse |
| dq_physical | Resources | 采实际计量设备寿命质量货运维修供应阶段覆盖流体库存可选本地使用，不虚构功率寿命码率观众。 | Declared collection protocols |


## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| vr_reference | Reference/frame | 须同质内容版本质量权益、完整本地验收及恰好1 Item(s)，选择cohort_complete或calendar_throughput分子分母并D正且有限。字节分段许可播放人数不得替代完整下载。 | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_calendar | Conservation | 全部物理原生日历池含无请求闲置持有向群体其他未解核对，并说明进入单位路径。实质未解余量或前后未覆盖区间阻止完整性，仅年总列闲置不足。 | `itu-l1410-2024` |
| vr_history | Creation/reuse | 须真实制作窗原始Y_c及设备服务资本EOL后再分内容alpha，核对供应替代完整受益跨年账。拒绝当前W套历史制作或全部Y_c放部分年度完成子集。 | `itu-l1410-2024` |
| vr_units | Finite quantities and scope | 全部数量份额有限，使用的D年桥接寿命复用支持窗密度换算负荷全部使用分母正且有限，份额在[0,1]。归一一次保留失败重试，核实原生供应单位及准确资产EOL运输流体范围。 | `itu-l1410-2024` |
| vr_claim | Claims | 回执HTTP播放器状态不证明真人观看法律审批科学审批。仅交付不称完整使用生命周期，年度吞吐不是完整群体足迹。未验证UUID历史资源未来支持明确为覆盖缺口。 | `itu-l1410-2024`; `ietf-rfc9111-2022`; `ietf-rfc9317-2022` |


## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 指定完整本地视频下载清单，明确群体吞吐口径及可选使用扩展 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 匹配录制内容质量交付核算边界且制作日历供应覆盖有证 |
| excluded_use | 通用每GB许可观众影响、异构内容等价、吞吐或仅交付门槛推完整生命周期、避免流媒体影响 |
| required_metadata | 全部参考限定、C/P_C/D或W/H_ref/D、制作W_prod,c/Y_c、日历复用余量账及实际供应资产端点公用范围 |
| required_quality_disclosure | 实测模型范围、未解身份资源未来支持、验收置信、硬件内容分配及口径限制 |
| update_trigger | 内容发行权益、日历支持群体口径、缓存网络供应设备范围、制作复用分配或实际计量资源状态变化 |


## 11. 数据来源

| 来源标识 | 类型 | 参考 | 用途 |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025,PDF441–442 subclasses84331/84332/84341/84342/84391/84392/84393. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 完整本地可下载录制视频类别邻类功能，不给LCA因子 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 年度情景可选具体FU、ICT生命周期分配。群体日历制作账流体公式为声明作者方法，不是来源规定全球因子或完整符合证明 |
| ietf-rfc9111-2022 | standard | IETF RFC9111 HTTP Caching,2022,2,3.3–3.4,4.2 introduction,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | 条件缓存部分强验证304背景，不证明完整视频验收或能量因子 |
| ietf-rfc9317-2022 | official_guidance | IETF RFC9317 Operational Considerations for Streaming Media,October2022,Informational,1.1,1.2 opening,3.4. https://www.rfc-editor.org/rfc/rfc9317.txt | 条件下载播放流、播放器消费者及缓存预取更新截断区别，高码率范围不限制CPC或提供环境系数 |
