---
pcr_id: pcr.community-social-and-personal-services.education-services.educational-support-services
language: zh-CN
status: candidate
sync_with: pcr.en-US.md
---

# 教育支持服务

## 1. 范围与适用性

本规则适用于机构在本校监考考场内独立提供的 TOEFL ITP Level 1 英语评测。功能单位为一名符合资格的考生实际完成的一次考试，至首次经授权提供正式 Level 1 成绩单为止。记录实际采用纸质还是数字施测，以及哪方负责相应计分及经授权的成绩提供。ETS 公布有数字及纸质形式，并区分即时非正式结果与正式提供路径。

顺天堂大学院系学报记载，2025 年 7 月 7 日及 9 月 24–25 日举行了实际校内监考 Level 1 考试，并由 ETS 当地办公室负责计分。该记录证实该机构实际使用此项评测及相应计分。学报不能确定纸质或数字形式、各考生首次正式提供成绩的安排及日期、处理场址的实物消耗或单独开票的服务。ETS 的 2025 年全球 Level 1 成绩汇编另证实实际活动，不能作为观测场址的系统分母。

排除由教师提供的英语教学、预备或练习、与授课型资格项目（包括学位以及非学位证书、文凭项目）不可分离的内部考核、在线远程预约、其他 TOEFL 产品、Level 2 及口语模块、临时成绩显示、后续查看或复件及补印、所指考试范围外的可选支持及后续学业决定。评测成绩日后供教学项目使用，不改变独立施测服务的边界。

## 2. 产品类别识别

| 字段 | 值 |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.educational-support-services` |
| classification_refs | CPC 3.0 92920，较窄范围。机构独立施测与评估服务，至首次经授权提供 Level 1 正式成绩单。 |
| covered_products | 校内监考的 ETS TOEFL ITP Level 1 机构考试、完成计分并首次正式提供成绩。 |
| excluded_products | 语言课程、应试辅导、不能和其他学业产品分离的考核、在线远程预约、Level 2、口语、临时成绩及重复成绩单、独立认证或后续入学决定。 |
| representative_product | 一次有效且已完成计分并首次经授权正式提供结果的 TOEFL ITP Level 1 评测。 |
| production_route | 机构真实校内监考、记录中的实体或数字接收、授权计分，以及经实际渠道首次提供机构正式成绩单。 |
| market_state | 已交付的教育评测服务 |

## 3. 参考流

| 字段 | 值 |
| --- | --- |
| What | 在校内监考条件下施测及计分一次授权的机构 TOEFL ITP Level 1 考试，含实际必需组成及真实正式成绩提供。 |
| How much | 一名独立考生的一次已观察、符合资格、完成考试并完成计分的场次，以及一次首次经授权的正式成绩提供。 |
| How well | 核对出席及按规定实际完成评测、有效计分、已确认成绩单状态、所选接收方边界及首次交付事件。以一个考生、考试场次及成绩单关系计数。取消、不完整、被拒、练习及临时结果均不是完整评测单位。研究工件不需要个人身份、试题作答、实际分数或付费金额。 |
| How long or cycle | 从范围内准备及实际监考交付起，经过对应计分、授权提供及可归属的媒介、场址和处理结项。声明首次正式交接是止于施测机构，还是覆盖机构首次经授权向考生提供。临时电子显示、后续调阅、补印或补发不延长本周期。 |
| reference_flow_link | `completed_level1_first_official_report` |

| 字段 | 值 |
| --- | --- |
| 参考数量 | 1 |
| 参考产品流 | 已完成并首次正式提供成绩的机构 Level 1 评测 |
| 参考流属性 | 物品数量（Number of items） `01846770-4cfe-4a25-8ad9-919d8d378345` |
| 参考单位组 | 物品单位组（Units of items） `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| 参考单位 | 件 |
| 必需限定信息 | 主办方及施测机构或场址, 实际方式及考试日期, Level 1 独立供给, 完整考试及首次授权接收方, 计分方及实际地区, 实物与电子保管边界, 唯一关联成绩单状态, 分配和隐私边界, 经核实运输及媒介去向 |

计数单位“件”对应所引单位组的原生标签 Item(s)。

## 4. 计量与单位规则

