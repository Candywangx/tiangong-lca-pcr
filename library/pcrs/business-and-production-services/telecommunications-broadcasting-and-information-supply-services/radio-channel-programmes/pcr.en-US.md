---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.radio-channel-programmes
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Radio channel programmes

## 1. Scope and Applicability

This PCR covers the complete daily assembly of a radio station’s programmes and broadcasts supplied for distribution by others. It spans recorded, live and mixed programming, every actual genre/language, advertising/promotion/jingles/continuity, updates, repeats and specified handoff routes. It is neither one original programme nor a receiver, abstract scheduling advice, listener download/stream or the downstream broadcasting/distribution service. A combined operator must identify its actual editorial assembly and distributor handoff functions, not use an EBU technical diagram as CPC classification.

The reference is one specified complete actual station/service/day/variant with agreed audio/assets or resolvable references, actual live interfaces/contributions, timing/technical/rights metadata/cues, recipient acceptance and mandatory support. Day boundaries/time zone/DST/UTC offsets and actual service windows qualify it; do not default to24h, midnight or interchange unlike durations/variants/qualities. A playlist, transport status, future booked feed or one short programme does not prove full daily supply, actual broadcast or human listening.

Include actual original-content and reusable software/preparation production history, studio/field resources, programme ingest/scheduling/live continuity/playout/handoff and required support, all no-job holding/reservation/idle pools and attributable equipment/facility/material/transport/repair/end-of-life stages. Original creation and reuse differ; free/existing/repeated material is not zero and historical equipment windows are not current handoff windows. A full actually closed finite cohort and same-year resource/completion throughput are explicitly different, non-additive accounting frames, with zero/unknown denominators reported as totals only.

UN supplies the product boundary. EBU Tech3401(2023) provides conditional radio programme/segment/component and audio-workflow/metadata context, not a universal loudness target, mandatory architecture or classification decision. EBU Tech3367(2014) is a dated production resource/measurement overview that excludes broadcasting/distribution; no historic climate figures, case savings or universal factors are adopted. ITU-T L.1410(2024) supports ICT lifecycle/annual-scenario/allocation context only. The detailed day, closure, content-reuse and physical resource equations here are declared foreground author methods requiring actual evidence, not source-prescribed radio impact coefficients or source conformity.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.radio-channel-programmes |
| classification_refs | CPC3.0:84621 |
| covered_products | Complete daily recorded, live and mixed radio station programme/broadcast assemblies supplied for distribution by others, with actual variants and handoff obligations |
| excluded_products | Individual original works, abstract scheduling consultancy, receiver manufacture, listener downloads/streams and downstream transmission/subscriber distribution/listening except separately identified contracted handoff support or declared extension |
| representative_product | Complete qualified daily radio-channel programme assembly at the actual distributor handoff |
| production_route | Original/preparation production and reuse; receipt/checking; scheduling/continuity/advert handling; actual live contributions; playout/interface/metadata/acceptance/support; resource lifecycle |
| market_state | Actually complete agreed station/service/day/variant with traced inputs, timing, quality, rights and recipient obligations, not presumed broadcast/listening |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide another distributor with a station’s complete specified daily programme and broadcast assembly |
| How much | 1 Item(s) |
| How well | profile_daily_assembly and actual recorded/live/mixed route; specified station/service/day/language/territory/ad variant, complete audio/assets or accepted resolvable references and live feeds, schedule/versions/cues/technical quality/rights and actual recipient gate with all mandatory support. Do not interchange shorter days, different versions/quality or inferred listeners |
| How long or cycle | One actual broadcast day with declared local day-boundary/time zone/UTC offsets/folds and actual elapsed/service intervals, not assumed24h. Full cohort C uses matched full P_C through real required support closure; annual throughput uses same actual UTC W resources and actual qualified completions/carry. Historical creation is retained in its own W_prod,c, not shifted into W |
| reference_flow_link | reference_provision |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete daily radio-channel programme assembly |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | station/editorial service; actual broadcast date/day-boundary/time zone/UTC offsets/fold and H_day/H_service; required slot/programme/segment/component manifest/in-out points; recorded/live/mixed route; language/territory/ad variant and substantive version lineage; intentional off-air/affiliate insertion responsibility and substitutions/repeats; source content/version/rights and technical format/codec/sample rate/channels/loudness policy/cues; exact supplier/recipient interfaces and all recipient obligations; actual full-day quality/acceptance/mandatory support closure; full actual C/P_C or annual W/D/carry/WIP; historical W_prod,c/raw Y_c/finite reuse; all no-job physical calendar pools/other/U; supplier overlap, unique equipment/facility stock/held-life/mass/area/EOL/transport/repair; energy/material/fluids and actual releases; downstream scope |


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference_provision | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One complete actual station/service/day/variant under profile_daily_assembly, with exact technical/rights/recipient obligations and frame. A programme, file, audience member or retransmission is not another day. Final product UUID unverified. |
| day_time | Actual day/cohort/calendar time | Time | h; s | Actual local broadcast-day bounds mapped to monotonic UTC with evidenced offset/DST/fold. Separate H_day from union of required service windows H_service, not default24h or audience-hours. Used reference-year/life bridges positive finite, no assumed8760/fixed month. |
| electricity | Electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Actual AC kWh*3.6=MJ once. Official use-point flow does not establish voltage/geography/mix. Complete supplier/facility totals substitute included power/cooling/PoE/charging, no extra PUE on totals. |
| storage_transfer | Storage and digital transfer | Digital information or capacity-time | GB; GB*h | 1GB=10^9 bytes on the declared matching layer/logical-physical-copy basis. Real elapsed retention and real interface/direction crossings counted once; retain real retries/standby. Different units are not added or converted to audio time/power by default. |
| mass_bridge | Assets/materials/fluids/releases | Mass | kg | Measure matching kg/unit or actual density/composition/area-grammage bridges once. No fixed device/building weight or all-water evaporation. Actual receiving compartment required; unknown not zero/freshwater. |
| facility_area | Building and cleaning activities | Area | m2 | Actual construction gross area/geometry and all-function held/life share differs from summed actual cleaned-area events. Match supplier frequency/stages and evidenced material mass/area, no defaultkg/m2. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Specified station service/day/variant and true source-content/preparation provenance and quality/rights history, actual assembly/handoff obligations |
| starting_condition_role | Source originals/software/preparation are upstream foreground inputs even when existing/free/internally supplied; complete production resources and finite supported reuse retained |
| product_classification_scope | Whole daily radio programme assemblies for distribution by others; distinguish original-work, broadcasting and listener functions at actual interfaces |
| recursive_input_rule | A reused earlier assembly contributes its evidenced upstream resource share plus actual incremental work, not recursive recreation of its whole originals for every version. Match native stage scope and conserved reuse once |
| upstream_dataset_requirement | Actual content/software/history/field/studio/facility/ICT/energy/material/transport/repair/EOL and native supplier coverage, all no-job pools, actual daily timeline/rights/quality/recipient/support outcomes |
| disclosure | Whole-day timing/variants and actual coverage; full cohort versus annual intensity; content creation/reuse/carry/U; supplier resource versus real fulfilment; model finite resource life/EOL versus actual disposal; downstream distribution/listening and all unverified identities/gaps |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_category | Whole daily channel assembly | Cover assemblies of radio programmes and broadcasts as a station’s complete daily line-up for distribution by others, across formats, genres and recorded/live/mixed routes. Not one original, abstract schedule consultancy, physical receiver, listener stream/download or downstream broadcasting/distribution service. Actual function/interface controls combined operations; EBU audio-workflow stages do not redefine CPC. | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| sb_profile_daily | profile_daily_assembly | One Item(s) is the complete specified station/editorial service, actual broadcast day, language/territory/ad variant and technical/rights handoff specification, with all committed components and recipient obligations actually fulfilled. A short episode, licence, file, transmission, retry or audience member is not one day. Unlike actual durations, schedules, variants and quality are not silently equivalent. | `unsd-cpc3-2025` |
| sb_route_recorded | route_recorded | Recorded route needs complete ordered assets or mutually accepted resolvable references, exact versions/in-out points/timing, metadata/cues and rights at the agreed recipient boundary. References count only when actual specified assets and access obligations are fulfilled, not merely listed or presumed available. | `ebu-tech3401-2023`; `unsd-cpc3-2025` |
| sb_route_live | route_live | Live route includes actual all committed live contributions, continuity and interface performance through the real day plus mandatory support closure. A schedule or booked future feed is not completed live delivery; failures/late/cancelled inputs remain resource work and require actual outcomes. | `ebu-tech3401-2023`; `unsd-cpc3-2025` |
| sb_route_mixed | route_mixed | Mixed route applies the same complete daily gate to recorded, live, ad/promo/jingle/continuity elements and late substitutions. Planned affiliate insertion/off-air windows have an explicit upstream deliverable/cue/duration/responsibility boundary; no missing promised content is relabeled as a permitted gap. | `ebu-tech3401-2023`; `unsd-cpc3-2025` |
| sb_day | Actual broadcast-day timeline | Record local service-date/day-boundary rules, IANA zone or evidenced jurisdiction convention, actual UTC offsets/folds and monotonic UTC bounds. A broadcast day may start away from midnight, cross calendar dates or change with DST. H_day is actual elapsed boundary time, H_service union of committed on-air/handoff windows; neither defaults24h or equals audience hours. Ambiguous/unmapped time or unexplained gaps/overlaps remain unresolved. | `unsd-cpc3-2025` |
| sb_complete | Complete daily handoff | Verify the entire declared day/variant and all required assets/live legs, timing, quality, cues, rights and actual recipient acceptance before counting. Reconcile planned, actual, substitution and required post-handoff support; conditional silence/off-air is intentional only when evidenced in the accepted specification. File/HTTP/transport success, playlist row counts or future supplier forecasts alone prove no complete daily programme or human listening. | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| sb_variants | Versions and recipient representations | Canonicalize station/service/day/territory/language/ad variant, committed handoff specification and version lineage. Retry, mirrored copy, standby feed, metadata alias or administrative revision of the same product is not another day. A separately promised substantively distinct variant can be a qualified separate assembly with conserved shared resources; multiple recipients do not automatically multiply the same product. All recipient obligations within the declared product must close. | `unsd-cpc3-2025` |
| sb_frames | Actual cohort versus annual throughput | Select full actual finite cohort C and matched full P_C only after every actual member has a real terminal outcome and required functional support is closed; cutoff/unknown is neither failure nor completion. D=N_complete,C. Annual throughput uses actual UTC W, W-only allocated activity and annual content/capital contributions, D=N_complete(W), with carry/WIP/support accounts; it is a period intensity, not full multiyear job lifecycle. Keep annual scenarios for either; zero/unknown D gives totals only. | `itu-l1410-2024` |
| sb_history | Historical originals and preparation | Own or supplied audio/music/news/ad/continuity originals, catalogue/software and reusable programme preparation retain actual creation/update W_prod,c and raw Y_c including unused/rejected takes, research/travel/material/power and historical equipment/facility service/capital/EOL. Existing/free/repeated work is not zero. Finite supported reuse across actual programmes/days/variants/other functions with carry/residual conservation follows, not one whole original recreated per repeat or current W substituted for historical equipment. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| sb_calendar | No-job physical calendar pools | Include pre-job/between-job content holding/storage/cache/backups, studio/newsroom/playout/monitoring/reserved links, standby/idle/support and failed work. Partition unique disjoint native calendar pools to cohorts/profiles, other functions and unresolved shares; all attributable baseline enters unit numerators, not just a separate annual appendix or active audio seconds. Material unexplained residual/time blocks complete coverage. | `itu-l1410-2024` |
| sb_supplier_truth | Exact supplier stages and real fulfilment | Complete original/studio/software/storage/playout/network/equipment/facility suppliers substitute only their exact included stages once. LCI resource estimates do not establish actual full day, rights/quality, terminal outcomes or mandatory support and cannot turn projected future support into completed fact. Modeled finite asset/building life/EOL is separate resource accounting, not proof of future programme fulfilment. | `itu-l1410-2024`; `ebu-tech3401-2023` |
| sb_downstream | Downstream distribution and listening | Main category boundary is actual complete assembly handoff to another distributor, including promised recipient checking/required support. Split combined transmitter/modulation/distributor adaptation/subscriber delivery and listener playback/devices into explicit downstream modules. Do not infer broadcast coverage, audience, human attention or listener-hours from schedule/transport; discretionary later listening is not mandatory supply support. | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| sb_releases | Actual physical releases | Include actual authorized, unauthorized and accidental physical releases independently of compliance status. Unknown species/quantity/receiving compartment stays unresolved, not zero/default freshwater. Collected wastewater is an output sent to treatment; liquid drift, vapour and water carried in materials/products are separate actual transfers, never all unexplained water residual called evaporation. | `ebu-tech3367-2014`; `itu-l1410-2024` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content_creation | Original audio and reusable preparation | required | Own or supplied actual source-content/software/preparation resources with historical windows; specific field/studio routes conditional | Selected daily-assembly module | 1 Item(s) |
| programme_ingest | Programme ingest and quality checking | required | Actual assets/live references, versions, rights, technical checks and retained content; supplied stages substitute once | Selected daily-assembly module | 1 Item(s) |
| lineup_assembly | Daily scheduling and continuity assembly | required | Whole actual day/variant, programme segments, ads, cues, updates and rejected work | Selected daily-assembly module | 1 Item(s) |
| live_continuity | Actual live contributions and continuity | conditional | Only actual live speech/music/phone-in/mixing/interface work, failures and standby | Selected daily-assembly module | 1 Item(s) |
| playout_handoff | Playout, acceptance and distributor handoff | required | All promised day assets/live feeds/metadata and required recipient checks/support at declared interface; routes conditional | Selected daily-assembly module | 1 Item(s) |
| asset_support | Equipment and studio-facility lifecycle support | conditional | Actual capital logistics, repair, buildings, cooling/power and cleaning outside complete suppliers | Selected daily-assembly module | 1 Item(s) |
| site_utilities | Conditional site utilities and direct releases | conditional | Actual backup/cooling/fluids/releases with native quantities and receiving compartments regardless of permission | Selected daily-assembly module | 1 Item(s) |
| channel_provision | Complete daily radio-channel assembly | required | One complete qualified actual station/service/day/variant and its explicit cohort or annual accounting frame | Selected daily-assembly module | 1 Item(s) |


