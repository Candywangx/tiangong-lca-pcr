---
lastReviewedAt: "2026-12-03"
lastReviewedCommit: "382bc293707cbc0a11ed4e1cde52a2928230a649"
lastReviewedNote: "Merge review reconciles fork origin/main c854936e3be7d0e36427d567c9f9b9415aaf1541 and Harness ddb26e1006a7fcd1976b29a7faebca56fa136b3b, retaining both effective bodies and review evidence. Prior reviews: fork 2026-10-19 at 090cd1b192151c924de6651a8b0e39d5e3975121; Harness 2026-12-02 at f6dd7a7646eee6b7b1f94bea871fa875fa36244e. Reviewed fork PR #46 corrections: pinned detached docs candidates and interruption recovery, recorded author-slot HEAD protection, optional historical Viewer v1 fields without new generation, and action-specific strict/UUID/material receipt gates. Existing PCR identity, source bytes and publication authority are unchanged."
---

# PCR Library Builder

This directory contains CLI tools, schemas, templates, fixtures, controlled vocabularies, and authoring documentation for maintaining the PCR library.

The builder treats classification systems as inputs and mappings. It does not make PCR records subordinate to any one classification system.

Public PCR consumption tools live under `packages/` and `skills/`. Do not add Agent-facing model-construction commands to `builder/cli/`; keep this directory focused on creating, updating, validating, and publishing PCR records.

## Directory Shape

Machine-facing and execution-facing assets stay directly under `builder/`. Human and agent documentation lives under `builder/docs/`.

```text
builder/AGENTS.md
builder/cli/
builder/lib/
builder/scripts/
builder/schemas/
builder/templates/
builder/fixtures/
builder/vocab/
builder/docs/
  index.md
  workflows/
  contracts/
  methods/
  tools/
  prompts/
```

- `builder/AGENTS.md` is the local agent routing and hard-rule entrypoint.
- `builder/lib/` contains builder implementation modules behind the CLI, including scaffold, lint, lifecycle, Markdown table parsing, and structured projection logic.
- `builder/docs/index.md` is the human-readable builder documentation map.
- `builder/docs/workflows/` contains task runbooks for creating, updating, translating, reviewing, and publishing PCRs.
- `builder/docs/contracts/` defines durable authoring contracts for Markdown, manifest, structured projection, evidence, and UUID references.
- `builder/docs/methods/` contains reusable modelling method notes that support the contracts.
- `builder/docs/tools/` explains authoring-time tools, Tiangong CLI lookup, and usable evidence sources.
- `builder/docs/prompts/` contains thin entry prompts for Codex, Claude Code, and PCR reviewers.
- `builder/vocab/` is the only hand-authored source for controlled tokens. `npm run vocab:generate` projects it into the shared runtime module and JSON Schema used by lint, core, and the public CLI.

## Builder CLI

PCR generation shares literature through `npm run pcr:materials -- query|read|register`.
See [Shared materials](docs/tools/shared-materials.md) for commands, registration fields, quality constraints and
shared-directory configuration. The chat controller queries existing materials before assigning each semantic
family, passes the shared directory to authors and reviewers, and records the reuse search in the Wave Manifest.

```bash
npm run init
npm run lint
npm run vocab:generate
npm run aliases:build
npm run aliases:check
npm run catalog:build
npm run catalog:check
npm run catalog:recover [-- --force-stale-lock]
npm run cpc-chains:build
npm run cpc-chains:check
npm run pcr:import:cpc -- --source <cpc-structure.csv> --classification-version 3.0
npm run pcr:import:cpc -- --source <cpc-structure.csv> --classification-version 3.0 --legacy-scaffolds  # migration compatibility only
npm run pcr:scaffold:cpc -- --source <cpc-structure.csv> --classification-version 3.0 --legacy-scaffolds  # protected legacy alias
npm run pcr:sync-structured -- --pcr <library/pcrs/...> [--workspace current|revision]
npm run pcr:check -- --pcr <library/pcrs/...> [--workspace current|revision] --format json
npm run pcr:lifecycle -- --pcr <library/pcrs/...> [--workspace current|revision] --status active --content-maturity reviewed_methodology --translation zh-CN=reviewed
npm run pcr:bump -- --pcr <library/pcrs/...> --level patch
npm run pcr:publish -- --pcr <library/pcrs/...> --workspace current --version <semver>
npm run pcr:revise -- --pcr <library/pcrs/...> --version <target-semver>
npm run pcr:publish -- --pcr <library/pcrs/...> --workspace revision
npm run pcr:recover -- --pcr <library/pcrs/...> [--force-stale-lock]
npm run validate
```

