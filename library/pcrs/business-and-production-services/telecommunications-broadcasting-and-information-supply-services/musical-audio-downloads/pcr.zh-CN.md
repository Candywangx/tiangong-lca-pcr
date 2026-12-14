---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.musical-audio-downloads
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 音乐音频下载

## 1. 范围与适用性

本PCR覆盖含音乐录音、可下载并存储在本地设备的电子文件，即`unsd-cpc30-music`的CPC3.0 84321完整定义。纳入实际单曲、专辑、合辑和明确供给音乐选段、新录音或复用/现场/录音室录音、真实有损/无损格式及下载架构、付费/免费推广或订阅支持下载。订阅或许可仅为商业访问条件，指定本地副本验收前不成为参考产出。不强制品牌、编码、码率、时长或设备类型。

排除仅流式音频84322、没有目标本地保留下载对象的瞬时流式缓冲、非音乐播客/有声书/讲话、视频下载、实物载体和仅权益/版税交易。单独供给音乐选段/采样可为完整承诺产品，但须明确范围/质量；承诺整曲的不完整预览不是成功整曲下载。音乐/讲话/视频混合包须有组件处理，不自动把类别扩为全部音频。

许可获授、付款、请求尝试、HTTP/传输成功、完整文件接收/完整性、解码可用与实际播放分别记录。分段、续传、重试、多编码或服务器/接收端重复日志不增加承诺音乐对象。完整下载不证明收听、听完或重复欣赏。`rfc9317-media`的流式/下载后播放技术区分不提供环境强度，也不决定全部商业分类。

主边界为可归属作曲/表演/录音制作、实际发行修订/编码/封装/软件、托管/存储/CDN、网络及本地接收/验收设备直到本地交付验收，含上游设备/资本/寿命终结。保留请求前/间持有、预留、闲置/待机/停机、失败尝试、预取及缓存填充/刷新/淘汰。验收后本地保留、离线/在线播放及重下载支持为明确有界下游情景或实际合同支持阶段，按真实或标记估算使用另报，不默认播放或无限支持。已有母带及复用/公版录音不自动零负担。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.musical-audio-downloads |
| classification_refs | CPC3.0 84321 Musical audio downloads；类别语境不是已接受映射证据 |
| covered_products | 可下载本地存储的音乐录音文件，明确整曲/专辑/合辑或许可选段，实际编码/质量及交付路由 |
| excluded_products | 仅流式/瞬时缓冲音频、非音乐音频/有声书/播客、视频、实物载体、作为参考产出的音乐原作及仅权益/版税转让 |
| representative_product | 一个明确音乐录音包/版本及质量的完整本地验收副本；整曲、专辑或选段为不同配置 |
| production_route | 作曲/表演/录音母带或可归属复用母带→修订/编码/元数据/图形/QA→源站/缓存/CDN/网络→本地完整性/可用验收；自有与供应商阶段互斥 |
| market_state | 有可追踪使用条件及本地存储的实际音乐录音交付对象，不是点击、销售、许可授予或收听声明 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 交付明确承诺音乐录音对象的完整可用本地副本 |
| How much | 一个成功验收包：指定整曲、专辑/有序曲目集或明确供给音乐选段；Item(s)为配置包计数，不是已听曲数 |
| How well | 母带/发行/版本、精确曲目/选段及序列、音频时长、编码/容器、适用码率模式或采样率/位深、声道、必需元数据/图形/DRM资源、完整性及有据解码/可用验收 |
| How long or cycle | 匹配完整提交请求/授权队列直到声明完成/失败截止及实际支持阶段；内容/托管/资源日历池独立定界。不隐含年度权益或收听寿命。 |
| reference_flow_link | accepted_download |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 完整音乐录音下载交付 |
| 参考流属性 | 物品数量 `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 数量 `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | Item(s) |
| 必需限定信息 | 完整承诺录音对象/曲目表或选段范围；母带/发行/版本及使用条件；编码/容器/时长/码率模式或采样率/位深/声道；准确文件/资源/hash及字节；完整性/解码可用和本地端点；许可/付款/请求/接收/播放事件区分；完整队列或有界期间吞吐结果类型；队列进入/截止/完成/失败/在制桥接；独立日历S及完整内容/基线池；年度服务/使用及零产出报告；存储/缓存/副本/预取；发送/接收层/方向；供应商/原生单位/生命周期网段；历史母带制作/受益者；实际设备/寿命/质量/库存变化/寿命终结；下游保留/播放/支持范围；分配及不确定性 |

