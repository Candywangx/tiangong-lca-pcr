# Restore 91 unpublished PCRs to their retained original identities

Decision recorded at 2026-12-09T07:43:15.082Z, following the repository user's explicit request to move these 91 records back to their original scaffold IDs and delete the replacement IDs without changing PCR prose.

The [migration report](../reviews/pcr91-original-id-20261209/migration-report.json) binds every original/replacement ID and Markdown hash. Both languages are preserved byte-for-byte except complete-token PCR identity replacements. Structured projections are regenerated with the Builder and checked for second-sync stability. Product definitions, quantities, UUIDs, data sources, lifecycle maturity and unresolved evidence are not broadened or promoted.

The 82 previously accepted narrower edges retain their classification codes and relation types while selecting the restored IDs. Prior acceptance metadata and ADR references are preserved in the report. The nine records with classification references but no accepted edge remain unmapped. This decision concerns identity relocation only; it is not new methodology approval, full-leaf coverage, or publication.

The shared replacement record for 44720/44730 remains unchanged and is excluded from this migration. Historical ADRs and receipts retain their original identifiers; they are provenance, not current catalog identity. New replacement IDs are removed from the current library; this is an explicit breaking identity correction, not a silent runtime redirect.

Website compatibility preserves all 182 previous document roots, the 879 prior entry points and their historical anchors. It mirrors 52 packed logical routes under restored roots and rebinds one packed source to its identity-only source hash. The [website audit](../reviews/pcr91-original-id-20261209/website-migration-audit.json) and [validation summary](../reviews/pcr91-original-id-20261209/validation-summary.json) describe the exact bounded profile and remaining qualification limits. These HTTP reading aliases do not silently follow removed IDs in the PCR CLI.
