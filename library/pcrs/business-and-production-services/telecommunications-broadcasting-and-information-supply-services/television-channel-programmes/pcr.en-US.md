---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-channel-programmes
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Television channel programmes

## 1. Scope and Applicability

This PCR covers the whole UN product category of assemblies of television programmes and broadcasts as the daily line-up of a channel for distribution by others, across brands, genres, business models and actual prerecorded/live/mixed/file/feed handoff routes. The complete object is every promised programme, advertisement, repeat, continuity and live component for one specified channel/editorial regional-language edition and actual operational day, not a programme segment, schedule-only metadata, rights grant, public broadcasting or viewer-day.

Reference output is one homogeneous complete channel-day assembly, never24h by default. Resolve true timezone/UTC calendar boundaries and DST, actual scheduled/off-air windows, all recipient contractual quality/acceptance and mandatory support. Different duration/version/endpoint strata are not automatically comparable by item count. Historical source production retains full resources before finite reuse; failures, retries, prefetch/cache, pre-day/inter-day holding, reserve and idle remain. Complete cohorts and annual throughput are distinct. Detailed calendar/cohort/source/physical equations are declared foreground author methods, not universal energy or current quality defaults from a technical specification.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.television-channel-programmes |
| classification_refs | CPC3.0 84622 |
| covered_products | Complete daily television channel assemblies for distribution by others; actual prerecorded/live/mixed routes |
| excluded_products | Individual originals84612; broadcasting84631; subscriber multi-channel access; streamed content84332; schedule-only placeholder, mere rights grant or viewer use |
| representative_product | One specified complete channel-day edition and actual acceptance/support at every promised recipient |
| production_route | Source/rights ingest → schedule/ad/continuity/live assembly → only actually needed picture/sound adaptation → QC → complete distributor handoff/support |
| market_state | Actual complete accepted daily assembly; no public airing/viewing/legal/scientific approval inferred |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide one specified complete television channel-day assembly to the promised other distributor(s) |
| How much | 1 Item(s) |
| How well | profile_daily_assembly; exact channel/editorial regional-language edition, complete programme/ad/live/continuity manifest, picture/frame-rate/audio/sync/caption/rights and actual all-recipient gates; no automatic cross-quality equivalence |
| How long or cycle | True operational-day local/UTC boundaries with timezone offsets/DST and scheduled/off-air windows; full C/P_C or explicitly annual W throughput with carry/WIP/support, never fixed24h |
| reference_flow_link | channel_day |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Specified complete television channel-day programme assembly |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | channel/editorial regional-language edition; exact operational-day local start/end, IANA timezone/UTC offsets and UTC instants including DST and scheduled off-air windows; final schedule revision and full programme/ad/repeat/continuity/live manifest; actual picture/frame-rate/aspect/audio/sync/caption/metadata/rights quality stratum; file/live/mixed route and every promised recipient/interface/acceptance/support gate; true source production W_src,c/Y_c and finite reuse; C/P_C/D or annual W/D with opening/closing carry, failures/WIP/support; full calendar S/native resource pools and day-other-unresolved shares; actual supplier native units/stages/fulfilment; real stock/held dates/life/mass/all-use/capital/repair/EOL; actual releases/species/compartments and water-component transfers; explicit limits/uncertainty |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| day_count | channel_day | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | Fixed1 complete homogeneous channel-day, D only actual complete outputs; not programme/media h/download/right/viewer count. Reference product UUID unresolved. |
| native_energy | ingest_power; schedule_power; quality_power; support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | MJ=3.6*kWh; energy group93a60a57-a3c8-11da-a746-0800200c9a66. Only actual<1kV compatible geography/year/consumption mix/end-use loss scope; no repeated included losses. |
| native_time_data | Media/calendar/work/storage/links | Time and information capacity | s; h; GB; GB*h | Actual UTC elapsed time differs from media timeline/work h. GB=10^9 bytes, GiB=2^30; storage integrates actual h, no fixed month/day or media-byte-to-energy factor. |
| native_mass | Assets/water/materials | Mass/volume | kg; m3 | Measured kg/Item(s) and linear kg/m; positive finite stream density and water fraction[0,1], material-contained water distinct from vapour/direct discharge. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Specified channel-day edition/full manifest/source history/true calendar/route/quality/all recipients |
| starting_condition_role | Full upstream source resources and actual channel assembly fulfilment/support; no zero legacy-content assumption |
| product_classification_scope | Daily television channel programme assemblies for distribution by others |
| recursive_input_rule | Existing same-category assembly input declares source edition/extent/finite share; exact LCI substitutes covered stages once, no recursive duplication |
| upstream_dataset_requirement | True historical Y_c/finite reuse, source/live production, site/equipment/provider manufacture-use-EOL or gaps; LCI does not prove fulfilment |
| disclosure | channel/editorial regional-language edition; exact operational-day local start/end, IANA timezone/UTC offsets and UTC instants including DST and scheduled off-air windows; final schedule revision and full programme/ad/repeat/continuity/live manifest; actual picture/frame-rate/aspect/audio/sync/caption/metadata/rights quality stratum; file/live/mixed route and every promised recipient/interface/acceptance/support gate; true source production W_src,c/Y_c and finite reuse; C/P_C/D or annual W/D with opening/closing carry, failures/WIP/support; full calendar S/native resource pools and day-other-unresolved shares; actual supplier native units/stages/fulfilment; real stock/held dates/life/mass/all-use/capital/repair/EOL; actual releases/species/compartments and water-component transfers; explicit limits/uncertainty |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_category | Whole category | Cover assemblies of television programmes and broadcasts as the daily line-up of a channel for distribution by others, across brands/genres/commercial models. One complete daily assembly is neither one programme original84612 nor broadcasting84631, multi-channel subscriber access or streamed video84332. Scheduling within assembly is not by itself a public broadcasting service. | unsd-cpc30-tv-channel |
| boundary_profile_daily | profile_daily_assembly | One Item(s) is one complete specified channel/editorial regional-language edition and actual operational day, with every promised programme/ad/repeat/continuity/live component, timing/cue, quality/rights and all-recipient acceptance/support fulfilled. Embodiment may be actual accepted file/feed/mixed media or an actually complete usable accepted control/source-reference package under the contract, with every referenced asset/feed really available/resolvable to the recipient and required support fulfilled. A merely planned schedule/EPG, unfulfilled live slot or unavailable reference is not complete. Copies/renditions/endpoints do not add channel-days; unlike day windows/editions/quality are separate strata. | unsd-cpc30-tv-channel; itu-l1410-2024 |
| boundary_day | Actual operational day | Record the channel operational-day local boundaries, timezone/rule version, UTC offsets and unique UTC instants. Actual elapsed duration derives from these instants, with repeated/missing local times resolved and leap-second convention declared where relevant; never default24h. Cover the entire promised scheduled window, including evidenced off-air intervals. Different editorial/regional/language editions are separate declared strata; encoding copies are not new channel-days. | unsd-cpc30-tv-channel |
| boundary_route | Recorded/live/mixed handoff | Include actual ingest, rights/metadata reconciliation, programme/ad/repeat/continuity/live scheduling, only performed adaptation/transcoding, preview/playout/automation, picture/sound/sync/caption QC, complete handoff and mandatory support. A schedule/EPG, reserved future live slot, rights grant, file byte receipt or cached fragment alone is not the promised assembly. Live routes require actual complete accepted feed/timing/cue/resource/interface evidence; a file-only check cannot prove live acceptance. Historical BBC2020 AS-11 file QC is a conditional example only, never current universal/live defaults. | unsd-cpc30-tv-channel; bbc-file-quality-2020; rfc9111-2022 |
| boundary_sources | Programme/ad/continuity/software sources | Retain full true upstream historical production resources Y_c in W_src,c for acquired/own/repeated/archived programme, advert, continuity and software components before finite conserved source reuse. Include original energy, held equipment/capital/EOL and actual materials/travel/support. Free/private/already-made/licensed material is not zero-resource proof. Device attribution and source-beneficiary sharing are distinct objects applied once each; target new assembly work is not another whole source original. Live production scope is explicitly included through matched own or supplier stages, or a gap. | itu-l1410-2024 |
| boundary_frames | Complete cohort versus annual throughput | Real full C requires every member actual terminal outcome, complete chosen channel-day gates at every promised recipient and actual mandatory support fulfilled/closed over matched all-period P_C. Cutoff, unknown, administrative closure or supplier LCI/forecast is not closure. Period throughput uses only resources/contributions and actual completions in same annual W, with opening/closing carry/WIP and future support bridges; it is not a complete multi-period cohort lifecycle. Report annual totals/zero-output periods in either frame. Modelled equipment lifetime/EOL is a separate inventory convention. | itu-l1410-2024 |
| boundary_calendar | Full native calendar pools | Include request-free/pre-day/inter-day source holding, storage/backup, environment/crew/IT reservation, idle, standby/failover, failed jobs and support in full finite S. Disjoint native calendar pools conserve complete real day/other/unresolved beneficiaries and enter unit numerators, beyond an annual note. Zero activity never removes positive baseline; no fictional future channel-day or infinite source life balances the pool. Relevant unresolved pool/time blocks complete-lifecycle claims. | itu-l1410-2024 |
| boundary_supplier | Actual configured suppliers and stages | Exact supplied environment, programme/live production, storage, software, link, transport, repair and other services replace covered own stages/resources once. Native h/GB/GB*h and quality/endpoints/stage scope must match actual fulfilment. Whole satellite/launch/ground/terminal/vehicle/network/facility/equipment/energy/EOL stages are covered or gaps. Full supplier LCI is resource evidence, never proof of actual recipient acceptance or future mandatory support. | itu-l1410-2024 |
| boundary_downstream | Contract endpoint and extensions | Primary gate is complete daily assembly accepted at all promised distributor endpoints with mandatory support actually closed. Include actual decoding/interface verification if required there. Public transmission/distribution/viewer use and discretionary later archive/reuse are separately declared extensions with own evidence. If public airing/later support is expressly promised it cannot be excluded merely by moving the gate to bytes. No presumed broadcast/viewing/attention. | unsd-cpc30-tv-channel; itu-l1410-2024 |
| boundary_releases | Actual physical releases | Record all actual evidenced authorized/unauthorized/accidental releases by species/quantity/receiving compartment; compliance is separate metadata. External wastewater treatment is a waste output. Water in products/materials/food/waste/storage is a component transfer, not air vapour or default residual. Unresolved mass/destination remains a gap, not zero/freshwater. All conditional assets/materials/chemicals/wastes need separate actual atomic rows or explicit gaps. | itu-l1410-2024 |

