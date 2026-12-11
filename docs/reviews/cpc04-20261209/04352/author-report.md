# PCR 04352 原作者报告（初稿待主审）

原目录与原 ID 完整保留。只修改本 PCR 的 manifest、英文、中文及工具生成 structured 四文件，另写本目录审查材料；未修改 mapping、ADR、共享索引及其他 PCR，未 commit，未运行全库 validate。

## 文件与规模

- 原目录：`library/pcrs/agriculture-forestry-and-fishery-products/fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products/farmed-cold-water-shrimps-and-prawns-pandalus-spp-crangon-crangon-live-fresh-or-chilled/`。
- `manifest.yaml` 140 行；`pcr.en-US.md` 714 行；`pcr.zh-CN.md` 714 行；`structured.yaml` 1616 行。精确 SHA-256 见 `four-file-receipt.json`。
- 4 个流程，32 个独立交换及 32 个按行采集协议；英文与中文顺序一致。只限 Pandalus spp./Crangon crangon 真实养殖，跨品牌与场址，覆盖活体整虾及鲜冷藏整虾/生鲜去头去壳；不同物种状态形态分批次，1 kg 净可售湿质量，不视为营养等效。排除野捕、仅暂养、其他虾、熟冻干盐水等。

## 来源原文核对

1. `evidence/cpc30-notes.pdf` / `cpc30-p48.txt`：CPC 3.0 PDF 48 页，04352 包含养殖、whether in shell or not、live/fresh/chilled。仅分类边界，不证明商业生产。
2. `evidence/eumofa.html` / `eumofa.txt` 第 94 行：官方 Aquaculture production 原句为 There is no aquaculture production of common shrimp and Northern prawn. 仅适用于该页面两种，不外推全部 Pandalus。实际 HTML URL、时间、字节和 SHA 见 acquisition-receipt.json。
3. `evidence/awi-crango.html` / `awi-crango.txt` 第 1948 行附近：AWI 第一方项目描述仅为封闭设施潜力及饲养/饲料试验，项目期 2024.3–2025.3，尚不能有意义评估养殖盈利性；无商业路线、产率或可售终端证明。
4. `evidence/codex-original.pdf` 为共享材料库真实原件复用；对应 read 收据 `materials-codex-read.json`。原件 SHA `da002ee385b6449d176700356121e3bbef1a5bb728c87a5fbf0f9f370684be7d`，PDF 29–30、53–60、191–195 页完整抽取见 `codex-relevant-pages.txt`。仅历史一般养殖/卫生/温控/追溯筛查；不导入温水虾配方、剂量或冷水虾产率。首次尝试另一个官方旧链接403，见 acquisition-receipt，不将失败获取宣称成功。
5. `evidence/asian-aquaculture-original.pdf` / `asian-aquaculture-p3.txt`：共享原件复用，DOI 10.1021/acs.est.5b04634，PDF3页作者采用质量/经济共产品分配敏感性；仅支持敏感性设计，不提供冷水虾因果系数。按原件完整页读取，不把另一 PCR 的结论当证据。

检索前执行 materials query，相关命中执行 read；与本类不适用的 ICT/温水养殖候选不作路线证据。上述五原件/抽取已注册共享库，回执 `evidence/*-registration-receipt.json`。抽取登记保持 unverified fragment 状态，未假称材料库整源科学验证。

## UUID 实核表

统一审计：`evidence/uuid-verification-receipt.json`。