| rule_id | 适用对象 | 必需流属性 | 必需单位 | 规则 |
| --- | --- | --- | --- | --- |
| `count_completed_level1_service` | 计分完成并首次正式提供成绩的机构考次 | 物品数量 | 件 | 分别核实符合资格的考次完成、实际 Level 1 计分及首次经授权正式提供，只按核对过的独立考生与考次组合计一次。成绩层级、表现阈值、注册及费用均不能换算为参考单位。 |
| `measure_testing_site_and_scoring_power` | 校内及计分用电 | 能量 | kWh | 采用匹配的实际电表 kWh，或实测运行状态功率（瓦）乘以记录小时再除以 1000。包括适用活跃及待机时间，避免场址总量、终端或供应及网络服务清单重叠。不得由考试时长、成绩、计分算式或授权名额推定实际能耗。 |
| `measure_distinct_test_paper` | 核实考试材料或首次正式纸质成绩单 | 质量 | kg | 使用实际试卷册、答题纸和成绩单媒介的称量，或以核实纸张或实物件数和质量转换。区分原材料和上游印刷边界，已印制产品含制造及用品时避免重复。保留、复用、退回或弃置库存分列。 |
| `measure_authorized_shipments` | 范围内实际场址间货运 | 货运量 | tkm | 各适用路段在采用相容承运方口径时，按实际可归属载货吨数乘观测路线公里数。不得采用考生出行、仅包装件数或供应服务已含运输。需要使用车辆基准数据集时，保留车辆公里及实际载货记录，不为同一运输重复纳入两种基准。 |

## 5. 系统边界

### 边界概化