- `init` creates required scaffold directories and guide files.
- `lint` executes the JSON Schema contracts for the catalog, classification mappings, PCR manifests, bilingual Markdown frontmatter, and material structured projections. It also checks required repository paths, bilingual PCR directory completeness, lifecycle compatibility, process inventory structure, range coverage for important flows, and deterministic `structured.yaml` freshness for every material PCR. Candidate PCRs may pass with range warnings; reviewed or published PCRs fail when important flows lack ranges.
- `pcr:import:cpc` requires an explicit `--source` on every invocation. It imports raw CPC source metadata and
  normalized hierarchy, leaves, and paths; its default classification-only mode creates zero PCR records. It creates a
  zero-edge current mapping document only when no mapping exists. An existing mapping must validate and is preserved
  byte-for-byte in classification-only mode. Register a coverage descriptor before importing a non-3.0 version.
- Current classification mapping v2 files contain accepted positive edges only. Every edge targets a material PCR,
  excludes `manual_review`, and carries acceptance status, decision-maker, UTC decision time, and durable decision
  reference. Read the accepted set and count from `classifications/mappings/<system>-<version>-to-pcr.yaml`.
- `--legacy-scaffolds` is migration/test-only and may operate only on retained v1/scaffold mapping fixtures. A current
  v2 mapping causes it to fail before mutation, preventing unaccepted-edge injection and retired-directory
  rehydration. For a v1 fixture it may create one complete four-file target when absent; an existing target must be
  complete and byte-for-byte equal to the expected legacy template. Partial or divergent targets fail closed. The
  protected `pcr:scaffold:cpc` compatibility alias fails unless this flag is explicit. Never use this alias or flag
  for a new classification import.
- CPC imports hold a system/version coordinate lock, use no-follow reads and a baseline compare-and-swap check, stage
  each file replacement or complete legacy directory, and commit the mapping last. A preflight, concurrency, or
  installation failure therefore cannot leave a dangling new mapping edge, although already installed
  classification-only projections may be regenerated on the next run. Preflight rejects invalid UTF-8, non-empty
  incomplete rows, missing parent
  hierarchy, a parseable header version that disagrees with `--classification-version`, and a same-name retained raw
  artifact whose bytes differ. Successful output reports the import mode, row/node/leaf counts, mapping action, PCR
  count, and the next action. When source artifacts changed, it also marks coverage/catalog artifacts stale; review
  accepted mappings and run `npm run catalog:build` for a registered coordinate. Treat any retained-source,
  legacy-target, or template mismatch error as a compatibility risk that requires manual review; do not force or
  repair around it.