### Process: Original audio and reusable preparation (`content_creation`)

#### Inputs

##### Product flows

###### Audio-content creation electricity (`creation_electricity`)

Actual source reporting, performance, recording, editing, mixing, jingles/continuity, ads and revisions including unused takes and failed work in true W_prod,c. Build raw Y_c before finite reuse; complete supplied original stages substitute once.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_creation_electricity)
  - Upper: max(H_creation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied radio-programme original (`radio_original`)

Actual identified content/version/portion and its upstream recording/reporting/editing lifecycle, including private commissioned originals. An original is not the whole daily assembly; free/existing or repeated content is not zero burden.

- Selected flow: Radio-programme original
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Supplied musical sound-recording original (`sound_recording`)

Actual identified recording/master/version and production resource contribution under finite conserved reuse. Rights payments do not measure physical creation; embedded recordings are not purchased again as separate full stages.

- Selected flow: Musical sound-recording original
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Supplied radio-advertisement original (`advert_original`)

Actual advertisement/promo version and production inventory outside complete programme suppliers, including required updates and unsuccessful work. A short-form input does not become one daily product; affiliate-provided slots have an explicit responsibility boundary.

- Selected flow: Radio-advertisement original
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Subcontracted audio reporting (`reporting_service`)

Actual commissioned news/interview/investigation task hours and all included field travel/equipment/support. Keep unused/rejected material; a news feed or supplied programme replaces its included own work only once.

- Selected flow: Audio news-gathering and reporting service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Conditional live musical performance input (`performance_service`)

Actual specified performer/event hours and stage/resource coverage when a real contribution is produced; exact recorded/performance licensing and repeat scope. It is not a default for every station/day.

- Selected flow: Musical performance service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Conditional production accommodation (`crew_hotel`)

Actual production-related occupied room-hours and matching room/night supplier convention with evidenced actual duration conversion; not all24h per night or one room per worker by assumption. Remove included utilities/buildings/cleaning once.

- Selected flow: Hotel room accommodation service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Conditional production catering (`crew_catering`)

Actual specified meal composition/portion and supplied serving units with ingredients, preparation, packaging, delivery and waste stages identified. No assumed meal/person/day; own kitchen needs its actual separate inputs or explicit gaps.

- Selected flow: Catering meal service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_crew_catering)
  - Upper: max(H_crew_catering)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for crew_catering
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Source-recording microphone manufacture share (`source_microphone`)

