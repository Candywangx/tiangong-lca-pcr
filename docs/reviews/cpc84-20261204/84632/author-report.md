# PCR 84632 author handoff

Target: `library/pcrs/business-and-production-services/telecommunications-broadcasting-and-information-supply-services/home-programme-distribution-services-basic-programming-package`.

Recovery was observed honestly: the original author runtime was missing and the selected canonical four files were still the original scaffold. Existing sources, extractions, source registrations, selected-target record, three official reference search request/response pairs, UUID reuse receipt and `primary-*` review files were retained. The replacement author wrote the first material draft at this same selected target. No worktree or commit was created; no shared mapping, ADR, index or other PCR was written by this author.

## Authored content

The candidate retains the original PCR identity and covers the whole operator-defined minimum basic package, through applicable analogue/digital cable, satellite, MDS and terrestrial distribution, including initial connection/reconnection. Add-on packages and programme-specific PPV remain separate.

The main reference is 1 native `Item(s)`: one specified homogeneous, finite, actual fulfilled household basic-access period. Exact channel set/revision, quality, rights, geography, port, concurrency and real calendar constrain aggregation; months and years are not interchangeable. Prepayment, billing, future rights, configured receivers and SI/CA metadata are not actual supply. Real availability/outage/rights/restoration/mandatory-support closure is required. Zero viewing preserves access-CPE/network standby while proving neither actual supply nor its absence.

Historical connection events keep their complete actual resource windows, failures and finite beneficiary/carry/residual ledger; full installation is not repeated each month. A separate bounded connection-only module is explicitly not the whole package. Complete-cohort results, same-window throughput averages, annual-service-use scenarios and optional actual downstream viewing remain distinct. Failed/partial work stays in the numerator and unfulfilled promises never become full successful periods.

Native and supplier stages cover content history, full resource-calendar pools, fixed/idle/reserved resources, original production, network and CPE lifecycle, actual stock-change slices, measured item/cable mass bridges, actual holding-window intersections, initial capital freight versus actual repair, and non-additive model/observed end-of-life. Water and refrigerant balances distinguish precharge, stock exits and extracted bulk. Actual authorized, unauthorized and accidental releases are retained; missing quantity/species/compartment stays unresolved.

Both languages contain 7 processes, 47 atomic cards, 10 collection protocols, 10 calculation rules, 8 four-column quality rules, 3 system-boundary rules, 5 allocation rules and 1 complete validation rule. `published_dataset_profile` has all 7 required fields. Explicit boundary/allocation IDs and full normative source units are present in the actual generated projection.

## Sources and identity evidence

Four sources were independently read at the retained original-derived ranges, exact original SHA-256 checked, registered as new immutable recovery fragment records and read back through normal `pcr:materials read`. The 14 normal reads all exit 0; exact registration IDs, original hashes and line ranges are in `draft-integrity-audit.json` and `material-reads-summary.json`.

- UNSD CPC 3.0 explanatory notes, pp. 444–445, lines 14232–14268: whole category and adjacent boundaries; not lifecycle factors.
- ITU-T L.1410 (11/2024), adopted bounded sections 7.2.2.4, 7.2.3.5.1, 7.3.2.3, 7.3.3.1, 7.3.3.6 and 7.3.3.8–9: annual/specific functional units, provider/network lifecycle and allocation. The equations are declared author operational methods, not claims that the source prescribes every equation or threshold.
- ETSI EN 300 468 V1.19.1, official PDF SHA-256 `41974ee7382ee5693b525da79c9832d4b5d36063f107848f99ad4b866423addc`: p.10 scope, p.14 bouquet/CA/delivery terms, p.16 service/SI terms, pp.20–21 PSI/SI overview, p.30 §5.2.2 opening. Conditional compatible DVB configuration only; no universal basic-package definition, analogue mandate, actual access/viewing proof, energy factor or full conformance claim. Official URL is preserved in the canonical Data Sources and registration.
- EBU Tech 3367 (2014), scope p.5, §2.2 opening p.7, §3.1 p.8: dated production resource/measurement context only; the source explicitly excludes broadcast/distribution.

Official ETSI, ITU and EBU source URLs were also opened during recovery to verify publisher/version provenance. No broad full-document read or new acquisition was invented.

The retained three reference searches were not repeated or overwritten. No candidate was forced into the final product identity. The exact local reuse chain passes 14 original/donor/raw hash comparisons. This is receipt-backed byte integrity, not new online authentication. Native Count uses `Number of items`/`Units of items` and `Item(s)`; energy uses `Net calorific value`/`净热值, 低位热值`, energy group reference MJ and kWh conversion 3.6. The 3 AC cards use the exact verified official display `Electricity, alternating current`/`电力，交流电`; the record is use-point electricity with unspecified voltage/provider, not LV or a regional supply mix. The reference service plus 43 other atomic identities, and non-Count/non-energy property/unit-group links, remain explicitly unverified.

## Validation

- Normal Builder sync succeeded. The final consecutive double sync preserves all four hashes exactly (`double-sync-freeze.json`).
- Final `pcr:check`: exit 0, `ok: true`, measurement `pass`, 2 languages, 94 rows, 238 performed checks, 0 skipped. There are 22 range warnings; no unsupported numeric ranges were invented. See `check-final.stdout.txt`.
- Independent `audit-draft.ts`: exact generated bytes, bilingual IDs and UUID placement, nonempty selected names, exact official AC names, quality `applies_to`/`requirement`/`evidence`, 3 normative units with source bindings, 7 profile fields and 14 receipt hash checks all pass. Chinese quality-table `Requirement` header follows the template so all Chinese requirement prose projects correctly.
- `git diff --check -- <target>` passes.
- Required `npm run validate` was actually run under pinned Node 24.19.0. `runtime:check` passes; the aggregate exits 1 at pre-existing `migration:check` findings in unrelated `docs/reviews/cpc71-20261202/**` evidence scripts (`TYPESCRIPT_ANY`, `UNAPPROVED_PYTHON`). Subsequent aggregate stages did not run. Full stdout/stderr are retained. No unrelated repair was attempted.

The record remains `candidate` / `authored_methodology`, Chinese `aligned`, scientific and formal translation review pending. Structural and measurement passes do not establish scientific approval, exact project fulfilment, full resource/identity completeness or publication eligibility.

## Frozen four-file SHA-256

| File | SHA-256 |
| --- | --- |
| manifest.yaml | aa8a6c3ae169591e88958edbf0d67740575d9555cc4f4e9bd356f8ffef46d94d |
| pcr.en-US.md | 588c1df93c7442a685dcb46ea20cc89f05653f7b4ee36f8668a4392740a254e0 |
| pcr.zh-CN.md | 653d8c72fb2dd2a3cf456aa63490f5c1d2fdcef7a1cb60fcb5adfaac7f903c32 |
| structured.yaml | 192069a50e7a20bda8ed61809a1b43b601e38cc162ee922e4b6e017e3675a374 |

Author changes are frozen pending the main agent's single full review and any returned repairs.