- `pcr:sync-structured` regenerates `structured.yaml` from canonical PCR Markdown, including boundary, allocation, validation, process-inventory rules, and deterministic projection metadata. `--workspace` defaults to `current`; published and deprecated current files are immutable, so an open revision must be synced with `--workspace revision`.
- Completed-output measurement checking recognizes the native count-unit spelling `Item(s)`, for example `1 Item(s)`, and its equivalent `item` / Chinese `件` aliases. The declared reference, completed-output quantity and exchange unit must agree after alias normalization; alternatives and quantity or dimension mismatches require review or fail the check. This syntax support does not verify a flow UUID or establish publication readiness.
- `pcr:check` checks one selected current or revision PCR without syncing files or reading shared catalog/mapping indexes. It reuses Builder inspection for lifecycle, bilingual alignment, projection freshness and finite measurement consistency. Exit 0 requires complete measurement coverage with `status: pass`; a conflict fails with `PCR_CHECK_FAILED`, and an unsupported relationship with `PCR_MEASUREMENT_REVIEW_REQUIRED`. Definite Schema, lifecycle or stale-projection errors take precedence when both occur. Use `--format human|json` (default human); JSON failures leave stdout empty and emit `{ok:false,error:{code,message,details}}` on stderr. Details identify rows/rules and checks skipped. General `lint` reports measurement findings as warnings so historical PCRs are not retroactively blocked or rewritten. See [Measurement rules](docs/methods/measurement-unit-rules.md) for supported bilingual forms.
- `pcr:lifecycle` validates manifest lifecycle transitions and runs a material preflight before a PCR becomes active. Use `--workspace revision` for revision review state. A published current record permits only the one-way transition to `deprecated/deprecated_methodology`; a deprecated record cannot be reopened.
- `pcr:bump` updates a valid semver only for an unpublished current workspace. It rejects malformed, published, deprecated, or open-revision state because a revision target version is fixed when `pcr:revise` opens it.
- `pcr:revise` opens one explicit `revision/` workspace from a managed published release, records a greater target semver in `revision.yaml`, preserves the consumer-facing top-level release, and marks the Chinese revision out of sync. It rejects deprecated and already-open records.
- `pcr:publish` first validates the proposed published manifest and freshly generated projection without writing. First publication uses `--workspace current --version <semver>`; later publication uses `--workspace revision` and the version locked by `pcr:revise`. Publication requires the complete identity contract, active reviewed methodology, reviewed non-empty Chinese Markdown with aligned normative rule ids, valid semver, and no unresolved review blocker.
- Every successful publication writes an immutable `releases/<semver>/` snapshot and appends `release-history.yaml`. Release metadata and the current manifest carry exact-byte SHA-256 evidence; lint validates the release chain, snapshot contents, projection integrity, and current-to-latest consistency.
- `pcr:sync-structured`, `pcr:bump`, `pcr:lifecycle`, `pcr:revise`, and `pcr:publish` replace the complete PCR leaf through a recoverable directory transaction whose state is stored under `library/.pcr-builder-state/`. `pcr:recover` rolls back interrupted pre-commit phases or finishes committed cleanup. Lock ownership is tokenized and keyed by filesystem-canonical PCR identity. `--force-stale-lock` is an explicit stale-lock/pre-journal-stage override, must not be used while a writer is active, and never permits guessing from malformed journal or unexplained tree state.
- `vocab:generate` validates every vocabulary source and deterministically regenerates the checked-in runtime constants and shared JSON Schema.
- `aliases:build` deterministically derives `classifications/aliases/pcr-id-aliases.yaml` from the retained CPC leaf
  identity inventory and current accepted mapping. `aliases:check` rejects stale output, duplicate sources,
  material-id collisions, alias chains/cycles, and invalid terminal targets. Read current membership from the
  generated registry and its verified count from `library/catalog.yaml`; lookup checks the registry before the catalog.
- `catalog:build` validates sources and publishes `library/catalog.yaml`, the material index, and registered coverage
  indexes as one journaled recoverable artifact set. The catalog pins the alias registry's canonical path,
  exact-byte SHA-256, and entry count; missing, truncated, or stale registry bytes fail closed. A pre-commit
  interruption is rolled back to the old set; a committed interruption finishes forward cleanup.
- `catalog:check` is read-only and refuses stale artifacts or unresolved transaction state. Use `catalog:recover`
  before retrying an interrupted publication. `catalog:recover -- --force-stale-lock` is only for a verified stale
  malformed/foreign lock when no writer is active; malformed journal or contradictory tree evidence still fails
  closed.
- `lint` rejects stale generated vocabulary artifacts before inspecting repository content; `validate` then runs lint plus tests.

For the full workspace, release, transaction, and recovery invariants, use
`builder/docs/contracts/published-revision-contract.md`.

## CPC Product-Chain Planning Artifacts

`npm run cpc-chains:build` validates the reviewed source at
`builder/planning/cpc-product-chain-pilot.yaml`, derives repository-backed mapping, PCR-readiness, evidence, blocker,
and executable-wave state, and atomically regenerates `builder/planning/cpc-product-chain-pilot.md`. The generated
report contains the ready/blocked summary, chain diagrams, edge decisions, executable waves, review queue, and source
list; the command reports the rebuilt Markdown path.

`npm run cpc-chains:check` performs the same validation and derivation without writing, then fails if the generated
Markdown report is missing or stale. A successful check reports that `builder/planning/cpc-product-chain-pilot.md` is
current. Repository lint runs this check before the builder CLI lint.

These files are planning artifacts, not classification mappings or canonical PCR truth. A
`semantic_candidate` or official-source-only (`supported_by_official_source`) edge does not change an accepted mapping
and does not trigger PCR generation.

## Executable Contract Boundary

