# PR56 port on upstream main

This directory records the initial restoration snapshot at eb5e97164bd882b67fc8d0e2d0af897974e3ee75. Its mapping counts and validation receipts remain historical. The renamed branch now also includes [PR58 and 01962 acceptance](../pr58-upstream-and-01962-20261210/README.md); use that current integration report for later changes.

Branch: letitialnzh/codex/restore-original-pcr-ids-and-accepted-mappings in Candywangx/tiangong-lca-pcr. Base: upstream tiangong-lca/pcr main 89d99286dcb3a7db62752f4e9e601f0d10dcbec1. Source: [PR56](https://github.com/Candywangx/tiangong-lca-pcr/pull/56), head b2380320bda7ff1345632eb00bb2fcd483b3465c. No PR is created.

Restore all 91 retained original IDs and remove the 91 replacement directories. All 182 Markdown bodies and 91 manifests retain current upstream bytes except complete PCR identity tokens; the later upstream 01962 changes are preserved. Regenerate all 91 projections using upstream tools and verify repeat-sync stability. Shared 44720/44730 stays unchanged.

The initial upstream baseline has 81 accepted narrower edges for these records. Relocate those edges and retain all 1,946 mapping entries and order; the ten records without an accepted edge remain unmapped. This differs deliberately from the historical Candy PR56 count of 82 accepted edges. The minimal existing Candy alias-generator prerequisite is included with its tests, so an authored but unmapped original ID is not incorrectly retired. All other upstream executable changes remain intact, including current navigation and transport.

Retain 819 previous website routes and complete anchor requirements; add 182 roots and 52 mirrored chapters, giving 460 identity moves and 1,053 routes. Keep the PR56 identity capacity 600; other route/file/resource limits remain unchanged. The removed packed-source ledger is not restored.

Validation: 90 default PCR checks pass; 01962 retains the upstream PCR_MEASUREMENT_REVIEW_REQUIRED result (110 problems), with its complete normalized diagnostic exactly equal before and after relocation. All 91 projections are stable on repeat sync. All 31 compatibility tests and five alias-generator tests pass. Eleven TypeScript projects compile; inventory completeness is not claimed from this non-Git-root snapshot. Full validate stops at the existing Git-root guard, which remains enabled. No full suite, hosted product qualification, scientific approval, translation approval or publication is claimed.

See [migration and prior decisions](migration-report.json), [fresh validation](validation-summary.json), and [identity ADR](../../adr/pcr91-upstream-restore-original-ids-20261210.md).

Whole-library lint completes with zero problems and 57,764 retained warnings; module/vocab/alias/catalog/product-chain checks pass. The raw complete report is retained compressed and hash-bound. Standard diff whitespace inspection reports only the two inherited terminal blank lines in the 34210 bodies; those bytes are retained under the identity-only preservation requirement.

The later [01962 measurement repair](../01962-measurement-repair-20261210/README.md) closes its inherited CI blocker; initial failure receipts and identity-only observations above remain historical.