| 字段 | 值 |
| --- | --- |
| declared_starting_condition | 施测机构及其授权评测提供方准备具名且实际交付的校内 Level 1 考试。纳入与此实际服务相联的订购、排程、媒介分配及监考资源。 |
| starting_condition_role | 追踪真实组卷服务或考试环境设定、监考考试、答题媒介转移或核实的数字接收、授权计分及首次正式提供成绩。纳入匹配计分方及校园资源、可归属媒介保管及处置。纸质及数字是两种考试形式，但有证据时也可发生不同媒介的交接或不同成绩单形式。 |
| product_classification_scope | 独立非教学、校内机构 Level 1 英语测试及个体正式结果。成绩用于后续教育、交流、语言学习或学业决定均在范围之外。 |
| recursive_input_rule | 采用校园、印刷承包方、承运方、计分提供方及成绩单出具方的实际服务边界。外购服务含考场运行、硬件使用、用电、印制、计分、数据传输或快递时，细分前先识别已含活动。 |
| upstream_dataset_requirement | 匹配实际场址电网与时段、真实用纸形态及供应印刷阶段、运输跟踪记录、经核实的计分及发布系统、场址实物使用和处置。个人入场出行及无关准备在分析范围之外。 |
| disclosure | 说明实际采用的 Level 1 施测模式、成绩提供终点及授权运营方。记录考点与计分地、实测时段、设备及实物流、计分工作动因、材料退回、生命周期供应边界和观测到的排除或缺口。 |

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `bound_testing_and_first_handoff` | 考试、计分与首次授权提供 | 追踪从实体校内考试到有效计分和首次正式成绩提供的实际授权过程。若合同止于机构接收，须核实正式成绩已实际到达或在机构端获授权可用。若声明服务延伸到机构首次向考生提供，仅增加实际对应的考生端发布，并将上游交接视为内部步骤。采用交付或发布记录，不用非正式预览、据考试日推定时间、分数表现或后续查看日代替。 | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025` |
| `observe_mode_before_material` | 纸质、校内数字及计分接口 | 依据活动记录关联实际施测模式。分列纸质件、存储、实体接收或采集、实际运输，以及场址终端和远程授权提供方负荷。纸质考试配数字计分只计一次合格评测。成绩单媒介可以和考试媒介不同，须独立核实。 | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025` |
| `separate_unrelated_roles_and_data` | 授权活动、转移及隐私 | 用汇总或去标识的研究标识记录计分、校园及承运边界。仅采用分配及交付证明所需的状态、数量、时长和实际资源记录。不复制试题内容、作答、凭证、姓名、个人金额或成绩。分开后续教学、独立练习、个人出行和非评测管理用途。 | `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |

## 6. 过程清单结构

### 过程图

| process_id | 过程名称 | 纳入状态 | 纳入条件 | 建模角色 | 定量参考 |
| --- | --- | --- | --- | --- | --- |
| `proctored_level1_delivery` | 机构 Level 1 交付及首次正式成绩提供 | required |  | 核对每个实际符合资格的完整考次、有效计分及首次授权提供。 | 1 件 |
| `campus_proctoring_resources` | 校内考场与听力施测 | conditional | 当地现场资源及人员到场的考场实际服务于范围内考试。 | 归集场址能源与技术、实体待用、实际并行用途以及保管及现场记录。 | 每参考流 |
| `physical_assessment_media` | 实体评测、物料管理及首次成绩单媒介 | conditional | 考试、计分交接或首次正式成绩单采用有记录的实物媒介。 | 区分印制媒介、实际耗用存量及环节转移，包括实体归还或处置。 | 每参考流 |
| `authorized_material_logistics` | 实际考试及成绩单货运 | conditional | 实体考试或首次成绩单媒介确在范围内各运营方或地点之间运输。 | 计量实际路线、受限批次标识、质量和接收方，不披露试题、凭证或参与者数据。 | 每参考流 |
| `scoring_and_result_operations` | 授权计分与首次成绩单运行 | conditional | 有效计分及正式成绩单在实际运营方使用有据场址或数字资源。 | 追踪媒介接收、真实批次工作及计分至首次正式成绩单的供应阶段，数字运行和人员工作不重复计量。 | 每参考流 |
| `assessment_capital` | 分配的评测设备与场址资产 | conditional | 已识别评测支持资产在声明目的及范围中有实质贡献。 | 将匹配的资产完整寿命份额分配至实际机构考试和计分工作。 | 每参考流 |

### 过程：机构 Level 1 交付及首次正式成绩提供（`proctored_level1_delivery`）

#### 输出

##### 产品流

###### 已完成并首次正式提供成绩的机构 Level 1 评测（`completed_level1_first_official_report`）

一个真实校内完整合格考次、其授权计分及在声明终点有记录的首次正式成绩提供。分数、正式个人编号或身份均不是清单数量。

- 选定流：已完成并首次正式提供成绩的机构 Level 1 评测
- 流属性/单位：物品数量 / 件
- 数量规则：1 件
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集计算（`calculated_from_collection`）
- 采集协议：`authorized_sitting_and_first_report`
- 来源：`ets-itp-handbook`, `juntendo-itp-campus-2025`, `ets-itp-2025-score-data`

### 过程：校内考场与听力施测（`campus_proctoring_resources`）

#### 输入

##### 产品流

###### 监考考场用电网电力（`exam_room_grid_electricity`）

在匹配的活动时段实测考场照明、设施运行及适用公用服务负荷。区分场址供能线路，设备用电只计一次。如学校场地使用与日常业务重叠，按实际交付的实物服务边界分开。

- 选定流：监考考场用电网电力
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`exam_room_and_device_power`
- 来源：`ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021`

###### 实际数字施测终端用电（`exam_candidate_endpoint_electricity`）

仅在确有数字终端使用、设备有实测值且考场与终端边界有效时启用。场址或外购计算服务已含终端用电时，终端读数仅作对账分项，不增加交换。

- 选定流：实际数字施测终端用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`exam_room_and_device_power`
- 来源：`ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`

### 过程：实体评测、物料管理及首次成绩单媒介（`physical_assessment_media`）

#### 输入

##### 产品流

###### Level 1 印制试卷册（`printed_level1_test_booklet`）

仅用于投入研究路径且经核实的实体试卷册。记录供应个案、实测质量及实际复用或处置，不复制考试内容。作为服务采购印制品时，不叠加重叠的印刷、用纸或装订投入。

- 选定流：Level 1 印制试卷册
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`assessment_media_custody`
- 来源：`ets-itp-handbook`, `eu-pef-2021`

###### Level 1 印制答题纸（`printed_level1_answer_sheet`）

追踪实际实体答题纸的领用、收集保管、退回、留存或销毁去向。同一已用答题纸内部转移至采集或计分环节不形成新纸投入。

- 选定流：Level 1 印制答题纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`assessment_media_custody`
- 来源：`ets-itp-handbook`, `eu-pef-2021`

###### 首次正式提供所用纸质成绩单（`first_official_paper_report`）

仅在证实声明的首次正式提供采用实体印制时启用。使用有记录的成绩单媒介批次、纸张实物质量及打印边界。预览、复件、练习或后续调阅印制页排除；若有据为首次正式出具过程实际所需，须区分用途并对账。

- 选定流：首次正式提供所用纸质成绩单
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`assessment_media_custody`
- 来源：`ets-itp-handbook`, `eu-pef-2021`

#### 输出

##### 废物流

###### 弃置的评测用纸（`discarded_assessment_paper`）

记录实际收集且经核实进入保密处理或处置路线的纸张。将归还、留存、印制废品及其他废物路线与适用实测废物流分开。仅以汇总或编码货运层级保留身份。

- 选定流：弃置的评测用纸
- 流属性/单位：质量 / kg
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`assessment_media_custody`
- 来源：`ets-itp-handbook`, `eu-pef-2021`

### 过程：实际考试及成绩单货运（`authorized_material_logistics`）

#### 输入

##### 产品流

###### 实际评测材料公路货运（`road_freight_test_material`）

仅在经授权的真实实体考试、答题或首次成绩单媒介发生观测公路运输且未计入外购或已含物流服务时启用。匹配批次质量、路线及经核实承运方；其他方式建立独立原子交换。

- 选定流：实际评测材料公路货运
- 流属性/单位：货运量 / tkm
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`authorized_carrier_log`
- 来源：`ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`

### 过程：授权计分与首次成绩单运行（`scoring_and_result_operations`）

#### 输入

##### 产品流

###### 计分接收扫描运行用电（`scorer_scan_station_electricity`）

仅实际计分工作流含实测纸转数字扫描时启用。匹配运营方及计量覆盖，避免与计分提供方场址或服务清单中的扫描负荷重复。

- 选定流：计分接收扫描运行用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`scoring_provider_activity`
- 来源：`ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`

###### 计分计算用电（`authorized_scoring_compute_electricity`）

使用与真实计分工作量关联的供应商特定用电。校内管理与提供方场址能耗分开，核查计算、存储及已含冷却和网络边界。分数指标或成绩单上的数字不能说明实际计算工作量或能源。

- 选定流：计分计算用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`scoring_provider_activity`
- 来源：`ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021`

###### 首次正式成绩单托管用电（`first_report_hosting_electricity`）

采用首次经授权提供正式成绩单及相关实物可归属数据留存所需的实际托管运行。仅在有独立实测或经对账的不重叠服务时作为单独流；整合计分及成绩发布运营的电量仅计一次。

- 选定流：首次正式成绩单托管用电
- 流属性/单位：能量 / kWh
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`scoring_provider_activity`
- 来源：`ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`

### 过程：分配的评测设备与场址资产（`assessment_capital`）

#### 输入

##### 产品流

###### 机构评测使用的实体终端（`digital_assessment_terminal_capital`）

仅用于已识别且实际用于获准施测路径、研究方法下相关的实体终端。匹配实物类型、运行、所有权、维修及考试和非考试使用者在完整寿命中的使用。

- 选定流：机构评测使用的实体终端
- 流属性/单位：物品数量 / item
- 数量规则：每参考流所归属的实物量。
- 数值来源模式：前景记录（`foreground_record`）
- 适用范围：场址特定（`site_specific`）
- 归一化基准：每参考流
- 基准类型：参考流（`reference_flow`）
- 证据类型：采集记录（`collected_record`）
- 采集协议：`assessment_asset_lifetimes`
- 来源：`ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021`

### 清单适用规则

仅对有实际活动和资源证据的交换启用条目。按实际学校、学员和平台服务的电力、热力、供水和废物处理边界补入经核实的独立实质性流，并记录实际终端的供应位置。为已证实的必要出行、纸张以外材料和其他实质性资源建立独立交换及其采集协议。公共网页和历史资料不提供研究期间实物流的默认量。

## 7. 分配与共产品处理

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `split_actual_mode_and_shared_sites` | 校内考场、人员时段及终端 | 分离未用或外部场地活动及可归属已交付考次准备。先直接归集考场和终端实测负荷。对真实共用资源，采用经核实的考场面积时间、在容量和运行随占用变动时采用实际受监考座席时间，或采用实测设备活动动因。以同一建筑或场址时段计算全部使用方的动因，将授权监考用途与课堂教学和日常管理分开。 | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `reconcile_scoring_and_official_release` | 接收、采集、计分及发布服务方 | 分别实测时拆分独立纸质扫描、计分计算和首次报告生成。处理方式、托管和实物资源池相容时采用实测扫描运行、处理器任务小时或另行验证的工作量等实物等效量。适用时区分提供方日常固定负荷、共用服务及观察到的可归属失败或无效处理。匹配运营方和地域，对全部用户共用资源池一致分配，合并提供方清单已含扫描、场地、计算、平台或报告运行不重复归集。 | `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `allocate_reuse_and_asset_lifetime` | 供给各方试卷册复用及实体资本品 | 对经授权且确有复用的印制材料跟踪实际可用次数。按其有记录服务次数分配生产及处置份额，单次使用的答题纸或报告纸按实际耗材处理。按声明的研究方法检查资本品相关性。纳入资产的完整生命周期实物清单乘以研究对象占全寿命可比使用的实际份额，包括其他使用者、维修、更换和寿命终止。不得将单一群体、单一考试季或许可名额作为寿命分母。 | `ets-itp-handbook`, `eu-pef-2021` |
| `paired_reconciliation_of_unsuccessful_work` | 取消、无效或替代活动及评测独立产出 | 每个符合资格、实际完成且已正式提供结果的考次只计一次。重新排期并实际完成的考试仅能作为唯一有效考次计入；被拒、取消或只准备未施测的工作不产出完整单位。可归属的布置、废弃材料、重新扫描或延期工作留在经证实的共同运行资源池内，但不重复计入。独立供给的辅导、后续成绩单及可选资格凭证连同经证实的独有资源排除。 | `ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021` |