The builder and `packages/pcr-core` share strict JSON Schema 2020-12 validation for stable machine-facing
contracts. Validation runs without type coercion, default insertion, or removal of additional properties.
Schema failures are returned in a stable machine-readable shape with the contract id, entity kind, source,
and sorted field-level errors.

Classification mapping v1/scaffold remains readable only for compatibility fixtures. Repository current mappings
use v2/current, in which the positive edge and its acceptance decision are one strict contract. The coverage index
projects that acceptance evidence, and runtime resolution compares it back to the canonical mapping before selecting
a PCR. Retired leaf-derived identities are represented by a separate strict alias registry; an alias is a terminal
locator, not a mapping and not a new methodology record.

Authoring Markdown remains the canonical, flexible methodology source. Strict material projection validation
starts only after Markdown is compiled to `structured.yaml`. Surviving legacy scaffolds remain explicit catalog
compatibility inventory and are not required to satisfy the material projection Schema or fingerprint contract;
retired ids are not canonical create targets, and ordinary classification imports do not create new scaffolds.

For a material PCR, lint requires all four conditions together:

1. `structured.yaml` satisfies `packages/pcr-core/schemas/structured-projection.schema.json`.
2. Its `projection_metadata` hashes match canonical Markdown and the generated content.
3. Its full deterministic rendering matches a fresh builder projection.
4. Its stable shape contains the material methodology required for consumption, including identity,
   functional unit, reference flow, measurement, boundary, inventory, allocation, validation, and dataset
   profile content.

The consumption core repeats the Schema, fingerprint, and material completeness checks when it computes
readiness. Guidance and validation output are also asserted against their public JSON Schema contracts before
they are returned.

Explicitly created PCR scaffolds and migration-only legacy scaffolds use the current authoring skeleton:

- language-specific Markdown templates: `builder/templates/pcr.en-US.md.hbs` and `builder/templates/pcr.zh-CN.md.hbs`
- process inventory organized by process, then inputs/outputs, then product/waste/elementary flows
- UUID-only Tiangong references in PCR Markdown
- external data sources for literature, standards, official guidance, and non-default range evidence

Create workflows may use common sense to initialize candidate processes and likely flow lists, but final UUIDs and quantitative constraints must be backed by Tiangong lookup or cited sources. Update workflows are input-driven and should start from the specific user request, source file, reviewer comment, dataset, or database alignment change that motivates the edit.

The direct CLI entry point is:

```bash
node builder/cli/index.ts <command>
```


## Complete lint diagnostics

`npm run lint` (also the first part of `npm run validate`) keeps all existing
vocabulary, alias, catalog, CPC-chain and library checks. Its final library scan
uses explicit report mode:

```bash
node builder/cli/index.ts lint --report .reports/pcr-lint.json
```

The terminal shows exact error/warning totals and at most 20 abbreviated samples.
The versioned JSON report preserves every full diagnostic, counts, status and
whether collection completed. The printed SHA256 binds the full file. Reports
are replaced atomically only after writing succeeds; a report failure exits 1
and retains unsaved diagnostics on stderr instead of claiming success. Warnings
alone still exit 0, errors or incomplete collection exit 1. A lint pass is not a
claim that warnings or professional review requirements are resolved.

Report paths must be JSON filenames directly inside the selected root's ignored
`.reports/` directory. Filenames start with a letter or digit and may then use
letters, digits, dots, underscores or hyphens. Source/state paths, linked directories and linked/shared destination
files are rejected. A root path containing spaces or Unicode is supported.
Treat a previous report as historical until the current command prints its new
successful report location; an earlier vocabulary/catalog failure can stop the
pipeline before the library report is generated.

Direct `node builder/cli/index.ts lint` keeps its existing complete human output;
`pcr:check --format json` keeps its separate single-PCR validation contract.
No validation result is cached and no publishing/recovery command is invoked.

CI retains a validation transcript and, when produced, the current full JSON in
`pcr-validation-<run-id>-<attempt>` for 14 days, including failed validation runs.
A failure before the library scan is recorded as a missing report, not a complete
empty result. The workflow refuses pre-existing reports and preserves npm's
failure status. A successful validation command without its required full report
also fails CI. An early setup failure leaves the explicit not-started transcript.

## Offline distribution builds

