# PCR 事实性误导挑刺规程

本规程可独立用于单篇抽查、人工修改和批量生产。机器检查不能证明事实正确。
审稿人必须是独立于作者的 AI 或人工审稿人；主聊天 AI 负责分配作者与独立审稿人，
核对真实身份和利益冲突。JSON 中不同名字仅为必要条件，不是身份认证或科学批准。

## 输入与顺序

1. 先查现有方法、accepted mappings 与 `pcr:materials`，记录重用理由和真实缺口；
   分类叶子不是新增方法的理由。准备完整的四文件成稿和明确的 current/revision 工作区。
2. 作者提交后，执行 `pcr:check --strict --verify-uuids --check-materials --receipt-out <new.json>`。
   机器章里的 `files` 是四文件 exact-byte SHA-256；任何改字、翻译或重新 sync 都需要重做双章。
   批次的 `create_new` / `promote_legacy` 硬性要求三项全开，verify、status 的 eligible 和 integrate
   使用相同规则；缺 UUID 或原文库检查报 `PCR_EXTERNAL_EVIDENCE_CHECKS_REQUIRED`。
   只有完全不改四文件的 `map_existing` 可复用同字节的 strict-only 机器章，独立事实章仍不可缺。
3. 独立审稿人读完整双语方法、核对原文，不接受作者摘要代替原文。
   用 `pcr:materials query/read` 寻找和逐段检查已登记原文、提取片段、版本及适用范围。
   参考 [CPC3 59 篇实审](../../../docs/reviews/cpc3-factual59-20261103/README.md) 的真实缺陷，
   以下 F01–F07 是本规程的固定维度；历史报告仍保留原始编号与状态，不回写成新规程的 pass。
4. 按 `builder/schemas/pcr-factual-review.schema.json` 出独立核查单。每一维必须写出具体
   finding，以及成稿位置 `pcr_pointer`、原文/共享材料记录 `source_ref`、页/表/行 `locator`
   和核对观察 `observation`。不得用“已检查”“看起来合理”替代依据。

## 七项必查

| ID | 挑刺问题与必须核对的证据 |
| --- | --- |
| F01 | 基准对象与单位：原奶/奶粉、零件/整机、每台/每 kg 是否偷换？干湿重、含水率、固含量、M 实测定义与归一化是否只换算一次？逐项核对公式、分母和原文条件。 |
| F02 | 物理守恒：输入、成品、废料、包装、回流、库存变化和直接排放能否闭合？回流/边角料有没有跨期或重复扣减？区分验收产量与总处理量。 |
| F03 | 环境负担：物理质量平衡与负担分配是否混淆？共用能源和联产品分摊是否重复记账？不能把分配系数当物理产率。 |
| F04 | 边界外推：特定路线、地区、单厂、narrower 子集是否被写成整类普适？生产、后续服务和历史产品批次是否混合？明确不适用范围。 |
| F05 | 引文与数量：核对原文作者、版本、页表、对象、工艺、基准和单位；单厂案例不能包装为行业范围。无原文、来源不独立或文献未支持的范围标为 manual_review；编造事实判 fail。 |
| F06 | 技术事实与流绑定：工序是否真实且归属正确？原料、热值、净热、化学品配方/形态、供应商产品与 UUID 是否被混用？state_code=100 和同名不等于用途适用。未证实绑定必须撤回或补原文。 |
| F07 | 双语语义：逐规则和逐清单核对条件、否定、量纲、范围、对象、工序和引用。中文流名正确不代表技术含义正确。不得扩大英文边界或漏掉限定条件。 |

每维 `conclusion` 为 `pass | fail | manual_review`。不适用时仍需说明为什么不适用并给出
边界依据。发现确定错误用 fail；无法访问原文、缺失证据或无法判断用 manual_review。
总结果取最严重状态（fail > manual_review > pass），七维齐全才可能 pass。
记录放在成稿之外，不写入 PCR 四文件。不修改生命周期、不声称科学或翻译批准。

## 核查单与复核

顶层字段：`schema_version: 1`、`kind: pcr-factual-review`、`pcr_path`、`workspace`、
`files`（复制机器章哈希，审稿人独立核对实际文件）、`author_id`、`reviewer_id`、
`conclusion`、`dimensions`。dimensions 中每个 F01–F07 恰好一次，格式如下：

```json
{"id":"F01","conclusion":"pass","finding":"同一配置的每台净重 M 已定义采集与一次换算",
 "evidence":[{"pcr_pointer":"pcr.en-US.md#measurement-rules","source_ref":"materials:<record-id>/<fragment-id>",
 "locator":"原文第 4 页表 2；提取行 12–19","observation":"原文基准为整机净重；成稿排除了运输包装并保留配置限制"}]}
```

```bash
npm run pcr:check -- --pcr <library/pcrs/...> --strict --factual-review /absolute/review.json
```

该命令验证 Schema、独立性声明、四文件指纹、七维完整性和 pass 结论；不替代实际原文审读。
批次账本调用相同校验器，缺章、非 pass 或指纹变化都阻止入库。修复后重新提交作者成稿，
独立重审受影响事实并重新出完整七维核查单，不能沿用旧章。