## 6. Process Inventory Structure

Each card is one atomic exchange only when actually present; absence needs evidence, additional actual materials/assets/species require specific cards or unresolved gaps. Complete supplier modules replace covered scope; no device/utility is mandatory per channel-day.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| assembly | Source ingest, scheduling and assembly | required | Actual owned or exact supplier stages, including failure/idle; utilities only when present | supporting | attributed per reference flow |
| quality_handoff | Picture/sound QC and complete handoff | required | Actual owned or exact supplier stages, including failure/idle; utilities only when present | reference | channel_day |
| support | Calendar holding and assembly support | required | Actual owned or exact supplier stages, including failure/idle; utilities only when present | supporting | attributed per reference flow |
| site_utilities | Conditional site utilities and releases | conditional | Actual owned or exact supplier stages, including failure/idle; utilities only when present | supporting | attributed per reference flow |

### Process: Source ingest, scheduling and assembly (`assembly`)

#### Inputs

##### Product flows

###### Ingest and assembly low-voltage electricity (`ingest_power`)

Actual programme/ad/live/continuity ingest, reconciliation, file/metadata preparation and assembly energy in true work windows. Retain failed/unused jobs and pre-day idle/reservation. Only actual compatible<1kV end-use supply; provider and included delivery losses once. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value 93a60a56-a3c8-11da-a746-0800200c9a66; unit group Units of energy 93a60a57-a3c8-11da-a746-0800200c9a66 / MJ
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ingest_power)
  - Upper: max(H_ingest_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for ingest_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Channel schedule assembly work (`scheduling_work`)

Actual scheduler/editor job h for the specified complete daily television assembly, including revisions/failed reconciliation. Job time is not programme-media time, public broadcasting or another completed channel-day. Exact supplier resource/stage scope substitutes covered own work.

- Selected flow: Television channel schedule assembly service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_creation`
- Sources: `itu-l1410-2024`

###### Acquired television programme original (`programme_original`)

Actual identified prerecorded programme/original/version/portion and quality, including archive/repeated content, with upstream true production inventory before finite conserved share. Free/private/unpublished/supplied rights are not zero resource proof. Repeated placements reuse the same original, not another whole production; unlike source objects/extent remain declared.

- Selected flow: Television programme original supplied for assembly
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Advertising content original for assembly (`advertising_original`)

Actual specified advert/version/creative extent incorporated under actual rights and obligations. Include actual upstream creation/adaptation resources or exact matching LCI share, not licence fees as energy or a blank placeholder as delivered advertising. Same advert placements are not new originals.

- Selected flow: Television advertising content original
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_advertising_original)
  - Upper: max(H_advertising_original)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for advertising_original
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Channel continuity and graphics original (`continuity_original`)

Actual identified continuity/ident/promo/bumper/graphic/audio package and version with real creative production provenance, extent and source reuse. Track own new overlays separately from pre-existing assets so they are not both whole original and direct repeated work. This is one specified package, not a collection selector.

- Selected flow: Television channel continuity content original
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_continuity_original)
  - Upper: max(H_continuity_original)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for continuity_original
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Programme rights and metadata access (`metadata_access`)

Actual configured rights/metadata/listing access h and supplier resource scope used for the declared day. Permission/EPG metadata alone does not deliver a complete programme/lineup or prove upstream content production or final handoff.

- Selected flow: Configured programme rights and metadata access service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Production laptop manufacture share (`production_laptop`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Production smartphone manufacture share (`production_phone`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Scheduling and pre-handoff playout low-voltage electricity (`schedule_power`)

Actual daily scheduling, preview/assembly, pre-handoff playout/automation/continuity and live integration energy. Only actual configured work/states; a pass-through route does not imply transcoding. Keep real idle/reserve/failover/tests, no media-minute/byte-to-power factor; compatible actual<1kV supply only. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value 93a60a56-a3c8-11da-a746-0800200c9a66; unit group Units of energy 93a60a57-a3c8-11da-a746-0800200c9a66 / MJ
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_schedule_power)
  - Upper: max(H_schedule_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for schedule_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Actual live channel assembly contribution (`live_programme_production`)

Actual upstream live programme production acquired or co-produced for the channel assembly, in configured work/crew/service h with complete production-stage resource scope or explicit gaps. This is original-content production work, distinct from assembly/playout work and media airtime. Realised live components, interfaces, rights, recipient acceptance and required support need actual evidence; supplier LCI cannot prove future performance.

- Selected flow: Configured live television programme production service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`

###### Configured assembly/playout environment availability (`assembly_environment`)

Actual configured ingest/scheduling/media/continuity/QC environment reserved/used h, including idle/outage/zero deliveries. Exact facility/rack/hardware/software/energy/maintenance/EOL scope substitutes covered own resources. It is pre-handoff assembly input, not public transmission; uncovered lifecycle stages are gaps.

- Selected flow: Configured television assembly and playout environment availability service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_assembly_environment)
  - Upper: max(H_assembly_environment)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for assembly_environment
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Actual live contribution link (`live_contribution_link`)

Actual source-to-assembly or assembly-to-contract-handoff link with stated endpoints/capacity/quality and native reserved/used h, retaining baseline/failure. Separate content-production input from transport. Whole supplied terminal/vehicle/network/satellite manufacture/launch/ground/energy/EOL replaces covered stages only; absent evidence remains gap.