Use `npm run offline:tool -- --output <new-directory> --version <tool-semver>` and
`npm run offline:library -- --output <new-directory> --version <content-semver>`.
The library build checks source contracts and stages an immutable English-only
SQLite snapshot. It does not change PCR lifecycle or authoring files. Read
[the distribution contract](../docs/offline-distribution.md) for packaging,
compatibility, licenses and offline installation.

## Material reusable method modules

`npm run module:sync -- --module library/modules/<group>/<slug>` regenerates one
localized material module. `npm run module:check` checks all localized modules;
optional `--source-packet` and `--ef-directory` verify actual selected source bytes
and represented method facts. `npm run module:export -- --module <leaf> --output
<new-file>` produces a portable review-bound JSON package. Explicit
`--allow-unreviewed` creates diagnostic candidate output only. Read the
[method module contract](../docs/method-module-contract.md) for review, consumer
pinning and authority limits. These commands never publish or change a PCR.

## Strict and factual checks

Default `pcr:check` retains its current/revision measurement and projection checks. Opt in to the strict authoring
contract with `--strict` (alias `--strict-authoring`): atomic/bilingual rows, reference UUID parity, unresolved row
accounting, defensible range bounds/source attribution, localized Chinese prose, >120 row warnings / >250 errors,
and exact-byte deterministic reprojection. Formula-only amounts such as `M kg` remain language-neutral.

```bash
npm run pcr:check -- --pcr library/pcrs/<domain>/<subdomain>/<slug> --strict \
  --verify-uuids --tiangong-cli /absolute/tiangong-lca \
  --check-materials --materials-root /absolute/shared/materials \
  --receipt-out /absolute/evidence/machine-new.json --commit-sha <40-hex-commit>
npm run pcr:check -- --pcr library/pcrs/<domain>/<subdomain>/<slug> --strict \
  --factual-review /absolute/evidence/factual.json --format json
```

`TIANGONG_LCA_CLI` also configures the UUID reader (executable or JS/TS entrypoint). UUID verification performs
bounded `dataset flow versions --id <uuid> --limit 100 --json` reads, follows complete visible pages and selects the
latest published version. It then calls `dataset flow get --id <uuid> --version <version> --json` and checks the actual
`data.subject.stateCode === 100`, subject ID, original `data.content.flowDataSet` UUID and EN/ZH official baseName.
Only an unsupported-command/capability error triggers the legacy `flow get --state-code 100 --json` fallback.
Authentication, input and service failures retain the CLI error code (for example `SUPABASE_OAUTH_LOGIN_REQUIRED`);
they cannot issue a machine receipt. Dataset versions remain lookup evidence outside canonical PCR content.
No Chinese baseName uses the verified English fallback. Semantic applicability remains a reviewer responsibility.
Materials checks reuse `pcr:materials` and require exact DOI/URL identity with intact registered originals;
title similarity and metadata-only registration do not pass. Ordinary default database UUID evidence does not
belong in Data Sources. Offline tests inject the reader; real checks never silently substitute fixtures.

The deterministic machine receipt binds the workspace and exact four canonical file hashes, selected check options
and optional commit. `manifest.yaml` is the logical key for `revision/manifest.next.yaml` in a revision receipt.
`--receipt-out` requires a new path and never overwrites files; repeat checks without it to inspect results.
The independent [factual-review checklist](docs/workflows/factual-review-pcr.md) requires a distinct actual reviewer,
seven complete dimensions and original locators. A valid fail/manual_review is not a release stamp. Receipts are
local evidence declarations, not cryptographic identity attestations or scientific/translation approval.

## Chat-controller batches

The main chat AI searches for reuse, reviews semantic task boundaries, assigns authors and independent reviewers,
and runs the explicit commands below. `batch:*` replaces all former Goal commands; no automatic migration of old
Goal state, scheduler, app-server daemon, session scraping, dirty-main landing or required Viewer preview remains.
Retain historical Goal worktrees and evidence for manual handoff; do not reset them to reuse slots.

Prepare JSON matching `builder/schemas/batch-manifest.schema.json`. Top-level fields include `schema_version: 1`,
`batch_id`, `classification_system: cpc`, `classification_version`, `approved_by`, canonical millisecond UTC
`approved_at_utc`, `decision`, and `tasks`. Each task requires `task_id`, canonical `pcr_path`, retained `pcr_id`,
`cpc_codes`, `action: create_new | promote_legacy | map_existing`, accepted `mapping_type`, `rationale` and
`reuse_search`. One semantic method may serve several codes. Never manufacture tasks directly from CPC leaves.

