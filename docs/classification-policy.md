---
title: PCR Classification Policy
docType: policy
scope: repo
status: draft
authoritative: true
owner: tiangong-lca-pcr
language: en
whenToUse:
  - when importing classification sources
  - when mapping external classification codes to canonical PCR ids
  - when adding a new classification system
whenToUpdate:
  - when source retention rules change
  - when classification import or legacy compatibility mode changes
  - when mapping relation types change
  - when classification systems are added or removed
checkPaths:
  - docs/classification-policy.md
  - AGENTS.md
  - .docpact/config.yaml
  - builder/**
  - classifications/**
lastReviewedAt: 2026-12-22
lastReviewedCommit: 929c57517df6ce4bee1165a7dccdb8e2f23b0fa7
lastReviewedNote: "Reviewed the single accepted 88909 mapping and preservation of the separate historical canopy decision. Reviewed fork PR #66. Existing mapping bytes and decisions are preserved. Seven narrower edges use separate material records and six obsolete locators were removed by regeneration. The 92590 rule requires an external written determination for each supply. Reviewed byte-preserving accepted-edge insertion and automatic root dependency attachment for new clean batch worktrees. Existing mapping order, evidence, approval and publication boundaries remain unchanged; package-specific dependency setup remains explicit. Checked the 99000 restoration and accepted narrower 98000 service against the regenerated coverage and retained 92200 known-unmapped case. PCR #209 reviewed the user-directed real Makers Blob raw-file scope, canonical source/release manifest and derived bindings, preserved original URLs/media/bytes/SHA and offline consumers, source-pinned Cloud/HEAD closure and SDK pin. Unpublished v5 transport was withdrawn; shipped v4 navigation and all candidate identities remain unchanged. Full source/Blob/CI/native qualification, production authorization, publication and exact root completion remain separate. Verified the single 99000 restoration, narrower household laundry scope for 98000 and retention of the existing 96113 and 96330 decisions."
---

# Classification Policy

Classification systems are maintained as external indexing layers. A classification leaf is coverage input, not
canonical PCR identity, and must not automatically create a PCR record. A canonical PCR is created only when a
semantic product boundary and material methodology require a reviewed record that can be mapped from one or more
classification leaves.

Accepted positive mapping relation types are:

- `exact`
- `broader`
- `narrower`
- `proxy`

`manual_review` is a coverage-assessment state, not an accepted positive edge.

## Source Handling

Classification imports should keep the official source artifact under `classifications/systems/<system>/<version>/raw/`
with source metadata and checksum. Normalized files under the same system/version directory may be regenerated from
the raw source. `import-cpc` is the canonical CPC entry point and requires an explicit `--source` every time. Its
default classification-only mode writes raw/metadata/normalized artifacts, creates zero PCR records, creates a
zero-edge current mapping document when the mapping is absent, and validates then preserves the exact bytes of an existing
mapping. A non-3.0 version must have a coverage descriptor registered before import.

A retained raw filename is evidence identity, not a replaceable cache key. If an import supplies different bytes under
that name, it fails closed; use a distinct source artifact name and review the regenerated source metadata instead.

One CPC import owns the system/version coordinate lock. Managed sources and baselines are read without following
symlinks, the baseline is compared again before installation, and each file replacement or complete legacy directory
is staged before installation. Mapping is the last committed artifact, so a failed or concurrent import cannot leave
a dangling new edge; classification-only projections installed earlier remain deterministic regeneration outputs.

The `scaffold-cpc` name is a fail-fast compatibility alias and requires explicit `--legacy-scaffolds`. That
migration/test-only mode is forbidden for new imports and may operate only on retained v1/scaffold mapping fixtures.
A current v2 mapping makes it fail before mutation, so it cannot append an unaccepted edge or rehydrate a retired
leaf-derived PCR directory. On a v1 fixture, it may create a complete four-file PCR scaffold only if the target is
absent; an existing target must be complete and match the expected deterministic legacy template byte-for-byte.
Partial or divergent targets fail closed. The mode must not overwrite an accepted edge or PCR content.

Mappings under `classifications/mappings/` are the maintained edge input from external codes to canonical PCR ids.
Repository current mappings use `schema_version: 2` and `status: current`; they contain accepted positive edges only.
Every edge points to a material PCR and carries `acceptance.status: accepted`, `decided_by`, a strict UTC
`decided_at_utc`, and a durable `decision_ref`. The canonical mapping for each system/version and its durable decision
references define the current accepted set and count. Adding another classification system always adds source and coverage inputs; add
mapping edges only for reviewed semantic matches, never by copying a PCR tree or manufacturing one edge per leaf.

Batch acceptance inserts newly rendered, double-quoted edges by code/PCR ID without reserializing existing mapping
entries. Preserve old bytes, comments and order; already sorted mappings stay sorted, while historical inversions
remain untouched unless a separate cleanup is explicitly requested.

External classification codes must not become PCR directory names. If two classification leaves resolve to the same semantic PCR, map both leaves to that PCR id. If two different PCRs would otherwise share the same semantic slug, disambiguate with a short stable hash or a clearer semantic qualifier, not with the classification code.

When integrating separate decisions, distinguish an earlier hold on a shared proxy from later acceptance of
individual methods. A narrower mapping can require an external classification decision for the precise supply.
In that case, the accepted edge alone cannot establish that a particular delivery qualifies.

The [CPC 88909 restoration](adr/2026-12-15-restore-cpc-88909-original-identity.md) retains the original ID for the complete umbrella service.
The historical detached-canopy review applies only to the archived files and provides no accepted mapping.

## Coverage Read Model

Classification coverage and the PCR catalog answer different questions:

- the material PCR catalog lists canonical methodology records;
- a classification coverage index accounts for every normalized leaf and records its current mapping/readiness state.

Coverage indexes under `classifications/indexes/` are deterministic derived read models. They combine normalized
classification leaves, mapping input, PCR lifecycle state, and explicit migration/assessment state for consumption by
`pcr-core`, the public CLI, and the viewer. Their source descriptors bind the generator contract and the exact bytes of
both inputs. They do not replace the normalized source or mapping files as authoring truth and must be regenerated when
those inputs change.

Each known leaf has one coverage status: `mapped`, `unmapped`, `candidate_suggestion`, `manual_review`, or `unknown`.
Only `mapped` selects a canonical PCR, and it requires a schema-valid accepted v2 edge whose target is a material
lifecycle pair. The coverage entry projects the acceptance decision, and runtime resolution compares that evidence
with the canonical mapping before selection. Candidate suggestions and manual-review targets are evidence, not
accepted identity edges, and must never be selected automatically. Read current leaf and status counts from the
summary in `classifications/indexes/<system>-<version>-coverage.json` or the public CLI below.

Use the public CLI to inspect coverage without loading the methodology catalog:

```bash
npm --silent run tiangong-pcr -- coverage summary --classification cpc:3.0 --format json
npm --silent run tiangong-pcr -- coverage list --classification cpc:3.0 --page 1 --page-size 10 --format json
```

`coverage list` is paginated. `resolve` requires exactly one selector. With
`--classification <system>:<version>:<code>` it performs an exact lookup: a known leaf with no accepted mapping is a
successful result with `mapping: null` and `pcr: null`; an unknown coordinate or inconsistent index is an error. With
`--pcr <pcr-id>` it resolves a current identity or returns a retired-id locator without auto-following it.

## Retired PCR Identity Aliases

`classifications/aliases/pcr-id-aliases.yaml` is a deterministic generated registry, not a mapping file and not a PCR
catalog. Its entries preserve old CPC leaf-derived ids as terminal `classification_coverage` locators.
A schema-valid material record at its original leaf identity remains a PCR even without an accepted classification edge. Alias generation reads that manifest through no-follow managed paths and omits it from retired locators; missing records and retained empty scaffolds still receive locators. This does not accept a mapping.
Every source id and historical source path is unique; aliases may not collide with material ids, chain, cycle, or
point at an unknown coverage leaf. Rebuild with `npm run aliases:build` and verify with `npm run aliases:check`; do not
hand-edit the registry. `library/catalog.yaml` pins its canonical path, exact-byte SHA-256, and entry count; runtime
reads reject a missing declaration, missing file, extra registry, digest mismatch, or count mismatch.

An authored material PCR retained at its original leaf-derived identity is not retired merely because its classification mapping is withdrawn. Alias generation safely reads the retained manifest and excludes that material identity; the code remains unmapped until a separate classification decision accepts an edge. Empty scaffolds and removed legacy identities retain their coverage locators. Invalid or mismatched retained manifests fail generation.

Alias lookup occurs before catalog lookup, including while a legacy directory still exists. `resolve --pcr` returns
`legacy_id_redirect`, the locator, its decision reference, and a copyable next command. It does not follow the target
or infer a usable PCR. Content commands fail with `PCR_LEGACY_ID_REDIRECT` so retirement is not confused with
ordinary not-found. Classification resolution independently requires the derived coverage index and fails closed
when it is absent instead of selecting directly from mapping.

## Material-First Migration

Catalog `list` and `tree`, and the local viewer, default to material PCRs. Their explicit compatibility scopes are
`--scope material|legacy|all`. Surviving legacy empty scaffolds are not methodology and have no positive mapping.
Explicit legacy/all catalog browsing can still inventory them, but an exact old id is alias-first and returns a
redirect locator; guidance and validation reject it.

Phase 2 is complete: ordinary CPC imports create zero PCR records, current mapping v2 retains accepted material edges
only, and the alias-first redirect contract preserves retired ids. The first physical pilot retired the empty CPC
`99000` scaffold. Its [identity restoration decision](adr/2026-12-10-restore-cpc-99000-original-identity.md) restores the original PCR for a narrower accepted method. Canonical manifests under `library/pcrs/` define the current
physical inventory and lifecycle states. `library/indexes/pcr-index.yaml` enumerates material records; explicit
`list --scope legacy` browsing inventories surviving scaffolds. Read alias membership from the registry and its
verified count from `library/catalog.yaml`. CPC `98000` is a material candidate in its original directory, with an accepted narrower mapping for laundry performed by directly employed domestic workers. A fully mapped classification can coexist with an empty scaffold inventory and retained canonical redirects.
Check all three inventories separately. Acceptance of a scoped mapping leaves the PCR review status unchanged.

### Explicit material identity restorations

`classifications/migrations/original-pcr-id-restorations.json` is the reviewed source of explicit terminal canonical-PCR locators. It uses the existing alias registry schema and does not create a PCR or accept a classification edge. `aliases:build` combines it with leaf retirements, validates all semantics before replacing bytes, and `catalog:build` pins the resulting registry. Missing input is compatible with repositories without explicit restorations; malformed, duplicate, chained, unsafe or unresolved entries fail closed. `resolve --pcr` reports `legacy_id_redirect` with a copyable command; guidance/content commands reject the former ID. A caller must separately establish applicability of the target, especially after a substantive product-boundary change.