- Selected flow: Configured live television contribution link service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_live_contribution_link)
  - Upper: max(H_live_contribution_link)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for live_contribution_link
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production audio mixer manufacture share (`production_mixer`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Audio mixing console
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Monitoring headphones manufacture share (`production_headphones`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Monitoring headphones
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Production rail travel (`production_rail`)

Actual related passenger-km with route/class/geography and complete fuel/vehicle/infrastructure supplier scope. Preserve unsuccessful trips and supported shared-trip/occupancy denominators. Owned-trip modeling substitutes the matched complete transport module; do not add covered fuel/assets twice or assume a universal distance or aviation multiplier.

- Selected flow: Passenger rail transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_travel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_rail)
  - Upper: max(H_production_rail)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for production_rail
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production air travel (`production_air`)

Actual related passenger-km with route/class/geography and complete fuel/vehicle/infrastructure supplier scope. Preserve unsuccessful trips and supported shared-trip/occupancy denominators. Owned-trip modeling substitutes the matched complete transport module; do not add covered fuel/assets twice or assume a universal distance or aviation multiplier.

- Selected flow: Passenger air transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_travel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_air)
  - Upper: max(H_production_air)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for production_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production car travel (`production_car`)

Actual related passenger-km with route/class/geography and complete fuel/vehicle/infrastructure supplier scope. Preserve unsuccessful trips and supported shared-trip/occupancy denominators. Owned-trip modeling substitutes the matched complete transport module; do not add covered fuel/assets twice or assume a universal distance or aviation multiplier.

- Selected flow: Passenger car transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_travel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_car)
  - Upper: max(H_production_car)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for production_car
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production guest-night accommodation (`accommodation`)

Only actual production-related guest-nights, native one person-night with real room-sharing/date/location/quality and full supplier scope. Retain unsuccessful trips; no assumed stay per programme/person and no overlap with complete crew/travel packages.

