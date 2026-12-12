---
title: PCR CI classification and source-verification evidence
docType: report
scope: repo
status: draft
authoritative: false
owner: tiangong-lca-pcr
language: en
---

# PCR #237: bounded CI improvement evidence

Parent: [workspace #2468](https://github.com/tiangong-lca/workspace/issues/2468).
Implementation task: [PCR #237](https://github.com/tiangong-lca/pcr/issues/237).
Baseline: `89d99286dcb3a7db62752f4e9e601f0d10dcbec1`, current `origin/main` when the task began.

## Classification

`config/ci-review-evidence.json` registers three inspected historical Markdown/JSON
review roots with no tracked non-document consumers. Registration itself selects
full mode. A subsequent PR may include their direct regular non-executable
Markdown/JSON/opaque `.tar.gz` evidence in existing `docs-only`, `pr-code` or
`pr-data` lanes. Exact-source plan verification repeats the registry, reference
and Git-mode checks. The job graph and each lane's existing evidence stay intact.
This does not certify methodology or historical review claims.

[Complete path replay](path-replay.json) includes all 873 paths from live PR #235
head `90c234c6aace5ac91a46b87e66f140cf9fd98a61` (776 canonical PCR files, 91 review
files, five mapping/index files and one website-code file). It remains full:
`packages/pcr-docs/scripts/category-titles.ts` changes the website, and mapping
`decision_ref` values point to review Markdown which offline packaging consumes.
That review root is deliberately unregistered. Existing website test fixtures
under other review roots also remain full. No PR data or content was adopted.

## Full-path bottleneck and bounded improvement

[Run 48731613935 web-build](https://github.com/tiangong-lca/pcr/actions/runs/48731613935/job/149802629957)
records source `5de73da164ca2ca865716945509a1c32e0ec9f02` and these measured stages:

| Stage | Seconds |
| --- | ---: |
| Generation | 962.423 |
| Next build | 114.387 |
| Static aliases | 8.753 |
| Complete verification | 501.362 |

Generation's PCR workers finish about 14 minutes after pipeline start. Within
verification, 3,924 original source documents finish about 384 seconds after the
stage starts; the 4,090-page verification pass then takes about 114 seconds.
Next compilation itself takes 4.5 seconds, so adding a Next cache would miss the
main bottleneck and require a separate relocated-build/coverage proof.

The shipped generation change is limited to the default two-worker pool: its
batch cap increases from 64 to 128. One-serial-worker behavior and the other
parallel pool sizes keep their existing bounds. Each owned synchronous read
session retains the same complete pre/post source freshness checks, heap limits,
source/history verification, canonical output order and earliest-error handling.

[Real-corpus measurements](generation-real-corpus.json) use 256 actual material
PCRs sampled across the canonical catalog, with complete bundles, histories and
rendering. Every run produces 1,305 files / 177,802,086 bytes. All complete metadata
results and every generated file are byte-identical across eight alternating
runs and both platforms. The initial 22-record CPU profiles identified whole-source
context creation and freshness checks as the dominant worker costs; they did not
justify changing Markdown semantics or weakening any integrity check.

| Platform / two-worker pool | 64-record median | 128-record median | Reduction |
| --- | ---: | ---: | ---: |
| macOS arm64 | 42.687 s | 34.808 s | 18.5% |
| Linux arm64, limited to 2 CPUs | 50.017 s | 38.748 s | 22.5% |

Maximum measured process-tree RSS across all runs is 3,278,782,464 bytes, below
the unchanged 6,000,000,000-byte gate. No prior-run product or qualification is
reused. These measurements qualify the actual generator workload and source-byte
parity; fresh hosted full-site duration and full-corpus build peak remain to be
observed after review. The workflow and product/sealed-browser gates are unchanged.

The following verifier and upload experiments were rejected and are not shipped.

An explored change selected each source's links once, retained the original
first-match rule, used membership sets, and returned the DOM marker order already
observed by block verification. Complete source/block/table/list/code/link/order,
unexpected-marker and document-boundary checks still execute on fresh originals
and HTML. No content, generated output, resource budget or acceptance predicate
changes. The per-document maps are fresh and do not cache prior verification.

[Alternating before/after measurements](source-verification-benchmark.json) use
four actual baseline English PCR sources (520,948 / 241,071 / 89,183 / 61,767 bytes;
2,390 source blocks and nine pages) plus an explicitly synthetic 100,000-row
unrelated corpus-link report. Median source verification is 674.2 ms before and
594.5 ms after (11.8% lower). Both implementations pass all original checks,
release cached DOM, and reject a mutated document boundary with the same error.
An [empty-link sensitivity run](source-verification-empty-links-benchmark.json) is neutral (611.5 ms before / 614.7 ms after). A scan of actual canonical Markdown finds no inline relative links, so the synthetic link table does not establish a representative full-path benefit. This verifier candidate was withdrawn; source verification remains unchanged while actual generation profiling proceeds. These microbenchmarks never establish a hosted end-to-end time reduction.

[Artifact compression comparison](upload-compression.json) is a rejected
alternative. ZIP level 0 saves about two CPU seconds for the 172.6 MB mixed sample
but increases transport bytes by 11.5%; repeated downloads make that tradeoff
unattractive. The workflow's product-upload compression remains unchanged.

## Browser failure investigation

[PR #231 run 47715926648](https://github.com/tiangong-lca/pcr/actions/runs/47715926648)
retains a genuine WebKit acceptance failure. Its 13.5 MB browser-report artifact
was inspected; the 781.6 MB product artifact was not downloaded or replaced.
The failing case is desktop Chinese `/zh/docs/getting-started/` after the authored
guide language roundtrip: query `开始`, zero hits, emitted search worker loaded,
no recorded page errors or request failures, and a 45-second `waitForFunction`
timeout. This is not proof of flakiness. Same-artifact reproduction and any search
repair remain separate; no timeout, retry or browser check is weakened here.

## Validation boundary

All eleven strict TypeScript projects and complete authored-source accounting
pass. Focused classifier/gate/workflow/Markdown/source checks, real source worker
processes and emitted-worker tests pass. Pinned npm 12.2.0 emitted engineering
qualification reports 191 passed, zero failures and one existing skip.

The initial macOS `npm run validate` invocation completes 3,846 tests:
3,663 passed, 108 failed and 75 skipped. Its runtime/migration/type/lint gates
pass. The earliest failure is the documented Linux-only no-follow report boundary:
`GOAL_COORDINATOR_REPORT_UNSAFE`, cause `Secure no-follow report traversal is unavailable`.
The same selected test reproduces on an independently extracted original baseline.
Other failures include the same Harness capability, the shell's npm 11 child
versus required npm 12, and absent matching Playwright browser executables.
A pinned-npm macOS docs run reports 671 passed and five failures in existing
navigation compilation/canonical-path checks. The same five path failures reproduce on the extracted original baseline.
In an isolated Linux filesystem with the exact runtime, matching real browsers
and repository-required Poppler, the original baseline controls pass 1 coordinator,
32 navigation/path and 57 PDF/source-diagnostics tests. Checkpoint
`3d06735cd649468704b96bc911657f13d726dd51` then completes full validation with
3,848 tests: 3,843 passed, zero failed and five expected skips. An earlier Linux
attempt without Poppler is preserved with nine PDF-tool failures; it is not used
as a passing qualification. The final generation change at
`099cd5cb2366af109e9dfd280fcd328823a9dbe2` then passes the complete Linux
`npm run validate`: **3,847 tests, 3,842 passed, zero failed, five expected
filesystem/platform skips**. The [source-bound validation and cleanup receipt](validation.json)
retains exact counts, log hashes, baseline controls, failed setup attempts and
owned-resource disposition. Its code is unchanged by this final evidence update.
Fresh remote full static/product qualification is still required.

All task-owned containers and the #237 volume have been removed. Large temporary
Git bundles, copied baseline source and compression payloads were removed after
receipts were retained. Only lightweight local diagnostics and the development
worktree remain for parent review. The exact browser dependency cache alone was
transferred, at the #238 owner's request, to its independently labeled volume;
no source, product or qualification evidence was transferred.
