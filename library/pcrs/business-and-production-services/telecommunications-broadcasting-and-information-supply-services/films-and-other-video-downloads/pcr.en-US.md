---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.films-and-other-video-downloads
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Films and other video downloads

## 1. Scope and Applicability

This PCR covers downloadable locally storable electronic films and other recorded video across brands, formats, durations and actual commercial models. It includes complete feature/short/episode/instructional and other bounded recordings, and an explicitly supplied authorized bounded excerpt as its own complete content object. A network segment is not automatically such an object. The actual local-copy function, edition/cut, rendition/track completeness, quality and rights/expiry state define the reference; one sale, licence, GB, playback or viewer does not.

Use the explicit complete-cohort or annual-throughput accounting frame. Complete-cohort resources include preparation, pre-request/between-request holding and idle reservation across the full supported horizon; merely reporting those loads annually does not prove they enter the unit. Historical original production is built in its actual creation window before conserved content reuse. Local acceptance defines the delivery-completion event. Contracted support needed to fulfil the promised download/rights function remains inside the primary accounting frame even after receipt and must close for a complete cohort; discretionary later local retention/playback is a separate optional extension.

UNSD distinguishes local downloadable recordings from streamed content and other software/game/adult-content outputs. RFC9317 is Informational and focuses on high-bitrate streaming; its download/play, endpoint and cache examples are conditional technical evidence, not the entire category or a power model. RFC9111 supports actual HTTP cache/partial-response interpretation. Neither provides a universal energy per GB or a global video-production factor.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.films-and-other-video-downloads |
| classification_refs | CPC 3.0: 84331 |
| covered_products | Films and other recorded-video electronic files supplied for download and local storage, with complete declared bounded content |
| excluded_products | Streamed-only/buffer-only content; generic network access or physical media; original IP transfer as final output; software/games and specific84393 content where applicable; unproven mixed output |
| representative_product | One accepted complete identified local video delivery of specified edition/rendition/quality, with explicit accounting frame and optional use scope |
| production_route | Original creation/reuse; rendition/authorization; holding/storage/cache; transfer; local writing/validation; conditional later use and lifecycle support |
| market_state | Verified locally storable complete content; not presumed perpetual ownership, annual rights or watched content |


## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the specified complete bounded recorded-video object as an accepted local copy |
| How much | 1 Item(s) |
| How well | Content/original ID; edition/cut/rendition and track/segment manifest; duration, codec/container, resolution/frame rate/audio/subtitles and actual quality; local readable integrity/compatibility and declared licence/expiry acceptance; homogeneous comparison class |
| How long or cycle | One complete local-delivery cycle. For cohort_complete retain all-period C/P_C resources and outcomes; for calendar_throughput use same annual UTC W resources and W-completions. Original creation W_prod,c is separate; contract-required support needed to fulfil the promised download/rights function remains included in the primary frame after local acceptance and must close for complete C; discretionary subsequent local retention/playback belongs only to a stated optional extension |
| reference_flow_link | reference_download |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete local recorded-video download delivery |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | content/edition/cut/rendition/tracks/quality/compatibility; bounded completeness manifest and rights/expiry; canonical request/recipient-copy identity; local endpoint and completion; accounting_frame/D/C/P_C or W/H_ref; original creation W_prod,c/Y_c/reuse ledger; all calendar pools including idle/holding and other/unresolved shares; supplier stage/ownership; assets/life/mass/freight/repair/EOL; primary contract-required download/rights support versus optional local use/retention, with separate support boundaries and closure |


## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_count | reference_download | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | Item(s) | One count means the complete declared local content delivery, not a segment/licence/play/person. Full versus excerpt, tracks/quality and accounting-frame differences remain explicit. |
| frame_time | Calendar/cohort | Time | h | Use actual UTC interval bounds and positive finite reference-year bridges, not assumed8760. Clip annual resources and completion events to W; full C includes its real support periods across years. |
| electricity | Electricity | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Measured AC kWh*3.6=MJ; the use-point flow does not specify voltage/geography/provider/generation mix. Match supply LCI and bridge DC/charging/PoE losses once. |
| byte_activity | Storage/transfer | Information/capacity-time | GB; GB*h | 1GB=10^9 bytes on the same declared layer; integrate actual stored bytes and elapsed hours. GiB/month/replication/compression need evidence. Duration/bitrate describes content/work, not energy or equal quality. |
| mass_bridge | Assets/fluids | Mass | kg | Measure matching kg/unit, actual tonnes/km and stream-specific density/composition. Native mass is not converted twice; no universal device weight/life or film mass. |


## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Identified original production/reuse contribution plus actual complete local-download service and accounting frame |
| starting_condition_role | Full upstream creation linkage and preparation/holding/delivery with contract-required download/rights support; optional discretionary local use separately stated |
| product_classification_scope | Whole downloadable locally storable recorded-video category with specific neighbouring-function exclusions |
| recursive_input_rule | Match exact original/rendition/technical supplier function/unit/stages; complete stages substitute owned copies while retaining upstream burden |
| upstream_dataset_requirement | Original raw creation, matched electricity/ICT goods/transport/repair/EOL, storage/CDN/network and actual site/endpoint resources; unknown scope remains incomplete |
| disclosure | Complete C versus annual throughput; calendar residuals and pre/post support; historical creation; source/owned overlaps; delivery/use scope and unverified identities |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| sb_category | Category | Cover electronic files containing films and other video recordings that can be downloaded and locally stored: feature/short/episode/instructional and other actual recorded content, without a universal genre, format, duration, resolution or business model. Distinguish streamed-only content84332, audio, games/software and the specific adult-content84393 boundary by actual supplied function; ordinary video format alone does not override a more specific category. Uncertain mixed outputs require review. | `unsd-cpc3-2025` |
| sb_profile_download | Download profile | One Item(s) is one accepted complete locally stored delivery of the declared bounded content/version, rendition or explicitly bundled renditions, cut, selected audio/subtitles, codec/container, quality, compatibility and rights/expiry state. A separately specified authorized excerpt is its own bounded object, not a full film; arbitrary chunks/ranges are not complete outputs. Purchase/rental/subscription/zero price does not create or equate deliveries, and no annual entitlement is presumed. | `unsd-cpc3-2025` |
| sb_frame_cohort | cohort_complete | A complete-download footprint uses finite identified cohort C, all its actual successful/failed/abandoned requests and the matched full support/resource horizon, including attributable pre-request and between-request holding, idle/reservation, preparation and later contractual support required to fulfil the promised download/rights function, not all future local playback. D=N_success,C. Reconcile all calendar pools and creation-reuse shares to C/other functions/unresolved. Every cohort member must have an evidenced real terminal success/failure/abandonment state and required support closure. A reporting cutoff or missing observation is not failure/abandonment and does not close a pending member. A partial/open cohort may report totals or a clearly limited analysis, never a complete-cohort footprint. Missing future support/outcomes or material unresolved pools prevent a complete result; never invent future deliveries or infinite content life. | `itu-l1410-2024` |
| sb_frame_calendar | calendar_throughput | Alternatively report the explicitly limited same-period throughput mean X_p(W)/N_success,p(W), for actual UTC annual W and completed local acceptances in W. Retain annual scenario totals, carry-in/out work-in-progress and matching resource allocation. This is not a full request/cohort lifecycle result; do not combine a one-year numerator with multi-year completions or put all dedicated production into a partially completed year. Keep accounting frames separate even though both use Item(s). | `itu-l1410-2024` |
| sb_creation | Original creation | Include original creation and updates through a matched complete master-production inventory or actual raw creation resources in W_prod,c, including power, equipment service/capital/EOL, production transport and relevant materials. Existing/free/historical originals are not zero. First allocate physical production resources to Y_c, then allocate content reuse to versions/channels/cohorts once. Historical equipment uses W_prod,c rather than current delivery W. Complete supplied originals replace covered owned stages. | `itu-l1410-2024` |
| sb_calendar_pools | Calendar resources | Cover request-free calendar intervals as well as job execution: content holding, storage/replicas, cache warm/refresh, authorization support, idle equipment and reserved network capacity. For each disjoint native-unit pool, allocated cohort shares plus other-function and unresolved shares conserve the measured total. Idle listed only in an annual appendix has not thereby entered a unit result. Unresolved material shares remain visible and block completeness, not an invented zero or future beneficiary. | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| sb_acceptance | Local completeness | Verify the agreed complete local content/track/segment manifest, version and actual readable storage endpoint; required offline-license/decryption state is checked only as specified in the delivered function. Merge resumed/range/ABR representations only with consistent content/version and supported validators; keep every real attempt as resource work. HTTP200/206/304 or a checksum alone does not prove complete playable content, actual playback or a viewer. Temporary streaming buffers are not a verified complete local download; early playback timing alone does not settle the supplied-product boundary. | `unsd-cpc3-2025`; `ietf-rfc9111-2022`; `ietf-rfc9317-2022` |
| sb_profile_use | Optional local-use extension | Specified local writing/acceptance defines completion; primary inventory also includes contractual support necessary to fulfil the promised download/rights function after that event, with actual scope and closure evidenced for complete C. This does not make all future playback mandatory. A separately labeled discretionary local retention/playback extension uses the same delivered-copy cohort and actual or evidenced modeled postreceipt retention, decode/display/audio/standby and end-of-support horizon. Receipt/play intervals and shared device use are partitioned once. Playback minutes, playback runs, licenses and viewer-person-hours are different metrics, not additional downloads; zero observed play requires complete coverage, while unknown future play remains a gap. Delivery-only results cannot claim a full use lifecycle. | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| sb_supplier | Supplier and atomic stages | Map actual original, encoding/DRM, origin/storage/CDN, backbone/access and local-device ownership/stages. Complete supplier hardware/energy/retirement stages replace separately modeled copies. Include failures/retries, ads, software/support and actual site utilities; add each missing concrete material, travel mode, prop, peripheral, waste or elementary species separately, or retain a clearly incomplete upstream original. No universal bitrate/GB-to-energy, life, cache saving or factory emission factor is supplied. | `itu-l1410-2024`; `ietf-rfc9317-2022` |


## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| source_creation | Original creation and updates | required | Actual original creation inventory, owned or matched complete upstream; individual capture equipment conditional | Selected download/frame module | 1 Item(s) |
| rendition_preparation | Rendition and authorization preparation | required | Actual edition/codec/track/packaging/authorization work; exact operations conditional | Selected download/frame module | 1 Item(s) |
| storage_distribution | Storage, origin and distribution | required | Actual storage/cache/transport including request-free support | Selected download/frame module | 1 Item(s) |
| user_endpoints | Local receipt and conditional later use | required | Actual local acceptance and contract-required download/rights support; discretionary later local retention/playback only as a declared extension | Selected download/frame module | 1 Item(s) |
| asset_support | Conditional equipment deployment and repair | conditional | Actual transport/repair outside complete supplier stages | Selected download/frame module | 1 Item(s) |
| site_utilities | Conditional cooling and backup | conditional | Actual site technologies outside complete supplier scope | Selected download/frame module | 1 Item(s) |
| video_delivery | Complete local download delivery | required | One declared bounded content object and accounting frame | Selected download/frame module | 1 Item(s) |


### Process: Original creation and updates (`source_creation`)

#### Inputs

##### Product flows

###### Original production electricity (`creation_electricity`)

Collect original capture, editing, rendering, audio/subtitle and production support electricity in the true creation window W_prod,c. First build the complete raw original inventory Y_c, then apply content reuse shares; this is not current download-operation electricity. Purchased complete-original stages substitute covered owned work.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_creation_electricity)
  - Upper: max(H_creation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased original-master content (`source_original`)

Only an actually supplied identified original/edition with creation-resource scope, included production equipment/EOL and reuse rights defined. A free or historical master is not zero; a complete supplier production inventory replaces covered owned creation rows rather than being added to them.

- Selected flow: Identified recorded-video original master
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `itu-l1410-2024`

###### Production camera manufacture share (`production_camera`)

Only actual capture equipment, not required for all animation/rendered content. Evaluate its historical production window before original reuse allocation, not the current delivery window. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Video camera recorder
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Production microphone manufacture share (`production_microphone`)

Only actual separately represented recording microphones outside a complete audio package. Evaluate its historical production window before original reuse allocation, not the current delivery window. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Microphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_microphone)
  - Upper: max(H_production_microphone)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for production_microphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production light fixture manufacture share (`production_light`)

