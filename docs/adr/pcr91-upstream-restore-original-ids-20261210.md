# Restore 91 original PCR identities on current upstream

Decision: user-authorized identity relocation at 2026-12-10T08:56:37.297Z. Port [Candy PR56](https://github.com/Candywangx/tiangong-lca-pcr/pull/56) onto upstream main 89d99286dcb3a7db62752f4e9e601f0d10dcbec1.

Use current upstream content for all 91 source records, including the later 01962 flower revision. Both Markdown languages and manifest fields change only by complete-token PCR identity substitution. Product boundaries, UUIDs, quantities, translations and lifecycle remain unchanged. The shared 44720/44730 record is excluded.

Preserve 81 accepted edges and their relation types ({"narrower":81}); 10 records without accepted mappings remain unmapped. Prior acceptance is retained in the [migration report](../reviews/pcr91-upstream-original-id-20261210/migration-report.json). This acceptance records identity relocation, not scientific approval or broader applicability.

Regenerate projections and derived indexes using upstream tools. Preserve all 819 upstream routes and historical anchors; add 182 document roots and 52 mirrored chapters. Identity moves total 460, bounded by the PR56 limit of 600; route, source-file and resource limits remain unchanged. Keep current upstream transport/navigation logic; do not reintroduce removed packed-source evidence or unrelated Candy migrations. No PR or deployment is requested.

The port includes the minimal tested alias-generator prerequisite from PR56 base ae43bb2db79675969881baf30658cb7ceb4482b6: schema-valid material identities without an accepted edge are not retired aliases. Existing safeguards reject mismatched lifecycle/identity and symbolic-link manifests; missing/empty records retain their locators. No positive edge is manufactured.
