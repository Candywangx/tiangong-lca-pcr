---
title: CPC 88825 受托制造服务的跨期批次核算
docType: decision
scope: repo
status: accepted
authoritative: true
owner: tiangong-lca-pcr
language: zh-CN
lastReviewedAt: "2026-12-14"
---

# CPC 3.0 88825 受托制造服务的跨期批次核算

`codex-cpc-88825-controller` 于 `2026-12-14T12:04:32.755Z` 接受 CPC 3.0 88825 到原记录
`pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.military-fighting-vehicle-manufacturing-services` 的 `narrower` 映射。
[英文原文](../../library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services/pcr.en-US.md)和[中文方法](../../library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services/pcr.zh-CN.md)共用原目录及身份。

## 适用范围

[前次审阅](../reviews/cpc-services-20261129/part-2/README.md)暂缓该项，因为公开资料无法将委托资格、权属、交付与环境数据归属核实到同一笔业务。本决定保留原审阅记录。规则编制无需公开实际订单，也不证明已有合格交易。

[联合国 CPC 3.0 预编辑本](https://unsdsna.azure-api.net/files/pages/cpc/CPC3_Ver3_Draft_Publication_2026-10-23_for_Website.pdf#page=818)印刷第 817 页（PDF 第 818 页）将 88825 指向印刷第 803–804 页（PDF 第 804–805 页）的第 88 大类说明。[联合国解释性说明](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=484)PDF 第 484 页也作相同指引。第 88 大类覆盖部分或完整外包，服务商不拥有受托投入和产出，服务价值以工费为基础。

本方法仅适用于获授权方已经确认属于该子类的完整服务。单一委托方在同一服务商的一个场址内，始终保有主要实物投入、在制品和全部新产出的所有权。预先约定的批次须完成首次验收、实物交还、其他去向核销和单独工费结清。局部委托、自营货物销售、后续服务和无法分离的混合业务均排除。

## 核算与保密

[ILCD 指南](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf#page=224)第 7.4.2.6、7.4.2.9–11 及 7.9.2–3 节提供参考量、保密审阅、质量控制、细分与分配依据。整批结账一次是本方法的限定。逐期核对直接归属量和共用余量，保留实际发生日期，结账时将累计量一次转出。不得把阶段验收或分期付款重复计为服务，不得推算单车足迹。

实际应用时，获授权的独立审阅者须在资料持有方核实同一批次的完整证据链。若无法核查、缺少环境交换或跨期余额未核清，暂不出具结果。披露汇总信息也须另获许可。

## 核验记录

本地作者提交 `81126c56aa68e34d37d86e61cf7a332e6fbc2dc6` 的四文件 SHA-256 与下列两份核验记录一致。已核实直接化石源二氧化碳流。整批服务、外购电力、自来水和生活污水的原生流身份待实际数据集匹配。四项条件交换缺乏可移用的批次数量范围，须按协议采集，不设默认消耗或排放。

本决定仅接受分类关系。方法处于 `candidate / authored_methodology`，中文为 `aligned`。科学审定、翻译批准、具体业务核验与发布须分别完成。

```json
{
  "machine": {
    "schema_version": 1,
    "kind": "pcr-machine-check",
    "pcr_path": "library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "92afb4de716263db827a0a6cec3dd28e622ebc75d6063d75fabb9de03b0cb98f",
      "pcr.en-US.md": "833099f6c741cee3dba6b3b865582328f6c140fc077a1394cff7a15c91b6c5fc",
      "pcr.zh-CN.md": "41dda7e118ba97edd338c00ba203601a4a2ed0606e09829a99beb045d3d4c793",
      "structured.yaml": "d89be37e3f41459d41b0b9c32c657ba7e5793796fc53893948a30bba95f27b4e"
    },
    "options": {
      "strict": true,
      "verify_uuids": true,
      "check_materials": true
    },
    "commit_sha": "81126c56aa68e34d37d86e61cf7a332e6fbc2dc6"
  },
  "factual": {
    "schema_version": 1,
    "kind": "pcr-factual-review",
    "pcr_path": "library/pcrs/business-and-production-services/manufacturing-services-on-physical-inputs-owned-by-others/military-fighting-vehicle-manufacturing-services",
    "workspace": "current",
    "files": {
      "manifest.yaml": "92afb4de716263db827a0a6cec3dd28e622ebc75d6063d75fabb9de03b0cb98f",
      "pcr.en-US.md": "833099f6c741cee3dba6b3b865582328f6c140fc077a1394cff7a15c91b6c5fc",
      "pcr.zh-CN.md": "41dda7e118ba97edd338c00ba203601a4a2ed0606e09829a99beb045d3d4c793",
      "structured.yaml": "d89be37e3f41459d41b0b9c32c657ba7e5793796fc53893948a30bba95f27b4e"
    },
    "author_id": "codex-cpc-88825-controller",
    "reviewer_id": "/root/review_88720",
    "conclusion": "pass",
    "dimensions": [
      {
        "id": "F01",
        "conclusion": "pass",
        "finding": "One item covers the full declared service lot. A lot spanning several periods remains one item after all closure conditions pass.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L35-L56",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/reference-unit",
            "locator": "ILCD §7.4.2.6 I, printed pp. 200–201, PDF pp. 220–221",
            "observation": "The source permits the application to choose a reference unit. The PCR applies this to a single nonempty settled lot. Documents, partial acknowledgements and installments do not multiply the output."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L205-L208",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/scaling",
            "locator": "ILCD §7.4.2.9 I–II, printed p. 204",
            "observation": "Starting with zero, each closing carry becomes the next opening. Nothing is released before closure. The one final release leaves zero and equals the sum of all interval allocations. Each cumulative exchange already covers one reference."
          }
        ]
      },
      {
        "id": "F02",
        "conclusion": "pass",
        "finding": "The physical account uses distinct compatible movements and preserves uncertainty. Its residual is separate from the running account of attributed burdens.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L67-L90",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/quality",
            "locator": "ILCD §7.4.2.11 II.a, printed p. 211",
            "observation": "The rules retain all external exchanges, including additions beyond the conditional cards. Internal transfers cancel in pairs while their burdens remain. A missing reading cannot be treated as zero."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L193-L215",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/quality",
            "locator": "ILCD §7.4.2.11.1, printed p. 205 and §7.4.2.11 II.b and II.e, printed p. 211",
            "observation": "Opening stock and external entries balance against closing stock and mutually exclusive exits. The signed residual must be investigated. Water inputs, storage, consumption and transfers reconcile independently. There is no assertion of a measured site balance."
          }
        ]
      },
      {
        "id": "F03",
        "conclusion": "pass",
        "finding": "The rule assigns dedicated quantities first and restricts residual sharing to justified physical drivers over the same intervals. Shares conserve totals across all users.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L183-L185",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/subdivision",
            "locator": "ILCD §7.9.2 I–II.d, printed p. 256",
            "observation": "The PCR prioritizes separation, retains losses, precludes a second allocation to returned property and excludes an independent second function."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L207-L224",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/physical-causality",
            "locator": "ILCD §7.9.3 III.a, printed p. 266",
            "observation": "When residual R is positive, recipient drivers sum to a positive T. Summing R × d / T restores R. Zero pools are omitted and negative pools rejected. Fees, payment timing and physical counts cannot replace causal evidence."
          }
        ]
      },
      {
        "id": "F04",
        "conclusion": "pass",
        "finding": "The narrower scope requires independent classification confirmation, continuous principal ownership and separate fee settlement. The PCR restricts the whole-service subset to a single final account.",
        "evidence": [
          {
            "pcr_pointer": "manifest.yaml#L32-L40",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/cpc-88825",
            "locator": "CPC 3.0 October 2026 pre-edited edition, printed p. 817, PDF p. 818, final subclass entry",
            "observation": "Subclass 88825 directs the reader to the general note. Classification alone cannot certify a particular service or establish its inventory."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L13-L29",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/division-88",
            "locator": "CPC 3.0, printed pp. 803–804, PDF pp. 804–805",
            "observation": "The general note permits partial and complete outsourced services, specifies ownership by others and bases valuation on the service fee. A single principal, complete scope, settlement and first handback are stated PCR restrictions."
          }
        ]
      },
      {
        "id": "F05",
        "conclusion": "pass",
        "finding": "The two language editions and generated source entry now distinguish printed pages from PDF positions. All three retained originals support their stated uses. No site consumption rate or industry range is inferred.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L243",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/cpc-88825",
            "locator": "UNSD CPC 3.0, printed p. 817, PDF p. 818, extracted lines 34339–34341",
            "observation": "The subclass and cross-reference precede the page break. The corrected locator agrees with the printed page number, PDF position and registered fragment. The same correction is present in Chinese line 243."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#L243",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/division-88",
            "locator": "UNSD CPC 3.0, printed pp. 803–804, PDF pp. 804–805",
            "observation": "The general note spans two printed pages. The revised source entries preserve both page sequences and the 10 December 2026 retrieval date."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L206",
            "source_ref": "materials:1f5a8cf5d36c35929a5e63c36821db6b25c82b6974510821f93e5fffd1b1ebc0/kwh-to-mj",
            "locator": "NIST SP 811, Appendix B.9, Energy table, kilowatt hour to megajoule row",
            "observation": "The original HTML gives 3.6 E+00. The row is a general conversion despite a service-specific label on the stored fragment. Imported kWh and dedicated kWh are standardized once before attribution, and original MJ remain unchanged."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L216-L245",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/confidentiality",
            "locator": "JRC ILCD Handbook, March 2010, §7.4.2.10 I–II, printed pp. 204–205",
            "observation": "The guide permits protected review and aggregation. The independent sign-off, separate disclosure clearance and closure equations are identified as choices of this method."
          }
        ]
      },
      {
        "id": "F06",
        "conclusion": "pass",
        "finding": "Public records support the reference count and the single bound elementary exchange. Four unbound flow identities remain declared. The text requires verified native matches before exchange-linked use.",
        "evidence": [
          {
            "pcr_pointer": "pcr.en-US.md#L45-L47",
            "source_ref": "tiangong:flowproperty:01846770-4cfe-4a25-8ad9-919d8d378345",
            "locator": "Public 03.00.004 quantitativeReference and unit group 5beb6eed-33a9-47b8-9ede-1dfe8f679159 03.00.003, unit 0",
            "observation": "Both subject and content UUIDs match at state 100. Number of items uses Item(s) at factor one. This establishes a counting basis only. The specific service flow remains unbound."
          },
          {
            "pcr_pointer": "pcr.en-US.md#L164-L177",
            "source_ref": "tiangong:flow:08a91e70-3ddc-11dd-923d-0050c2490048",
            "locator": "Public 03.00.004, elementary category 1.3.4 and reference property 0",
            "observation": "Subject and content UUIDs match at state 100. The native elementary flow is fossil carbon dioxide, unspecified air, measured by mass. Current direct releases are kept separate from indirect power, biogenic and other compartment records."
          },
          {
            "pcr_pointer": "manifest.yaml#L43-L58",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/quality",
            "locator": "ILCD §7.4.2.11 II.a–b, printed p. 211",
            "observation": "The unbound service, grid import, delivered water and sanitary transfer entries agree with the projection. Each requires its actual role, boundary and unit. The purchase and sanitary transfer cannot establish one another."
          }
        ]
      },
      {
        "id": "F07",
        "conclusion": "pass",
        "finding": "The two renderings agree on scope, all five inventory cards, seven collection protocols, five calculation rules, restricted disclosure and the revised dual pagination.",
        "evidence": [
          {
            "pcr_pointer": "pcr.zh-CN.md#L13-L78",
            "source_ref": "materials:3b3c01ab67e6781ecbc5770650d661c9728fc49f4b3818b5ce801749aef67884/division-88",
            "locator": "UNSD printed pp. 803–804, compared with pcr.en-US.md lines 13–78",
            "observation": "Both languages require the same continuous title, separate fee, first acceptance, handback, disposition and settlement conditions. Later settlement does not extend the activity window."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#L96-L209",
            "source_ref": "materials:1f5a8cf5d36c35929a5e63c36821db6b25c82b6974510821f93e5fffd1b1ebc0/kwh-to-mj",
            "locator": "NIST SP 811 Appendix B.9, Energy table, compared with pcr.en-US.md lines 96–209",
            "observation": "Both versions retain the single energy conversion, independent volume records, exact fossil-air name and UUID, the same signs for balances, one final release and identical protocol links."
          },
          {
            "pcr_pointer": "pcr.zh-CN.md#L215-L245",
            "source_ref": "materials:53c2c3d77660c7f0a3cc805853f872e8d09c618d7568f3013ebdf2a9e9f77051/confidentiality",
            "locator": "ILCD §7.4.2.10, printed pp. 204–205, compared with pcr.en-US.md lines 215–245",
            "observation": "Both require independent review of the controlled evidence and clearance even for summaries. Unverified results remain withheld. Changes require replacement of the previous result and renewed review."
          }
        ]
      }
    ]
  }
}
```