```bash
npm run batch:init -- --manifest /absolute/wave.json \
  --ledger /absolute/ignored/batch/ledger.json --baseline <clean-HEAD> --slots 3
npm run batch:assign -- --ledger /absolute/ignored/batch/ledger.json \
  --task <task-id> --slot author-1 --author <author-identity>
# Work in the reported author slot; commit only the assigned four canonical files.
# Obtain machine and independent factual receipts outside the four-file tree.
npm run pcr:check -- --pcr <library/pcrs/domain/subdomain/slug> --strict \
  --verify-uuids --check-materials --receipt-out /absolute/machine.json
npm run batch:verify -- --ledger /absolute/ignored/batch/ledger.json \
  --task <task-id> --machine /absolute/machine.json --factual /absolute/factual.json
npm run batch:hold -- --ledger /absolute/ignored/batch/ledger.json \
  --task <task-id> --reason 'Boundary or original evidence unresolved'
npm run batch:status -- --ledger /absolute/ignored/batch/ledger.json
npm run batch:status -- --ledger /absolute/ignored/batch/ledger.json --format json
# One pack of all currently eligible tasks; one integration commit.
npm run batch:integrate -- --ledger /absolute/ignored/batch/ledger.json
# Alternative selectors (mutually exclusive), always in reviewed manifest order:
npm run batch:integrate -- --ledger /absolute/ignored/batch/ledger.json --task <task-id>
npm run batch:integrate -- --ledger /absolute/ignored/batch/ledger.json --tasks <id1,id2,id3>
npm run batch:integrate -- --ledger /absolute/ignored/batch/ledger.json --max-tasks 12
# Optional final website gate, for example before preparing a PR:
npm run batch:integrate -- --ledger /absolute/ignored/batch/ledger.json --max-tasks 24 --with-docs
```

Init requires a configured Git author identity and creates `codex/batch-<id>-integration`; optional fixed slots use `codex/batch-<id>-author-N`.
Assign creates a missing slot explicitly and resets only a clean, free, owned slot to the latest integrated baseline.
The slot HEAD must equal `slot_heads[slot]`, recorded at creation, successful machine verification and assignment.
Older ledgers fall back to the slot's latest accepted author commit or the baseline. An extra author commit fails with
`BATCH_SLOT_UNTRACKED_COMMITS`; preserve and review it before reusing the slot. A clean Git status alone is insufficient.
When the source root has installed `node_modules/` or `packages/pcr-docs/node_modules/` directories, init and lazy slot
creation automatically attach each available directory's immediate children to the new integration/author worktree.
Each target `node_modules/` is a real directory with
child symlinks, so the repository's `node_modules/` ignore rule keeps Git clean; existing children are preserved.
This reuses source installations without downloading packages. Prepare any missing source installation with
`npm ci` or `npm --prefix packages/pcr-docs ci` before creating worktrees for the full integration gate.
Authors using `map_existing` change no PCR content; other actions may change only that PCR's four files.
Published/deprecated current content is immutable; use the independent revision workflow for subsequent versions.
State flow is queued → authoring → check_passed → factual_passed → integrated. A hold diverts an unintegrated task
to manual_review and revokes stamps. Held evidence/worktrees stay reserved; resolution requires a newly reviewed
batch. Verification failures retain reasons and revoke prior eligibility. Missing factual evidence leaves only
check_passed. For `create_new` and `promote_legacy`, machine receipts must select **all three** options:
`strict`, `verify_uuids` and `check_materials`. Verification independently reruns them; status eligibility and integration
enforce the same policy. Missing external checks fail with `PCR_EXTERNAL_EVIDENCE_CHECKS_REQUIRED`.
Only `map_existing`, which changes none of the four PCR files, may reuse a strict-only receipt bound to identical bytes.
Optional `batch:verify --tiangong-cli <path> --materials-root <dir>` selects the CLI and original-material registry for rechecking.