Actual separate source-production stock in true historical windows, including unsuccessful recordings and all other projects. Integrated devices and complete production suppliers substitute covered components. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Studio microphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Field audio recorder manufacture share (`source_recorder`)

Actual separate source-production stock in true historical windows, including unsuccessful recordings and all other projects. Integrated devices and complete production suppliers substitute covered components. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Digital audio recorder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Audio-production laptop manufacture share (`source_laptop`)

Actual separate source-production stock in true historical windows, including unsuccessful recordings and all other projects. Integrated devices and complete production suppliers substitute covered components. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Laptop computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Production headphones manufacture share (`source_headphones`)

Actual separate source-production stock in true historical windows, including unsuccessful recordings and all other projects. Integrated devices and complete production suppliers substitute covered components. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Over-ear audio headphones
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Reporting smartphone manufacture share (`source_phone`)

Actual separate source-production stock in true historical windows, including unsuccessful recordings and all other projects. Integrated devices and complete production suppliers substitute covered components. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Smartphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Production rail travel (`crew_rail`)

Actual related passenger-km, route/class/geography and actual occupancy/shared-trip shares, including unsuccessful travel. Complete fuel/vehicle/infrastructure supply substitutes covered owned trip stages; no default journey or aviation multiplier.

- Selected flow: Passenger rail transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_crew_rail)
  - Upper: max(H_crew_rail)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for crew_rail
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production air travel (`crew_air`)

Actual related passenger-km, route/class/geography and actual occupancy/shared-trip shares, including unsuccessful travel. Complete fuel/vehicle/infrastructure supply substitutes covered owned trip stages; no default journey or aviation multiplier.

- Selected flow: Economy-class passenger air transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_crew_air)
  - Upper: max(H_crew_air)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for crew_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production car travel (`crew_car`)

Actual related passenger-km, route/class/geography and actual occupancy/shared-trip shares, including unsuccessful travel. Complete fuel/vehicle/infrastructure supply substitutes covered owned trip stages; no default journey or aviation multiplier.

