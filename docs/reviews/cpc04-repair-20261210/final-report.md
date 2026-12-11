# 04352、04933、04934 修复与平台 UUID 验收报告

> 本文件为前轮快照。F1–F4 已后续修复，当前最终结果见 [最终修复报告](final-repair/final-report.md)。

2026-12-10。沿用原 scaffold、原 ID 和当前 worktree；三个原写作 subagent 分别修改，主 agent 全面审查、退回问题并验收。三份方法均保持跨品牌产品类别边界，不限定品牌或型号。

| PCR | 每种语言清单行 | 已核物理 UUID 行 | 仍未验证行 | Reference flow |
| --- | ---: | ---: | ---: | --- |
| 04352 | 34 | 15 | 19 | 未验证，UUID 留空并按候选合同披露 |
| 04933 | 39 | 29 | 10 | `eb76bd93-d5a5-4db2-bd08-388665f2eda5`（通用藻类物理身份） |
| 04934 | 79 | 21 | 58 | 未验证，UUID 留空并按候选合同披露 |

合计 152 行／语言，65 行已核身份，87 行仍未验证。04933 的参考 UUID 为 `eb76bd93-d5a5-4db2-bd08-388665f2eda5`；官方名称 Algae／藻类，Product flow／Mass，CPC04933。它不证明具体物种、状态、实际不适食判定、来源或供应方，也不能用于养殖藻类参考产品或环境资源行。

本轮修改：

- **04352**：产品边界概化明确为 CPC04352 的食品放行子类，mapping 保持 `narrower`。新增 12 行身份，包括通用泵、卤虫、水、冰、碳酸氢钠、R134a 供应与排放、海水资源、海水铵和磷酸盐等；保留原三处交流电身份。实际幼体阶段、材质、配方、计量状态及供应边界仍独立核验。商业养殖／终端产品代表性和参考产品身份仍待验证。
- **04933**：分开未分配的安装／退役／库存／废物实物台账与分配后的寿命服务 LCI 视图；只归一一次。首次合格生产放行按批次、子批、物料谱系和事件去重；旧成品出库、复检、退回、返工重新放行不增加分母，实际返工投入、包装、损失与继承负荷保留。主审追加退回 R6 后，原作者补齐制冷回路、内部回收库、未用钢瓶的带符号平衡，区分外购、实际充注、内部回收及未知残差。
- **04934**：补齐制冷回路、回收储存和未用钢瓶三个区室的期初／期末与配对转移，不删除跨期内部库存变化。新增碳检测／溯源协议，覆盖藻体及库存湿／干／无灰基、实际供碳投入、DIC／DOC 和水体积、气体物种转换、来源分率与闭合差；生物转化不改变化石来源。新增条件性化石甲烷排放行，故 78 行增至 79 行。

平台操作均为实际搜索和只读直读，保留请求、响应、失败、命令时间与 SHA-256 收据。所选身份已由主 agent 独立核对官方中英文名称、类型、参考属性及计量链。支持属性／单位的历史官方响应另按原身份绑定 receipt 重核，并明确不是本轮重新远程获取。

冲突候选保留拒选理由，例如 HDPE／PU 箱不能当 EPS 箱，树脂不能当完整设备，聚乙烯薄膜记录的箱包分类冲突未被忽略；错误水体、长期／延迟校正排放、错误水合态及特定场景服务不直接套用。有限次搜索或网络失败不代表平台全库不存在合适流；未验证身份按具体 row ID 写入 manifest。没有编造 UUID、数量范围、距离、密度、寿命或默认排放。

同步结果：三份 EN／ZH、structured、manifest；三份 [2026-12-10 ADR](../../adr/cpc04-04352-20261210.md)、[04933 ADR](../../adr/cpc04-04933-20261210.md)、[04934 ADR](../../adr/cpc04-04934-20261210.md)；mapping 的决定人／UTC 时间／证据引用；aliases、material index、catalog 和 CPC coverage index。04352 保持 narrower，04933／04934 保持 exact；其他 mapping 边及原字节保留。原 ID 对 HEAD 已核对。

验收结果：

- 三份主 agent `pcr:check` 均通过，measurement 为 pass 且 complete；双语原子行、UUID、属性、受控 token、协议与规则 ID 一致，生成投影指纹为 current。两次同步由各原作者确认字节稳定。
- 内部回收 5 kg 留库、下一期由库存再充注 5 kg 两个假设见证均为零泄漏、零新购；实物 10 kg 与分摊 LCI 2 kg 不相加；放行分母去重与 kg C 闭合见证通过。这些是审查算例，不是现场数据或 PCR 默认值。
- aliases／catalog 检查通过；9 个公开 CLI resolve／guidance 读回通过，映射决策、当前正文哈希及投影内容哈希一致；限定范围的 `git diff --check` 通过。
- 完成最终文件后的 `npm run validate`：固定 Node24.19.0 通过，随后 migration:check 被初始脏工作区已有的 50 个文件阻断（240 处 explicit any、24 个未批准 Python）。后续 aggregate gate 未运行，不能声称全库验证通过。三份目标仍保留 125 条缺数量范围告警，不以无证据数值消除。

状态保持 `candidate/authored_methodology`，中文 `aligned`；未宣称科学审批、翻译审批或发布，也未提交或修改平台数据。04352／04934 无匹配的 reference flow UUID 按候选记录合同保持空值和明确缺口；未采用野生、食用或其他物种的 UUID 冒充。

可追溯文件：

- [主审标准与退修项 R1–R6](required-repairs.json)、[算例验收](primary-witness-results.json)、[支持身份完整性](primary-support-integrity.json)。
- [04352 逐行平台证据](04352/row-uuid-audit.json)、[主审与最终哈希](04352/primary-acceptance.json)。
- [04933 逐行平台证据](04933/row-uuid-audit.json)、[R6 原作者修复](04933/r6-repair-response.json)、[主审与最终哈希](04933/primary-acceptance.json)。
- [04934 逐行平台证据](04934/uuid-decisions.json)、[主审与最终哈希](04934/primary-acceptance.json)。
- [mapping 串行整合](mapping-integration.json)、[索引与最终读回完整性](generated-artifact-verification.json)、[全库验证阻断](validation-result.json)、[结构化总报告](integration-report.json)。

后续复查发现：04934 的 `r134a_air` 和 `dry_heat` 没有复用同批其他 PCR 已核的官方响应，仍需补做跨 PCR 身份证据一致性修复。见 [followup-review.json](followup-review.json)。本说明不改变历史验收哈希，也不把未知身份视为已核。

再次复查：另确认04352与04934对同一碳酸氢钠／R134a流的物理身份与供应路线采纳标准不一致（F3）；04934未嵌入资产供应的首次制冷剂制造负荷，尚需明确寿命服务分母或有证据的负荷结转规则（F4，方法表述歧义，未证明具体数值错误）。原两项F1/F2仍未修改；正文哈希与前次验收一致。