固定accepted_download产出为1 Item(s)，采用官方Count原生单位，表示配置完整交付，不是字节、分钟、许可、用户或播放。不能因单位相同混合不同整曲/专辑/选段、版本、编码或质量。下游播放分钟或订阅权益不能替代交付计数。ITU-T L.1410允许附加具体服务单位及适用时年度服务使用；本下载单位为作者类别实现，不是标准规定单位。即使交付数为零，也保留完整日历/年度功能资源及实际使用报告。永久许可或期限不明购买采用实际承诺副本/版本及有据支持范围，不虚构年度权益、未来交付或无限寿命来缩小负担。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| configured_reference | accepted_download及全部清单 | 物品数量 | Item(s) | 每参考流为一个明确完整音乐下载包，固定产出1 Item(s)。仅匹配正验收数U使其他交换归一一次。文件数、时长、字节、权益、购买和播放分开。 |
| observation_windows | 全部资源 | 时间 | h | 实际W=[start,end)记录时间戳/时区及正时长H。日历S由内容持有/预留/服务证据独立定义，不取短请求活动窗口；队列资源可跨年。自有历史制作先用原真实窗口，再作录音内容分配。 |
| content_identity | 音乐对象及验收 | 录音标识 | version; file/resource ID | 绑定母带/发行、有序曲目或准确承诺选段及必需资源清单/hash。供给选段仅对该范围完整，不完整预览不是承诺整曲。音质及可用本地存储须证据，不由扩展名、HTTP或付款推断。 |
| traffic_units | 实际传输台账 | 数据量 | octet; GB | GB=10^9个八位字节；GiB=2^30字节。固定层/报头/压缩/方向/端点，一次传输的发送和接收观测不相加；线路/控制/重试/预取流量与唯一验收内容分开。不作码率转能耗。 |
| electrical_units | 实际电力 | 能量 | MJ | MJ=3.6*kWh，功率时间估算须实测配置/状态。供应商电力、UPS/冷却及已含终端电网损耗仅计一次。 |
| electricity_identity | platform_power, creation_power, user_power, support_power | 净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | 能量单位组`93a60a57-a3c8-11da-a746-0800200c9a66`；已核实低于1kV终端流仅适用实际电压/地点/年份/消费组合/交付损耗兼容。其他供电须另配身份。 |
| asset_units | 实际硬件/寿命终结 | 物品数量；质量 | Item(s); kg | 按实际库存变化片与观测持有交集，含闲置/关机/维修，采用有限有据日历寿命。逐实际配置测kg/Item(s)，kg库存不变。生命周期寿命终结当量不是实际年度废物。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 明确音乐母带/发行/对象/使用条件及实际匹配交付队列与独立日历资源范围，从可归属内容制作到本地验收 |
| starting_condition_role | 功能范围；已批准继承母带不是零影响门槛或免除原创制作 |
| product_classification_scope | 可下载本地存储音乐录音文件，不自动包含流式、非音乐音频、实物载体或仅权益销售 |
| recursive_input_rule | 外购母带/预制文件或供应商阶段按准确原生交接计一次；兼容完整上游覆盖处停止展开，不再加已含内容/编码/设备/能源/寿命终结 |
| upstream_dataset_requirement | 实际录音/内容/软件、材料/设备/能源、托管/CDN/网络/本地接收及处理清单，原生单位、质量、日期及已含阶段明确；缺层保留缺口 |
| disclosure | 承诺对象/质量/验收、队列与吞吐结果、日历池守恒、历史母带/资产分配、供应商/本地设备及另列下游播放/保留/支持 |

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| boundary_content | 含可归属作曲/编曲/表演/录音/混音/母带制作、必需封装图形/元数据、实际重制/修订/转码/QA及下载/DRM软件。完整母带供应商与不重叠自有资源互斥。共享下载/流式/实物发行/格式/渠道保留完整受益者分母。免版税/公版/已制作母带不为零，未知历史制作为缺口，不虚构录音室工时。 | unsd-cpc30-music; itu-l1410-2024 |
| boundary_ict | 包含实际源站/备份/副本/归档/存储/CDN/缓存、许可/支付/认证、传输/接入/控制、本地接收/写入/解压/验收，以及制造/运输/安装/维修/寿命终结和电力/冷却/备电。实际必需录音室/乐器/场地/声学工程/媒介及更多网络/设备类型在完整供应包外须设具体原子投入；示例不是默认录音室或拓扑。 | itu-l1410-2024 |
| boundary_object | 完整指实际承诺对象：整曲/专辑或明确音乐选段，含必需文件/元数据/资源及声明条件下可用本地副本。仅流式缓存、请求、许可/付款或HTTP200/206/304本身不证明已验收存储副本。同版本分段/续传/重试在接收端以完整性核对，本地存储服务类型按实际功能而非文件名判断。 | unsd-cpc30-music; rfc9111-cache; rfc9317-media |
| boundary_supply | 保留预留/闲置/预取/缓存填充刷新淘汰、失败/损坏/部分工作及停机。日历S覆盖请求前/间内容及设施持有，须分配守恒而非仅披露年度总量。缓存命中不意味着缓存/网络/用户生命周期零，304是验证而非另一个完整音乐对象。 | rfc9111-cache; rfc9317-media; itu-l1410-2024 |
| boundary_supplier | 完整原生供应商与不重叠资源展开互斥；仅真实不重叠时拆基线/可变。记录实际固定/移动/卫星路由、用户设备和全部已含阶段。未覆盖空间/发射/地面/网络/硬件/内容/寿命终结为缺口或补充真实清单，不为零。 | itu-l1410-2024 |
| boundary_downstream | 主交付在完整本地存储可用验收结束，不默认任何人收听。验收后保留/播放/删除/备份及未来重下载/DRM支持为有明确有限日期/使用/能源/设备份额的真实或标记情景阶段，另报下游结果，仅在有据添加范围后报告完整音乐使用结果。实际合同必需交付/支持工作不能借边界隐藏。不添假想播放，不把仅交付称完整收听生命周期。 | unsd-cpc30-music; itu-l1410-2024; rfc9317-media |

## 6. 过程清单结构

### 过程图

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | 录音内容制作与文件准备 | required | 实际母带/修订/图形/软件制作；完整供应或不重叠自有 | 历史初始制作与实际当期工作 | 每参考流 |
| platform | 源站、存储与音乐下载交付 | required | 实际源站/缓存/云/网络，排已含供应阶段 | 运行与唯一完整验收下载产出 | 1 Item(s) |
| assets | ICT资本与寿命终结阶段 | required | 各过程实际自有/租赁队列及未覆盖货运/安装/寿命终结阶段 | 实际日期寿命当量或明确实际寿命终结 | 每参考流 |
| user | 本地接收与验收 | required | 实际下载客户端/接入设备及观测或情景使用，排除供应包 | 设备/日历归属及本地接收电力 | 每参考流 |
| support | 音乐发行服务支持 | required | 可归属开通/计费/技术支持/办公与维修 | 实际工作/出行/计算 | 每参考流 |

### 过程：内容原创与音乐发行制作 (`content`)

#### 输入

##### 产品流

###### 内容制作低压电力 (`creation_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_creation_power)
  - 上限：max(H_creation_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 creation_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音乐录音母带制作服务 (`recording_master`)

一个配置实际母带制作任务，仅含真实覆盖作曲/编曲/表演/录音/混音/母带阶段。完整供应阶段替代重叠自有资源或其他制作任务。初始/继承母带资源从原制作窗口建账，再按content_attribution归属；版税价格不是环境因子。

- 选定流：音乐录音母带制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 音乐录音修订制作服务 (`recording_revision`)

实际配置混音/重制/修订任务，记录源/新版本及阶段覆盖。同母带维护与实质新制作队列分开，不自动重复底层作曲/表演。

- 选定流：音乐录音修订制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

###### 音乐发行包图形制作服务 (`package_artwork`)

完整母带/供应阶段外实际图形/封面/必需附册或元数据制作，明确内容及格式/渠道共享；不把参考产出变为图书或图像产品。

- 选定流：音乐发行包图形制作服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_package_artwork)
  - 上限：max(H_package_artwork)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 package_artwork
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音乐音频转码及发行准备服务 (`audio_transcoding`)

实际配置源到目标音频任务，仅含约定覆盖的验收、元数据/封装及QA。兼容预制文件无需重编码。失败及跨版本/格式共享仅归属一次，码率/大小不是能耗。

- 选定流：音乐音频转码及发行准备服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_audio_transcoding)
  - 上限：max(H_audio_transcoding)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 audio_transcoding
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 音乐下载客户端软件开发服务 (`software_creation`)

实际可归属客户端/DRM/认证软件制作任务，与运行分开。记录版本、共享应用/用户及有限有据复用，不重复平台已含通用软件。

- 选定流：音乐下载客户端软件开发服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`


###### 录音制作乘用车人员出行 (`production_travel`)

实际制作项目人员出行，采用真实乘员/路线人员公里及匹配服务LCI；历史初始项目进入原制作清单再作录音内容归属，当期修订按实际资源。不当作年度维修或资本货运，供应包已含出行互斥。

- 选定流：录音制作乘用车人员出行
- 流属性/单位：运输服务量 / person-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_content`
- 来源：`itu-l1410-2024`

### 过程：源站、存储与内容交付 (`platform`)

#### 输入

##### 产品流

###### 平台低压电力 (`platform_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_platform_power)
  - 上限：max(H_platform_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 platform_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置虚拟机托管服务 (`cloud_compute`)

实际VM小时及vCPU/内存/地区/SLA、基线和生命周期范围，仅含声明完整云阶段。

- 选定流：配置虚拟机托管服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 对象存储预留1GB小时服务包 (`object_storage`)

一包为1十进制GB小时；实际预留字节乘小时积分/10^9。记录副本、备份和检索，不重复已含副本或云计算。

- 选定流：对象存储预留1GB小时服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_object_storage)
  - 上限：max(H_object_storage)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 object_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### CDN边缘内容交付1GB服务包 (`cdn_delivery`)