- Selected flow: Hotel guest-night accommodation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_travel`
- Sources: `itu-l1410-2024`

###### Configured production catering meal (`catering_meal`)

Only actual specified meal/menu/portion/native supplier count with ingredients/packaging/water/waste stages or explicit gaps. Supplier service replaces covered food/material/water/waste, never a universal meal or crew metabolic factor. Water contained in food/material entering or leaving is a material transfer, not inferred atmospheric evaporation.

- Selected flow: Configured production catering meal service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_materials`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_catering_meal)
  - Upper: max(H_catering_meal)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for catering_meal
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Production laptop retirement share (`production_laptop_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_laptop_waste)
  - Upper: max(H_production_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production smartphone retirement share (`production_phone_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Smartphone
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_phone_waste)
  - Upper: max(H_production_phone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_phone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production audio mixer retirement share (`production_mixer_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Audio mixing console
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_mixer_waste)
  - Upper: max(H_production_mixer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_mixer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Monitoring headphones retirement share (`production_headphones_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Monitoring headphones
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_headphones_waste)
  - Upper: max(H_production_headphones_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_headphones_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Picture/sound QC and complete handoff (`quality_handoff`)

#### Inputs

##### Product flows

###### Picture/sound QC and handoff low-voltage electricity (`quality_power`)

Actual picture/sound/sync/caption/metadata/compliance checks, actual needed adaptation and recipient-handoff support, including failed/reworked versions and full readiness pools. Not viewer television power. Only compatible actual<1kV supply, no duplicate provider/facility/charging/loss scope. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value 93a60a56-a3c8-11da-a746-0800200c9a66; unit group Units of energy 93a60a57-a3c8-11da-a746-0800200c9a66 / MJ
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_quality_power)
  - Upper: max(H_quality_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for quality_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured picture/sound adaptation and QC (`adaptation_qc`)

Actual configured picture/audio/frame-rate/aspect/caption/metadata adaptation and QC job h with exact supplier stages/resources. Only performed operations included: pass-through files need no invented transcode. Retain failed test/rework resources; historical BBC file checks are a conditional example, not global default thresholds.

- Selected flow: Configured television picture and sound adaptation and QC service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_creation`
- Sources: `itu-l1410-2024`

###### Assembly and automation software contribution (`assembly_software`)

Actual scheduling/automation/media management/QC software version with original development resource provenance and finite conserved reuse, or matching supplied LCI. Already embedded provider/whole-workstation stages not added again. Licence/fee alone does not provide lifecycle resource proof.

- Selected flow: Configured television channel assembly software package
- Flow property / unit: Number of items 01846770-4cfe-4a25-8ad9-919d8d378345; unit group Units of items 5beb6eed-33a9-47b8-9ede-1dfe8f679159 / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_sources`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_assembly_software)
  - Upper: max(H_assembly_software)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for assembly_software
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Picture/sound assembly workstation manufacture share (`finish_workstation`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Computer workstation system unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Production display manufacture share (`finish_display`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Studio monitoring loudspeaker manufacture share (`studio_monitor`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Active studio monitor loudspeaker
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Video I/O interface manufacture share (`video_io`)

Actual separate video I/O card used by assembly/QC outside complete workstation/decoder/provider scope; measured stock/held/life/all-use shares.

- Selected flow: Video input-output interface card
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Frame synchronizer manufacture share (`frame_synchronizer`)

Actual live/file integration timing alignment only if performed. Only actual separate physical equipment outside full provider/workstation assemblies; measured unique stock/held slices/life/all-use and true stage dates, no device per channel/day/viewer.

- Selected flow: Video frame synchronizer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Contribution decoder manufacture share (`contribution_decoder`)

Actual contractual source/recipient receive/decode verification; not household receiver. Only actual separate physical equipment outside full provider/workstation assemblies; measured unique stock/held slices/life/all-use and true stage dates, no device per channel/day/viewer.

- Selected flow: Professional video contribution decoder
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Media transcoder manufacture share (`media_transcoder`)

Only actual separate transcoding/adaptation hardware; pass-through does not imply this device. Only actual separate physical equipment outside full provider/workstation assemblies; measured unique stock/held slices/life/all-use and true stage dates, no device per channel/day/viewer.

- Selected flow: Video transcoding appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Assembly playout server manufacture share (`playout_server`)

Actual pre-handoff automation/playout integration, no whole public broadcaster counted. Only actual separate physical equipment outside full provider/workstation assemblies; measured unique stock/held slices/life/all-use and true stage dates, no device per channel/day/viewer.

- Selected flow: Television playout server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Caption processor manufacture share (`caption_processor`)

Actual separate subtitle/caption insertion or verification hardware, not assumed for all routes. Only actual separate physical equipment outside full provider/workstation assemblies; measured unique stock/held slices/life/all-use and true stage dates, no device per channel/day/viewer.

- Selected flow: Closed-caption processing appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Video routing switch manufacture share (`video_router`)

Actual baseband/IP production routing unit, distinct from separately measured general network router. Only actual separate physical equipment outside full provider/workstation assemblies; measured unique stock/held slices/life/all-use and true stage dates, no device per channel/day/viewer.

- Selected flow: Professional video routing switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Complete television channel-day assembly (`channel_day`)

Exactly1 Item(s) for one specified channel/editorial regional-language version and actual operational-day scope, with every promised programme/live/ad/continuity component and handoff/support obligation actually fulfilled under the chosen quality/route/frame. Not a programme, schedule-only placeholder, 24h by default, duplicate rendition, public broadcast or viewer-day.

- Selected flow: Specified complete television channel-day programme assembly
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_day`
- Sources: `unsd-cpc30-tv-channel`

##### Waste flows

###### Picture/sound assembly workstation retirement share (`finish_workstation_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Computer workstation system unit
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_finish_workstation_waste)
  - Upper: max(H_finish_workstation_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for finish_workstation_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production display retirement share (`finish_display_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_finish_display_waste)
  - Upper: max(H_finish_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for finish_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio monitoring loudspeaker retirement share (`studio_monitor_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Active studio monitor loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_monitor_waste)
  - Upper: max(H_studio_monitor_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_monitor_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Video I/O interface retirement share (`video_io_waste`)

Same real video I/O card; measured kg/Item(s), matching held/life/share; modelled EOL and dated actual disposal are exclusive for same asset/stage, full supplier/treatment replaces covered work.

- Selected flow: Waste video input-output interface card
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_video_io_waste)
  - Upper: max(H_video_io_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for video_io_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Frame synchronizer retirement share (`frame_synchronizer_waste`)

Same physical configuration; modelled EOL uses measured kg/Item(s) and matched held/life/share once, or dated actual retirement/storage/treatment as exclusive alternative for same asset/stage. Full supplier and transport coverage substitutes included stages.

- Selected flow: Waste Video frame synchronizer
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_frame_synchronizer_waste)
  - Upper: max(H_frame_synchronizer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for frame_synchronizer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Contribution decoder retirement share (`contribution_decoder_waste`)

Same physical configuration; modelled EOL uses measured kg/Item(s) and matched held/life/share once, or dated actual retirement/storage/treatment as exclusive alternative for same asset/stage. Full supplier and transport coverage substitutes included stages.

- Selected flow: Waste Professional video contribution decoder
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_contribution_decoder_waste)
  - Upper: max(H_contribution_decoder_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for contribution_decoder_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Media transcoder retirement share (`media_transcoder_waste`)

Same physical configuration; modelled EOL uses measured kg/Item(s) and matched held/life/share once, or dated actual retirement/storage/treatment as exclusive alternative for same asset/stage. Full supplier and transport coverage substitutes included stages.

- Selected flow: Waste Video transcoding appliance
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_media_transcoder_waste)
  - Upper: max(H_media_transcoder_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for media_transcoder_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Assembly playout server retirement share (`playout_server_waste`)

Same physical configuration; modelled EOL uses measured kg/Item(s) and matched held/life/share once, or dated actual retirement/storage/treatment as exclusive alternative for same asset/stage. Full supplier and transport coverage substitutes included stages.

- Selected flow: Waste Television playout server computer
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_playout_server_waste)
  - Upper: max(H_playout_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for playout_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Caption processor retirement share (`caption_processor_waste`)

Same physical configuration; modelled EOL uses measured kg/Item(s) and matched held/life/share once, or dated actual retirement/storage/treatment as exclusive alternative for same asset/stage. Full supplier and transport coverage substitutes included stages.

- Selected flow: Waste Closed-caption processing appliance
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_caption_processor_waste)
  - Upper: max(H_caption_processor_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for caption_processor_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Video routing switch retirement share (`video_router_waste`)

Same physical configuration; modelled EOL uses measured kg/Item(s) and matched held/life/share once, or dated actual retirement/storage/treatment as exclusive alternative for same asset/stage. Full supplier and transport coverage substitutes included stages.

- Selected flow: Waste Professional video routing switch
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_video_router_waste)
  - Upper: max(H_video_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for video_router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Calendar holding and assembly support (`support`)

#### Inputs

##### Product flows

###### Channel-assembly support low-voltage electricity (`support_power`)

Actual channel-assembly office/IT/storage/acceptance support outside preceding meters, with all no-day/request-free reservation/idle and other functions reconciled. Only actual compatible<1kV end-use supply; no repeated included losses/PUE. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value 93a60a56-a3c8-11da-a746-0800200c9a66; unit group Units of energy 93a60a57-a3c8-11da-a746-0800200c9a66 / MJ
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_support_power)
  - Upper: max(H_support_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for support_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production storage server manufacture share (`production_server`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Production network router manufacture share (`production_router`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Network router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Supplied channel-assembly storage (`managed_storage`)

Actual source/programme/ad/version/caption/schedule/master/backups/holding byte-hours, including pre-day/inter-day/cache/failed/unused material and required retention. Exact replica/native time/quality/provider scope; no assumed fixed month and no overlap with own complete storage LCIs.

- Selected flow: Managed television channel-assembly object storage service
- Flow property / unit: Capacity-time / GB*h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Channel-assembly file/data transport (`delivery_transport`)

Actual ingest/ad/metadata/source/master/recipient-handoff bytes at stated interface/layer/direction, retaining retry/prefetch/failed legs. GB=10^9 actual bytes at that layer; same transfer sender/receiver observations not added as two legs. Distinct real contribution/delivery legs remain. Not h or a default media-duration conversion.

- Selected flow: Qualified television assembly data transport service
- Flow property / unit: Information / GB
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Conditional schedule/proof paper (`script_paper`)

Actual schedule/cue/notes/proof sheets, measured mass or area*grammage; duplex page is not two sheets. Stock/spoilage/returns and waste retain failed/unused drafts. Not compulsory physical embodiment.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_materials`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_script_paper)
  - Upper: max(H_script_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for script_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional black toner (`black_toner`)

Only actual laser proof/note printing with stock/consumption/waste records; complete cartridge/printing modules replace covered material. Other inks need separate atomic identities.

- Selected flow: Black laser-printer toner
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_materials`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_black_toner)
  - Upper: max(H_black_toner)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for black_toner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional video recording tape (`audio_tape`)

Only actual analog/digital magnetic-video-tape recording/master route. Measure exact type/length/roll-to-kg, stock and reused/consumed/waste fractions; no photographic-film mass factor or tape for every digital original. Complete processing/carrier packages replace included material stages.

- Selected flow: Magnetic video recording tape
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_materials`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_audio_tape)
  - Upper: max(H_audio_tape)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for audio_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional assembly-master courier (`production_courier`)

Only actual source/master/schedule physical handoff cargo mass and route, including real returns and exact packaging/transport LCI scope. Not public audience copy distribution; no overlap with initial equipment freight.

- Selected flow: Road freight transport service
- Flow property / unit: Transport performance / tonne*km
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_resources`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_courier)
  - Upper: max(H_production_courier)
  - Unit: tonne*km
  - Basis: Per reference flow, independently screened by qa_matched_records for production_courier
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional initial equipment freight (`initial_freight`)

Actual initial hardware shipment mass*route km outside complete equipment LCIs, using the same appropriate historical-production/operational capital fraction. EOL collection/transport needs its own coverage or explicit gap.

- Selected flow: Road freight transport service
- Flow property / unit: Transport performance / tonne*km
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional actual equipment repair (`equipment_repair`)

Actual period repairs and included parts/travel/energy/waste scope. Direct repair is not multiplied by capital fraction; supplied stages substitute once.

- Selected flow: Electronic equipment repair service
- Flow property / unit: Number of items 01846770-4cfe-4a25-8ad9-919d8d378345; unit group Units of items 5beb6eed-33a9-47b8-9ede-1dfe8f679159 / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_equipment_repair)
  - Upper: max(H_equipment_repair)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for equipment_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional production equipment installation (`initial_installation`)

Actual installation-job hours with exact equipment/tools/energy/crew and supplier scope outside complete equipment delivery. Original capital-stage quantity follows the same specific asset held/life/share factor once, not again multiplied by equipment count if whole job already measured; distinguish annual maintenance.

- Selected flow: Configured television-assembly equipment installation service
- Flow property / unit: Time / h
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_initial_installation)
  - Upper: max(H_initial_installation)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for initial_installation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional equipment end-of-life freight (`retirement_freight`)

Actual matching retirement-route cargo mass and distance; tkm=kg/1000*km with shipment/return shares. Modelled lifetime EOL uses the corresponding asset factor once; actual dated disposal/transport is a separately declared alternative for same asset/stage, never added. Exclude complete supplier/treatment freight already covered.

- Selected flow: Road freight transport service
- Flow property / unit: Transport performance / tonne*km
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Schedule/proof printer manufacture share (`script_printer`)

Actual distinct equipment used by this channel-assembly stage, not a device per channel-day/person/airing. Measured unique stock/held-date intersections including idle/off/repair, finite total calendar life and all-use shares. Complete studio/service/assembly LCIs replace covered components; production dates match the stage, not later broadcast dates.

- Selected flow: Laser printer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

##### Waste flows

###### Production storage server retirement share (`production_server_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Server computer
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_server_waste)
  - Upper: max(H_production_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production network router retirement share (`production_router_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Network router
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_router_waste)
  - Upper: max(H_production_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Schedule/proof printer retirement share (`script_printer_waste`)

Matching physical device/configuration only. Modelled lifecycle EOL uses measured kg/Item(s) and the same held/lifetime/all-use factor once, with real treatment/transport coverage. Actual dated disposal/storage/treatment is an alternative for this same device/stage, never added to the modelled quantity or complete supplier stage.

- Selected flow: Waste Laser printer
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_script_printer_waste)
  - Upper: max(H_script_printer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for script_printer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste script/proof paper (`waste_script_paper`)

Actual-period paper disposal and modeled future EOL of paper consumed/delivered by the selected cohort are separately labeled alternatives for the same material/stage. Record actual mass/treatment and collection transport; do not call modeled future waste current-year disposal or add both.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_materials`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_script_paper)
  - Upper: max(H_waste_script_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_script_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste video recording tape (`waste_audio_tape`)

Actual matching consumed/retired tape mass and disposal scope. Reconcile reuse/storage and do not combine modelled consumed-material future EOL with actual-period disposal for the same material/stage.

- Selected flow: Waste magnetic video recording tape
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_materials`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_audio_tape)
  - Upper: max(H_waste_audio_tape)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_audio_tape
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

### Process: Conditional site utilities and releases (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Include actual fuel use for tests, outages and standby support from mass stock balance, with measured density/temperature for litre conversion. Do not add internally generated electricity as another purchased input.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### External R134a product receipt (`r134a_receipt`)

Only actual R134a systems: P_in is external product received into represented equipment plus associated fresh/recovered on-site storage, with virgin/regenerated/returned routes separated. Internal recovery/recharge cancels and is not new production; charge inside acquired equipment is I_asset, not a second standalone receipt.

- Selected flow: 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`

###### Channel-assembly site tap water (`cooling_water`)

Actual supplied tap-water native m3 for the represented assembly/support site purposes (including cooling or cleaning only when used), with each actual source/stream tracked separately. Other water qualities/sources need separate identities. Reconcile common water-component mass, not unlike raw volumes or automatic air evaporation.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Lead-acid backup-battery share (`backup_battery`)

Only the actual lead-acid route; retain model/capacity, stock, replacement history and calendar useful life including idle/protection. Other chemistries require separate cards and supplier LCIs.

- Selected flow: Lead-acid stationary battery
- Flow property / unit: Number of items 01846770-4cfe-4a25-8ad9-919d8d378345; unit group Units of items 5beb6eed-33a9-47b8-9ede-1dfe8f679159 / Item(s)
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

##### Waste flows

##### Elementary flows

#### Outputs

##### Product flows

###### Usable R134a product returned outside (`r134a_return`)

P_out records usable product actually exported/returned, distinct from recovered waste and air loss. It closes the balance and creates no automatic avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_return)
  - Upper: max(H_r134a_return)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_return
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Lead-acid battery retirement share (`spent_battery`)

When not covered by upstream lifecycle data, use the same calendar stock/life share, measured battery mass and documented actual treatment/recycling route. Do not double count a complete battery-package end-of-life stage.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_battery)
  - Upper: max(H_spent_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Channel-assembly cooling blowdown sent to treatment (`cooling_blowdown`)

Meter actual blowdown in its native m3 with its own temperature, composition, density and water mass fraction; send to documented treatment. Use its water-component mass only for the balance, without converting the native exchange twice. Direct water discharge requires separately matched receiving-compartment/pollutant cards; collected liquid drift sent to treatment is not an air emission.

- Selected flow: Television channel-assembly cooling-water blowdown sent for treatment
- Flow property / unit: Volume / m3
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Recovered R134a sent outside (`recovered_r134a`)

W_out is recovered waste leaving the equipment/storage boundary for external regeneration or treatment, with weights and destinations. It is neither internal recovery nor a direct air emission; avoid treatment overlap with complete supplier packages.

- Selected flow: Recovered 1,1,1,2-Tetrafluoroethane refrigerant waste
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r134a)
  - Upper: max(H_recovered_r134a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r134a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Diesel fossil CO2 to air (`diesel_co2`)

Integrate calibrated load-state-specific CO2 kg/h over matched actual generator operating hours including tests/startups, with fossil provenance. Missing test/load coverage is not a zero factor; other actual combustion species need separate supported cards.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a loss to air (`r134a_air`)

Close the complete represented-equipment plus associated on-site storage mass balance under utility_balances; account external product/waste/charged-equipment movements once. Purchases and internal recovery do not by themselves equal air losses.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling-water evaporation to air (`water_evaporation`)

Record water-vapour component kg, not humid-air or mixed-exhaust total mass. A balance-derived value is permitted only when all other water-mass terms including liquid drift, transfers and storage are supported; otherwise the vapour amount remains unresolved. Inventory kg is not converted again. Do not turn an unexplained volume residual or all make-up into evaporation. Only evidenced water actually released as vapour to air; retained/exported moisture in food/materials/products/waste is a transfer, never automatic evaporation.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_evaporation)
  - Upper: max(H_water_evaporation)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_evaporation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Liquid cooling-water drift to air (`water_liquid_drift`)

Conditional on actual liquid droplets leaving the cooling system into air: the elementary amount is water-component kg W_drift, obtained from measured droplet solution mass times its evidenced water mass fraction or a once-only volume/density bridge. Vapour is a separate exchange; salts/other carried species require their own cards. Captured drift returned internally is not an air output; a different actual receiving compartment needs a separately matched elementary flow.

- Selected flow: Water, liquid aerosol, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_liquid_drift)
  - Upper: max(H_water_liquid_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_liquid_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional direct water to freshwater (`water_freshwater`)

Only actual evidenced water-component mass directly crossing into freshwater; not a collected wastewater transfer or a default receiving compartment. Record actual quantity/stream composition/location, including unauthorized/accidental releases, separately from permission status. Other carried pollutants require distinct atomic flows; unknown destination/quantity stays unresolved, not zero or assigned to this row.

- Selected flow: Water, to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_freshwater)
  - Upper: max(H_water_freshwater)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_freshwater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional direct water to marine water (`water_marine`)

Only actual evidenced water-component mass directly crossing into marine water; not a collected wastewater transfer or a default receiving compartment. Record actual quantity/stream composition/location, including unauthorized/accidental releases, separately from permission status. Other carried pollutants require distinct atomic flows; unknown destination/quantity stays unresolved, not zero or assigned to this row.

- Selected flow: Water, to marine water
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_marine)
  - Upper: max(H_water_marine)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_marine
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional direct water to soil (`water_soil`)

