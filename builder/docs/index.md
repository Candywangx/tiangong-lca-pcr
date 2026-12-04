# Builder Documentation Index

Use this index to choose the smallest relevant builder context.

## Workflows

- `workflows/create-pcr.md`: explicitly create a material PCR after confirming its semantic boundary and material
  methodology need, or promote a retained legacy scaffold without inventing classification-driven identity.
- `workflows/update-pcr.md`: update an existing PCR from a user request, source file, reviewer note, dataset, or database alignment change.
- `workflows/translate-pcr.md`: keep bilingual PCR renderings aligned.
- `workflows/review-pcr.md`: review PCR methodology quality.
- `workflows/factual-review-pcr.md`: independent seven-dimension factual challenge and exact-byte review stamp.
- `workflows/publish-pcr.md`: publish or version a PCR.
- `workflows/intake-feedback-issue.md`: triage external PCR feedback or missing-PCR issues.
- `workflows/update-pcr-from-feedback.md`: apply accepted feedback to PCR content, mappings, translations, or public CLI behavior.

## Contracts

- `contracts/pcr-markdown-contract.md`: authored Markdown structure.
- `contracts/pcr-manifest-contract.md`: lifecycle and identity metadata.
- `contracts/published-revision-contract.md`: executable workspace, immutable release, directory-transaction, and recovery contract for published PCRs.
- `contracts/structured-projection-contract.md`: generated `structured.yaml` projection rules.
- `contracts/evidence-and-source-contract.md`: source records and source references.
- `contracts/tiangong-uuid-reference-contract.md`: Tiangong UUID storage rules.
- `contracts/controlled-vocabulary-contract.md`: authored token sources and deterministic runtime/Schema generation.

## Tools

- `tools/tiangong-lca-cli.md`: Tiangong CLI lookup use and fallback behavior.
- `tools/data-sources-and-tools.md`: source roles, evidence priority, and tool selection.
- `../README.md#chat-controller-batches`: explicit `batch:*` ledger, clean worktrees, dual-stamp packed integration, optional website gate and frozen-total delivery reconciliation.
- `tools/shared-materials.md`: query and verify shared original literature before further acquisition.

## Planning Artifacts

- `../planning/cpc-product-chain-pilot.yaml` is the reviewed source for the CPC product-chain pilot. Run
  `npm run cpc-chains:build` to regenerate its Markdown report and `npm run cpc-chains:check` to verify it is current.

## Methods

Read method notes only when the active workflow or PCR topic needs them:

- `methods/reference-flow-decision-rules.md`
- `methods/measurement-unit-rules.md`
- `methods/process-map-rules.md`
- `methods/inventory-flow-pattern-rules.md`
- `methods/range-authoring-rules.md`
- `methods/source-evidence-policy.md`
- `methods/lifecycle-status-policy.md`

## Prompts

Prompt files are thin entrypoints for agent tools. They should point agents to workflows and contracts instead of duplicating workflow content.

Material reusable modules have a separate owner contract at
`../../docs/method-module-contract.md`; they do not inherit category-PCR publication semantics.
