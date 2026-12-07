# 84632 round-one repair handoff

Repaired only the three findings in `reviewer-round1.json`, in the same original worktree and selected PCR. No new sources, UUIDs, shared files, other PCRs or `primary-*` artifacts were written. No worktree or commit was created. The manifest is byte-for-byte unchanged from the reviewed initial copy.

## R1 — component-water balance

`allocation_physical_balances`, `calc_balances`, `cp_water`, `dq_physical` and the existing validation rule now require every water-balance term in component-water kg. Each actual native stream/stock uses `native kg*f_water` or `volume*rho_stream*f_water` once. Density and water-fraction evidence, units, composition and measurement basis are retained; prior volume-density conversion is not repeated. Native tap-water full-stream supply and full wastewater solution kg remain their original physical exchanges; the component ledger neither replaces nor duplicates them.

The balance separately identifies supplied/abstracted/exported water, wastewater water component, actual air vapour, opening/closing stocks, and all actual food/material/product/waste-carried water inputs, outputs and transfers. Matched internal-transfer IDs cancel; mutually exclusive terms prevent duplicate water. Only actual evidenced water vapour to the actual air compartment is evaporation. Unknown/unclosed residuals, composition or destination stay unresolved rather than becoming evaporation, zero or freshwater. No numerical density, purity or water fraction was invented.

Exactly six existing flow-card descriptions changed: `production_meal`, `tap_water`, `groundwater`, `wastewater`, `water_evaporation`, `water_discharge`. The meal change links actual food-carried water to its native mass bridge without adding a duplicate meal exchange. No flow-card selected name, unit, amount rule, UUID, protocol link, count or placement changed.

`cp_water` now explicitly collects native row/event/unit, source/receiving compartment, actual window, stock composition, native full-stream mass or volume, actual `rho_stream` and its unit/temperature/composition/evidence, `f_water` and measurement basis/evidence, derived component-water kg, all carrier-water stocks/transfers, actual vapour, full wastewater solution kg, matched transfer/reuse IDs, residual and uncertainty.

## R2 — finite and positive numerical gates

The existing `calc_pool`, `calc_closed_cohort`, `calc_asset`, `calc_mass_bridge`, `dq_scope` and validation rule now explicitly require relevant raw quantities, masses, stocks and durations to be finite nonnegative. Every actually used `N_K`/`N_K,Y`, `L`, all-use allocation denominator, density and unit-conversion factor must be finite strictly positive. Fractions must be finite within `[0,1]` and their complete partition must conserve the resource total. An empty held-window intersection may have zero duration.

Unknown, nonfinite or negative numerical inputs, unsupported units and unclosed balances require unresolved/manual review and block the affected unit intensity/completeness. No replacement values are invented. `N_K=0` retains resource totals without a unit intensity. The `f_water` and actually used density gates also appear directly in the water-balance/protocol text.

## R3 — exact calculation-rule IDs

The existing `cp_viewing.collection_method` now explicitly names `calc_asset`, `calc_energy` and `calc_pool` in both languages. All other `cp_viewing` fields are unchanged.

## Exact scope and verification

The semantic delta audit against `reviewer-initial-copy` passes in both languages. It confirms the six description changes above and only these other changed objects:

| Surface | Changed IDs |
| --- | --- |
| Allocation | `allocation_physical_balances` |
| Calculations | `calc_pool`, `calc_closed_cohort`, `calc_asset`, `calc_mass_bridge`, `calc_balances` |
| Protocols | `cp_water`, `cp_viewing` |
| Quality | `dq_physical`, `dq_scope` |
| Validation | Existing `validation_rule_1` |

Product identity, functional unit, system boundary, boundary abstraction, reference definition, measurement rules, process map, all inventory fields other than the six descriptions, remaining calculation/protocol/quality/allocation objects, dataset profile and Data Sources remain semantically unchanged. Counts remain 7 processes, 47 cards per language, 10 protocols, 10 calculations, 8 quality rules, 3 normative units, 4 sources and 7 dataset-profile fields. Generated `structured.yaml` was rebuilt only by normal Builder transactions.

- Target `pcr:check`: exit 0; 2 languages, 94 rows, 238 performed, 0 skipped; 22 unchanged range warnings.
- Exact projection/bilingual/name/quality/profile/receipt audit: pass.
- Semantic delta audit: pass; manifest unchanged.
- Final two normal syncs: exit 0 and all four hashes identical before/after each sync.
- `git diff --check -- <target>`: pass.
- Required `npm run validate` rerun under pinned Node 24.19.0: actual exit 1 at the same unrelated existing `migration:check` findings in `docs/reviews/cpc71-20261202/**`; `runtime:check` passes, later aggregate stages did not run. No unrelated repair attempted.

Evidence: `repair-r1-delta-audit.json`, `repair-r1-integrity-audit.json`, `repair-r1-check.stdout.txt`, `repair-r1-double-sync-freeze.json`, `repair-r1-diff-check.txt`, `repair-r1-validate.stdout.txt` and `repair-r1-validate.stderr.txt`. Localized diffs against the main review's original copy are `repair-r1-pcr.en-US.md.diff` and `repair-r1-pcr.zh-CN.md.diff`; the manifest diff is empty.

## Frozen SHA-256

| File | SHA-256 |
| --- | --- |
| manifest.yaml | aa8a6c3ae169591e88958edbf0d67740575d9555cc4f4e9bd356f8ffef46d94d |
| pcr.en-US.md | 3ddcd815b55bd543e2ea8348f5cdce782dbb97f8df26d76eff4a30a4266c9c41 |
| pcr.zh-CN.md | 48d519ff0796fce9ba04731158d9faedc89a53d57cc45a6ce9f0d79f666e928b |
| structured.yaml | 2fd7352016f57c54645070de5924b7b9963e7e8f64e91c1dac4ba516c4e7989a |

Frozen pending main-agent acceptance. Candidate/authored and pending scientific/formal translation review remain unchanged; these checks do not establish scientific or publication approval.