一包为供应商边缘出口明确层的1GB；实际传输按原生边界包含部分/重试/预取，不是完整音乐录音数。

- 选定流：CDN边缘内容交付1GB服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cdn_delivery)
  - 上限：max(H_cdn_delivery)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 cdn_delivery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置CDN边缘可用服务 (`cdn_reservation`)

实际预留边缘配置小时，含零交付；仅采用不重叠基线或完整供应包，不能两者重复。

- 选定流：配置CDN边缘可用服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cdn_reservation)
  - 上限：max(H_cdn_reservation)
  - 单位：h
  - 基准：每参考流，按 qa_matched_records 独立核对 cdn_reservation
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 互联网数据传输1GB服务包 (`network_transfer`)

实际网络交接/层及完整路由；按实测传输1GB包计数，不是音乐录音。排除CDN/托管已含网络段，并含实际固定/移动/卫星路由阶段。

- 选定流：互联网数据传输1GB服务包
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_network_transfer)
  - 上限：max(H_network_transfer)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 network_transfer
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 配置互联网接入可用服务 (`network_availability`)

实际接入/预留容量小时及质量；按物理基础分配零使用基线，不仅按流量；避免完整订购网络重复。

- 选定流：配置互联网接入可用服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 配置数字音乐录音许可与认证服务 (`licence_runtime`)

实际预留许可/认证平台小时及用户/并发范围、已含阶段；运行区别于内容权益价格和初始软件制作。

- 选定流：配置数字音乐录音许可与认证服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_supplier`
- 来源：`itu-l1410-2024`

###### 备用柴油（`backup_diesel`）

计算规则：`normalize_service`。纳入实际测试及中断运行，燃料供应排除另列现场燃烧。

- 选定流：柴油
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_backup_diesel)
  - 上限：max(H_backup_diesel)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 backup_diesel
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却补水（`cooling_water`）

计算规则：`water_balance`; `normalize_service`。仅实际水冷系统适用，核对存量、液流及纯水释放。

- 选定流：自来水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_water)
  - 上限：max(H_cooling_water)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_water
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 独立购入R410A补充（`r410a_input`）

计算规则：`normalize_service`。仅独立购入散装R410A。设备清单内工厂预充不作为第二次散装输入，但所含质量是库存边界外部带入。其他实际制冷剂另列具体流。

- 选定流：R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`

#### 输出

##### 产品流

###### 回收R410A散装产品外运（`recovered_r410a`）

计算规则：`normalize_service`。仅独立回收散装气体被接收为可再用产品时适用。内部存储转移及离开设备内残余充注不构成第二次气体外运，不自动抵扣避免生产。

- 选定流：回收R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_recovered_r410a)
  - 上限：max(H_recovered_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 recovered_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 完整音乐录音下载交付 (`accepted_download`)

固定产出1 Item(s)，表示一个完整承诺音乐对象/质量/版本本地验收。明确许可选段仅在该范围完整。固定产出绝不分配或除数；请求/权益/付款/HTTP/文件验收/播放分开。

- 选定流：完整音乐录音下载交付
- 流属性/单位：物品数量 / Item(s)
- 数量规则：1 Item(s)
- 数值来源模式：`fixed_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`source_rule`
- 采集协议：`cp_function`
- 来源：`itu-l1410-2024`
- 数量范围：参考产出归一化校验
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：1
  - 上限：1
  - 单位：Item(s)
  - 基准：每参考流的合格参考产出
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 废物流

###### 回收R410A散装废物外运（`waste_r410a`）

计算规则：`normalize_service`。实际独立外运再生/销毁废物；带充设备退出是独立内含质量移动，除非退出前已回收气体。后续处理释放不是现场泄漏。

- 选定流：废R410A制冷剂
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_r410a)
  - 上限：max(H_waste_r410a)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_r410a
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却排污水（`cooling_blowdown`）

计算规则：`water_balance`; `normalize_service`。送处理废水，与蒸发及液态漂水分开，不是直接基本排放。

- 选定流：冷却塔排污废水
- 流属性/单位：体积 / m3
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_cooling_blowdown)
  - 上限：max(H_cooling_blowdown)
  - 单位：m3
  - 基准：每参考流，按 qa_matched_records 独立核对 cooling_blowdown
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

##### 基本流

###### 冷却蒸发（`water_vapour`）

计算规则：`water_balance`; `normalize_service`。纯水质量，密度/组成/存量及其他全部水输出须有依据。未知损失不自动视为蒸发，漂水重要化学品另列物种。

- 选定流：水蒸气，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_vapour)
  - 上限：max(H_water_vapour)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_vapour
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 冷却液滴漂水（`water_drift`）

计算规则：`water_balance`; `normalize_service`。纯水质量，密度/组成/存量及其他全部水输出须有依据。未知损失不自动视为蒸发，漂水重要化学品另列物种。

- 选定流：水滴，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_water_drift)
  - 上限：max(H_water_drift)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 water_drift
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组二氧化碳（`diesel_co2`）

计算规则：`combustion_species`; `normalize_service`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：化石二氧化碳，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_co2)
  - 上限：max(H_diesel_co2)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_co2
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组氮氧化物（`diesel_nox`）

计算规则：`combustion_species`; `normalize_service`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：氮氧化物，以二氧化氮计，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_nox)
  - 上限：max(H_diesel_nox)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_nox
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 机组细颗粒物（`diesel_pm25`）

计算规则：`combustion_species`; `normalize_service`。采用实际发动机/负载/治理措施特定实测或有依据物种因子及原始燃料消耗，不重复上游电力发电排放。

- 选定流：小于2.5微米颗粒物，排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_fuel`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_diesel_pm25)
  - 上限：max(H_diesel_pm25)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 diesel_pm25
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-32释放（`hfc32_air`）

计算规则：`refrigerant_release`; `normalize_service`。采用实际整体边界释放及完整释放混合物分数，有限非负且合计为1；化学质量不是二氧化碳当量质量。

- 选定流：二氟甲烷（HFC-32），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc32_air)
  - 上限：max(H_hfc32_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc32_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### HFC-125释放（`hfc125_air`）

计算规则：`refrigerant_release`; `normalize_service`。采用实际整体边界释放及完整释放混合物分数，有限非负且合计为1；化学质量不是二氧化碳当量质量。

- 选定流：五氟乙烷（HFC-125），排至空气
- 流属性/单位：质量 / kg
- 数量规则：按关联采集协议及明确生命周期模型确定每参考流归属数量。
- 数值来源模式：计算值（`calculated_value`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：由采集计算（`calculated_from_collection`）
- 采集协议：`cp_cooling`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_hfc125_air)
  - 上限：max(H_hfc125_air)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 hfc125_air
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：ICT资本与寿命终结阶段 (`assets`)

#### 输入

##### 产品流