Only actual production lighting, with included lamp/driver/component scope specified. Evaluate its historical production window before original reuse allocation, not the current delivery window. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Video-production lighting fixture
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Editing workstation manufacture share (`editing_computer`)

Only actual editing/sound/subtitle workstations; separate displays only if outside the package. Evaluate its historical production window before original reuse allocation, not the current delivery window. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Video-editing computer system unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_editing_computer)
  - Upper: max(H_editing_computer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for editing_computer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Editing display manufacture share (`editing_display`)

Only actual separate production displays. Evaluate its historical production window before original reuse allocation, not the current delivery window. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Original render server manufacture share (`render_server`)

Only actual original-rendering stock, including the declared CPU/GPU configuration; rendition encoding is a separate role and co-hosted hardware is counted once. Evaluate its historical production window before original reuse allocation, not the current delivery window. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Video-rendering server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional production rail travel (`production_rail`)

Actual production/support passenger-km in the creation window, matched route/class/geography; other actual modes require their own atomic flows or complete original-production coverage.

- Selected flow: Passenger rail transport service
- Flow property / unit: Transport performance / passenger*km
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_creation`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Production camera retirement share (`production_camera_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Video camera recorder
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_camera_waste)
  - Upper: max(H_production_camera_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_camera_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production microphone retirement share (`production_microphone_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Microphone
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_microphone_waste)
  - Upper: max(H_production_microphone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_microphone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Production light fixture retirement share (`production_light_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Video-production lighting fixture
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_production_light_waste)
  - Upper: max(H_production_light_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for production_light_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Editing workstation retirement share (`editing_computer_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Video-editing computer system unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_editing_computer_waste)
  - Upper: max(H_editing_computer_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for editing_computer_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Editing display retirement share (`editing_display_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_editing_display_waste)
  - Upper: max(H_editing_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for editing_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Original render server retirement share (`render_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Video-rendering server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_render_server_waste)
  - Upper: max(H_render_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for render_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Rendition and authorization preparation (`rendition_preparation`)

#### Inputs

##### Product flows

###### Rendition preparation electricity (`preparation_electricity`)

Measure actual encode/transcode, packaging, selected audio/subtitle conversion, integrity tests, DRM and authorization support including failed jobs and updates. Preparation calendar baseline is retained even before the first request.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_preparation_electricity)
  - Upper: max(H_preparation_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for preparation_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Rendition server manufacture share (`transcode_server`)

Only actual owned rendition/packaging stock; separate co-hosted original-render/storage roles rather than duplicate devices. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Video-transcoding server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transcode_server)
  - Upper: max(H_transcode_server)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for transcode_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased rendition encoding (`encoding_service`)

Match the actual source/rendition job class, codec/quality, compute capacity, time unit and included energy/equipment stages. Complete supplied processing replaces covered owned rows; video duration or bitrate is not power.

- Selected flow: Qualified video-encoding processing service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_encoding_service)
  - Upper: max(H_encoding_service)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for encoding_service
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased authorization processing (`authorization_service`)

Only actual authorization/DRM processing at the qualified capacity/time unit, retaining failed checks and ongoing support. A license sale is not a completed download, and no legal approval is inferred.

- Selected flow: Digital-content authorization processing service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Rendition server retirement share (`transcode_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Video-transcoding server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_transcode_server_waste)
  - Upper: max(H_transcode_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for transcode_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Storage, origin and distribution (`storage_distribution`)

#### Inputs

##### Product flows

###### Owned storage and distribution electricity (`distribution_electricity`)

Meter actual origin/storage/cache/router resources, replica holding, cache fill, prefetch, validation, idle reservation and all transmission attempts. Reconcile nonoverlapping meters and supplier stages rather than declaring cache hits free.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_distribution_electricity)
  - Upper: max(H_distribution_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for distribution_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Origin server manufacture share (`origin_server`)

Only actual owned physical stock not embedded in complete hosting/CDN/network data; shared roles and all users are partitioned once. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Content-origin server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Cache server manufacture share (`cache_server`)

Only actual owned physical stock not embedded in complete hosting/CDN/network data; shared roles and all users are partitioned once. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Content-cache server computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Distribution router manufacture share (`network_router`)

Only actual owned physical stock not embedded in complete hosting/CDN/network data; shared roles and all users are partitioned once. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Internet-protocol router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Purchased object storage (`managed_storage`)

Match logical/physical-copy basis, class/geography, backup and complete supplier scope. Actual stored byte-hours include pre-request and between-request holding, old versions and required replicas; no fixed bytes per film or replication factor.

- Selected flow: Managed digital-object storage service
- Flow property / unit: Capacity-time / GB*h
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Purchased CDN distribution (`cdn_distribution`)

Use the matched actual egress-byte unit, interface/layer and included fill/cache/compute/asset stages. Retain actual retries/prefetch and substitute covered owned rows; billing GB is not a universal energy factor.

- Selected flow: Content delivery network distribution service
- Flow property / unit: Digital information / GB
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cdn_distribution)
  - Upper: max(H_cdn_distribution)
  - Unit: GB
  - Basis: Per reference flow, independently screened by qa_matched_records for cdn_distribution
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Purchased Internet transport (`provider_transport`)

Match capacity, route/geography, availability/time and lifecycle stages; include idle reservation and failures. Avoid network stages already inside complete CDN/access modules.

- Selected flow: Qualified Internet transport service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Origin server retirement share (`origin_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Content-origin server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_origin_server_waste)
  - Upper: max(H_origin_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for origin_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cache server retirement share (`cache_server_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Content-cache server computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cache_server_waste)
  - Upper: max(H_cache_server_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for cache_server_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Distribution router retirement share (`network_router_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Internet-protocol router
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_router_waste)
  - Upper: max(H_network_router_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for network_router_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Local receipt and conditional later use (`user_endpoints`)

#### Inputs

##### Product flows

###### Local receipt and required-support electricity (`receipt_electricity`)

Measure actual receiving, decrypting if required, writing and completeness/integrity validation through the declared local acceptance gate. This includes failures/resumes; contract-required support needed to fulfil the promised download/rights function remains in the primary frame after acceptance, while discretionary later local playback/retention is not automatically included.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receipt_electricity)
  - Upper: max(H_receipt_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for receipt_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Conditional local retention and playback electricity (`local_use_electricity`)

Only the separately declared discretionary postreceipt-use extension (primary contractual download/rights support is accounted separately and not duplicated): actual storage/retention states, decode/display/audio/playback, standby and support with explicit duration/coverage. Reconcile receipt/play intervals and concurrent use once; no full viewing or people count is inferred. Unknown future use is a gap, not zero.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66`; unit group Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_local_use_electricity)
  - Upper: max(H_local_use_electricity)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for local_use_electricity
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Receiver laptop manufacture share (`receiver_laptop`)

Only the actual separate device in the selected receipt/use boundary. Integrated components and complete device packages substitute covered parts; accounts, viewers, streams and downloads do not each create a physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Receiver desktop manufacture share (`receiver_desktop`)

Only the actual separate device in the selected receipt/use boundary. Integrated components and complete device packages substitute covered parts; accounts, viewers, streams and downloads do not each create a physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Desktop computer system unit
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Receiver display manufacture share (`receiver_display`)

Only the actual separate device in the selected receipt/use boundary. Integrated components and complete device packages substitute covered parts; accounts, viewers, streams and downloads do not each create a physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Computer display monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Receiver smartphone manufacture share (`receiver_smartphone`)

Only the actual separate device in the selected receipt/use boundary. Integrated components and complete device packages substitute covered parts; accounts, viewers, streams and downloads do not each create a physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Receiver television manufacture share (`receiver_television`)

Only the actual separate device in the selected receipt/use boundary. Integrated components and complete device packages substitute covered parts; accounts, viewers, streams and downloads do not each create a physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Television set
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Local video player manufacture share (`receiver_player`)

Only the actual separate device in the selected receipt/use boundary. Integrated components and complete device packages substitute covered parts; accounts, viewers, streams and downloads do not each create a physical device. Identify unique physical components, observed held slices, actual calendar life and all-use shares; complete supplier stages substitute covered devices.

- Selected flow: Digital video playback appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional receiving access (`subscriber_access`)

Include the actual subscriber access share needed by the declared local delivery boundary, capacity/technology/geography and commissioned time, including idle/outage. Match exact supplier scope and remove overlap with provider transport/CDN.

- Selected flow: Qualified retail Internet access service
- Flow property / unit: Time / h
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Receiver laptop retirement share (`receiver_laptop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiver_laptop_waste)
  - Upper: max(H_receiver_laptop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for receiver_laptop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Receiver desktop retirement share (`receiver_desktop_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Desktop computer system unit
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiver_desktop_waste)
  - Upper: max(H_receiver_desktop_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for receiver_desktop_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Receiver display retirement share (`receiver_display_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Computer display monitor
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiver_display_waste)
  - Upper: max(H_receiver_display_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for receiver_display_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Receiver smartphone retirement share (`receiver_smartphone_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Smartphone
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiver_smartphone_waste)
  - Upper: max(H_receiver_smartphone_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for receiver_smartphone_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Receiver television retirement share (`receiver_television_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Television set
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiver_television_waste)
  - Upper: max(H_receiver_television_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for receiver_television_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Local video player retirement share (`receiver_player_waste`)

Only the separate modeled lifecycle end-of-life stage absent from the complete supplier package: use measured/certified kg per matching unit, the same observation-held/calendar-life and all-use share and evidenced treatment. This is attributed lifecycle EOL in its applicable historical-creation or delivery frame, not a claim the device was physically discarded then; observed disposal is a separately labeled alternative, never added for the same device/stage.

- Selected flow: Waste Digital video playback appliance
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_receiver_player_waste)
  - Upper: max(H_receiver_player_waste)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for receiver_player_waste
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

### Process: Conditional equipment deployment and repair (`asset_support`)

#### Inputs

##### Product flows

###### Conditional initial equipment freight (`initial_freight`)

Actual initial deployment outside complete equipment packages, measured shipment tonnes*route km with device-to-shipment shares. Use the asset applicable creation or operational frame and lifecycle fraction, not current delivery counts applied to historical equipment. Retirement transport requires its own supplier coverage or explicit measured gap.

- Selected flow: Road freight transport service
- Flow property / unit: Transport performance / tonne*km
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Conditional actual equipment repair (`equipment_repair`)

Actual qualified repair jobs in their production/operational period, with replaced parts, travel, energy and treatment scope. They are direct activity, not manufacture amortization. A complete repair module substitutes covered components/travel once.

- Selected flow: Electronic equipment repair service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

### Process: Conditional cooling and backup (`site_utilities`)

#### Inputs

##### Product flows

###### Backup-generator diesel (`backup_diesel`)

Include actual fuel use for tests, outages and standby support from mass stock balance, with measured density/temperature for litre conversion. Do not add internally generated electricity as another purchased input.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`

###### Cooling make-up water (`cooling_water`)

Only actual water-cooled/evaporative systems: retain native make-up m3 and its source/conditions. Reconcile every water-bearing inlet, blowdown, vapour, liquid drift, other transfer and storage on a common water-component mass basis using that stream's evidenced temperature/composition-specific density and water mass fraction. Other sources need their own atomic identity; do not add raw volumes at unlike conditions.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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
- Flow property / unit: Number of items / Item(s)
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Usable R134a product returned outside (`r134a_return`)

P_out records usable product actually exported/returned, distinct from recovered waste and air loss. It closes the balance and creates no automatic avoided-virgin-production credit.

- Selected flow: Reusable 1,1,1,2-Tetrafluoroethane refrigerant
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

When not covered by upstream lifecycle data, use the same calendar stock/life share, measured battery mass and actual qualified treatment/recycling route. Do not double count a complete battery-package end-of-life stage.

- Selected flow: Spent lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_utilities`
- Sources: `itu-l1410-2024`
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
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

Close the complete represented-equipment plus associated on-site storage mass balance under calc_utilities; account external product/waste/charged-equipment movements once. Purchases and internal recovery do not by themselves equal air losses.

- Selected flow: 1,1,1,2-Tetrafluoroethane, to air
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

Record water-vapour component kg, not humid-air or mixed-exhaust total mass. A balance-derived value is permitted only when all other water-mass terms including liquid drift, transfers and storage are supported; otherwise the vapour amount remains unresolved. Inventory kg is not converted again. Do not turn an unexplained volume residual or all make-up into evaporation.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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
- Amount rule: Final native amount attributable to one complete delivery in the selected accounting frame; per declared reference flow.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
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

### Process: Complete local download delivery (`video_delivery`)

#### Outputs

##### Product flows

###### Complete local video delivery (`reference_download`)

Exactly one accepted complete scoped local video-download object under the selected accounting frame. Neither a licence, byte range, segment, playback run nor viewer is another reference output.

- Selected flow: Complete local recorded-video download delivery
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per declared reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_reference`
- Sources: `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| al_physical | Physical pools | Subdivide direct activities first, then use supported physical reservation/work/use relationships across all roles/products. Baseline and variable resources reconcile to resource-appropriate metering/measurement ledgers including idle/preload/failures. Fractions finite in[0,1] sum to one including other and unresolved shares; unlike bytes, durations and license counts are not additive drivers. | `itu-l1410-2024` |
| al_content | Original and rendition reuse | For each original or rendition-production batch conserve its finite inventory across actual versions/channels/cohorts, other uses and unresolved remainder. Dedicated whole-cohort Y_c requires matched all-period resources/outcomes/D_C; annual subsets require supported shares and carry/residual closure. Physical asset service allocation inside Y_c and content reuse allocation of Y_c are different objects, each applied once. No assumed future copies or indefinite reuse lifetime. | `itu-l1410-2024` |
| al_endpoint | Endpoint uses | Partition physical device/energy among receipt, postreceipt use and all other active/offline/concurrent functions using supported use data and justified reservation/storage alternatives. Counts of accounts/streams/copies do not create devices or humans. Charging/PoE losses and site supply already including endpoints are counted once. | `itu-l1410-2024` |
| al_eol | Capital and disposal | Initial deployment follows the asset lifecycle share; actual repairs are their own period activity. Assess ITU7.3.3.6 and match supplier recycling conventions. Modeled lifecycle EOL and actual-period disposal are alternative representations per asset/stage, not additive. Verify retirement collection/transport/treatment coverage or keep explicit gaps; no automatic reuse/recycling/avoided-streaming credit. | `itu-l1410-2024` |


## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_reference | video_delivery | Reference and frame | Content/specification records | content/original/edition/rendition/cut; tracks/language/quality/compatibility; complete bounded object and manifest; rights/expiry; local endpoint; accounting_frame; annual W and cohort C/horizon; delivery-only or use-extension boundary | Validate actual supplied function and homogeneous comparison qualifiers, not price/format alone; record one complete unit and its chosen numerator/denominator frame. | Item(s); h | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_cohort | video_delivery; storage_distribution | Requests and temporal closure | Cohort/work-in-progress ledger | unique request/authorization/recipient-copy IDs; eligibility and retries; all successes/failures/abandonments; creation-to-contract-required download/rights support periods; distinguish optional local-use support; pre-request and between-request support; carry-in/out/WIP; N_success,C and N_success(W); unresolved future commitments | Close every actual finite cohort member by evidenced terminal state and contract-required promised-download/rights support (not all future playback), and all attributable calendar resources, before full-cohort normalization; cutoff/unknown is not failed or abandoned. Annual throughput keeps exactly W resources and W-completions, with unresolved shares and WIP shown; no fictional future output. | request; delivery; h | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_creation | source_creation | Raw original production | Historical production inventory | original/batch c; true W_prod,c; capture/edit/render/audio/subtitle/update resources; raw electricity/materials/travel; physical equipment IDs/windows/lives/service shares and EOL; complete supplied original scope; Y_c and unresolved production stages | Build Y_c first from actual production-window resources with conserved physical pools. Separate historical production hardware from current delivery assets. Supplier coverage substitutes the exact raw stages; existing/free masters do not remove missing creation burdens. | native resource units; h; passenger*km | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_reuse | source_creation; rendition_preparation | Content reuse ledger | Original/version beneficiary allocation | Y_c; versions/channels/cohorts and all other beneficiaries; supported alpha; dedicated cohort all-period denominator; annual subsets/carry/residuals; finite actual reuse/support window; unknown future/unallocated remainder | Reconcile production inventory across all beneficiaries once. Do not use future sales assumptions or present-year download counts to erase historical creation. Material unallocated Y_c prevents a complete product result. | fraction; native inventory units | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_jobs | rendition_preparation | Rendition and authorization work | Job/state graph | source/rendition/track IDs; encode/package/test/DRM jobs; failed/repeated/version-update work; actual CPU/GPU/time/energy; accepted artifacts; supplier embedded scope | Distinguish actual work and complete content objects. Co-hosted roles share devices; a codec/bitrate label or media duration does not define energy. | h; bytes; measured work | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_delivery | storage_distribution; user_endpoints; video_delivery | Local completion | Manifest/range/receipt evidence | canonical request/recipient copy; expected complete rendition/track manifest; version/strong validator; byte ranges/chunks/ABR/resume graph; local stored coverage/parse/integrity/compatibility; required licence state; endpoint completion t; failures and retry aliases | Apply full application/local-acceptance criteria before counting one delivery. Merge duplicate representations only under consistent content identity; retain all actual network work. A validated local cache can satisfy a declared job, but a cache hit/HTTP code alone is not a new download. | delivery; bytes; s | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_calendar | source_creation; rendition_preparation; storage_distribution; user_endpoints; asset_support; site_utilities | Conserved calendar pools | Period/resource ownership ledger | unique physical/native-unit pool b; disjoint UTC intervals including no-request periods; measured Z_x,b; baseline/variable/reserved/storage/cache/support states; cohort C shares; other functions; unresolved residual; complete weight denominators; pre/post support boundaries | Reconcile each pool total to cohort allocations+other+unresolved, including pre-request/between-request idle. Link all-period allocations to cohort units and W-only allocations to throughput units. A residual is a visible completeness finding, not excluded energy. | native units; h; fractions | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_energy | source_creation; rendition_preparation; storage_distribution; user_endpoints | Actual energy | Meters and load tests | AC meter hierarchy; kWh; production or operating frame; baseline/variable states; all jobs/roles/users; cooling/PUE; charging/PoE loss bridge; calendar idle coverage; supplier overlaps | Calibrate and reconcile nonoverlapping actual supply pools. A facility-total meter already includes its overhead; energy embedded in supplied original/compute/CDN stages is not added again. | kWh; h | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_assets | source_creation; rendition_preparation; storage_distribution; user_endpoints; asset_support; site_utilities | Assets and transport | Stock/life/repair/treatment records | unique device/model/component; applicable W_prod,c or operational frame; held/in-service bounds/disjoint stock slices; actual calendar life/year bridge; kg/unit; all-role use; initial shipment tonnes/km/shares; actual-period repair jobs/parts/travel; modeled EOL versus disposal; retirement transport coverage | Use stage-appropriate observed held-time intersection rather than age/powered years. Historical production equipment is evaluated inside Y_c before content reuse. Initial freight follows capital fraction, actual repairs direct; complete supplier stages substitute copies. | Item(s); kg; h; year; tonne*km | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_supplier | source_creation; rendition_preparation; storage_distribution; user_endpoints | Supplier modules | Qualified scope/unit matrix | original/encoding/authorization/storage/CDN/network/access function; native unit/capacity/geography/quality; bytes layer/interface; logical/physical copies; creation/energy/assets/EOL/transport included; owner-stage duplicates | Match actual unit and functional/stage scope; money,h,GB,GB*h and licences are not interchangeable power/count factors. Replace covered owned stages and retain unsupported supply gaps. | Item(s); h; GB; GB*h | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_endpoint | user_endpoints | Receipt versus later use | Device/copy/state timeline | copy-to-device graph; receipt/write/validation intervals; contract-required download/rights support boundaries versus discretionary local retention/playback support; actual retention/delete/end-support dates; decode/display/audio/play states and quality; storage reservation; all other active/offline/concurrent uses; wall/charging/PoE boundary; observed zero versus unknown future | Partition physical use/energy once and keep primary contractual download/rights support and optional discretionary local-use scopes separate. Player state is not human attention; complete extension requires the same delivered cohort and full stated support coverage or an explicit unresolved remainder. | s; h; bytes; kWh | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |
| cp_utilities | site_utilities | Fuel/fluid/elementary balances | Stocks, measurement and recovery tests | diesel stocks/density/calibrated CO2 rate and time; R134a equipment+fresh/recovered storage B0/B1; external product P_in/P_out; bulk waste W_out; contained precharge I_asset/O_asset; factory LCI coverage/internal transfers; water stream phase/V_i/m_i/temperature/composition/rho_i/f_water,i; vapor/drift/storage | Close physical inventory and environmental attribution separately: factory-precharged equipment changes site stocks but does not create another standalone refrigerant-production input. Drained charge is not also exported inside equipment; internal transfers cancel. | kg; kg/h; h; m3; kg/m3; kg/kg | Event/state and calendar reconciliation | Actual creation or operating intervals; full C horizon or same annual W, explicitly labeled | All physical pools, content beneficiaries and supplier stages | per declared reference flow | Raw identities, period coverage, unit bridges, positive finite denominators and residual closure before normalization |


### Calculation Rules

All inputs and weights are finite; used denominators, life/support/reuse windows and conversions are positive finite, fractions in[0,1]. Unknown/zero denominators and unresolved resources never become default zero. Expanded formulas describe the same single final attribution/normalization.

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_reference | reference_download | Select accounting_frame before normalization. For cohort_complete, identify finite actual cohort C and its full resource/support horizon P_C; D=N_success,C after every actual member has an evidenced terminal state and all contractual support required to fulfil the promised download/rights function is closed (not all future local playback); failures/abandonments must be real outcomes, never inferred from cutoff or missing observation. Open/partial membership prevents a complete-cohort result even when some successes can be counted. Include attributable pools before/between requests and required support through P_C; open future outcomes/support prevent a complete-cohort result. For calendar_throughput use actual annual UTC W=[t0,t1), H_ref=elapsed hours and D=N_success,p(W), exactly local completions in W. Its numerator is allocated W-activity and matching annual lifecycle/content shares, not full multi-year resources. Keep annual scenario/resource tables for either frame; never divide one-year resources by multi-year counts or invent annual rights. Reference output is fixed1 Item(s), not D. D=0/unknown permits totals only. | cp_reference; cp_cohort; cp_delivery; P_C; W; D | Selected-frame denominator and fixed output | `itu-l1410-2024` |
| calc_complete | Local content acceptance | For each canonical request/recipient-copy/job, validate the full declared bounded content and required rendition/track components at its actual local endpoint. Apply version/cut/quality/compatibility and stated licence criteria, then deduplicate retry/resume/range/ABR aliases of that same job. Overlapping byte ranges contribute once to completeness only if content/version/strong-validator and application scope agree; every actual attempt remains resource work. Independent requested delivery to another endpoint or a newly defined job may be distinct under explicit identity rules, never one per chunk/licence/viewer. Count eligible completion t in W only for throughput; full C uses its complete outcome ledger. Temporary buffers, advertised length or HTTP status alone do not create completion. | cp_delivery; content/track manifest; version; endpoint; completion t | N_success,C or N_success,p(W) | `unsd-cpc3-2025`; `ietf-rfc9111-2022` |
| calc_calendar | Calendar-pool conservation | For every native exchange x and unique physical calendar pool b over disjoint intervals, measure Z_x,b including job-free idle/reservation/storage/holding/cache/support. Reconcile Z_x,b=sum_C a_b,C*Z_x,b+a_b,other*Z_x,b+a_b,U*Z_x,b, with finite nonnegative fractions summing1 across complete beneficiaries. Use supported baseline reservations and variable work/load relationships, not output counts alone; all driver denominators positive finite. Cohort numerator includes sum over all attributable b in P_C, including pre-request/between-request periods, not only request active time. Throughput numerator uses only b intersect W with supported boundary prorating/measurement and carry-in/out bookkeeping. Material U or uncovered intervals remain incomplete and cannot be omitted from a claimed complete unit. Other-function allocation needs evidence, not a balancing dump. Creation pools route to Y_c first and are not also directly added to C. | cp_calendar; measured Z_x,b; a_b,C/other/U; P_C; W | Conserved native-unit cohort/calendar resources | `itu-l1410-2024` |
| calc_creation | Historical raw originals | For each original/update c identify true creation W_prod,c and build raw inventory Y_x,c from actual electricity/materials/travel, complete supplied stages and production equipment service/manufacture/initial freight/EOL. Shared physical production pools across originals and operational roles are partitioned once; assets use their held-time/life shares in W_prod,c under calc_assets before inclusion in Y_c. Then apply content-reuse alpha in calc_reuse to Y_c. Do not use current delivery W for historical equipment, reapply hardware amortization to a complete Y_c, or count the same raw creation both directly and inside a supplied master. Missing historical resource scope remains a gap even if the original is free/existing. Actual current distribution operations remain separate. | cp_creation; W_prod,c; production pools; cp_assets; supplier scope | Raw original inventory Y_x,c | `itu-l1410-2024` |
| calc_reuse | Content/rendition allocation | For each finite Y_c conserve supported alpha across actual versions/channels/cohorts, other functions and unresolved/future remainder: sum alpha=1. Full dedicated-cohort Y_c may enter only its matched all-period cohort resource account with complete cohort identity/outcomes/D_C. For an annual subset use Y_c*sum alpha_c,p,W supported by the complete beneficiary ledger, including carry-in/out, failed/abandoned and residual allocations; do not put all Y_c into every year or a partial completion subset. If a finite reuse time window is justified, time-based allocation is an alternative with its actual bounds and complete version/function shares, not an assumed infinite life. Missing beneficiary/window evidence remains U, preventing completeness. Asset-service share inside Y_c and alpha of Y_c each apply once. Reusable rendition/encode batches follow the same rule and cannot also remain fully expensed in direct operations. | cp_reuse; Y_c; alpha; C; W; residual and other-function accounts | Content/rendition contribution to selected frame | `itu-l1410-2024` |
| calc_energy | Electricity rows | Measured AC kWh*3.6=MJ. For each stage-appropriate calendar pool reconcile baseline B_b+variable V_b to the actual meter. Attribute B by supported reservation/availability drivers and V by measured work/load relationship across all users/roles, retaining idle/failed/preload intervals. Missing/zero driver totals require another justified split or review, never removal of positive metered load. No extra PUE on an already facility-total meter; charging/PoE supply bridges once. Raw original-production energy enters Y_c, then reuse allocation; current distribution/receipt/use energy enters its own conserved pools. Divide the final selected-frame attributable amount by D once. | cp_energy; cp_calendar; stage/window; B_b; V_b; drivers; D | MJ per declared reference flow | `itu-l1410-2024` |
| calc_assets | Hardware and capital freight | For unique asset g use stage-appropriate calendar frame F: historical W_prod,c for creation, actual operating pool intervals for delivery/use. Split disjoint stock-change slices s; T_g,s=duration_hours(F intersect held/in-service_g intersect s)/H_ref,F, with H_ref,F actual evidenced reference-year hours/year bridge. L_g is positive finite calendar useful life in the same convention, not powered years or historical age. Raw equivalent manufacture=sum_s N_g,s*T_g,s/L_g; held idle/off/outage/protection remains and overlapping roles share a physical asset once. Initial deployment tonnes*actual route km uses the same capital fraction and measured shipment shares. Modeled lifecycle EOL uses that factor times measured kg/matching unit and evidenced treatment fractions/fates; actual-period disposal and modeled lifecycle EOL are alternative representations, never added for the same asset and same stage. Verify EOL collection/transport/treatment supplier scope or retain separate actual flow/mass/distance gaps. Actual repair jobs are direct period activity; complete parts/travel modules replace covered stages. Creation-stage results enter Y_c before content alpha; operational results enter calendar pools. Then normalize D once, never repeat asset fractions inside complete supplied data. | cp_assets; applicable F; H_ref,F; N/T/L; kg/unit; freight; treatment; D | Item(s), kg or tonne*km per declared reference flow | `itu-l1410-2024` |
| calc_storage | managed_storage and local retention | For each matched storage class integrate stored_bytes(t)/10^9 over actual elapsed hours in its calendar intervals, including pre-request/between-request originals/renditions, replicas and old versions. Match logical/physical-copy supplier basis once. Cohort sums the supported allocated intervals over P_C; throughput integrates only W, preserving carry-in/out holdings. GiB/month conversion requires actual byte/calendar evidence, no fixed month/replication. Classify postreceipt storage by the promised function: evidenced contract-required download/rights retention/support remains in the primary frame and its cohort closure; discretionary local retention belongs only to the stated optional use extension and same delivered cohort. Do not presume all future storage/playback contract-required; unknown future retention is not zero or an infinite amortization window. | cp_supplier; cp_calendar; cp_endpoint; storage timeline; P_C/W; D | GB*h per declared reference flow | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| calc_transfer | CDN and network activity | Use actual native byte counters at a specified interface/direction/layer, including retries, fills, prefetch, authorization/ads/validation and transport overhead as covered by the matched supplier unit. GB=10^9 bytes on that same layer; compressed payload, uncompressed content, framing and received useful content differ. A transfer graph deduplicates observations of the same handoff for activity totals while retaining genuinely different legs and retransmission work. No bitrate or traffic-to-power conversion is assumed. Allocate to the selected calendar/cohort account and divide D once. | cp_supplier; cp_delivery; cp_calendar; measured interface bytes; D | Matched GB/activity per declared reference flow | `itu-l1410-2024`; `ietf-rfc9111-2022` |
| calc_endpoint | Receipt and optional use | Partition actual physical device states across receipt/write/checks, postreceipt retention/play and all other active/offline/concurrent functions with supported complete denominators. Use measured supply energy and loss bridge once; do not add endpoints already inside site/router supply. In the extension, union duplicate representations of one player/device state, retain real repeated plays and separate devices as resource work, but never multiply download output by plays/people. Keep same-copy cohort and actual/declared modeled support horizon; missing future retention/use remains an explicit incomplete extension. Contract-required primary support remains included separately; delivery-only has no presumed discretionary future playback. | cp_endpoint; cp_calendar; cp_assets; measured device states; D | Native endpoint resources per declared reference flow | `itu-l1410-2024`; `ietf-rfc9317-2022` |
| calc_utilities | site_utilities | Diesel follows actual stock/mass bridge; fossil CO2=sum calibrated load-specific kg/h*actual matching h, including tests/startups. R134a boundary is represented equipment plus fresh/recovered on-site storage: E=B0+P_in+I_asset-B1-P_out-W_out-O_asset. B0/B1 include installed/storage stocks; P_in external bulk product, P_out usable bulk product exported, W_out bulk recovered waste exported, I_asset/O_asset charge contained in entering/leaving equipment. Factory precharge inside a complete equipment LCI is an inventory inflow I_asset but not another independent refrigerant-production input; equipment-contained outbound charge is not also bulk P_out/W_out. Drained charge is removed from O_asset, internal recovery/recharge/transfers cancel. Do not infer air loss from purchases; negative/unclosed balances require investigation. Water uses water-component kg: W_makeup+W_other_in=W_blowdown+W_vapour+W_drift+W_other_out+delta_W_storage. For each liquid stream separately W_i=V_i*rho_i*f_water,i with its own temperature/composition, positive finite density and finite fraction in[0,1]; native liquid mass uses m_i*f_water,i, native vapor/drift water kg is already W_i. Compute storage states separately. Keep native input/blowdown m3 and elementary water kg separate, convert each bridge once; do not add mixed raw volumes then one density or dump unknown residual into vapor. Carried solutes need their own species. Put every actual utility row in its stage/calendar pool, then selected-frame allocation/D once. | cp_utilities; stocks and equipment charge; calibrated emissions; native streams/rho/f_water; calendar allocation; D | kg or m3 per declared reference flow | `itu-l1410-2024` |
| calc_normalize | All non-reference rows | For each native row x, selected-frame numerator X_x equals conserved original/rendition contributions plus all attributable direct calendar/supplier/asset resources for that exact frame, after stage substitutions. A_x=X_x/D. The expanded energy/assets/content/utilities formulas already produce this same result and are not allocated/divided again. Fixed reference output1 Item(s) is excluded. All quantities/shares finite; every used D, reference-year bridge, life, reuse/window or load/all-use denominator positive finite, fractions in[0,1]. Zero D or material unresolved pool returns totals/incomplete status, not zero unit burden. A complete-cohort value and annual throughput mean are not silently compared as equivalent lifecycle results. | All collection protocols; frame; conserved resources; D | Native amount per declared reference flow | `itu-l1410-2024` |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |


### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_content | Content/frame | Match content/rendition/tracks/quality/rights and accounting frame before comparison; do not average unlike films into an unqualified item. | cp_reference; cp_delivery |
| dq_temporal | Period closure | Keep annual tables, cohort outcomes, WIP/carry, all calendar pools and original-reuse residuals. Missing support or production evidence remains an explicit completeness gap. | cp_cohort; cp_calendar; cp_creation; cp_reuse |
| dq_physical | Resources | Collect actual meters/devices/lives/masses/freight/repairs, supplier stage coverage, fluid inventories and optional local use; no invented power/life/bitrate or viewers. | Declared collection protocols |


## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| vr_reference | Reference/frame | Require homogeneous content/version/quality/rights, complete local acceptance and exactly1 Item(s), with chosen cohort_complete or calendar_throughput numerator/denominator and positive finite D. No byte/segment/licence/play/person substitutes for complete downloads. | `unsd-cpc3-2025`; `itu-l1410-2024` |
| vr_calendar | Conservation | Reconcile every physical/native calendar pool including no-request idle/holding to cohorts+other+unresolved and show its route into units. Material unresolved residual or uncovered pre/post interval blocks completeness; listing idle only in annual totals is insufficient. | `itu-l1410-2024` |
| vr_history | Creation/reuse | Require true production-window raw Y_c and equipment service/capital/EOL before content alpha; check supplier substitution and complete beneficiary/carry ledgers. Reject applying current W to historical production or all Y_c to a partial annual completion subset. | `itu-l1410-2024` |
| vr_units | Finite quantities and scope | All quantities/fractions finite; used D, year bridges, lives, reuse/support windows, densities/conversions and load/all-use denominators positive finite; fractions in[0,1]. Normalize once, preserve failed/retry work, verify native supplier units and exact asset/EOL/transport and fluid scopes. | `itu-l1410-2024` |
| vr_claim | Claims | Receipt/HTTP/player state does not establish human viewing, legal approval or scientific approval. Delivery-only cannot claim full use lifecycle; annual throughput is not full cohort footprint. Unverified UUIDs, historical resources or future support remain explicit coverage gaps. | `itu-l1410-2024`; `ietf-rfc9111-2022`; `ietf-rfc9317-2022` |


## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Specified complete local-video download inventory with explicit cohort or throughput frame and optional use extension |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Matched recorded-content/quality delivery and accounting boundaries with demonstrated creation/calendar/supplier coverage |
| excluded_use | Generic impact per GB/licence/viewer; unlike-content equivalence; full lifecycle claim from throughput or delivery-only gate; avoided-streaming claim |
| required_metadata | All reference qualifiers; C/P_C/D or W/H_ref/D; production W_prod,c/Y_c; calendar+reuse residual ledgers; actual supplier/asset/endpoint/utility scopes |
| required_quality_disclosure | Measured/modelled scope, unresolved identities/resources/future support, acceptance confidence, hardware/content allocation and frame limitations |
| update_trigger | Changed content/rendition/rights, calendar support/cohort frame, cache/network/supplier/device scope, creation/reuse allocation or actual measured resource states |


## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | UNSD CPC Version3.0 Explanatory Notes,30June2025,PDF441–442 subclasses84331/84332/84341/84342/84391/84392/84393. https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Whole locally downloadable recorded-video category and neighbouring functions; no LCA coefficient |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5.1,7.3.2.3,7.3.3.1,7.3.3.6,7.3.3.8–9. https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual scenarios and optional specific FU, ICT lifecycle and allocation. Cohort/calendar/creation ledgers and fluid equations are declared author methods, not source-prescribed global factors or full-conformity proof |
| ietf-rfc9111-2022 | standard | IETF RFC9111 HTTP Caching,2022,2,3.3–3.4,4.2 introduction,4.3.3. https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional cache/partial/strong-validator/304 context, not complete video acceptance or energy factors |
| ietf-rfc9317-2022 | official_guidance | IETF RFC9317 Operational Considerations for Streaming Media,October2022,Informational,1.1,1.2 opening,3.4. https://www.rfc-editor.org/rfc/rfc9317.txt | Conditional download-and-play/stream, player/consumer and cache-preload/refresh/truncation distinctions; high-bitrate scope does not restrict CPC or supply environmental coefficients |