- Selected flow: Passenger car transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_crew_car)
  - Upper: max(H_crew_car)
  - Unit: passenger*km
  - Basis: Per reference flow, independently screened by qa_matched_records for crew_car
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Source-recording microphone retirement share (`source_microphone_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Studio microphone
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_source_microphone_waste)
  - Upper: max(H_source_microphone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for source_microphone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Field audio recorder retirement share (`source_recorder_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Digital audio recorder
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_source_recorder_waste)
  - Upper: max(H_source_recorder_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for source_recorder_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Audio-production laptop retirement share (`source_laptop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_source_laptop_waste)
  - Upper: max(H_source_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for source_laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production headphones retirement share (`source_headphones_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Over-ear audio headphones
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_source_headphones_waste)
  - Upper: max(H_source_headphones_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for source_headphones_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Reporting smartphone retirement share (`source_phone_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Smartphone
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_source_phone_waste)
  - Upper: max(H_source_phone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for source_phone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Programme ingest and quality checking (`programme_ingest`)

#### Inputs

##### Product flows

###### Programme ingest and checking electricity (`ingest_electricity`)

Actual receipt, transfer, decoding, version/rights checks and technical quality assessment, including duplicates, rejected assets, retry and no-job readiness outside complete supplies.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ingest_electricity)
  - Upper: max(H_ingest_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for ingest_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased programme-content storage (`content_storage`)

Actual originals/drafts/variants/metadata/backups/obsolete material retained before and between day jobs; match logical/physical copies, class and elapsed GB*h, not one storage unit per play.

- Selected flow: Managed audio-content object storage service
- Flow property / unit: Capacity-time / GB*h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Purchased ingest transport (`ingest_network`)

Actual capacity/route/geography, supplied hours and included interfaces, upload/retry/idle. Bytes characterize workload, never directly energy or accepted programme/day count; remove network overlap with complete content/storage suppliers.

- Selected flow: Qualified Internet transport service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ingest_network)
  - Upper: max(H_ingest_network)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for ingest_network
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Content-management software contribution (`content_software`)

Actual software/version development plus finite supported reuse and exact runtime stages, including free/open-source contributions where in scope; do not repeat development embedded in supplied hosted service.

- Selected flow: Audio content-management software package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_content_software)
  - Upper: max(H_content_software)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for content_software
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ingest server manufacture share (`ingest_server`)

Actual owned receipt/quality equipment outside supplied stages; all channels/jobs and offline/idle uses share one physical stock. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Audio-ingest server computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Ingest display manufacture share (`ingest_display`)

Actual owned receipt/quality equipment outside supplied stages; all channels/jobs and offline/idle uses share one physical stock. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Ingest server retirement share (`ingest_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Audio-ingest server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ingest_server_waste)
  - Upper: max(H_ingest_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ingest_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Ingest display retirement share (`ingest_display_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ingest_display_waste)
  - Upper: max(H_ingest_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ingest_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Daily scheduling and continuity assembly (`lineup_assembly`)

#### Inputs

##### Product flows

###### Scheduling and continuity assembly electricity (`assembly_electricity`)

Actual editorial scheduling, advert/cue/continuity preparation, updates and checking including abandoned/rejected day variants, pre-job and between-job standby; source creation Y_c is substituted, not added twice.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_assembly_electricity)
  - Upper: max(H_assembly_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for assembly_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Scheduling workstation manufacture share (`scheduler_workstation`)

Actual physically separate schedule/continuity equipment; no device per daily programme, and all version/other-function shares reconcile. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer workstation system unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Scheduling display manufacture share (`scheduler_display`)

Actual physically separate schedule/continuity equipment; no device per daily programme, and all version/other-function shares reconcile. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Conditional schedule printer manufacture share (`schedule_printer`)

Actual physically separate schedule/continuity equipment; no device per daily programme, and all version/other-function shares reconcile. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Laser printer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Scheduling software contribution (`scheduling_software`)

Actual scheduling/traffic/ad-insertion/rights software development and finite reuse, exact version/operation coverage; do not repeat content-management/hosted playout embedded stages.

- Selected flow: Radio scheduling software package
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scheduling_software)
  - Upper: max(H_scheduling_software)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for scheduling_software
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional paper programme schedules (`schedule_paper`)

Actual stock/mass or sheets*area_m2*grammage_g_m2/1000, or measured kg/sheet; record failed/duplex prints, spoilage and carry. Digital schedules do not imply paper.

- Selected flow: Uncoated office paper
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Conditional schedule toner (`schedule_toner`)

Actual exact formulation/stock/use outside complete printing/cartridge scope; other ink species need their own atomic identities, not this route by default.

- Selected flow: Black laser-printer toner
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Scheduling workstation retirement share (`scheduler_workstation_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer workstation system unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scheduler_workstation_waste)
  - Upper: max(H_scheduler_workstation_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for scheduler_workstation_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Scheduling display retirement share (`scheduler_display_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_scheduler_display_waste)
  - Upper: max(H_scheduler_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for scheduler_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional schedule printer retirement share (`schedule_printer_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Laser printer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_schedule_printer_waste)
  - Upper: max(H_schedule_printer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for schedule_printer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional waste schedule paper (`waste_paper`)

Actual-period disposal versus modeled future EOL of cohort-consumed paper are labeled alternatives for the same material/stage. Actual mass/treatment/transport must match, not future disposal described as current-year.

- Selected flow: Waste office paper
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_materials`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_paper)
  - Upper: max(H_waste_paper)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_paper
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Actual live contributions and continuity (`live_continuity`)

#### Inputs

##### Product flows

###### Live contribution and continuity electricity (`live_electricity`)

Actual live speech/music/phone-in, mixing/continuity and quality/support at the supplier handoff, including tests, failures, standby and rework. No presumption every day is live or that a future interface reservation proves a live programme delivered.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_live_electricity)
  - Upper: max(H_live_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for live_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live microphone manufacture share (`live_microphone`)

Only actual separate live/continuity hardware with shared recorded/live/other duties; components already integrated in one counted assembly are not added again. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Studio microphone
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Live mixing console manufacture share (`mix_console`)

Only actual separate live/continuity hardware with shared recorded/live/other duties; components already integrated in one counted assembly are not added again. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Digital audio mixing console
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Live audio interface manufacture share (`audio_interface`)

Only actual separate live/continuity hardware with shared recorded/live/other duties; components already integrated in one counted assembly are not added again. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Digital audio interface
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Live-monitor headphones manufacture share (`live_headphones`)

Only actual separate live/continuity hardware with shared recorded/live/other duties; components already integrated in one counted assembly are not added again. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Over-ear audio headphones
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Live monitor loudspeaker manufacture share (`monitor_speaker`)

Only actual separate live/continuity hardware with shared recorded/live/other duties; components already integrated in one counted assembly are not added again. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Studio monitor loudspeaker
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Supplied live programme contribution (`external_live`)

Actual defined live source/interface/duration/quality and upstream production/contribution resource stages. It replaces exact in-house live stages and does not prove full-day handoff or listener reception by itself.

- Selected flow: Live audio-programme contribution service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Live microphone retirement share (`live_microphone_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Studio microphone
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_live_microphone_waste)
  - Upper: max(H_live_microphone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for live_microphone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live mixing console retirement share (`mix_console_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Digital audio mixing console
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_mix_console_waste)
  - Upper: max(H_mix_console_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for mix_console_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live audio interface retirement share (`audio_interface_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Digital audio interface
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_audio_interface_waste)
  - Upper: max(H_audio_interface_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for audio_interface_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live-monitor headphones retirement share (`live_headphones_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Over-ear audio headphones
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_live_headphones_waste)
  - Upper: max(H_live_headphones_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for live_headphones_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Live monitor loudspeaker retirement share (`monitor_speaker_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Studio monitor loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_monitor_speaker_waste)
  - Upper: max(H_monitor_speaker_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for monitor_speaker_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Playout, acceptance and distributor handoff (`playout_handoff`)

#### Inputs

##### Product flows

###### Playout, acceptance and handoff electricity (`handoff_electricity`)

Actual scheduled file/live supplier-interface playout, required processing/metadata/cues/validation, full recipient acceptance and required support; include failed handoffs/retries/reserve. Separate actual downstream transmission/network audience/playback stages.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_handoff_electricity)
  - Upper: max(H_handoff_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for handoff_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied playout operation (`hosted_playout`)

Actual capacity/route/interface/availability/native elapsed supplier hours and all required live/file work, including no-job reservation, failures and support. Define exact metering/embedded compute/storage/power/network/equipment stages; complete suppliers replace them once.

- Selected flow: Hosted audio-playout service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hosted_playout)
  - Upper: max(H_hosted_playout)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for hosted_playout
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied contribution-link capacity (`contribution_link`)

Actual capacity/route/interface/availability/native elapsed supplier hours and all required live/file work, including no-job reservation, failures and support. Define exact metering/embedded compute/storage/power/network/equipment stages; complete suppliers replace them once.

- Selected flow: Qualified audio contribution-link service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_contribution_link)
  - Upper: max(H_contribution_link)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for contribution_link
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Supplied handoff transport (`handoff_network`)

Actual capacity/route/interface/availability/native elapsed supplier hours and all required live/file work, including no-job reservation, failures and support. Define exact metering/embedded compute/storage/power/network/equipment stages; complete suppliers replace them once.

- Selected flow: Qualified Internet transport service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_handoff_network)
  - Upper: max(H_handoff_network)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for handoff_network
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Playout server manufacture share (`playout_server`)

Only actual physically separate supplier/recipient handoff-support equipment within declared boundary, outside complete supplier/equipment scope; no duplicate encoder/receiver for embedded software. Listener devices are downstream. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Audio-playout server computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Handoff router manufacture share (`handoff_router`)

Only actual physically separate supplier/recipient handoff-support equipment within declared boundary, outside complete supplier/equipment scope; no duplicate encoder/receiver for embedded software. Listener devices are downstream. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Internet-protocol router
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Conditional handoff encoder manufacture share (`audio_encoder`)

Only actual physically separate supplier/recipient handoff-support equipment within declared boundary, outside complete supplier/equipment scope; no duplicate encoder/receiver for embedded software. Listener devices are downstream. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Audio contribution encoder
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Acceptance workstation manufacture share (`acceptance_workstation`)

Only actual physically separate supplier/recipient handoff-support equipment within declared boundary, outside complete supplier/equipment scope; no duplicate encoder/receiver for embedded software. Listener devices are downstream. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer workstation system unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

###### Programme storage server manufacture share (`storage_server`)

Only actual physically separate supplier/recipient handoff-support equipment within declared boundary, outside complete supplier/equipment scope; no duplicate encoder/receiver for embedded software. Listener devices are downstream. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Storage server computer
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Playout server retirement share (`playout_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Audio-playout server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_playout_server_waste)
  - Upper: max(H_playout_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for playout_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Handoff router retirement share (`handoff_router_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Internet-protocol router
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_handoff_router_waste)
  - Upper: max(H_handoff_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for handoff_router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional handoff encoder retirement share (`audio_encoder_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Audio contribution encoder
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_audio_encoder_waste)
  - Upper: max(H_audio_encoder_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for audio_encoder_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Acceptance workstation retirement share (`acceptance_workstation_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer workstation system unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_acceptance_workstation_waste)
  - Upper: max(H_acceptance_workstation_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for acceptance_workstation_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Programme storage server retirement share (`storage_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Storage server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3401-2023`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_storage_server_waste)
  - Upper: max(H_storage_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for storage_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Equipment and studio-facility lifecycle support (`asset_support`)

#### Inputs

##### Product flows

###### Conditional initial equipment freight (`initial_freight`)

Actual initial hardware shipment tonnes*route km outside complete suppliers, using the same correct historical/current capital share. EOL collection/treatment/transport must have supplier evidence or explicit gaps.

- Selected flow: Road freight transport service
- Flow property / unit: Transport performance / tonne*km
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Actual electronic-equipment repair (`equipment_repair`)

Actual period repair tasks and parts/travel/energy/waste scope; direct repair is not multiplied by capital lifetime share. Exact supplied stages replace covered own work.

- Selected flow: Electronic equipment repair service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_equipment_repair)
  - Upper: max(H_equipment_repair)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for equipment_repair
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional studio-building construction share (`studio_building`)

Actual building native floor-area reference, geometry/held stock/evidenced actual or modeled finite life and all-function space-time shares; not one new building/day or assumed kg/m2. Complete studio/facility construction stages substitute once.

- Selected flow: Non-residential studio-building construction service
- Flow property / unit: Area / m2
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Actual studio-facility maintenance (`facility_maintenance`)

Actual period maintenance jobs and exact included hardware/parts/chemicals/transport/waste stages; direct maintenance not annualized again as initial construction. Missing actual routes require atomic rows or explicit gaps.

- Selected flow: Building maintenance service
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_facility_maintenance)
  - Upper: max(H_facility_maintenance)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for facility_maintenance
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional supplied studio cleaning (`studio_cleaning`)

Sum actual cleaned-area events with matched supplier frequency/reference, exact water/chemical/energy/waste coverage; static floor area is not repeated by assumption. Owned cleaning water below substitutes included water/treatment once.

- Selected flow: Building cleaning service
- Flow property / unit: Area / m2
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_cleaning)
  - Upper: max(H_studio_cleaning)
  - Unit: m2
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_cleaning
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional actual cleaning water (`cleaning_water`)

Only actual separate cleaning-water supply outside complete services; native m3, each stream density/composition/water fraction and stocks, not cooling make-up or assumed all evaporation. Actual cleaners need concrete chemical inputs or gaps.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning_water)
  - Upper: max(H_cleaning_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional studio air conditioner manufacture share (`studio_air_conditioner`)

Only actual separate cooling/power equipment outside complete facility suppliers; route, capacity, stock, measured mass and finite life evidenced. Count integrated compressors/controllers/batteries only once; the separately represented lead-acid battery replaces included battery stages, not adds another battery. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Air-conditioning unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_air_conditioner)
  - Upper: max(H_studio_air_conditioner)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_air_conditioner
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional cooling tower manufacture share (`cooling_tower`)

Only actual separate cooling/power equipment outside complete facility suppliers; route, capacity, stock, measured mass and finite life evidenced. Count integrated compressors/controllers/batteries only once; the separately represented lead-acid battery replaces included battery stages, not adds another battery. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Cooling tower unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_tower)
  - Upper: max(H_cooling_tower)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_tower
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional uninterruptible power supply manufacture share (`ups_unit`)

Only actual separate cooling/power equipment outside complete facility suppliers; route, capacity, stock, measured mass and finite life evidenced. Count integrated compressors/controllers/batteries only once; the separately represented lead-acid battery replaces included battery stages, not adds another battery. Identify unique physical components, observed held slices, evidenced actual or modeled calendar useful life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Uninterruptible power-supply unit
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ups_unit)
  - Upper: max(H_ups_unit)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for ups_unit
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Conditional studio concrete EOL (`building_concrete`)

Only modeled lifecycle EOL outside complete building supplier stages, matching measured material mass/area and the same capital/time/all-function share. Actual-period demolition is a separately labeled alternative for the same building/stage, never added. Verify collection/treatment/transport and other material fates or disclose gaps.

- Selected flow: Waste concrete
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_building_concrete)
  - Upper: max(H_building_concrete)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for building_concrete
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional studio steel EOL (`building_steel`)