## 8. 前景数据采集、计算与质量规则

### 数据采集协议

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `authorized_sitting_and_first_report` | `proctored_level1_delivery` | 施测、有效计分及首次成绩提供事件 | 机构去标识施测及计分状态日志、正式发布记录或接收凭证及考场名单汇总 | 临时考生标识及唯一考次、核实等级和线路、日期及场址及实际合格完成、计分有效记录、匿名批次及报告状态、首次授权发布的接收方与时间、取消、重考和重复状态 | 将不同运营方记录中的完成、授权有效计分及首次正式提供匹配，避免披露姓名、成绩、作答、金额或报告内容。对重复考次、重新扫描、无效尝试、调阅、正式补发作不同状态标记。不以公开考试日推断成绩提供。 | 件，日期和时间仅作为交付节点 | 逐实际施测及关联正式计分与报告提供组合 | 从施测前至实际首次授权提供及相关过程结项 | 机构考场、授权计分方及首次正式接收方场址 | 每参考流 | 匿名考生考次对账及独立记录的首次正式状态证据与接收方边界 |
| `exam_room_and_device_power` | `campus_proctoring_resources` | 考场、设备与人员场址运行 | 场址账户或分表、活动记录及当地实际角色与设备清单 | 活动时段、日期及物理边界、实际布置交付复位小时、房间覆盖、实际模式、场址电网、主要及共享人员角色、实测终端功率及工况、适用时独立听力或显示设备、实际活跃和待机时长 | 由校园记录核实实际施测。匹配考场计量、实际听力等设备边界及测量；房间小时、面积时间或监考参与人数只在有因果关系且覆盖完整时作为动因。对账总表与分表、其他考试群体和未用房间时段。音频设备或计算机预约不等于观测能耗。 | kWh 或实测 W 和 h，采用适用动因时为实际房间小时或面积时间 | 逐已观察正式考次和实际计量间隔 | 准备至获准考场使用及相关复位，可归属待机单列 | 实际校园考场和实测供给场址 | 每参考流 | 可审计的场址电表映射、不与终端重叠且相关活动均已归集 |
| `assessment_media_custody` | `physical_assessment_media` | 实体评测与首次正式成绩媒介 | 匿名印刷订单及领用或转移台账、实测材料及存量去向证据 | 印制类型、批次及件数或张数、实测重量或纸尺寸和规格、打印物品阶段、分校保管、核实库存归还和留存或复用、材料或处置质量与供应商范围 | 按领用或接收及首次正式提供追踪实际不同试卷册、答题纸和成绩媒介，不复制考试内容。获取实测质量或可核实的件数规格换算。核对应收、复用、库存及处置，区分已供印件与本地打印。同一内部保管转移不形成另一笔投入。 | 各媒介分列 kg、适用时实际件数、尺寸和纸张规格 | 逐实际领用批次或独立首次正式成绩提供 | 从订购及发放至可归属留存、转移或处置 | 校园、实体计分或授权印制与处置提供方场址 | 每参考流 | 独立记录各途径纸张质量及核实的媒介保管和期末存量归属 |
| `authorized_carrier_log` | `authorized_material_logistics` | 实际授权货运 | 承运凭证或运输记录、匿名运单及批次称量 | 运输标识、实际日期、起止地与分段、方式及路线、可归属载荷含包装边界、共用运输、有记录的独立快递和已含外购物流 | 将实测或有记录载荷、运输方式和路线与考试施测或首份正式纸质成绩单关联。单独实测退回或后续承运仅在范围内服务必需时纳入。识别捆绑运输、防止重复计量吨数或距离。研究记录不得包含姓名、试题、纸面标记、付款或考试安保系统。 | kg、吨、km 及 tkm，必要时记录实际车辆公里 | 逐有据实际运输或已结算群体批次 | 从准备供给至范围内最终报告或经核实内部退回 | 实际授权运营方及路线所在地 | 每参考流 | 批次分配、相容承运基准及与采购运输物流不重叠 |
| `scoring_provider_activity` | `scoring_and_result_operations` | 独立运营方计分及首次正式提供 | 实际提供方及现场接收报告、时长、通量、用电计量或有权限的汇总分配依据 | 运营方及实际角色和场址、案卷批次、实际扫描负荷、实测计算或限定场址负荷、有效与无效或重复工作量、时段及处理活动、独立存储托管及实际首次授权发布、冷却待机和已含网络、分配研究群体 | 识别实际计分职责及接收场址，包括本地受托、外部托管或机构内部。将运行日志与实物用电时段、不重叠媒介转换及计分批次关联。尽可能拆分实际首次发布和后续数据库使用。按匹配实测负荷检验工作动因的实物适用性，不用金额、成绩或套餐价格作资源动因。 | kWh 与实测 W、h，适用时记录经证实扫描数、计算时长或托管工作量 | 逐处理时段或足够独立的计分及正式报告活动池 | 从计分接收至首次正式提供，仅含相关修正或经核实处置 | 实际计分、采集或计算、托管或正式发布场址及供给地域 | 每参考流 | 供应商及校园负荷对账，发布可用或接收与内部处理的证据区分 |
| `assessment_asset_lifetimes` | `assessment_capital` | 资本品设备及完整寿命实物使用 | 获核批准的设备与设施登记、所有及维护资料、实际运营记录 | 所有方、场址、设备型号、实际相关边界、既往及后续使用、维修更换、寿命、全部使用者和服务订单、核实处置与外购服务覆盖 | 采用相关资产的完整实物寿命和评测阶段实际使用，区分校内、自有及外包设备与复用。按已验证的全寿命服务活动或实际运行时间，并覆盖所有接收方分配资本品。校内及外购覆盖仅匹配一次，并核对更换件。 | 件、h 和经验证的等效实物资产服务量单位 | 逐纳入实质资产和实际运行时段 | 声明的完整使用寿命（安装、使用、维护、部件更换及退役） | 实际校园或受托运营方设施及有证据的共用所有方 | 每参考流 | 全寿命全部使用者边界、纳入资本品及实物匹配证据 |