Integration preflights every selected task's two stamps, author commit/scope, target baseline, canonical source coverage
and accepted-edge Schema before installing any file. It first checks the actual `npm --version` on PATH against the
major version in `package.json.packageManager`; an unavailable or mismatched npm fails immediately with the integration
worktree clean, before restoring files or running builds. Small standalone fixtures without that pin are supported.
A pack cannot repeat a PCR path, PCR ID or CPC code. Explicit
`--tasks` order is normalized to the frozen manifest; `--max-tasks N` takes up to N eligible tasks, including a smaller
final pack. Conflicting accepted edges are never replaced. Mapping updates render only the new edges with the shared
double-quoted YAML renderer and insert them by code/PCR ID. Existing entries, quotes, comments and their order stay
byte-identical; sorted inputs remain sorted, while historical inversions are preserved to avoid unrelated diff noise.
For each task, the integrator installs its four controlled
files, rechecks both stamps and strict PCR checks, and writes its own durable ADR. It merges all accepted edges and
runs `aliases:build`, `catalog:build`, then `validate` **once for the entire pack**. `--with-docs` defaults off.
When selected, the validated tree becomes a candidate commit in a separate detached worktree, with both dependency
directories attached. `docs:build` runs there against that exact HEAD. Only after it succeeds, both trees remain unchanged,
and author evidence is rechecked does a compare-and-swap advance the integration branch to the candidate commit.
A failed website build retains the candidate and the prepared integration tree; the branch and ledger baseline remain
at the old commit. All pack tasks receive one integration commit, their final four-file hashes and `integration_checks`;
the baseline advances once. Human integration output lists the checks; JSON includes them on each integrated task.

Each ADR has accepted, authoritative decision frontmatter dated from `approved_at_utc`. Its `author_commit` is a local
isolated author-worktree source record, not a separately pushed remote commit. Public reviewers use the embedded
four-file exact-byte SHA-256 hashes, complete machine/factual stamps and actual integrated bytes; inability to look up
the local author SHA on GitHub does not break that evidence. Source publication, scientific approval, push and PR
creation remain separate actions.

`batch:status` uses the original Wave Manifest length as `summary.delivery.frozen_total`. The delivery balance is
`integrated + eligible + in_progress + queued + held`: integrated means committed; eligible means live, matching dual
stamps satisfying the task action's required checks; in_progress is authoring plus check_passed; held is manual_review. `summary.held` lists every held task's
`task_id`, `cpc_codes` and reason, also printed as a separate human-readable section for delivery/PR reconciliation.
JSON status returns `{ledger, summary}` and retains per-state counts and copyable next commands. If an author tree or
stamp becomes stale, the task is excluded from eligible, `summary.stale` explains it, and delivery reports
`balanced: false` with an explicit `unreconciled` count. The frozen denominator never shrinks to hide held or stale work.

Failures keep the owned integration worktree for inspection and never reset the caller. Inspect the reported failed
command; use existing pcr:recover/catalog:recover if their transaction requires it. Preserve diagnostics before any
manual clean-baseline restoration. A process stopped after commit can be reconciled by repeating integrate with no
selector: `pending.task_ids` pins the entire qualified pack, and the actual commit must have the recorded tree and
parent. Recovery rechecks every task's stamps and advances all tasks together. Partial pack recovery is rejected;
assign/verify/hold remain blocked while pending. For `--with-docs`, `pending.candidate` binds the candidate commit and
detached worktree before creation. Three `pending.checks` mean docs is still required: retrying integrate builds or reuses
the unchanged candidate and executes docs. Four checks record completed docs qualification before branch advancement;
recovery verifies the exact retained trees and completes the branch/ledger update without rerunning passed checks.
If the branch already advanced, recovery requires all four recorded checks. Plain integrations cannot gain an
unperformed docs check during recovery. The earlier singleton `pending.task_id` format is accepted on read and normalized
to `task_ids` on the next write. A plain integration interrupted before commit, or any changed retained tree, requires
manual inspection; recovery never resets it. Failed or dirty candidates remain available for diagnosis.
A retained lock is never stolen automatically; inspect its PID and remove only a proven inactive batch lock before
retrying. No automatic retries or background polling occur. `--help` works for every command.

## Explicit material identity restoration input

`aliases:build` and `aliases:check` also read the optional managed JSON source `classifications/migrations/original-pcr-id-restorations.json`. It uses `pcr-id-aliases.schema.json` and admits only `canonical_pcr` / `canonical_pcr_replacement` entries. These are terminal locators, not instructions to follow a new method automatically. The complete combined alias set passes the shared runtime semantic preflight before bytes are replaced; regenerate the catalog binding after an alias build. Keep reviewed restoration data here rather than importing authoring reports into runtime or tests.