###### 机架式音乐发行服务器 (`server_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：机架式音乐发行服务器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 数据存储设备 (`storage_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：数据存储设备
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 分组路由器 (`router_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：分组路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 以太网交换机 (`switch_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：以太网交换机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 固定式铅酸蓄电池 (`battery_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 内容制作台式计算机 (`creation_desktop_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：内容制作台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 内容制作计算机显示器 (`creation_monitor_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：内容制作计算机显示器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 录音室音频接口 (`studio_interface_asset`)

完整母带/录音室包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史录音先按原制作窗口及设备寿命归属，再另作录音内容归属；集成组件和共享用途去重。

- 选定流：录音室音频接口
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_interface_asset)
  - 上限：max(H_studio_interface_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_interface_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 录音室录音话筒 (`studio_microphone_asset`)

完整母带/录音室包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史录音先按原制作窗口及设备寿命归属，再另作录音内容归属；集成组件和共享用途去重。

- 选定流：录音室录音话筒
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_microphone_asset)
  - 上限：max(H_studio_microphone_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_microphone_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 录音室监听扬声器 (`studio_loudspeaker_asset`)

完整母带/录音室包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史录音先按原制作窗口及设备寿命归属，再另作录音内容归属；集成组件和共享用途去重。

- 选定流：录音室监听扬声器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_loudspeaker_asset)
  - 上限：max(H_studio_loudspeaker_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_loudspeaker_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 录音室监听耳机 (`studio_headphones_asset`)

完整母带/录音室包之外条件性实际自有制作设备/配置。实测件数/质量/持有及项目使用。历史录音先按原制作窗口及设备寿命归属，再另作录音内容归属；集成组件和共享用途去重。

- 选定流：录音室监听耳机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_studio_headphones_asset)
  - 上限：max(H_studio_headphones_asset)
  - 单位：Item(s)
  - 基准：每参考流，按 qa_matched_records 独立核对 studio_headphones_asset
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 重型货车道路货运服务 (`capital_road_tkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车道路货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 重型货车车辆运输服务 (`capital_road_vkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车车辆运输服务
- 流属性/单位：运输服务量 / vehicle-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 集装箱船货运服务 (`capital_sea`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：集装箱船货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 货运飞机货运服务 (`capital_air`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：货运飞机货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 配置ICT设备安装服务 (`capital_install`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：配置ICT设备安装服务
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### ICT设备安装工服务 (`capital_install_hour`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：ICT设备安装工服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 初始安装乘用车人员出行 (`capital_crew`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：初始安装乘用车人员出行
- 流属性/单位：运输服务量 / person-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`

###### 重型货车废物收集道路货运服务 (`eol_road_tkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车废物收集道路货运服务
- 流属性/单位：运输服务量 / tkm
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_eol_road_tkm)
  - 上限：max(H_eol_road_tkm)
  - 单位：tkm
  - 基准：每参考流，按 qa_matched_records 独立核对 eol_road_tkm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 重型货车废物收集车辆运输服务 (`eol_road_vkm`)

仅关联队列未覆盖实际阶段。记录实际方式/原生LCI数量、载荷/路线/任务配置及供应边界。同一阶段道路吨公里/车辆公里及安装任务/工时基准互斥。初始寿命因子及寿命终结模式按capital_attribution；年度经常维修另计。

- 选定流：重型货车废物收集车辆运输服务
- 流属性/单位：运输服务量 / vehicle-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_capital`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_eol_road_vkm)
  - 上限：max(H_eol_road_vkm)
  - 单位：vehicle-km
  - 基准：每参考流，按 qa_matched_records 独立核对 eol_road_vkm
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

#### 输出

##### 废物流

###### 废录音室音频接口 (`waste_studio_interface`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废录音室音频接口
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_studio_interface)
  - 上限：max(H_waste_studio_interface)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_studio_interface
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废录音室录音话筒 (`waste_studio_microphone`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废录音室录音话筒
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_studio_microphone)
  - 上限：max(H_waste_studio_microphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_studio_microphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废录音室监听扬声器 (`waste_studio_loudspeaker`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废录音室监听扬声器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_studio_loudspeaker)
  - 上限：max(H_waste_studio_loudspeaker)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_studio_loudspeaker
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废录音室监听耳机 (`waste_studio_headphones`)

对应实际设备生命周期寿命终结当量，实测kg/Item(s)一次；不冒称观测年废物，实际处理台账和EOL模型互斥。

- 选定流：废录音室监听耳机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_studio_headphones)
  - 上限：max(H_waste_studio_headphones)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_studio_headphones
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废机架式音乐发行服务器 (`waste_server`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废机架式音乐发行服务器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_server)
  - 上限：max(H_waste_server)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_server
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废数据存储设备 (`waste_storage`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废数据存储设备
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_storage)
  - 上限：max(H_waste_storage)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_storage
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废分组路由器 (`waste_router`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废分组路由器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_router)
  - 上限：max(H_waste_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废以太网交换机 (`waste_switch`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废以太网交换机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_switch)
  - 上限：max(H_waste_switch)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_switch
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废固定式铅酸蓄电池 (`waste_battery`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废固定式铅酸蓄电池
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_battery)
  - 上限：max(H_waste_battery)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_battery
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废内容制作台式计算机 (`waste_creation_desktop`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废内容制作台式计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_creation_desktop)
  - 上限：max(H_waste_creation_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_creation_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废内容制作计算机显示器 (`waste_creation_monitor`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废内容制作计算机显示器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_creation_monitor)
  - 上限：max(H_waste_creation_monitor)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_creation_monitor
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：本地接收与验收 (`user`)

#### 输入

##### 产品流

###### 本地接收低压电力 (`user_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_energy`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_user_power)
  - 上限：max(H_user_power)
  - 单位：MJ
  - 基准：每参考流，按 qa_matched_records 独立核对 user_power
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 便携数字音乐播放器 (`music_player_asset`)

实际接收/本地存储播放器配置，不是默认接收器或播放证明。仅含交付/验收可归属设备服务；后续收听另列有界下游情景。asset_attribution采用真实持有窗口和实测质量。

- 选定流：便携数字音乐播放器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 平板计算机 (`tablet_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：平板计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 智能手机 (`smartphone_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：智能手机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 笔记本计算机 (`laptop_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：笔记本计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 台式计算机 (`desktop_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：台式计算机
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 家庭互联网接入路由器 (`home_router_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：家庭互联网接入路由器
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

###### 光纤互联网接入终端 (`optical_modem_asset`)

仅实际条件性队列，有唯一标识/配置及实测质量。含完整供应商/总成尚未含制造/材料阶段。asset_attribution按实际观测/持有日期交集及有据日历寿命，含闲置/关机/维修；共享功能仅分配一次。

- 选定流：光纤互联网接入终端
- 流属性/单位：物品数量 / Item(s)
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`

#### 输出

##### 废物流

###### 废便携数字音乐播放器 (`waste_music_player`)

实际播放器条件性生命周期寿命终结当量，不是年度实际废物。实测kg/Item(s)仅一次，实际退役/贮存/处理另存且模式互斥。

- 选定流：废便携数字音乐播放器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_music_player)
  - 上限：max(H_waste_music_player)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_music_player
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废平板计算机 (`waste_tablet`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废平板计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_tablet)
  - 上限：max(H_waste_tablet)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_tablet
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废智能手机 (`waste_smartphone`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废智能手机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_smartphone)
  - 上限：max(H_waste_smartphone)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_smartphone
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废笔记本计算机 (`waste_laptop`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废笔记本计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_laptop)
  - 上限：max(H_waste_laptop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_laptop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废台式计算机 (`waste_desktop`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废台式计算机
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_desktop)
  - 上限：max(H_waste_desktop)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_desktop
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废家庭互联网接入路由器 (`waste_home_router`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废家庭互联网接入路由器
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_home_router)
  - 上限：max(H_waste_home_router)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_home_router
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）

###### 废光纤互联网接入终端 (`waste_optical_modem`)

该具体类型的模型生命周期寿命终结当量，不是实际年度废物。实测kg/Item(s)仅乘一次，kg库存不变。另存实际退役/贮存/处理台账；明确实际事件模型替代重叠模型/供应商寿命终结。

- 选定流：废光纤互联网接入终端
- 流属性/单位：质量 / kg
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`modelled_estimate`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`method_formula`
- 采集协议：`cp_assets`
- 来源：`itu-l1410-2024`
- 数量范围：可比记录校验区间
  - 范围角色：QA 校验（`qa_guardrail`）
  - 下限：min(H_waste_optical_modem)
  - 上限：max(H_waste_optical_modem)
  - 单位：kg
  - 基准：每参考流，按 qa_matched_records 独立核对 waste_optical_modem
  - 基准类型：参考流（`reference_flow`）
  - 证据类型：由采集记录计算（`calculated_from_collection`）


### 过程：音乐发行服务支持 (`support`)

#### 输入

##### 产品流

###### 支持活动低压电力 (`support_power`)

实际不重叠电表/情景状态；仅兼容低于1kV终端电力。保留活动/闲置/待机与失败，不重复供应商电力或已含配电损耗。 此 UUID 仅适用于中国（CN）低于 1 kV 的电网平均终端供电，发电、输配电及已含损耗只计一次。其他地区或供电组合保留本行实测用电量，另配相符的供应流，未核实时身份留空。

- 选定流：电力，交流电 `50657322-939c-4829-a87b-47c093bfa6a7`
- 流属性/单位：净热值, 低位热值 `93a60a56-a3c8-11da-a746-0800200c9a66` (能量 `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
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

###### 乘用车维修出行服务 (`maintenance_travel`)

实际观测期维修/支持出行，人员公里采用实际乘员与路线。不是初始资本交付或废物运输，排除完整供应商已含出行。

- 选定流：乘用车维修出行服务
- 流属性/单位：运输服务量 / person-km
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`

###### 配置音乐发行支持虚拟机服务 (`support_compute`)

完整平台包之外实际计费/帮助台/管理计算，明确VM原生单位/配置。

- 选定流：配置音乐发行支持虚拟机服务
- 流属性/单位：时间 / h
- 数量规则：根据关联采集协议及声明生命周期模型归属的每参考流数量。
- 数值来源模式：`calculated_value`
- 适用范围：`site_specific`
- 归一化基准：每参考流
- 基准类型：`reference_flow`
- 证据类型：`calculated_from_collection`
- 采集协议：`cp_support`
- 来源：`itu-l1410-2024`

## 7. 分配与共产品处理

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| allocation_partition | 先拆直接工作/计量边界/供应商阶段。对每个余下同质资源池p及互斥时间片，f_p=目标驱动量/全部功能兼容完整驱动量之和；Q_attributed=sum(raw_Q_p*f_p)。活动/负荷相关与预留/闲置基线分池。设备活动时间、存储字节小时、实测CPU/工作、预留容量及分组流量仅用于物理相关池，不采用通用每字节因子。分母保留其他作品/服务/用户/格式/渠道。DELIVERY在队列归一前还须采用calendar_pool_reconciliation闭合完整声明日历池，含请求前/请求间持有；不得以请求活动窗口替代日历资源池。不因免费视零；有据经济替代须敏感性。 | itu-l1410-2024 |
| allocation_lifecycle | 资产/内容/资本先按日期寿命或实际事件归属原始阶段，再仅应用尚未实施物理共享份额，最后除U一次。供应商已分配或作品专属阶段不再次分配。逐步保存范围/驱动/因子台账。固定accepted_download绝不分配/归一。无自动回收/替代实物发行抵扣；处理模型与替代声明另有证据。 | itu-l1410-2024 |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | 完整约定音乐下载验收 | 本地接收/版本/交易及资源台账 | 对象/母带/发行/版本；有序曲目/选段/音频参数；必需文件/hash/DRM/使用条件；目标接收者/副本；许可/付款/请求/验收/播放事件ID；本地存储/完整性/解码证据；结果类型；进入/截止；逐成员终局状态/日期/依据；开放成员/义务；必需支持完成或完整清单覆盖；失败/部分/续传/重试/预取/缓存；日历S/池/队列/其他产出/残差；年度总量 | 按profile_denominator使用本地验收证据或明确限定代表性接收端样本，计量不确定/覆盖，不把服务器HTTP外推为本地成功。完整队列或期间吞吐须匹配scope_matching。核实每个成员终局及必需支持完成/完整兼容清单覆盖；截止本身不能关闭在制或创造失败。开放成员或未闭合/未覆盖支持阻止完整生命周期结果，保留台账，仅采用有界部分/期间或明确估算情景，不虚构未来产出/资源。按calendar_pool_reconciliation独立建立日历S及资源守恒。不虚构年度权益、未来产出或播放，缺验收/队列/基线证据阻止所称完整结果。 | Item(s); h; octet | 每次对象/交付/版本及资源变化 | 完整队列及独立日历S；年度片 | 实际源站/网络/本地目标接收者 | 每参考流 | 资源清单/接收完整性解码/计数/采样及守恒 |
| cp_energy | all | 电力 | 电表/状态遥测及供应商LCI | 电表/拓扑；电压/组合/损耗；区间kWh；活动/闲置/关机/待机；PUE组件；设备状态时间；共享功能；供应商覆盖 | 实际区间电表积分；非计量状态估算须有配置特定实测功率/时间证据。不用通用kWh/GB因子或由通电时间推收听。设施总表与IT电表/PUE分开，每个冷却/UPS组件仅计一次 | kWh; MJ; h | 区间或逐月及配置改变 | 与profile资源窗口相同，保留年度总量 | 实际场址/内容工作及用户样本 | 每参考流 | 电表校准；状态样本；完整电表/供应商重叠图 |
| cp_supplier | platform | 云/存储/CDN/网络/认证 | 原生合同/计数及供应商LCI | 配置；原生单位；副本/缓存层；预留与可变范围；地区；交接/层；实际GB/h/请求；全部制造/使用/寿命终结/内容/用户阶段；供应商段 | 匹配实际原生单位及配置/质量。存储1GB小时包=sum(预留字节*小时)/10^9；传输1GB包=匹配实测字节/10^9。区分预留/使用容量及完整或不重叠基线/可变模型。追踪实际固定/移动/卫星接入、全部生命周期或明确缺口，不展开已含段 | h; Item(s); octet; GB | 逐月及供应商/配置改变 | 全部profile资源窗口及零使用基线 | 实际有界供应段 | 每参考流 | 原生账单/计数及精确阶段/网段/副本矩阵 |
| cp_content | content | 母带/修订/封装/转码/软件 | 真实原制作项目及供应商记录 | 母带/发行/录音/版本/资源ID；真实作曲/编曲/表演/录音/混音/母带/图形/转码/软件范围；初始/修订项目日期；自有能源/录音室设备/乐器/场地/出行；完整供应任务原生单位；全部下载/流式/实物/格式/渠道受益者；实际发行/持有/撤回；有限有据内容寿命；日历S/队列/其他产出驱动及未决资源 | 历史自有制作任务按原项目日期建账，实测能源/工作/出行及原窗口设备/资本/寿命终结服务，再作录音内容寿命/复用归属。完整供应母带/任务替代已含自有阶段。当期修订/转码按实际匹配日期，含失败任务，不自动重复母带或强制重编码。完整发行服务当量及请求前/间持有进入calendar_pool_reconciliation，守恒各渠道受益者；许可价格/公版免费不是物理负担。历史清单/寿命/正基线分配缺失为阻止完整生命周期交付的缺口。 | Item(s); h; kWh; kg; person-km | 每次项目/任务/版本及共享变化 | 历史原窗口与有限真实发行服务S分开 | 实际制作及完整渠道受益者 | 每参考流 | 项目/供应LCI/版本/出行/设备及守恒台账 |
| cp_assets | assets; user | 各硬件/寿命终结队列 | 实物登记及实际处理记录 | 唯一ID/配置；实测库存Item(s)/kg；实际投入/退出；时间片/库存变化；持续持有证明；总寿命小时；kg/Item(s)；全部用途；供应阶段；寿命终结模式；退役/存储/处理质量日期 | 按实际库存变化片与半开观测持有交集，含闲置/关机/维修。不用假设年末库存乘整年。按配置实测质量，集成设备/组件互斥。实际退役台账区别于模型生命周期寿命终结，每队列/阶段仅一模式。额外实际主机/接入设备须独立具体原子卡，不用混合设备选择行 | Item(s); kg; h | 每次投入/退出/库存变化及年度核对 | 实际资源窗口及有日期寿命证据 | 供应包之外实际平台/内容/用户设备 | 每参考流 | 登记；实际称重/规格及寿命；退役/贮存/处理平衡 |
| cp_capital | assets | 初始货运/安装及寿命终结运输 | 货运单/安装/收集记录 | 阶段/队列；原生LCI/方式；实际载荷/路线/km/返程；包装范围；配置任务/小时/工具/能源；实际人员/乘员；供应覆盖；资产phi；寿命终结模式/日期/跨期 | 要求完整供应商交付/安装/寿命终结运输覆盖或实测不重叠原生阶段。同一阶段道路吨公里与车辆公里、安装任务与工时互斥；任务/小时须精确配置服务LCI。按关联队列capital_attribution；年度维修仍用cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | 每次交付/安装/运输 | 初始阶段可在观测前；明确寿命终结事件/日期桥接 | 供应商未覆盖关联资产/队列阶段 | 每参考流 | 载荷/路线/乘员与任务日志；原生单位/LCI/阶段台账 |
| cp_cooling | platform | 水/制冷剂及释放 | 全边界计量/库存/设备台账 | 水进/出/存；密度/水分数；蒸发/漂滴；物种；设备+库存气体期初/末；散装/预充设备入；带充设备出；外运回收产品/废物；内部转移；混合物分数 | 用实际数据闭合全边界水和已安装+仓储制冷剂平衡。内部充注/回收转移抵消。出厂预充进入库存但不再作为第二散装购入；带充退出与散装回收出口不同。直接释放与外部处理分开。未知残差未决，不默认蒸发或固定泄漏率 | kg; m3; h | 每事件及月度/年度库存闭合 | 相同资源窗口，期初/末按确切日期 | 仅实际水冷/R410A系统；其他化学品/物种另设卡 | 每参考流 | 计量；密度/组分；维修/称重及预充/退出记录；守恒检查 |
| cp_fuel | platform | 柴油及燃烧物种 | 燃料库存/计量及烟气/发动机记录 | 期初/进/出/期末kg；实际测试/负荷/小时；各物种实测质量或因子；控制/发动机范围；上游已含排放 分批燃料碳源与碳含量、各来源氧化及捕集量、净排放测量边界、净排放中化石份额及依据。 | 核对实际燃烧柴油及测试/停机运行。各直接物种采用实测排放或适用物种因子乘实际燃料一次；不把碳质量直接当CO2e或重复上游发电 按来源核对各股净排放与同边界总量。 | kg; h | 每次燃料/运行事件及年度闭合 | 相同资源窗口 | 仅实际柴油发电机 | 每参考流 | 燃料质量平衡；烟气/发动机/控制特定证据 |
| cp_support | support | 办公/管理/维修 | 有日期供应/工作/出行记录 | 任务/配置；计算小时；办公电力；实际维修方式/人员/km/乘员；供应包含；全部支持功能 | 以完整驱动把实际支持归属内容/平台/用户功能。维修人员公里保留实际乘员/路线，绝不替代初始资本货运。自有与供应商完整阶段互斥 | h; kWh; person-km | 逐月及事件 | 相同profile资源窗口 | 可归属音乐发行/支持活动 | 每参考流 | 工作/出行和供应记录；完整共享台账 |

### 计算规则

| rule_id | 适用对象 | 公式或规则 | 输入 | 输出 | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | accepted_download | U=N_accepted，为明确匹配队列或期间内准确承诺音乐对象/版本/质量的完整本地验收副本数。每逻辑目标交付/接收者/副本ID追踪，核对全部必需文件/资源、有序曲目或准确承诺选段、字节完整性及实际条件下解码可用/本地存储。分段/续传按完整性/强验证符证据并集兼容同版本字节范围。许可授予、付款、请求、HTTP200/206/304、部分预览、预取缓存填充、发送/接收重复日志、重试或替代格式本身不增加验收副本。另行请求重复完整本地副本仅在真实独立目标交付ID及披露政策下另计，不是重复事件；多接收包明确接收者/副本边界。付费/免费选段仅在明确范围时为完整对象，不自动完整曲目。U为零/未知/非有限保留总资源，无成功单位结果。固定accepted_download保持1 Item(s)。权益/年度/版税或播放计数不能替代U。 | cp_function；完整性/解码/本地验收；目标副本ID | 实际匹配验收副本U | unsd-cpc30-music; rfc9111-cache; rfc9317-media |
| scope_matching | 固定产出外全部清单 | 计算前声明result_kind=complete_cohort或period_throughput、录音/版本/对象及精确匹配分子范围。complete_cohort采用明确进入及完成/失败截止的提交请求/授权队列，配套该期限全部直接资源，含后续重试及真实合同必需支持。complete_cohort完整生命周期结果须每个队列成员有据终局（验收，或实际有据条件下真实失败/取消/期限终止），且所称范围内全部必需支持已完成，或由有据兼容完整支持清单全部覆盖。任意报告/截止日期本身不等于真实失败或结案。任一成员仍在制或必需支持未闭合/未覆盖时不得称完整生命周期，保留开放义务，仅报有界部分/期间结果或另标明确估算情景。不虚构未来完成/资源，不把未来支持假设冒称实际结案。另按calendar_pool_reconciliation加独立完整日历S池队列份额，含请求前/间。记录期初/末在制、跨期重试、继承副本/母带、缓存库存及支持义务。不用一年资源除多年队列成功数。period_throughput则用同期间完整已归属资源除同期间完成副本，保留在制/期初末台账，仅为吞吐均值，不是完整队列或个体副本生命周期。跨年采用真实互斥年度片，保留日历/年度总资源、产出/尝试、零产出/闲置基线及不确定性。历史初始录音先用原项目窗口，其独立录音内容寿命/复用归属覆盖完整真实声明发行服务S，不是短请求时间。验收后播放/保留为另列有限真实/标记情景，不默认已播放或增加验收产出；真实必需支持仍须盘查。 | cp_function；完整跨期事件/资源/日历台账 | 匹配资源范围及年度/队列结果 | itu-l1410-2024; rfc9111-cache; rfc9317-media |
| calendar_pool_reconciliation | 音乐下载；共享发行内容/内容/ICT日历资源 | 独立声明有限日历制作/服务范围S及真实起止、全部互斥持有/服务时间片，以音乐发行/保留/预留记录支持；不必为一个日历年，也不能缩为请求活动时间。对每资源/阶段池p，包含S内首次请求前及请求间全部实际持有：content_attribution的初始内容录音发行服务当量、预留资本/容量、存储/副本/缓存、待机/电力及支持。直接请求工作另列以免重复。以该池完整有据物理驱动及基线（如可归属预留/容量时间或持续存储/可用服务）分到互斥已跟踪请求队列及实际其他兼容产出/功能；仅活动字节/时间不能去掉基线。每池每时间片Q_total_p=sum(各队列Q_assigned_p)+Q_other_outputs_p+Q_unresolved_p。记录驱动、份额、单位及边界，使每份资源恰计一次，并将时间片台账汇总回完整S池。有证其他产出须真实功能所有者和驱动证据，不是无法解释目标负担的桶。对交付队列，将其日历分配量（即使早于请求进入）加上不重叠直接事件及声明交付后资源，再以其N_accepted归一一次。零产出池及无证/零驱动分配保留明确未决量，绝不虚构未来交付、强制年度、仅对活动窗口重归一或丢弃闲置库存。任何目标相关池缺少有据正归属或存在未决量时，即使N_accepted>0，完整生命周期交付归一仍不可用；披露缺口，仅允许清楚有界部分/期间结果。 | cp_function；cp_content；真实日历S；完整基线/资源/驱动台账；全部队列/其他产出ID | normalize_service前守恒日历池及匹配互斥队列资源总量 | itu-l1410-2024 |
| normalize_service | accepted_download之外全部清单行 | 每参考交换=已归属Q_scope/所声明交付对象/结果类型的U，不再次施加共享或寿命份额。固定accepted_download保持1 Item(s)，绝不分配/除数。U无效/零时归一不可用/人工复核，不删除年度/闲置/失败负担或生成零影响服务。 | profile_denominator的U；已归属Q_scope | 每1 Item(s)完整音乐下载数量 | itu-l1410-2024 |
| asset_attribution | 全部设备投入及硬件废物流 | 实际库存变化分为互不重叠片j。a=max(实际持有进入,资源窗口开始)；b=min(实际持有退出,资源窗口结束)，持续持有有证据则用窗口末。overlap_h=max(0,b-a)。原始投入当量=q_stock,j*overlap_h/L_h，总日历寿命有限正且有据并兼容已知年龄，含闲置/关机/维修。仅累加不重叠窗口，不重复重叠队列窗口。默认模型寿命终结用相同phi及实测kg/Item(s)，kg库存不变，完整处理/保留分数仅一次。实际退役质量/日期/贮存/处理台账另存。明确论证实际寿命终结模型使用匹配范围内事件，替代而不叠加相同供应/模型寿命终结。自有/供应/总成组件互斥，之后物理分配和归一各一次。 | cp_assets；实际日期/库存；实测质量；L_h；寿命终结模式 | 日期有据的原始设备/寿命终结当量 | itu-l1410-2024 |
| content_attribution | recording_master, package_artwork, audio_transcoding, software_creation及相关自有制作资源；recording_revision | 每制作任务归入实际初始版本/软件队列或实际当期更新，阶段不重叠。自有初始制作先构建完整历史任务清单：实测原项目能源/工作，其设备制造/寿命终结/资本阶段按真实制作窗口、设备寿命及共享归属，再把完整任务清单作为q_complete_cohort。不可把这些历史制作资产又算为当前音乐发行运行资产。两个寿命因子针对不同对象（制作设备服务、后续内容录音发行服务），各仅一次。初始原始年度内容阶段当量=q_complete_cohort*实际发布/持有版本片overlap_h/有据内容总寿命小时，再施加尚未应用下载/流式/实物发行/格式/渠道分配。不用无限寿命、虚构终身读者/下载数或已有内容零负担。核对已知年龄/撤回及更新替代，避免初始任务+自有工作或每呈现重复创作。当期更新资源在匹配范围观测，不乘初始版本寿命份额；实质新版可采用另有据新队列。其他寿命方法须有明确有据分母及敏感性，历史数据不足保留缺口。随后allocation_partition及normalize_service各一次。 | cp_content；内容阶段日期/寿命/复用及供应商图 | 内容制作资源当量与实际更新资源 | itu-l1410-2024 |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | 初始整阶段队列j数量乘asset_attribution的phi_j=overlap_h/L_h，不把整队列货运/任务再次乘安装件数。共享载荷/任务先按完整实测计费质量/体积/工作驱动拆一次，再按各队列phi。仅匹配LCI时原生tkm=(实际载荷kg/1000)*实际归属km；车辆公里/人员公里保留真实路线/返程/乘员范围。不默认质量/距离/乘员或工时因子。寿命终结模型阶段用相同phi；实际退役运输按匹配事件/日期及退役/贮存/货运跨期桥接，不再乘phi。完整供应/处理运输排除重叠自有阶段。随后物理分配/归一一次；维修仍是cp_support观测期资源。 | cp_capital；队列phi/原生阶段 | 原生单位资本与寿命终结阶段当量 | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | 按纯水kg基准，总释放=期初水+外部水入-期末水-外部液体/其他水出。体积采用实际有限正密度乘[0,1]有限水质量分数；kg水保持相同质量基准。分别按实测/有据观测确定蒸汽和漂滴，闭合其他物流/贮水及化学品所含水。负值/不明残差为错误/复核，不自动蒸发。废水处理不是直接向空气排水。 | cp_cooling；贮存/密度/组分及释放 | 分别记录纯水质量流 | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | 对已安装设备+仓储全边界：释放=期初含量+外部散装入+预充设备入-期末含量-外运回收产品/废物-带充设备出-其他有据外出。设备与仓储充注/回收内部转移抵消。出厂预充不重复散装购入，带充退出不重复回收出口。物种s质量=全释放*实际释放混合物分数_s；分数有限非负<=1，全部真实组分合计1并有不确定性。不暗自归一消除缺失组分，有分馏时不默认泄漏组分等于出厂配比。其他真实物种另设原子卡。外部再生/销毁排放不是现场泄漏。 | cp_cooling；完整库存/设备/组分台账 | 按释放物种记录真实化学质量 | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | 各直接物种质量为实测烟气质量或实际燃烧柴油*适用发动机/负荷/控制特定kg物种/kg柴油因子，仅一次。保留测试/停机燃料；因子不确定性/单位及任何碳转CO2证据必需。不虚构通用燃烧因子或重复上游发电排放。 化石 CO2 行仅接收化石源净排放。按来源核算实际氧化为 CO2 的化石碳，折算后仅扣一次同源捕集量。实测量或因子已限定化石净排放时直接采用。对混合净烟气，以净 CO2 总质量乘有证据的净排放化石份额（0 至 1），生物源另列。不得直接套用燃料混配比、再次扣除捕集或重复分配。 | cp_fuel；实际燃烧及物种证据 | 分别记录直接排放质量 | itu-l1410-2024 |
| qa_matched_records | 带质控区间的清单行 | 参考产出以同一批已核实的合格产出量除以自身正值，归一后为 1。其他带区间的行按行号 r 建立 H_r，使用至少两份独立于待查值的已核实记录，匹配服务规格、工序、技术、地域、期间、负荷、物料状态及分配边界。各记录按本行方法换算至同一单位和每参考流口径一次。用最小值和最大值筛查，保留记录编号、分母和版本。超界时复核原始凭证，不截断或替换实测值。样本不足或口径不匹配时区间未定，不得据此补零或推算默认用量。 | 独立可比记录及合格产出量 | 逐行筛查上下限或未定状态 |  |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | 证据 |
| --- | --- | --- | --- |
| dq_function | 功能与年度/队列结果 | 保留准确承诺对象/版本/质量、本地验收及U、result_kind和范围。年度报告包含总资源、尝试/完成、失败/在制/闲置，不能仅披露而不分配基线。日历池须进入单位结果并守恒；缺正有据相关池分配时阻止完整生命周期交付。播放和保留另列真实/标记下游情景，不虚构已听完或年度权益。 | cp_function; profile_denominator; scope_matching; calendar_pool_reconciliation |
| dq_resources | 发行内容及交付 | 资源清单/hash/版本与接收验收核对声明对象完整性；同版本分段/重复/304/缓存不计新完整作品。远程资源及可选无障碍/媒体明确。 | cp_function；实际资源清单/日志 |
| dq_content | 内容/软件制作 | 内容初始/更新/格式/渠道阶段不重叠，已有内容不自动零。有据寿命/复用/撤回匹配实际版本年龄和持有，历史资源缺失/预测寿命不确定须敏感性。 | cp_content；供应商/项目及版本台账 |
| dq_hardware | 设备/资本/寿命终结 | 实际库存变化时间片、实测质量、总日历寿命及阶段覆盖支持硬件/货运/安装/寿命终结量。空日期交集允许零重叠，实际进入/退出日期须有序。模型寿命废物区别于实际处理及贮存跨期。 | cp_assets；cp_capital；实际登记/货运/处理 |
| dq_supplier | 供应商/用户重叠 | 各阶段一个所有者/原生单位且明确已含资源；完整服务替代其已含硬件/电力/内容/用户/寿命终结，未覆盖段保留缺口。保留固定容量及实际接收/验收情景及另列下游播放/保留，未知使用明确披露。 | cp_supplier；cp_energy；完整供应商矩阵 |
| dq_identity | 身份/数量不确定性 | 参考及未验证流身份在直接确认前保留缺口。Count/能量支持不代表服务适用或科学批准。不虚构全类别数量/寿命/收听速率，具体研究须披露实测量、不确定性、校准与代表性。 | manifest缺口；实际记录及canonical之外身份回执 |

## 9. 校验规则

| rule_id | 规则 | source_ids |
| --- | --- | --- |
| validation_profile | 须有明确音乐对象/版本/质量、验收U及complete_cohort或period_throughput类型，固定accepted_download为1 Item(s)。拒绝用许可/付款/请求/HTTP或播放替代本地验收、混合对象/质量、虚构年度权益及未证完整生命周期结果。complete_cohort须逐成员有据终局，并核对所称范围必需支持已完成或由完整清单覆盖。截止本身不是失败/结案；在制成员或未闭合/未覆盖必需支持禁止完整生命周期声明，须有界部分/期间或另标估算情景，保留开放义务且不虚构未来产出/资源。 | unsd-cpc30-music; itu-l1410-2024; rfc9111-cache; rfc9317-media |
| validation_conservation | 核对资源/版本、接收者/分段/重复计数、队列跨期桥接、供应阶段矩阵、完整共享驱动、calendar_pool_reconciliation等式及库存/水/物种平衡。即使N_accepted为正，相关未决日历池也阻止完整生命周期交付结果；无证其他产出桶不得隐藏目标适用基线。不把传输两端或已含供应/总成阶段相加。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_numeric | 所有数量、日期/时长、功率、载荷、计数、寿命、权重、密度和因子须有限；数量/权重非负；全部所用分母U,L_h,共享驱动总量,转换密度或强度计数严格正。分数有限且[0,1]，完整物种/去向混合合计1。无效负残差、缺测量、单位/时间范围不匹配或未知分母均错误/人工复核。空日期交集可为零，不删除有效年度/闲置资源。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_scope | 实际额外设备/燃料/化学品/媒介及组分均设具体原子交换，遗漏须有证据，不因示例清单默认不存在。官方低压流仅用于实际兼容终端供电。不虚构UUID、范围、通用强度、收听完成或科学批准。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| verify_fossil_origin | 缺少化石来源证据时将化石 CO2 数量标为未解决，不得把未分源总量全部记为化石排放。 | itu-l1410-2024; rfc9317-media; rfc9111-cache |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 含可归属内容/设备/供应生命周期的音乐下载交付清单及另列有界下游使用 |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | 仅匹配录音/对象/版本/质量、端点及完整队列或有界期间；有据完整音乐使用模型另加明确下游阶段 |
| excluded_use | 通用每曲/字节/许可/播放影响、无证完整生命周期、不等价专辑/整曲/选段/格式比较或流式/实物替代声明 |
| required_metadata | 全部参考限定；母带/硬件原窗口；日历与队列守恒；内容/供应重叠；实际量及验收U |
| required_quality_disclosure | 未验证身份；历史/录音室/网络/接收层缺口；寿命/质量/采样不确定；未决日历池；下游播放/保留/支持限制 |
| update_trigger | 母带/发行/选段/编码/质量、文件/DRM、供应/路由/设备/组合、持有寿命/容量、验收/队列/日历或证据改变 |

## 11. 数据来源

| Source id | Type | Reference | 用途 |
| --- | --- | --- | --- |
| unsd-cpc30-music | official_guidance | UNSD CPC3.0 Explanatory Notes30June2025,printed441,84321 and84322; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | 精确音乐录音电子文件/本地存储类别，不是全部音频，无质量/强度/寿命因子 |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | 适用时年度服务、具体功能、ICT/服务/用户生命周期及共享分配；音乐制作/内容/队列/日历实现为需真实前景记录的作者方法，不是规定音乐因子 |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | 条件性部分/分段响应核对、强验证符及304验证，不推完整副本或缓存生命周期零 |
| rfc9317-media | standard | IETF RFC9317 Operational Considerations for Streaming Media,October2022,1.1–1.2,3.4; https://www.rfc-editor.org/rfc/rfc9317.txt | 流式与下载后播放、端点/消费者区分、预加载/刷新/截断缓存；高码率流式技术语境不限定音乐下载或提供能耗/播放因子 |