### 计算规则

| rule_id | 适用对象 | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `derive_complete_sitting_denominator` | 观察到的有效 Level 1 评测服务计数 | D 为在声明终点已有效计分并首次获授权正式提供结果的、去标识且唯一的符合条件机构 Level 1 实际完成考次正整数数量。场址或方式有实质差异时分列。注册记录、当地或全球成绩汇总表、合同数量、分数画像或练习测验均不能给出个案 D。 | 匹配的考生标识、真实完整考次、场址和有效授权计分与首次正式交付证据 | 完整交付评测整数 D | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `ets-itp-2025-score-data` |
| `normalize_distinct_assessment_resources` | 实物供应及耗用 | 对每个经核实的独立实物流，汇总实际专用量与实测支持的合理份额。可归属共用负荷、实际所用媒介或第三方服务仅计一次。除以 D。为分子和分母采用相容范围，不以地区或公布有成绩总体人数归一化。 | 实际场址、计分及提供者测量、相容份额及分配的有效机构考次 | 每参考流按清单单位计的可归属实物量 | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `compute_separated_processing_pool` | 校园房间及设备与经核实提供方的计量或工作量 | 无法直接分表分离整线路 kWh 时，可计算设备实测运行功率瓦数乘对应状态实际小时后除以 1000，或用相容资源池总实测负荷乘研究工作量占该池全部可比工作量的比值。各负荷阶段须对应实际资源类型、地域及记录时段。仅相加互不重叠的量，除以 D 前核对场址和外购服务覆盖以及真实附加工作的证据。 | 实测运行状态用电数据、可归属及总实物工作量或直接读数、处理及报告边界凭证 | 分场址及可归属运行每参考流 kWh | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `reconcile_independent_print_mass` | 实体印制存量及核实处置 | 用实测质量，或用观察纸张张数乘实测或有证纸型单张质量；仅在观察张数换算时按双面页处理。核对期初库存、到货及本地准备批次、独立复用、施测领用、退回或存储、实际处置或交付。同一实体答题纸在下一环节处理不能产生新投入。逐物料品种及有据废物路线除以 D 归一化。 | 实测印品和库存、有据保管及实际退还、留存、交付或处置量 | 按独立实物材料或真实去向计每参考流 kg | `ets-itp-handbook`, `eu-pef-2021` |
| `attribute_actual_batch_transport` | 真实道路货运或核实的其他方式 | 逐观测纳入货运路段将实测公斤数除以 1000 得载荷吨数。以可归属吨数乘实际公里数，并按有记录行程和供应口径核对包装皮重及同运货件。车辆公里仅用于匹配的车辆基准投入，同一路段不得叠加等效货物基准。各适用方式分别汇总后除以 D。 | 实测货载质量及已核路线、关联批次份额、快递方式和实际供应边界 | 按核实实际路段身份拆分的每参考流 tkm | `ets-itp-administration`, `ets-itp-handbook`, `eu-pef-2021` |