| 身份 | UUID | 原始直读与核对 | 中文及限制 |
| --- | --- | --- | --- |
| 交流电产品流 | 455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca | 本轮 CLI flow get 成功，`electricity-direct.response.json`，2026-12-09T10:01:12.939Z，state100，SHA 8605e2e678d6f547743cf799ce3bb9400ae594824502e4f2bb46622d78d98698 | 正式 baseName `电力，交流电`，3 个行完全一致；泛用使用点交流电，不证明电网/电压/供应方 |
| 质量属性 | 93a60a56-a3c8-11da-a746-0800200b9a66 | 完整官方 support 原始响应 `/support/flowproperties` 内逐对象等值核对；`flowproperties-mass-direct.json` | 正式名称质量；不证明物种、食用性和养殖来源 |
| 质量单位组 | 93a60a57-a4c8-11da-a746-0800200c9a66 | `mass-unitgroup-direct.json`；核对属性指向及 kg reference unit | 独立 native unit row，非从其他PCR猜测 |
| 净热值属性 | 93a60a56-a3c8-11da-a746-0800200c9a66 | `energy-property-direct.json`；电力直读的property引用吻合 | 正式支持记录中文 `净热值, 低位热值` |
| 能量单位组 | 93a60a57-a3c8-11da-a746-0800200c9a66 | `energy-unitgroup-direct.json`；MJ=1、kWh=3.6及属性指向核对 | 实核单位换算；不提供排放因子 |
| 参考产品及所有其他 flow | 空 | 本轮 `reference-search.request.json` / `.response.json` 保存10候选，未找到精确养殖冷水虾活鲜冷藏产品；无候选被当选中 | 白虾、野生海洋资源、冻虾、其他养殖虾均不选；manifest.unresolved_flow_identities逐row_id登记29项空身份 |

支持属性来源是官方原始数据响应，不是二级摘要：完整保留 `evidence/official-support-original.json.gz`，来自 `docs/reviews/cpc-01962-20261019/lookup-evidence.json.gz`。原 receipt 不改字节复制为 `official-support-original-receipt.json`，其 file 原字段 `lookup-evidence.json.gz` 映射到本地新副本名见新审计。已实际解压核对 compressed SHA `0164d76cf80b85f1e01c97736012f44c3a42fa5ee14fdbb310aae8ad386a5e43`、uncompressed SHA `be2cd7adf0d57dbd950964210e6006a553cf428bc6eea688817baa3b55cc0e89` 全匹配；所选四个支持对象逐个与原响应相等且state100。历史2026-10-19证据不冒称本轮线上认证。原始响应含查询候选，但本次支持身份仅来自 `/support` 已发布完整数据行。

## 旧 hold、已具体化与仍未验证

已具体化：原 scaffold 升为 candidate/authored；双语方法；原子行；参考单位和采集分母；生鲜去头去壳条件化产率及头壳废物流；沥水/冰水包装排除；完整失败批次与库存带入负荷；直接排放与处理互斥；无凭空行业范围；精确身份候选拒绝；官方反证。

仍未解决：`docs/adr/cpc-04932-fresh-sugar-kelp-20261020.md` 最后一段04352 terminal/method holds 未被撤销。没有真实场址种类特定养殖、商业代表供应或可售终端实证；无投苗、成活、饲料系数、能源、资本寿命、排放因子和保质期实测；无精确参考及辅助 flow UUID；无实际上游供应清单、法规和科学审查批准。所有示例投入/设备条件化，必须由真实记录启用并补齐额外交换。不得声称已解决商业化、出版ready或修改映射接受状态。

## 单项检查

`pcr-check.json`: ok=true，problems=[]；measurement pass，2语言、64计量行、163 performed、0 skipped。26项原有重要流缺 range 警告保留；按本任务约束不编造行业范围或补理由估计。实际值需采集，警告不是科学批准。

工具生成 structured，二次 sync 精确字节不变（`structured-before-second.sha256` 与 `structured-after-second.sha256`）；`bilingual-audit.json` 证明32 row ids顺序一致、已用交流电中文名与本轮直读一致。结构/采集/单次归一化修正保持原意：协议aggregation仅表示最终报告基准，原始总量和stock先保留，完整归属再由§8唯一公式执行一次，不将表内标签当成第二次归一化。

初稿现在冻结，等待主审统一反馈后由本原作者修复。