Only modeled lifecycle EOL outside complete building supplier stages, matching measured material mass/area and the same capital/time/all-function share. Actual-period demolition is a separately labeled alternative for the same building/stage, never added. Verify collection/treatment/transport and other material fates or disclose gaps.

- Selected flow: Waste carbon steel
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_facility`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_building_steel)
  - Upper: max(H_building_steel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for building_steel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional collected cleaning wastewater (`cleaning_wastewater`)

Actual collected wastewater leaving for treatment, as output only; native m3 with its own water fraction/density and solutes. Water carried off in wet material or product transfers is separate other-out water mass, not evaporation; direct release requires actual compartment/quantity.

- Selected flow: Collected cleaning wastewater
- Flow property / unit: Volume / m3
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cleaning_wastewater)
  - Upper: max(H_cleaning_wastewater)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cleaning_wastewater
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional studio air conditioner retirement share (`studio_air_conditioner_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Air-conditioning unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_air_conditioner_waste)
  - Upper: max(H_studio_air_conditioner_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_air_conditioner_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional cooling tower retirement share (`cooling_tower_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Cooling tower unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_tower_waste)
  - Upper: max(H_cooling_tower_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_tower_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional uninterruptible power supply retirement share (`ups_unit_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical audio-production or daily-assembly frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Uninterruptible power-supply unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_ups_unit_waste)
  - Upper: max(H_ups_unit_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for ups_unit_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional site utilities and direct releases (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Include actual fuel use for tests, outages and standby support from mass stock balance, with measured density/temperature for litre conversion. Do not add internally generated electricity as another purchased input.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

###### Cooling make-up water (`cooling_water`)

Only actual water-cooled/evaporative systems: retain native make-up m3 and its source/conditions. Reconcile every water-bearing inlet, blowdown, vapour, liquid drift, other transfer and storage on a common water-component mass basis using that stream's evidenced temperature/composition-specific density and water mass fraction. Other sources need their own atomic identity; do not add raw volumes at unlike conditions.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`

#### Outputs

##### Product flows

###### Usable R134a product returned outside (`r134a_return`)

P_out records usable product actually exported/returned, distinct from recovered waste and air loss. It closes the balance and creates no automatic avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_spent_battery)
  - Upper: max(H_spent_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for spent_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown sent to treatment (`cooling_blowdown`)

Meter actual blowdown in its native m3 with its own temperature, composition, density and water mass fraction; send to documented treatment. Use its water-component mass only for the balance, without converting the native exchange twice. Direct water discharge requires separately matched receiving-compartment/pollutant cards; collected liquid drift sent to treatment is not an air emission.

- Selected flow: Cooling-water blowdown
- Flow property / unit: Volume / m3
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### R134a loss to air (`r134a_air`)

Close the complete represented-equipment plus associated on-site storage mass balance under calc_utilities; account external product/waste/charged-equipment movements once. Purchases and internal recovery do not by themselves equal air losses.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_r134a_air)
  - Upper: max(H_r134a_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for r134a_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling-water evaporation to air (`water_evaporation`)

Record water-vapour component kg, not humid-air or mixed-exhaust total mass. A balance-derived value is permitted only when all other water-mass terms including liquid drift, transfers and storage are supported; otherwise the vapour amount remains unresolved. Inventory kg is not converted again. Do not turn an unexplained volume residual or all make-up into evaporation.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete qualified daily assembly in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `ebu-tech3367-2014`; `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_soil)
  - Upper: max(H_water_soil)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_soil
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Complete daily radio-channel assembly (`channel_provision`)

#### Outputs

##### Product flows

###### Complete qualified daily radio-channel assembly (`reference_provision`)

Exactly1 Item(s) of a specified complete station service/day/variant handed to another distributor with all agreed assets/live contributions, timing, technical metadata/cues and required support actually fulfilled. Not one programme, transmitter-day, audience member, retry/copy or an unfulfilled future live reservation.

- Selected flow: Complete daily radio-channel programme assembly
- Flow property / unit: Number of items `01846770-4cfe-4a25-8ad9-919d8d378345`; unit group Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_reference`
- Sources: `unsd-cpc3-2025`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_physical | Shared native physical resources | Avoid allocation through separate measured operations/supplied stage boundaries where possible; otherwise use evidenced physical relationships and complete measured baseline/reservation and variable-work drivers. Explain alternatives/sensitivity when physical basis is infeasible. All fractions finite[0,1], all used denominators positive finite and all channels/projects/offline roles/other/U reconcile. Bytes/audio seconds/advert price/audience are not universal energy or resource proxies. | `itu-l1410-2024` |
| al_content | Originals, repeats and software reuse | Build complete raw Y_c in true production window, then conserve one finite original/software/preparation resource across actual beneficiaries and other/unresolved/carry shares. Contribution-weighted duration/actual production effort may be justified drivers, not default equal fees/plays. Asset share inside Y_c and Y_c reuse are different allocations, once each. No infinite life or invented future play count to erase resources; repeat occurrences retain their actual processing but do not recreate whole original. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| al_variants | Day variants and recipient copies | Allocate shared production/scheduling/holding/calendar/resources once over actual distinct day variants/functions. Logical programme/segment/component nesting and duplicate file/recipient representations do not multiply a physical pool or day output. Variable editing/ad insertion/handoff work remains real even for zero extra day output; annual and full-cohort views of the same inventory are alternatives, not additive. | `ebu-tech3401-2023`; `itu-l1410-2024` |
| al_assets | Equipment and facilities | Unique actual physical stock, all functions and observed-held/calendar-year slices govern equipment/facility service/manufacture and matching EOL/initial freight. Include idle/off/protection; life is finite evidenced actual or explicitly modeled calendar life, not powered time or past age. Actual repairs/direct shipments not multiplied by capital fraction. Complete supplier lifecycle substitutes and actual-period disposal/model EOL alternatives prevent double counts. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reference | channel_provision | Complete daily product | Qualified function identity | station/service; date/day-boundary/zone/UTC offset/fold; language/territory/ad variant; schedule/version/lineage; recorded/live mix; recipient obligations; technical/rights/cues/gates; frame/C/P_C/W/D | Declare one homogeneous actual day/variant/handoff function before counting; unlike durations/specifications not equivalent, final product UUID unverified. | Item(s); h | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_schedule | lineup_assembly; live_continuity; playout_handoff | Actual daily timeline | Plan/as-delivered reconciliation | local day and UTC interval mapping; required windows/segments/components/in-out points; actual assets/live legs/ads/cues; scheduled versus substituted/repeated/off-air/insertion; actual duration/overlap/gaps; zone rule evidence | Map the entire promised day with monotonic UTC and actual offsets; resolve DST ambiguity, distinguish intentional accepted windows from missing content. No default24h or summed nested segment duplicates. | s; h; state | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_acceptance | programme_ingest; live_continuity; playout_handoff | Full functional acceptance | Recipient and quality evidence | canonical day/variant/recipient set; complete manifest and resolvable assets; actual live feeds; format/codec/sample rate/channels/loudness policy; timing/cues; actual rights; gate outcomes/timestamps; mandatory support/version closure | Verify actual complete committed payload/interfaces/quality/rights for all required recipients. Technical status/LCI forecasts alone not fulfilment; preserve all failures, retries and unresolved obligations. | Item(s); s; state | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_cohort | channel_provision; lineup_assembly; playout_handoff | Real cohort and annual bridge | Actual outcomes and carry ledger | finite actual C members; full P_C; every real terminal outcome; mandatory support horizon/closure; actual W completions; WIP/carry-in/out/open resources; numerator scope; D | Full cohort only after every actual member terminal and required support closed; cutoff unknown not failed. Annual W resources/completions are period intensity only, no multiyear count under one-year numerator. | Item(s); h; state | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_creation | content_creation; lineup_assembly | Historical audio/preparation creation | Raw production inventory | original/music/ad/news/continuity/software/preparation c/version; W_prod,c; raw power/materials/travel/accommodation/meals; unused takes; equipment/building held/life/capital/EOL; supplied-stage scope; Y_c | Use true creation/update resources and historical asset windows before finite reuse, including unsuccessful work. Complete suppliers substitute exactly; rights cost/existing/free content never establishes zero. | native units; h; calendar dates | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_reuse | content_creation; programme_ingest; lineup_assembly | Finite content/software beneficiaries | Reuse and carry conservation | Y_c; original/segment occurrence/version; complete actual beneficiary days/variants/platforms/functions; alpha drivers; finite supported horizon; other/U/carry; previously represented stages | Reconcile all shares to1, distinguish raw asset share and content reuse, no invented future plays/infinite life; missing beneficiary/remainder stays explicit incomplete. | fractions; native units | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_calendar | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support; site_utilities | No-job calendar resources | Unique physical pool ledger | pool b/exchange x; disjoint intervals; Z_x,b; content holding/storage/caches/backups; studio/playout/links/reservation/idle/support; baseline/variable/all-function drivers; cohort/other/U shares; P_C/W | Every attributable interval enters selected-unit numerator; reconcile actual measured totals and positive finite drivers before normalization. Material U/uncovered time not discarded. | native units; h; fractions | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_energy | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support | AC supply and losses | Nonoverlapping energy metering | meter hierarchy/kWh; historical/current timestamps; B/V/load/reservation/all users; standby/cooling/lighting; calibration; facility/PUE/PoE/charging; supplier stages | kWh*3.6=MJ once; site-total power does not receive extra PUE. No shared studio/network supply counted twice; original creation power first Y_c. | kWh; MJ; h | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_assets | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support; site_utilities | Physical equipment lifecycle | Stock and held-year records | unique device/component/model; N and disjoint stock/year slices; actual held/time frame; actual/model finite calendar life L; kg/unit; all-use shares; initial shipment; direct repair; modeled EOL or actual disposal/transport/treatment | Include idle/off/protection in historical or current observation intersection. Evidence same-unit mass/life/all-function denominator, no device/day default or overlapping asset/stage EOL alternatives. | Item(s); kg; h; year; tonne*km | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_facility | asset_support | Studio buildings and services | Geometry/life/area/activity records | gross floor A_B; structure/actual material masses; held/year/life; actual studio/shared space-time drivers; construction LCI reference/stages; maintenance/cleaning area-events/frequency; EOL transport | Measured geometry/material bridge and finite actual/model calendar life; full suppliers substitute included capital/HVAC/EOL only once. Cleaning native event-area differs from static floor area. | m2; kg; h; year; activity | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_materials | lineup_assembly; asset_support | Actual consumables and waste | Stock/mass/formulation records | paper/toner species; opening/receipts/closing/returns; sheets/duplex/failed/spoilage/area/grammage/kg per sheet; actual treatment transport or modeled cohort EOL; other actual chemicals/gaps Stock boundary, lot, unused transfers in and out with quantity, date, counterparty and matching ID, return classification and manufacturing posting history. | Mass or evidenced sheets*area*grammage/1000 once; actual-period and modeled future waste are alternatives for same material/stage, not both current year. | kg; m2; g/m2; sheets | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_supplier | content_creation; programme_ingest; lineup_assembly; live_continuity; playout_handoff; asset_support | Exact supplied stages and digital work | Native reference and overlap matrix | source/studio/software/storage/playout/link/network/repair/cleaning native scope; actual bytes/retention/copies/elapsed time/capacity/SLA; geography/provider; power/asset/facility/material/EOL/transport included; stage substitutions | Match actual supplier units/stages and byte layers once, no universal GB/audio-hour energy factor. Complete LCI is resource evidence only, never real whole-day/support fulfilment or human listening. | Item(s); h; GB; GB*h; m2 | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_utilities | asset_support; site_utilities | Actual site fluids and releases | Stocks/species/receiving compartments | diesel mass/stock/density; calibrated generator CO2 load/time; R134a equipment+fresh/recovered storage B0/B1,P_in/P_out/W_out,I_asset/O_asset/precharge/internal moves; water each V/m/rho/f_water/phase/storage/material transfer; real species/quantity/compartment; permission separate | Physical inventory flows differ from independent material production. Balance each water-component stream, including collected wastewater outputs/material water not presumed vapor. Unknown species/quantity/compartment unresolved, never zero/default freshwater regardless permission. | kg; kg/h; h; m3; kg/m3; kg/kg | Event/state and calendar reconciliation | Actual historical production/development or operational intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content/software beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |


### Calculation Rules

All inputs and weights are finite; used denominators, life/support/reuse windows and conversions are positive finite, fractions in[0,1]. Unknown/zero denominators and unresolved resources never become default zero. Expanded formulas describe the same single final attribution/normalization.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | reference_provision | Declare profile_daily_assembly, complete actual station/service/day/variant/handoff obligations and accounting_frame. Full real finite C uses D=N_complete,C and full matched P_C only after every actual member terminal and required functional support closed; cutoff/unknown never becomes failed/completed. Annual throughput uses actual W=[t0,t1) UTC, H_ref elapsed and D=N_complete(W) for actual complete local handoffs in W, with W-only activity/annual lifecycle-content shares and carry/WIP/support. This is period intensity, not full multiyear cohort lifecycle. Keep annual operational scenarios either way; do not divide annual resources by multiyear counts. Fixed reference output1 Item(s) is excluded from denominator normalization. D positive finite; zero/unknown gives totals only. Unlike actual day durations/variants/quality are not equivalent1. | cp_reference; cp_cohort; cp_acceptance; C/P_C or W; D | Qualified denominator and fixed output | `unsd-cpc3-2025`; `itu-l1410-2024` |
| calc_day | Actual broadcast-day timeline | Map the declared local broadcast-day bounds and every required slot/segment/live/insertion interval to unambiguous monotonic UTC using evidenced actual zone rules/offsets/folds. H_day=(t1_UTC-t0_UTC)/3600; H_service=duration(union of committed windows in W_day)/3600, each underlying promised programme/audio leg separately checked. No fixed24h, midnight, month-length or audience-hour conversion. Nested programme/segment/component representations are not durations added again; repeated real occurrences at different times remain real scheduled work. Reconcile approved plan, as-delivered substitutions, intentional off-air/affiliate responsibility and unexpected gaps/overlaps; missing clock mapping or promised coverage is unresolved, not automatically zero or accepted silence. | cp_schedule; actual local/UTC/offset/fold mapping; plan/actual intervals | Actual H_day/H_service and coverage ledger | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| calc_complete | Whole daily functional gate | For each canonical station/service/day/variant first verify all required components/recorded assets or actually resolvable references, actual committed live contributions/interfaces, exact timing/rights/quality/cues and recipient obligations with required support. Eligibility is the intersection of all promised end-to-end functional requirements; a union of arbitrary available fragments does not complete a day. Then deduplicate retries, mirrored copies, standby legs, metadata aliases and administrative versions of that same product. Substantively different commissioned variants require explicit product identity and conserved resources, not every revision. Count actual qualified completion t in W only for annual throughput; a scheduled future live feed or generic transport receipt is not completion. Full C every real member/support closes in fact; all failed/rejected/partial work remains in its matched numerator. | cp_reference; cp_acceptance; cp_schedule; cp_cohort; real outcome/support ledger | N_complete,C or N_complete(W) | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| calc_calendar | No-job physical calendar pools | For every unique native exchange/pool x,b over disjoint actual intervals measure Z_x,b including content holding/storage/backups/caches, studio/playout/link reservation/idle/monitoring/support and unsuccessful work. Reconcile Z_x,b=sum_C a_b,C*Z_x,b+a_b,other*Z_x,b+a_b,U*Z_x,b with complete finite nonnegative fractions summing1. Baseline reservation and variable load use separately justified complete positive finite drivers, not only completed-day counts or audio seconds. C includes all attributable b within full P_C including before/between jobs; annual only intersection W with evidenced boundary/carry bookkeeping. Material U/uncovered intervals block complete coverage; historical creation pools enter Y_c first, not current operation too. | cp_calendar; Z_x,b; complete shares/drivers; P_C/W | Conserved native-unit resources | `itu-l1410-2024` |
| calc_creation | Historical originals and preparation | For each actual original/music/ad/news/continuity/software/update/preparation c establish true W_prod,c and raw Y_x,c from source research/recording/editing, unsuccessful/unused takes and all actual electricity/materials/travel/accommodation/catering/transport plus equipment/building service/manufacture/initial freight/EOL. Historical stock/held-window/life contributions are calculated before content reuse, not with current delivery W equipment. Physical source pools partition once across all originals/current operations/other/U; complete suppliers replace exact included stages. Existing/free/repeated content is neither zero nor whole-original reconstruction every daily occurrence. Missing actual creation scope/history remains a gap, not zero. | cp_creation; raw activities; W_prod,c; cp_assets; cp_facility; suppliers | Raw Y_x,c before finite reuse | `ebu-tech3367-2014`; `itu-l1410-2024` |
| calc_reuse | Originals, repeats and software reuse | Conserve Y_c across complete actual original/version/segment use in days/variants/platforms/functions, other/U and carry-in/out with sum alpha=1 and supported finite horizon/drivers. X_x,C includes sum_c alpha_c,C*Y_x,c; annual uses only supported W-beneficiary shares, not whole Y_c every year or all complete-cohort resources under W-only D. Dedicated full-C resources pair full-C denominator; annual subsets reconcile remaining shares across years. Equipment/facility share inside raw Y_c and alpha of Y_c differ, once each. No infinite life, invented future repeats or zero-price shortcut; actual repeated processing/storage is additional real work only once. | cp_reuse; Y_c; finite complete beneficiaries/drivers/alpha/carry; frame; D | Conserved original/preparation contributions | `itu-l1410-2024`; `ebu-tech3367-2014` |
| calc_energy | AC supply and losses | For each nonoverlapping actual supply meter/pool E_b,kWh in the correct historical/selected frame, allocate evidenced baseline reservation and variable work across all functions. E_ref,MJ=3.6*sum_b allocated E_b,kWh/D. Measured facility input already includes covered cooling/lighting/power losses, so no extra PUE or duplicate device supply/PoE/charging. Reconcile purchased complete cloud/studio/network stages once; audio seconds/GB alone do not establish energy. W_prod,c energy goes to Y_c first. No default power/24h day. | cp_energy; calibrated kWh/hierarchy; actual full drivers; frame; D | MJ per declared reference flow | `itu-l1410-2024` |
| calc_storage | Actual content storage | Storage GB*h=integral matching retained bytes(t)/10^9*dt_h with actual logical-versus-physical-copy/replica/backups/class/retention convention. Include old/rejected/pre-job/between-job holdings and finite support obligations; no duplicate replica factor when supplier already physical. Native supplier price/traffic/capacity alone does not prove retention/energy or daily completion. Route historical content-pool contribution through Y_c/reuse where appropriate, complete operational pools through selected calendar attribution; divide D once. | cp_supplier; cp_calendar; bytes/copies/retention/time; frame; D | GB*h per declared reference flow | `itu-l1410-2024` |
| calc_transfer | Contribution, handoff and physical transport | For each actual digital interface/direction define the counted layer, endpoint and boundary once; deduplicate observations of the same crossing across routers/meters, retain every real upload/retry/standby/live/file byte. GB=sum actual native-layer bytes/10^9 only if supplier reference matches; no app-byte/framing, transport/supplier overlap or energy inference. Physical freight tonne*km=actual matching kg/1000*route_km, passenger*km uses actual persons/distances and justified occupancy/shared-trip conversion once. Initial capital freight uses same held/life shares; real production/direct repair shipment retains its actual frame and is not capitalized again. Treatment transport evidenced or gap. | cp_supplier; cp_creation; cp_assets; bytes/kg/km/occupancy; frame; D | Native transfer/transport per declared reference flow | `itu-l1410-2024`; `ebu-tech3367-2014` |
| calc_handoff | Actual handoff and required support | Allocate actual separate supplier/recipient device states, monitoring and required checks/support across all active/offline/concurrent functions using complete positive finite drivers, and actual standby/readiness as calendar baseline. A generic network success/file receipt does not prove complete daily payload/live/rights/quality obligations. Remove embedded/integrated/complete supplier devices and power losses once. Mandatory support to fulfil the promised assembly belongs to main scope; discretionary downstream distribution/listening is a separately declared extension, no inferred people or listener-hours. | cp_acceptance; cp_assets; cp_calendar; actual device/support scope; D | Native handoff resources per declared reference flow | `ebu-tech3401-2023`; `itu-l1410-2024` |
| calc_normalize | All non-reference rows | For each native exchange x build X_x of the exact full actual C/P_C or annual W from conserved raw content/preparation contribution plus all attributable direct calendar/supplier/asset/facility/material resources after exact stage substitutions. A_x=X_x/D. Expanded formulas are this same single final attribution/normalization, never another division or repeated reuse/capital share. Fixed reference output1 Item(s) is excluded. All quantities/shares finite; used D, year/life/reuse/window, density/conversion/load/occupancy/all-use denominators positive finite and fractions[0,1]. Zero/unknown D gives totals only, material unresolved scope blocks complete result, not zero burden. Full cohort and annual throughput are non-additive views, not silent equivalents. | All collection protocols; selected frame; conserved resources; D | Final native amount per declared reference flow | `itu-l1410-2024` |
| calc_variants | Day variants and recipient copies | Canonical day identity combines actual station/service/day/variant/specification; preserve linked revision/recipient obligations and component manifest. Union duplicate representations only after the whole required functional route is eligible. A distinct commissioned variant retains actual incremental work and allocated common Y_c/calendar/resources, while identical retransmission/standby/metadata copy adds no daily output but keeps physical work. Complete all-beneficiary shares include nonselected/failed versions and other/U, never all shared originals assigned independently in full to each variant. | cp_reference; cp_schedule; cp_acceptance; cp_reuse; identity/share ledger | Unique qualified day variants and conserved contributions | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| calc_assets | Equipment and facilities | For unique actual asset g split stock changes and calendar years into disjoint slices s in the correct historical/finite-period/task frame F. t_g,s=duration_hours(F intersect held_g intersect s)/actual_hours_in_reference_year_s; L_g is evidenced positive finite actual or explicitly modeled calendar useful life in the same convention, not powered years, past age or continued station operation. Equivalent manufacture=sum_s N_g,s*t_g,s/L_g; include held idle/off/protection and allocate all roles once. Initial equipment freight uses the same fraction and actual shipment tonne*km/shares. Modeled EOL uses measured kg/matching unit and treatment/transport once; actual-period disposal is a labeled alternative for the same asset/stage, never added. Complete supplier amortized/EOL stages substitute covered resources; normalize final amount by D once. Resource life/EOL modeling does not prove actual future radio-programme service. | cp_assets; actual held/year slices; N/t/L; kg/unit; shipment; all-use; frame; D | Item(s), kg or tonne*km per declared reference flow | `itu-l1410-2024`; `ebu-tech3367-2014` |
| calc_utilities | Actual site fluids and releases | Diesel follows actual stock/mass bridge; fossil CO2=sum calibrated load-specific kg/h*actual matching h, including tests/startups. R134a boundary is represented equipment plus fresh/recovered on-site storage: E=B0+P_in+I_asset-B1-P_out-W_out-O_asset. B0/B1 include installed/storage stocks; P_in external bulk product, P_out usable bulk product exported, W_out bulk recovered waste exported, I_asset/O_asset charge contained in entering/leaving equipment. Factory precharge inside a complete equipment LCI is an inventory inflow I_asset but not another independent refrigerant-production input; equipment-contained outbound charge is not also bulk P_out/W_out. Drained charge is removed from O_asset, internal recovery/recharge/transfers cancel. Do not infer air loss from purchases; negative/unclosed balances require investigation. Water uses water-component kg: W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage. For each liquid stream separately W_i=V_i*rho_i*f_water,i with its own temperature/composition, positive finite density and finite fraction in[0,1]; native liquid mass uses m_i*f_water,i, native vapor/drift water kg is already W_i. Compute storage states separately. Keep native input/blowdown m3 and elementary water kg separate, convert each bridge once; do not add mixed raw volumes then one density or dump unknown residual into vapor. Carried solutes need their own species. Put every actual utility row in its stage/calendar pool, then selected-frame allocation/D once. Collected cleaning wastewater is an output to treatment, not a water input or direct water release. Moist materials/products carry their own W_other_out water mass; no automatic evaporation assignment. | cp_utilities; stocks/precharge; calibrated actual emissions; stream-specific water mass; calendar shares; D | kg or m3 per declared reference flow | `ebu-tech3367-2014`; `itu-l1410-2024` |
| calc_facility | Studio buildings and services | For actual building B use measured total gross area A_B and exact construction LCI scope. Over disjoint held/year slices in F calculate f_B,p=sum_s duration_hours(F intersect held_B intersect s)/actual_year_hours_s/L_B*a_p,s, with positive finite evidenced actual/modeled calendar life L_B. Resource quantity construction=A_B*f_B,p; separate EOL material i=M_i,B*f_B,p from measured total matching material mass, or one evidenced mass/area bridge once. Supported physical space-time/condition-related a_p,s for each slice reconciles all building functions/other/U; no universal kg/m2 or one building per daily assembly. Complete lifecycle supply replaces included capital/EOL/HVAC stages. Actual-period demolition is a labeled alternative, not added to modeled EOL; retirement collection/treatment/transport must be covered or a gap. Actual maintenance jobs and sum of actually cleaned areas/events are direct period activities, matched to supplier frequency/unit so not multiplied twice. Normalize final selected-frame resources by D once. | cp_facility; actual A_B/M_i,B/held/year/L_B; a_p,s; supplier scope; direct activities; D | Native m2, kg or activities per declared reference flow | `ebu-tech3367-2014` |
| calc_materials | Actual consumables and waste | Use actual measured mass/stock/formulation for toner and programme-schedule paper outside complete supplies. Paper kg=actual sheets*area_m2*grammage_g_m2/1000 or evidenced kg/sheet; duplex/failed pages are not automatically sheet counts. Reconcile opening+receipts+unused transfers in-closing-returns-unused transfers out to use/spoilage/waste; dry/wet/additive/area bridges require actual composition/geometry. Actual-period waste and modeled future EOL of cohort-consumed/delivered materials are alternatives for the same material/stage; do not call modeled future disposal current-year, add both or infer actual support fulfilment from that model. Missing other actual treatment chemicals/species/packaging need atomic rows or gaps. Allocate correct history/period/task contribution and D once.For the same lot, material state and period, classify receipts, returns and intact transfers exclusively. An intact transfer is neither use nor loss. Pass the quantity, posting history and remaining manufacturing burden to the recipient. Cancel transfers internal to the stock boundary. | cp_materials; stocks/mass/formulation/sheets/area/grammage; EOL scenario; frame; D | Native material amount per declared reference flow | `ebu-tech3367-2014` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | Whole day, variant and actual quality | Match actual station/service/day boundary/UTC/DST/fold, duration, complete component/live/cue/rights/technical obligations and all required recipients. Different days/variants/qualities not equivalent. A schedule/file/transport success alone proves no whole day or human listening. | cp_reference; cp_schedule; cp_acceptance |
| dq_scope | Actual cohort/history and calendar completeness | Full C requires every real member terminal and mandatory support actually closed; cutoff/unknown and supplier LCI/forecasts not fulfilment. Annual W-only intensity has carry/WIP and matched content/capital shares. True historical Y_c/finite reuse and all no-job calendar pools reconcile into units; material missing history/quality/support/resources blocks complete result. | cp_cohort; cp_creation; cp_reuse; cp_calendar |
| dq_physical | Actual native physical resources | Measure unique equipment/facility stock/held-year/life/mass/area, native energy/material/transport/repair/EOL and exact supplier substitutions. Same asset/stage actual disposal and model EOL alternatives; full refrigerant/precharge and each water-stream mass including wastewater/material water. Actual unauthorized/accidental releases included, unknown species/quantity/compartment not zero/default freshwater/evaporation. | Declared collection protocols |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_reference | Qualified daily assembly | Require one actual complete homogeneous station/service/day/variant/quality/rights/handoff and fixed1 Item(s). No programme/file/recipient/retry/audience multiplier,24h default or unqualified day equivalence. Reference product UUID remains unverified. | `unsd-cpc3-2025` |
| vr_time | Actual daily timeline | Resolve local-day/UTC/DST/fold mapping and actual complete required slots/live legs/assets/cues, plan substitutions/intentional gaps and actual duration. Arbitrary available fragments, booked feeds or transport receipt alone cannot pass the full-day gate. | `unsd-cpc3-2025`; `ebu-tech3401-2023` |
| vr_frames | Actual outcomes and frame closure | Full C every actual member terminal and required support closed; cutoff/unknown not failure/completion, supplier LCI/future predictions not performance. Annual W-only resources/completions/annual content-capital shares have carry/WIP and are not full cohort lifecycle. D zero/unknown totals only. | `itu-l1410-2024` |
| vr_history | Creation, reuse and calendar conservation | Require true historical raw Y_c before finite reuse with complete all-function beneficiaries/carry/U, plus every pre/between-job/idle reservation pool entering unit numerator. No historic production equipment replaced by current W, infinite original life, invented future plays or duplicate whole original per repeat. Missing material scope/history/time blocks complete coverage. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| vr_units | Finite native resources and stages | All quantities/shares finite and used D, year/life/reuse/conversion/density/occupancy/all-use/load denominators positive finite; fractions[0,1]. Native bytes/retention, physical mass/area and supplier stages match once. Observed-held stock slices, initial capital freight versus actual repair and same asset/stage modeled EOL versus actual disposal are distinct. | `itu-l1410-2024` |
| vr_releases | Actual fluids and releases | Check equipment/storage/precharge refrigerant stocks and stream-specific water-component mass, including actual liquid drift/vapour/wastewater/material-carried water and other transfers. Actual unauthorized/accidental releases included; unknown species/amount/compartment remains unresolved, not zero/freshwater/evaporation. | `ebu-tech3367-2014`; `itu-l1410-2024` |
| vr_claims | Claims and source limits | Structural checks/technical metadata do not establish scientific/legal/EBU/ITU approval, exact category from a technical workflow, daily completion from arbitrary bytes, actual broadcasting or human listening. Sources provide scoped context, not universal audio-quality/power/reuse/life factors. Unverified UUID/history/quality/support/resource gaps remain explicit. | `unsd-cpc3-2025`; `ebu-tech3401-2023`; `itu-l1410-2024` |
| verify_stock_transfers | calc_materials | Match dispatch and receipt by lot before closing the ledger. Do not classify unexplained discrepancies as losses. | `unsd-cpc3-2025`; `ebu-tech3401-2023`; `itu-l1410-2024` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Complete qualified daily radio channel assembly lifecycle inventory with explicit full actual cohort or annual throughput frame |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Actual matched station/service/day duration, source/live/ad variant, technical/rights/recipient quality and handoff boundaries; link separate downstream distribution/listening when declared |
| excluded_use | One original/song/episode, generic day/hour equivalence, transmitter coverage/subscriber delivery/listener-hour footprint or human attention; full lifecycle when history/support/material resources unresolved |
| required_metadata | All reference qualifiers; actual day timeline/gates/obligations/outcomes; frame/C/P_C/W/D/carry/WIP; true Y_c/finite reuse/calendar/other/U; native supplier stages, actual/model equipment/facility/material/transport/EOL and actual releases |
| required_quality_disclosure | Actual versus modeled resource scope and uncertainty; timing/DST/required content/quality/rights/support evidence, missing history and calendar shares, unresolved identities/compartments, overlap/downstream/source limits |
| update_trigger | Changed actual station/day/variant/format/rights/quality/live mix/handoff obligations, historical original/version/reuse/support scenario, hardware/facility/supplier/energy/material/cooling or actual releases |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025,PDF444,84611–84631. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Daily radio assembly for distribution by others versus original works and broadcasting/distribution neighbours; no environmental quantity coefficient |
| ebu-tech3401-2023 | official_guidance | EBU Tech3401 Guidelines for Radio production and distribution in accordance with EBU R128,November2023,1.2,2/Figure4,3 and4opening,PDF6–8. https://tech.ebu.ch/docs/tech/tech3401.pdf | Conditional programme/segment/component, file/live workflow and metadata context. Its internal production/distribution diagram is not CPC classification; no universal loudness target, architecture, energy or performance factor adopted |
| ebu-tech3367-2014 | official_guidance | EBU Tech3367 Sustainable Production Overview,November2014,Scope PDF5,2.2opening PDF7 and3.1 PDF8. https://tech.ebu.ch/docs/tech/tech3367.pdf | Dated production resource categories and measurement-process context only; explicitly not broadcast/distribution. Historic climate figures, reductions, cases, energy/mass/lifetime factors not adopted; detailed lifecycle equations are authored foreground methods |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | ICT-only annual scenario, goods/software/service lifecycle and allocation context. Daily completeness/time/content/resource formulas are declared author foreground methods, not whole-radio operational conformity or universal factors |