### 数据质量要求

| requirement_id | 适用对象 | Requirement | Evidence |
| --- | --- | --- | --- |
| `verify_admin_and_official_provision` | 完整施测评测与首次报告 | 采用实际完成的 Level 1 出席及有记录的首次正式报告状态，该状态有别于临时显示。核实个案实际模式及计分职责，但不复制作答、成绩、身份或付款。记录实际选择机构端还是考生端终点，避免接收及提供重复。 | 通过授权角色、状态、场址及匿名批次匹配的日期记录。 |
| `show_route_and_load_scope` | 计分、考试活动和实物资源 | 记录每个实际校园及计分提供方、经实物证明的材料来源和印制区别、是否计分的状态及电力分母与适用性。分开路线、计量和合同边界重叠，记录未知负荷。测量和证据采集保留匿名，公开研究文件不含考试原件。 | 观测设备、资产边界、匹配场址及计量和媒介记录及处理范围。 |
| `qualify_equivalent_delivery` | 跨个案比较及未知量 | 仅在声明 Level 1、机构考试及成绩提供边界相容、实际考试方式及适用运输、运行和数据完整度可比时进行比较。记录实物合理的分配、已知真实零量、确实排除及缺失运行，不以公布统计推定耗量。 | 实际个案范围、分开的成绩报告方式、核实地区及时段、实物数据对账及敏感性。 |