Only actual evidenced water-component mass directly crossing into soil; not a collected wastewater transfer or a default receiving compartment. Record actual quantity/stream composition/location, including unauthorized/accidental releases, separately from permission status. Other carried pollutants require distinct atomic flows; unknown destination/quantity stays unresolved, not zero or assigned to this row.

- Selected flow: Water, to soil
- Flow property / unit: Mass / kg
- Amount rule: Actual native resources from linked protocol and calculation rules; complete attribution then divide D once. Same asset/stage model EOL versus actual disposal exclusive; do not add supplier-covered scope.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `collected_record`
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_soil)
  - Upper: max(H_water_soil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_soil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)
## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_physical | Shared native pools | Separate direct/stage/provider resources, then physically supported complete-driver shares across actual channel-day assemblies/other functions, baseline versus activity distinct; retain all failed/unused/idle resources. Conserved calendar pools enter numerators, no fee/free=zero rule. | itu-l1410-2024 |
| allocation_lifecycle | Historical sources and target assembly | Historical device/resource attribution and finite source reuse concern distinct objects, each once. Target actual new assembly/shared versions counted once, never diluted by future airings/viewers. Exact supplier stages substitute covered work; model EOL and observed period disposal exclusive for same asset/stage. Final D normalization once for non-reference rows; no automatic avoided-production/broadcast credit. | itu-l1410-2024 |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_day | assembly; quality_handoff | Complete channel-day identity/acceptance | Version/calendar/manifest/recipient/terminal ledger | channel/editorial regional-language edition; operational local timezone/UTC offsets/start-end/DST disambiguation; scheduled/off-air windows; every programme/ad/repeat/continuity/live version/source interval/timing/cue; actual picture/sound/sync/caption/rights; all recipient interface/acceptance/mandatory support; failure/carry/WIP; C/P_C or W/D | Check every promised day-window component and actual acceptance/support at each recipient. Live requires actual complete signal/timeline/cue/monitoring/interface quality; file requires real complete object and actual contracted QC. Contractual control/source-reference packages require all assets/feeds actually available and resolvable, complete timing/cues and real recipient acceptance/support closure, beyond a planned schedule. Schedule/placeholder/byte receipt/forecast/LCI is not completion. | Item(s); s; h | Each event/revision/state and period reconciliation | True operational day and complete C/P_C or same annual W; full S explicit | All promised recipients and actual source/assembly/QC/handoff sites | per reference flow | Native schedule/manifest reconciliation, actual feed/file acceptance/support terminals and time disambiguation evidence |
| cp_creation | assembly; quality_handoff | Channel assembly tasks | Actual work/production raw resources | ingest/schedule/ad/continuity/live/adaptation/QC/handoff task dates; actual file/live/mixed assembly operations; failed/unused work; own energy/assets/travel/materials; supplied included stages; historical versus new production | Build raw actual channel assembly resources over true stage windows before shared-assembly partition; upstream content production remains a distinct source input. No assumed work from completed media time, payment or headcount. | h; Item(s); native units | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_sources | assembly; quality_handoff | Historical components/software | Original provenance and beneficiary ledger | source/version/portion/rights; true historical W_src,c; raw energy/equipment/capital/EOL/travel/material Y_c; actual beneficiaries/all-use/failure/carry/residual; finite reuse driver | Private/unpublished/free sources retained. First historical device/resource inventory then independent component reuse share; no whole source per excerpt/airing and no target-assembly work dilution by future viewers. | Item(s); h; fractions | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_calendar | assembly; quality_handoff; support | No-project native resource pools | Disjoint actual calendar ledger | finite S; pool ID/resource/native unit/time; pre/between-project holding/environment/crew/IT reservation/idle/standby; all projects/other/unresolved drivers/shares; matched C/P_C/W | Measure entire pool and partition complete physically related beneficiaries with sum shares1; contributions enter numerators, positive baseline never lost to zero activity. Unresolved share/time blocks full coverage. | native units; h; fractions | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_energy | assembly; quality_handoff; support | Electricity and actual states | Meter hierarchy/state records | actual<1kV/location/year/mix/loss; meter topology/kWh; active/idle/reserve/off/failed/charging; facility/PUE/component inclusion; all-use drivers; supplier scope | Disjoint measured kWh integration or labelled configuration-specific tested power*time; no universal minute/byte factor. Included delivery/facility/charging losses counted once. | kWh; MJ; h | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_assets | assembly; quality_handoff; support; site_utilities | Assets/capital/EOL | Stock/held-date/mass/stage ledger | unique component/configuration; stock changes/actual held entry exit and idle/off/repair; true stage F; finite calendar life/L_h; kg/Item(s),kg/m if relevant; all-use shares; initial freight/install native whole jobs; repair; model/actual EOL and retirement/storage/transport/treatment dates | Use observed held intersections and measured matching mass, not year-end stock for whole year. Same asset/stage model EOL versus actual disposal exclusive; complete suppliers/assemblies substitute covered components. | Item(s); kg; h; tonne*km | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_supplier | assembly; quality_handoff; support | Exact native supplier services | Contract/configuration/stage matrix | actual assembly/playout/live-link/adaptation/software/storage/network module; reserved/used h or bytes/GBh; endpoints/layer/directions/geography/quality; complete manufacture/use/EOL and resource overlaps; real already fulfilled service | Match native service/count/quality and baseline-variable scope, retain zero use. LCI substitutes resources not completion. Missing satellite/venue/network/terminal/lifecycle stages explicit gaps. | h; GB; GB*h; Item(s) | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_travel | assembly | Travel/accommodation | Actual trips/person-night records | actual mode/route/passengers/occupancy/class/geography/distance; shared-trip driver; hotel date/room-share/guest-nights; own versus supplier fuel/vehicle/infrastructure coverage | Keep failed/unused journeys, no trip per programme. Native passenger-km LCI occupancy not divided again; own-vehicle alternative exclusive with full supplier module. | passenger*km; km; Item(s) | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_materials | support; assembly | Paper/toner/tape/catering/waste | Native mass/stock/provider ledger | paper sheets/area/grammage or kg/sheet; toner kg; exact video tape type/length/roll/mass/reuse; actual meal/menu/portion/packaging and water; receipts/open/close/returns/use/waste/moisture; material/EOL supplier stages Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Actual native quantities and stage-specific life/disposal alternatives. Whole supplier meal/processing replaces contained food/water/waste. Material moisture exported/stored remains transfer, not evaporation; extra actual materials/chemicals separate atomic rows/gaps. | kg; m2; g/m2; Item(s) | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_utilities | site_utilities | Fuel/cooling/refrigerant/releases | Full-boundary mass/volume/charge states | diesel opening/in/closing/out/actual tests/load; calibrated species; water each source/stream mass or volume/rho/water fraction; equipment+store refrigerant stocks, external bulk/prechaged equipment in/charged equipment out/exported product/waste; all actual releases/destinations; other/material moisture | Close actual common-water-component and equipment+store refrigerant balances; no internal-transfer/double precharge. Wastewater treatment output distinct from direct discharge/vapour/drift. Unknown residual/destination unresolved, not default evaporation/zero/freshwater. | kg; m3; h | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |
| cp_resources | support | Physical master/source handoff | Shipment/logistics records | actual object/carrier/shipment kg/distance/returns/packaging/lifecycle and supplier native reference; direct production handoff versus initial capital freight | Match actual physical handoff scope without assuming audience-copy distribution. Complete supplier stages remove overlap; unmatched native unit is a gap. | kg; km; tonne*km | Actual events/state changes and period reconciliation | True source-production stage, complete target P_C or same annual W; full calendar S explicit | Actual channel-assembly sites/provider stages and complete beneficiaries | per reference flow | Actual native records, calibration/source/stage and closure evidence; finite positive used denominators |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| day_denominator | channel_day | Choose homogeneous channel/editorial regional-language edition and operational-day scheduled window/quality/route/all-recipient gates. Full C D=N_actual_complete,C only with every real terminal and mandatory support actually closed over all matched P_C. Same annual W throughput D=N_actual_complete(W), numerator only W contributions with opening/closing carry/WIP/failure/future-support bridges; not full cohort lifecycle. D finite nonnegative integer, positive for unit results; zero/unknown reports totals/incomplete. Fixed channel_day=1 Item(s) excluded from D division. | cp_day; C/P_C/W; actual all-recipient quality/support; D | Selected channel-day denominator and fixed output | unsd-cpc30-tv-channel; itu-l1410-2024 |
| day_acceptance | True operational day/full manifest/all recipients | UTC_elapsed_h=(t_endUTC-t_startUTC)/3600 under declared time standard, resolve IANA timezone/offsets/repeated or missing local times, never fixed24h; off-air intervals need evidence. Reconcile final schedule every programme/ad/repeat/continuity/live edition, exact source intervals/durations/cues and actual scheduled window without unresolved gaps/overlaps. Every promised recipient must actually accept all contracted components/picture/sound/sync/tracks/captions/metadata/rights and required support. Live uses real accepted feed/timing/cue/monitoring/interface records, files complete objects/contracted QC; mixed satisfies both. Contractual control/source-reference packages require every reference actually available/resolvable to each recipient, complete timing/cues and actual acceptance/support closure, never future slots or metadata alone. Union accepted timeline intervals while retaining channel/version/schedule position; duplicate renditions/retries do not add outputs. Repeats retain scheduled positions but reuse same source. 304 cache validation is not a new complete body; HTTP range bytes alone not complete assembly. Encoding copies/multiple recipients not extra channel-days; future slots/interruption/placeholders/unknown are not completion. No presumed public airing/viewing. | cp_day; final manifest/all components/UTC/cues; each real recipient acceptance/support | Actual complete channel-day outcomes and elapsed duration | unsd-cpc30-tv-channel; bbc-file-quality-2020; rfc9111-2022 |
| calendar_pools | Native production calendar pools | For every native resource pool p over complete declared finite calendar S, include all pre/between-project reservation/idle/storage/support and retain Z_p=sum_j Z_p*f_p,j+Z_p*f_other+Z_p*f_unresolved with disjoint time slices, finite nonnegative fractions sum1. Drivers and full denominator are physically supported across all actual functions, baseline versus activity separated. Add target assigned pool resources to nonoverlapping direct project work; no active-window-only renormalization. Relevant unexplained share/uncovered time blocks full coverage, even if D>0. No future channel-days or undocumented other-output bucket. | cp_calendar; actual Z_p/S; complete drivers/fractions; D | Conserved project/cohort resources before normalization | itu-l1410-2024 |
| source_component_attribution | Historical source originals/software | For each historical source c first build full raw Y_c in true W_src,c, including actual upstream creative/recording energy, held-equipment service/capital/EOL, travel/materials/failed work. Then apply evidenced finite component share alpha_c,target, with all actual beneficiaries/other/unresolved conserving Y_c across versions/channels/periods; do not allocate entire original per excerpt or set existing/free source zero. These equipment and source-reuse factors concern different objects, each once. Supplied exact component LCI substitutes covered stages only. This is input-source sharing: new target assembly work is never amortized by future airings/viewers or an assumed infinite content life. | cp_sources; true W_src,c/Y_c; complete alpha ledger; source stages | Source contributions to target assembly | itu-l1410-2024 |
| creation_inventory | New target channel assembly | Build raw resources in true ingest/scheduling/ad/continuity/live integration/adaptation/QC/handoff windows, including failed/cancelled/unused/retried/prefetched work and full attributable calendar pools. Historical originals first retain true source production resources then finite share; new assembly does not recreate a whole included original. Actual new live original production and assembly stages are distinguished and included or gaps. Whole supplier stages substitute exclusively; a file specification cannot invent unperformed transcoding. Real shared editions allocated once, period W never claims entire multi-period batch each year. | cp_creation; cp_calendar; cp_sources; actual native activities/supplier stages; D | Complete assembly or qualified period resources | itu-l1410-2024 |
| electricity_attribution | Four electricity rows | MJ=measured kWh*3.6. Reconcile nonoverlapping meter topology, baseline/reserved versus actual variable load with physically complete drivers, including idle/off/failed intervals. Tested configuration-specific power*time is explicitly estimated/scenario, not generic programme-minute/GB factor. No extra PUE on facility totals or duplicate charging/PoE/grid losses already inside supplier/end-use scope. Route energy to actual creation or historical source stage once, then final attribution/D once. | cp_energy; meter/state records; complete shares; D | MJ per reference flow | itu-l1410-2024 |
| asset_attribution | Physical hardware/capital/EOL | Split actual stock into disjoint change slices j. overlap_h=max(0,min(actual held exit,F_end)-max(actual held entry,F_start)); use evidenced continued holding, include idle/off/repair. Native manufacture equivalent=sum_j q_stock,j*overlap_h/L_h with finite positive total calendar L_h compatible age. Then still-unapplied actual all-use sharing once. Whole initial freight/install task native units follow linked asset factor once, not second device count. Repair is direct actual-period work. Modelled EOL uses same factor and measured kg/Item(s), or m*actual kg/m for an actual linear asset; native kg stays same basis. Actual dated disposal/storage/transport/treatment is an exclusive alternative for same asset/stage. Full supplier/assembly stages remove covered work; no invented weights/life. Historical assets use true source-production F, not target dispatch dates. Divide final native resources by D once. | cp_assets; stock/dates/F/L_h; actual mass; all-use/stage map; D | Native hardware and stage equivalents | itu-l1410-2024 |
| native_supplier_activity | Storage/network/studio/remote services | GB=actual bytes/10^9 at a declared layer/interface/direction; distinguish GiB and repeated representations. Storage GB*h=integral stored_bytes/10^9 over actual elapsed hours, with replicas/backup/source/master/retention class explicit. Reservation/service h is actual configured wallclock scope including idle/outages, not media-duration or public airtime. Same transfer sender/receiver telemetry is not two legs; distinct source/production/acceptance legs retained. Whole all-inclusive versus baseline/variable supplier stages mutually exclusive with owned devices/energy/content. Unmatched native or lifecycle scope remains gap; route actual activity to calendar/project then D once. | cp_supplier; actual bytes/time/reservations; stage matrix; D | Matched native service quantities | itu-l1410-2024 |
| materials_balance | Paper/toner/video tape/meal/waste | Native material used=opening+external receipts+unused transfers in-closing-returns-unused transfers out with documented spoilage/reuse/storage and matching waste. Paper kg=sheets*actual area_m2*grammage_g_m2/1000 or measured kg/sheet; duplex image pages not two sheets. Video tape uses exact type/length/roll mass, no universal roll weight or photographic-film factor. Whole supplied meal/service covers only documented ingredients/material/water/waste; contained moisture carried in materials/products/food/waste is recorded separately in water transfer balance. Actual-period material disposal and modelled future lifecycle EOL are alternatives for same material/stage, not added or misdated. Extra actual inputs/chemicals/packaging/wastes require separate atomic cards/gaps. Final native quantities attributed/divided once.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | cp_materials; stocks/native mass/area/roll/menu/waste; moisture; stages; D | Native material and waste quantities | itu-l1410-2024 |
| utility_balances | Fuel/refrigerant/water and releases | Diesel actual burn follows stock balance; fossil CO2 is calibrated load-specific species mass rate*actual matching h, including tests/startups, not purchases or CO2e as physical mass. R134a installed equipment+store release E=B0+external_bulk_in+prechaged_equipment_in-B1-exported_usable_product-exported_recovered_waste-charged_equipment_out-other_evidenced_out; internal charge/recovery transfers cancel. Equipment-contained factory charge is stock inflow but not another bulk-production input when included in equipment LCI; equipment exit charge and drained bulk exports cannot overlap. Water is a common pure-water kg balance: opening_water+all_external_water_in=closing_water+water_vapour_to_air+liquid_drift_to_air+water_in_wastewater_to_treatment+actual_direct_water_discharge+all_other_water_out. Include each material/food/product/waste moisture and storage transfer explicitly. Each stream water mass=m_stream*f_water or volume*rho_stream*f_water, finite positive rho and fractions[0,1]; pure-water kg remains same basis. Wastewater native m3 remains a waste output with its own mass bridge; treatment is not a direct receiving-water release. Only actually evidenced vapour to air is evaporation; unknown residual never assigned to vapour. Negative/unclosed balance/unknown mass/compartment requires review/gap, never zero/freshwater. Every actual species/compartment separate atomic row, regardless compliance. Final resource allocation/D once. | cp_utilities; actual stocks/charge/streams/species/destinations; moisture; D | Separate native utility/waste/emission quantities | itu-l1410-2024 |
| travel_activity | Travel/accommodation/courier | Passenger-km=actual relevant travelers*distance with route/class and supported shared-trip fractions. Native per-passenger LCI already has its stated occupancy: do not divide again. Own vehicle-km model needs real occupancy and full fuel/vehicle scope, exclusive with complete transport supplier. Hotel native Item(s)=one actual guest-night, no assumed stay/room sharing. Direct source/master shipment tkm=actual cargo kg/1000*route km and supported return shares; initial equipment freight/install uses asset stage factor instead. Retain unsuccessful trips and avoid covered catering/crew/vehicle overlaps, then actual production/calendar attribution and D once. | cp_travel; cp_resources; actual routes/native occupancy/stages; D | Native travel/guest-night/transport quantities | itu-l1410-2024 |
| normalize_day | All non-reference inventory rows | A_x=X_attributable,target_or_frame/D exactly once after source/device/stage and complete calendar/shared-assembly attribution. Expanded formulas describe this same result, never repeat factors/division. Fixed channel_day remains1 Item(s). Every quantity/date/duration/power/mass/share finite, quantities/shares nonnegative; all used denominators D,L_h,driver sums,conversion ratios and density positive finite, fractions[0,1] and complete fate/component shares sum1. Empty held-window intersection may be zero. Invalid/unknown denominator, incompatible units/time, unresolved relevant pool or negative residual fails/manual review and gives qualified totals only. Channel-day count/quality strata, source reuse and annual throughput cannot be silently equated. | all collection protocols; complete attributed native X; D | Native amount per1 Item(s) selected channel-day/frame | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_day | Complete channel-day category/gate | Whole UN daily channel-assembly scope, actual calendar/DST/off-air windows and programme/ad/repeat/continuity/live edition/quality/all-recipient acceptance/support. Real file/live/mixed routes complete. Schedule/rights/receipt/reserved future slot not completion; copies/endpoints not extra outputs. Historical BBC file QC is not current universal/live specification. | cp_day; day_acceptance; actual schedule/manifest/feed/file/all-recipient quality/support |
| dq_frames | Real cohort/period and calendar closure | Complete C requires real terminal outcomes for every member and actual mandatory support fulfilled/closed, with matched all-period and pre/between-project resources. Annual throughput only same-W resources/completions with carry/WIP. Supplier LCI/predictions are not fulfilment proof; material unresolved pool blocks complete lifecycle. | cp_day; cp_calendar; actual terminal/support/resource ledger |
| dq_sources | Historical source and new assembly distinction | Historical raw production Y_c in actual W_src,c before finite conserved source-share; private/free/legacy not zero. No target assembly-work dilution by future airings/viewers. Whole covered providers and actual co-assembly sharing once; source/resource gaps visible. | cp_sources; cp_creation; assembly/source/beneficiary stages |
| dq_physical | Measured resources and native stages | Actual power/asset held/life/kg, studio/remote supplier lifecycle, native travel/occupancy/guest-night/meal, paper/video-tape/material mass and capital versus repair/EOL alternatives must be evidenced. No universal factors or invented UUID. Count/Energy support does not prove product identity/science. | all collection protocols; actual supplier/physical records |
| dq_releases | Actual releases and common water mass | All evidenced releases regardless compliance retain quantity/species/receiving compartment or unresolved gap. Wastewater leaves as waste output; material moisture is not air evaporation. Full equipment/store/precharge refrigerant and per-stream water-component mass balances close without default residual/zero/freshwater. | cp_utilities; cp_materials; actual stock/stream/destination balance |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| validation_day | Complete channel-day actual gate | Require true local/UTC operational day/DST/off-air windows, complete programme/ad/repeat/continuity/live manifest and actual all-promised-recipient quality/acceptance/mandatory support. Fixed1 Item(s), unlike edition/day duration/quality not automatically comparable. Schedule/rights/byte receipt/future slot/copy cannot substitute complete assembly; file example proves neither live nor current universal conformity. | unsd-cpc30-tv-channel; bbc-file-quality-2020; rfc9111-2022 |
| validation_frames | C/P_C; W; calendar pools | Full C every member terminal and mandatory support actually closed; cutoff/unknown/admin close/LCI/forecast not closure. Annual W throughput separately qualified and bridges carry/WIP/support; relevant unresolved calendar/source pools block full lifecycle even D>0. Modelled device EOL independent. | itu-l1410-2024 |
| validation_once | Conserved finite once-only quantities | All native quantities finite/nonnegative, all used denominators/lifetimes/densities/conversion drivers positive finite, fractions[0,1] with closed complete partitions. Real stock-date intersections, source-history versus new production, supplier/assembly substitutions and one final normalization must reconcile. No future airings/viewers to dilute target assembly work or automatic avoided-production/broadcast/substitution credit; separate evidenced scenario required. | itu-l1410-2024 |
| validation_release | Actual species/waste/water | Do not filter actual releases by compliance or misplace treatment wastewater as product input. Full charge and common water-component balances include actual material/storage transfers; unknown residual is not evaporation. Actual receiving compartments required; unknown mass/compartment unresolved, not zero/freshwater. Extra actual material/chemical/asset/species exchanges require their own specific cards/gaps. | itu-l1410-2024 |
| verify_stock_transfers | materials_balance | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | itu-l1410-2024 |



## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Specified complete television channel-day assembly, real closed cohort or explicitly qualified annual throughput |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched channel/edition/true day-window/manifest/quality/route/all recipients and actual source/calendar/lifecycle/support coverage |
| excluded_use | Unqualified per programme/media h/download/right/viewer or fixed24h; inferred public airing/viewing; full lifecycle from period throughput alone; unresolved sources treated zero |
| required_metadata | channel/editorial regional-language edition; exact operational-day local start/end, IANA timezone/UTC offsets and UTC instants including DST and scheduled off-air windows; final schedule revision and full programme/ad/repeat/continuity/live manifest; actual picture/frame-rate/aspect/audio/sync/caption/metadata/rights quality stratum; file/live/mixed route and every promised recipient/interface/acceptance/support gate; true source production W_src,c/Y_c and finite reuse; C/P_C/D or annual W/D with opening/closing carry, failures/WIP/support; full calendar S/native resource pools and day-other-unresolved shares; actual supplier native units/stages/fulfilment; real stock/held dates/life/mass/all-use/capital/repair/EOL; actual releases/species/compartments and water-component transfers; explicit limits/uncertainty |
| required_quality_disclosure | Measured/scenario and identity/source/calendar/supplier/physical-fate gaps; cohort/period/carry/WIP/support incompleteness; quality/day-length/route comparability limits |
| update_trigger | Channel-day edition/manifest/calendar/quality/rights/endpoints/support, source reuse, supplier/equipment stages/resources/actual release changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-tv-channel | official_guidance | UNSD CPC3.0 Explanatory Notes,30June2025,PDF444,84622 and84612/84631 context; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole daily channel-assembly category for distribution by others and neighbouring original/broadcast boundary; no default day length or energy/quality factor |
| bbc-file-quality-2020 | official_guidance | BBC File v5.1.0-2020,Technical Specification for Delivery of Television Programmes as AS-11 Files,PDF22,3.3–3.5; https://downloads.bbc.co.uk/scotland/commissioning/TechnicalDeliveryStandardsBBCFile.pdf | Historical conditional AS-11 file AQC/eyeball/compliance-before-acceptance example only; not current universal thresholds, all-category/live interfaces or actual fulfilment proof |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Conditional ICT supporting-goods/service lifecycle, shared native resources/annual-scenario context. Detailed calendar/DST/cohort/source/material-water/physical equations are foreground author methods, not whole-standard conformity or universal channel-day factors |
| rfc9111-2022 | standard | RFC9111,June2022,3.3–3.4 and4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional HTTP-file partial-response combination/cache-validation distinctions only; not live timing, programme completeness/all-recipient acceptance or energy factors |
