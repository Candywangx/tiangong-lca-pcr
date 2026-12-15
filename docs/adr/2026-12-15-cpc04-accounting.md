# Reconcile aquatic product release, water and shared burdens

On 2026-12-15 the primary agent revised the three candidate methods. This decision preserves the original classification decisions for [04352](cpc04-04352-20261210-identity-closure.md), [04933](cpc04-04933-20261210-identity-closure.md) and [04934](cpc04-04934-20261210-identity-closure.md). Earlier evidence hashes describe the earlier revisions. The current projections bind the revised English sources. Scientific and independent translation review remain open.

## Decisions

- 04352 requires species-specific production and release evidence. Equipment, recovered stock and unused cylinders reconcile separately. Unexplained imbalances cannot become measured emissions. Attribute shared equipment and initial charge on the same service basis. Trace returns, ice, liners and box trips to the original release.
- 04933 limits the treatment exchange to actual external handover. Reconcile water components before allocation, separating onsite treatment, direct releases, retained material and reuse.
- 04934 uses buyer-accepted supplied mass with qualifying retained carrier water counted once. Keep formulation and residual water in the balance. Correct rework against the original campaign and assign retirement treatment to lifetime users.

## Measurement evidence for 04934

The retained [official response archive](https://github.com/Candywangx/tiangong-lca-pcr/blob/06758e8dad1d55d599528b3d761233d7ab8e1dff/docs/reviews/cpc04-repair-20261210/04352/evidence/official-support-original.json.gz) and [original receipt](https://github.com/Candywangx/tiangong-lca-pcr/blob/06758e8dad1d55d599528b3d761233d7ab8e1dff/docs/reviews/cpc04-repair-20261210/04352/evidence/official-support-original-receipt.json) match on compressed and decompressed SHA-256. These historical records establish measurement identities only.

| Row | Property pointer | Unit group pointer | Reference unit |
| --- | --- | --- | --- |
| compressed_air | /support/flowproperties/65 | /support/unitgroups/8 | m3 |
| road_freight | /support/flowproperties/52 | /support/unitgroups/5 | t*km |

The first property is Volume at the documented delivery conditions. Normal Volume at /support/flowproperties/60 shares its unit group but requires an independently established basis. The second property measures cargo mass times distance. Neither identifies a supplier, compressor route or vehicle. Both product UUIDs remain unverified.