## 9. 校验规则

| rule_id | 适用对象 | 规则 | source_ids |
| --- | --- | --- | --- |
| `verify_named_scope_and_operator` | 独立校内评测及授权成绩 | 须有独立施测的校内监考 TOEFL ITP Level 1，并核实真实考生活动、计分角色和首次正式接收方。其他考试、应试辅导、远程预约及教学课程考核或咨询均不能替代。 | `un-cpc-3-2025`, `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025` |
| `require_d_and_first_official_status` | 完整有效个案计数和实际边界 | D 为零、负数、缺失、非有限、非整数或无证，以及重复考次、把临时显示或重复提供作为第二笔服务计数时予以拒绝。缺少首次正式报告实际终点证据时，相应考次不计为完整单位。不得从校内研究所报考试日期推断首次报告的精确日期或媒介。 | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `ets-itp-2025-score-data` |
| `reject_operational_overlap` | 场址、纸质、数字与计分数据边界 | 拒绝校园与计分方、实际计量终端与房间或供应商总量、本地或托管用电、捆绑服务和单独投入之间重复运行。拒绝无据形式和实质性实物数量、混用物流单位、处置未经核实、以及将单一当前学期作为资产寿命。实质性实物分子不能可信限定时，不提供完整结果。 | `ets-itp-administration`, `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |
| `preserve_protected_identity_and_case_logs` | 证据精度与保密 | 若资格、实测运行参数、模式或运营方工作量无法在无敏感记录披露情况下证实，采用授权的去标识或汇总证据。禁止公开来源个案中的身份、试题内容、答案、分数或费用凭证。分数及金额不能作为实物替代或参考产品数量。 | `ets-itp-handbook`, `juntendo-itp-campus-2025`, `eu-pef-2021` |

## 10. 发布数据集画像

| 字段 | 值 |
| --- | --- |
| dataset_role | 每个实际交付并计分且首次授权正式提供成绩的校内 TOEFL ITP Level 1 的单元过程或生命周期模型。 |
| downstream_use | 用于同一实际考试与首次正式成绩单边界的独立评测研究。 |
| allowed_use | 实际已核实的机构考试、计分过程、首次正式提供及正确归属的运行资源。 |
| excluded_use | 独立教学、模拟测试、远程预约、真实评测范围外的支持、非正式成绩及后续复件。 |
| required_metadata | 施测方及接收链、完成的 Level 1 考次日期和范围、实际模式、实物场址分配、资格及首发正式状态的证据、计分与工作量边界、实际数量与材料去向。 |
| required_quality_disclosure | 说明考试及计分方法边界、实际校园及供应数据和实测、估计或未知项。披露影响可比性的实质限制，并核查活动计数和数据不重叠。 |
| update_trigger | 校内实际模式、处理或发布系统、场址、首次实际接收方、设备、保密限制或实物服务边界发生实质改变时重新评估。 |

## 11. 数据源

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | [联合国统计司 CPC 3.0 解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF 第 505 页，92920 教育支持服务及教育评测 | 非授课评测服务适用边界及与教学的区别。 |
| `ets-itp-administration` | official_guidance | [ETS TOEFL ITP 施测说明](https://www.ets.org/toefl/itp/administration.html), 灵活施测与数字考试说明 | 条件对应的不同模式及即时非正式成绩输出的区别。 |
| `ets-itp-handbook` | official_guidance | [ETS TOEFL ITP 考生手册](https://www.jp.ets.org/pdfs/toefl-itp-test-taker-handbook.pdf), PDF 第 5、11 页，概述、关于考试及成绩单 | 提供方的考试形式、机构成绩提供及取消边界。不采用考生分数。 |
| `juntendo-itp-campus-2025` | official_guidance | [顺天堂大学院系学报，机构 TOEFL ITP Level 1 个案](https://www.juntendo.ac.jp/academics/faculty/ila/assets/0bc025f258270e189f60bdd05aa31fcc.pdf), PDF 第 8 页，印刷第 7 页，第 3.3 节测量与程序 | 2025 年实际校内评测与 ETS 当地计分。首次正式成绩单形式、个体结果和日期未核实。 |
| `ets-itp-2025-score-data` | official_guidance | [ETS TOEFL ITP 考试与成绩数据汇总，2025 年](https://www.in.ets.org/content/dam/ets-org/pdfs/toefl/toefl-itp-test-score-data-2025.pdf), PDF 第 5 页，全球 Level 1 施测说明 | 独立核实全球 Level 1 实际评测活动，分数及全球总量均不用于前景。 |
| `eu-pef-2021` | official_guidance | [欧盟委员会建议 2021/2279 的产品环境足迹方法](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), 附件 I，PDF 第 54、59、87 页 | 一般运输参数、资本品相关性及细分或核实的实物分配。无实际场址用量。 |
