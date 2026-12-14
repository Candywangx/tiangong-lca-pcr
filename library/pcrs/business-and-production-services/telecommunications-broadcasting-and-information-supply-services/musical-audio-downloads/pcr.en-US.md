---
pcr_id: pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.musical-audio-downloads
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Musical audio downloads

## 1. Scope and Applicability

This PCR covers electronic files containing musical audio recordings that can be downloaded and stored on a local device, the complete CPC3.0 84321 note in `unsd-cpc30-music`. Include actual single tracks, albums, compilations and explicitly supplied musical excerpts, new or reused/live-recorded/studio recordings, actual lossy/lossless formats and download architectures, paid/free promotional or subscription-enabled downloads. A subscription or licence is only a commercial access condition; it does not become the reference output until the specified local copy is accepted. No brand, codec, bitrate, duration or device type is mandatory.

Exclude streaming-only audio service84322, transient streaming buffers without an intended locally retained download object, non-musical podcasts/audiobooks/speech, video downloads, physical media and rights/royalty-only transactions. A separately supplied music excerpt or sample may be the complete promised product, but must have its own identified extent/quality; an incomplete preview of a promised full track is not a successful full-track download. Mixed music/spoken/video bundles require documented component treatment and cannot automatically expand this category to all audio.

Keep licence authorization, payment, request attempts, HTTP/transport success, complete file receipt/integrity, decode usability and actual playback as separate events. Segmented transfer, resume, retries, multiple encodings or duplicate server/receiver logs do not multiply the promised musical object. A complete download is not proof of listening, listening to the end or repeated enjoyment. Technical streaming/download-and-play distinctions in `rfc9317-media` do not supply environmental intensities or determine every commercial classification.

The primary boundary is attributable content composition/performance/recording production, actual release revisions/encoding/package/software, hosting/storage/CDN, networks and local receiving/verification equipment through accepted local delivery, including upstream equipment/capital/EOL. Retain pre-request/inter-request holding, reservations, idle/standby/outages, failed attempts, prefetch and cache fill/refresh/eviction. Post-acceptance local retention, offline/online playback and re-download support are explicitly bounded downstream scenarios or actual contractual support stages; report them separately with actual or labelled estimated use, not assumed playback or infinite support. Existing masters and reused/public-domain recordings are not automatically zero burden.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.telecommunications-broadcasting-and-information-supply-services.musical-audio-downloads |
| classification_refs | CPC3.0 84321 Musical audio downloads; semantic category context is not accepted mapping evidence |
| covered_products | Downloadable locally storable musical recording files, specified whole track/album/compilation or explicitly licensed excerpt, actual encodings/quality and delivery routes |
| excluded_products | Streaming-only/transient-buffer audio, non-musical audio/audiobooks/podcasts, video, physical media, music originals as reference output and rights-only/royalty-only transfers |
| representative_product | One complete locally accepted copy of the defined musical recording package/version and quality; a track and album or excerpt are distinct configurations |
| production_route | Composition/performance/recording master or attributable reused master → revision/encoding/metadata/artwork/QA → origin/cache/CDN/network → local integrity/usability acceptance; disjoint owned/provider stages |
| market_state | Actually delivered musical recording object with traceable use conditions and local storage, not a click, sale, licence grant or listening claim |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver a complete usable local copy of the expressly promised musical recording object |
| How much | One successful accepted package: specified track, album/ordered track set or explicitly supplied music excerpt; Item(s) counts configured packages, not songs listened to |
| How well | Master/release/version, exact track/segment extent and order, audio duration, codec/container, bitrate mode or sample rate/bit depth as applicable, channels, required metadata/artwork/DRM resources, integrity and documented decode/usability acceptance |
| How long or cycle | Matched full submitted-request/authorization cohort through declared completion/failure cutoff and actual supported stages; calendar content/hosting/resource pools independently bounded. No annual rights or listening lifetime implied. |
| reference_flow_link | accepted_download |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Complete musical recording download delivery |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | Item(s) |
| Required qualifiers | complete promised recording object/track list or excerpt extent; master/release/version and use conditions; codec/container/audio duration/bitrate mode or sample rate/bit depth/channels; exact files/resources/hash and bytes; integrity/decode usability and local endpoint; licence/payment/request/receipt/playback event distinction; result kind full cohort or bounded period throughput; cohort entry/cutoff/completion/failed/in-progress bridge; independent calendar scope S and complete content/baseline pools; annual service/usage and zero-output reports; storage/cache/replicas/prefetch; sender/receiver layer/direction; provider/native unit/lifecycle segments; historical master production/beneficiaries; actual devices/lives/mass/stock changes/EOL; downstream retention/playback/support scope; allocation and uncertainty |

One fixed accepted_download output is1 Item(s). The unit is the official Count reference unit and represents one configured complete delivery, not a byte, minute, licence, user or play. Never mix unequal tracks/albums/excerpts, versions, codecs or quality merely because the unit matches. Downstream playback minutes or a subscription entitlement cannot replace delivery count. ITU-T L.1410 permits additional specific service units and annual service use where applicable; this delivery unit is an author-defined category implementation, not a prescribed standard unit. Preserve complete calendar/annual service resources and actual usage reports even when delivery count is zero. For permanently licensed or unknown-term purchases, use the actual promised copy/version and supported scope; do not invent annual rights, future deliveries or infinite life to reduce burdens.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| configured_reference | accepted_download and all inventory | Number of items | Item(s) | One complete specified musical-download package per reference flow; fixed output1 Item(s). Only positive matched accepted count U normalizes other exchanges once. File count, audio duration, bytes, rights, purchases and plays remain separate. |
| observation_windows | all resources | Time | h | Define actual W=[start,end) windows with timestamps/timezone and positive duration H. Calendar S is independently declared from content holding/reservation/service evidence, not short request activity; cohort resources may span years. Historical own production uses its actual original windows before recording-content allocation. |
| content_identity | musical object and acceptance | Recording identity | version; file/resource ID | Bind master/release, ordered tracks or precise promised excerpt and required resource manifest/hash. A supplied excerpt is complete only to that extent; incomplete preview is not complete promised full track. Audio quality and usable local storage must be evidenced, not inferred from file extension, HTTP status or payment. |
| traffic_units | actual transfer ledger | Data quantity | octet; GB | GB=10^9 eight-bit bytes; GiB=2^30bytes. Fix layer/headers/compression/direction/endpoints. Do not add sender and receiver observations of one transfer; separate actual wire/control/retry/prefetch traffic from unique accepted content. No bitrate-to-energy conversion. |
| electrical_units | actual electricity | Energy | MJ | MJ=3.6*kWh. Power/time estimates require actual configuration/state measurements. Provider electricity, UPS/cooling and included end-use grid losses are counted once. |
| electricity_identity | platform_power, creation_power, user_power, support_power | Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`; verified below1kV end-use flow only for matching actual voltage/place/year/consumption mix/delivery-loss scope. Other supplies need separate matched identity. |
| asset_units | all actual hardware/EOL | Number of items; Mass | Item(s); kg | Actual stock-change time pieces and observed holding intersection, including idle/off/repair, use finite evidenced calendar life. Measure kg/Item(s) for each real configuration; kg stock stays same mass basis. Lifecycle EOL equivalent is not actual annual waste. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Defined musical master/release/object/use conditions and actual matched delivery cohort plus independent calendar resource scope, from attributable content production through local acceptance |
| starting_condition_role | Functional scope; an approved inherited master is not a zero-impact gate or waiver of original production |
| product_classification_scope | Downloadable locally storable musical recording files; no automatic inclusion of streams, nonmusical audio, physical media or rights-only sales |
| recursive_input_rule | Record purchased masters/prepared files or provider stages once at exact native interfaces; stop expansion at compatible complete upstream coverage and do not add its content/encoding/device/energy/EOL again |
| upstream_dataset_requirement | Actual recording/content/software, materials/equipment/energy, hosting/CDN/network/local receiver and treatment inventories, with native units, quality, dates and exact included stages; missing layers remain gaps |
| disclosure | Promised object/quality/acceptance, cohort versus throughput result, calendar pools and conservation, historic master and asset allocation, providers/local devices and separate downstream playback/retention/support |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| boundary_content | Include attributable composition/arrangement/performance/recording/mixing/mastering, required package artwork/metadata, actual remaster/revision/transcoding/QA and download/DRM software. Whole master-production supplier or disjoint own resources replace overlapping stages. Shared downloads/streaming/physical releases/formats/channels retain complete beneficiary denominators. Royalty-free/public-domain or previously produced master is not zero; missing historic production is a gap, never invented studio hours. | unsd-cpc30-music; itu-l1410-2024 |
| boundary_ict | Include actual origin/backup/replica/archive/storage/CDN/cache, licensing/payment/authentication, transfer/access/control, local receiving/write/decompression/verification, their manufacture/transport/install/maintenance/EOL and power/cooling/backup. Required studio/instruments/venue/acoustic works/media or further network/device types must be concrete extra atomic inputs where actually outside complete suppliers; listed examples are not a default studio or topology. | itu-l1410-2024 |
| boundary_object | Complete means the actual promised object: whole track/album or clearly defined music excerpt, with required files/metadata/resources and usable local copy under declared conditions. Stream-only buffers, requests, licence/payment or HTTP200/206/304 alone do not prove accepted stored copy. Same-version ranges/resume/retries are reconciled at the receiver with integrity evidence; locally stored service type is assessed on actual function, not filename. | unsd-cpc30-music; rfc9111-cache; rfc9317-media |
| boundary_supply | Keep reserved/idle/prefetch/cache fill-refresh-eviction, failed/corrupt/partial work and outages. Calendar S covers pre-request/inter-request content and infrastructure holding; allocate/conserve these pools, not merely disclose annual totals. Cache hit does not imply zero cache/network/user lifecycle;304 is validation rather than another full musical object. | rfc9111-cache; rfc9317-media; itu-l1410-2024 |
| boundary_supplier | Complete native supplier service or disjoint expanded resource stages are alternatives; separately model baseline/variable work only where actually disjoint. Record actual fixed/mobile/satellite network routes, user device and all included stages. Uncovered space/launch/ground/network/hardware/content/EOL is a gap or supplementary actual inventory, not zero. | itu-l1410-2024 |
| boundary_downstream | Primary delivery ends at complete locally stored usable acceptance; no person is assumed to listen. Post-acceptance retention/playback/deletion/backup and future re-download/DRM support are declared actual or labelled scenario stages with finite dates/uses/energy/device shares; report separate downstream results and any full music-use result only with that supported added scope. Actual contractually required delivery/support work is not hidden by this boundary. Do not add hypothetical plays or call delivery-only results a complete listening lifecycle. | unsd-cpc30-music; itu-l1410-2024; rfc9317-media |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| content | Recording content and file preparation | required | Actual master/revision/artwork/software production; complete supplier or disjoint own work | Historic initial production and actual current work | Per reference flow |
| platform | Origin, storage and musical download delivery | required | Actual origin/cache/cloud/network outside supplier-included stages | Operation and sole complete accepted download output | 1 Item(s) |
| assets | ICT capital and EOL stages | required | Actual own/leased cohorts and uncovered freight/install/EOL stages for linked processes | Actual-date lifetime equivalents or explicit observed EOL | Per reference flow |
| user | Local receiving and verification | required | Actual download-client/access devices and observed/scenario use outside supplier packages | Device/calendar attribution and local-receipt power | Per reference flow |
| support | Music-delivery service support | required | Attributable provisioning/billing/technical support/offices and maintenance | Observed work/travel/compute | Per reference flow |

### Process: Content origination and release production (`content`)

#### Inputs

##### Product flows

###### Content-production low-voltage electricity (`creation_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_creation_power)
  - Upper: max(H_creation_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for creation_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Musical recording master production service (`recording_master`)

One configured actual master-production job, including composition/arrangement/performance/recording/mixing/mastering only as actually covered. Complete supplier stages replace overlapping own resources or other production jobs. Initial or inherited master resources are built from original production windows and attributed through content_attribution; royalty price is not an environmental factor.

- Selected flow: Musical recording master production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Musical recording revision production service (`recording_revision`)

Actual configured remix/remaster/revision work, with source/new version and stage coverage. Distinguish maintenance of the same master from a substantively new production cohort; do not repeat underlying composition/performance automatically.

- Selected flow: Musical recording revision production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

###### Musical release package artwork production service (`package_artwork`)

Actual artwork/cover/required booklet or metadata production outside complete master/provider stage; record exact included content and shared formats/channels. It does not turn the reference output into a book or image product.

- Selected flow: Musical release package artwork production service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_package_artwork)
  - Upper: max(H_package_artwork)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for package_artwork
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Musical audio transcoding and release preparation service (`audio_transcoding`)

Actual configured source-to-target audio job including agreed verification, metadata/package assembly and QA only as covered. Ready compatible files need not be re-encoded. Capture failures and shared versions/formats once; bitrate/size is not energy.

- Selected flow: Musical audio transcoding and release preparation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_audio_transcoding)
  - Upper: max(H_audio_transcoding)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for audio_transcoding
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Musical download-client software development service (`software_creation`)

Actual attributable client/DRM/authentication software production job separate from runtime. Document versions, shared applications/users and finite evidenced reuse; no double-counting platform-included generic software.

- Selected flow: Musical download-client software development service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`


###### Passenger-car recording-production travel (`production_travel`)

Actual recording-project person-km with measured occupancy/routes and matched service LCI. Historic initial trips enter the original production job before recording-content attribution; current revisions use actual resources. Not annual maintenance or capital freight; supplier-included trips excluded.

- Selected flow: Passenger-car recording-production travel
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_content`
- Sources: `itu-l1410-2024`

### Process: Origin, storage and content delivery (`platform`)

#### Inputs

##### Product flows

###### Platform low-voltage electricity (`platform_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_platform_power)
  - Upper: max(H_platform_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for platform_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured virtual-machine hosting service (`cloud_compute`)

Actual VM-hour with vCPU/memory/region/SLA, baseline and lifecycle scope; includes only declared complete cloud stages.

- Selected flow: Configured virtual-machine hosting service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Object storage service, reserved 1GB-hour package (`object_storage`)

One package is1 decimalGB-hour; integrate actual reserved bytes over hours/10^9. Record replicas, backups and retrieval; avoid double-counting included copies or cloud compute.

- Selected flow: Object storage service, reserved 1GB-hour package
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_object_storage)
  - Upper: max(H_object_storage)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for object_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### CDN edge content delivery service, 1GB package (`cdn_delivery`)

One package is1GB at exact provider edge egress layer; actual transfer includes partial/retry/prefetch where billed/physical scope does. This is not count of completed recordings.

- Selected flow: CDN edge content delivery service, 1GB package
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cdn_delivery)
  - Upper: max(H_cdn_delivery)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for cdn_delivery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured CDN edge availability service (`cdn_reservation`)

Actual reserved edge configuration/hour including zero delivery; use only disjoint baseline or a complete provider package, not both.

- Selected flow: Configured CDN edge availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cdn_reservation)
  - Upper: max(H_cdn_reservation)
  - Unit: h
  - Basis: Per reference flow, independently screened by qa_matched_records for cdn_reservation
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Internet data transport service, 1GB package (`network_transfer`)

Actual network handover/layer and complete route;1GB package of measured transport, not a recording. Exclude provider-included CDN/hosting/network segments and include actual fixed/mobile/satellite route stages.

- Selected flow: Internet data transport service, 1GB package
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_network_transfer)
  - Upper: max(H_network_transfer)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for network_transfer
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Configured Internet access availability service (`network_availability`)

Actual access/reserved capacity hours and quality; allocate zero-use baseline physically, not traffic only. Avoid adding full subscribed network service twice.

- Selected flow: Configured Internet access availability service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Configured digital recording licensing and authentication service (`licence_runtime`)

Actual reserved licence/authentication platform hour with user/concurrency scope and included stages; separate runtime from content rights price and initial software production.

- Selected flow: Configured digital recording licensing and authentication service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_supplier`
- Sources: `itu-l1410-2024`

###### Backup diesel (`backup_diesel`)

Calculation rules: `normalize_service`. Include actual tests and outages; fuel supply excludes separately inventoried onsite combustion.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_backup_diesel)
  - Upper: max(H_backup_diesel)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for backup_diesel
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling make-up water (`cooling_water`)

Calculation rules: `water_balance`; `normalize_service`. Actual water-cooled systems only; reconcile storage, liquid streams and water-only releases.

- Selected flow: Tap water
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_water)
  - Upper: max(H_cooling_water)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_water
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Separately purchased R410A make-up (`r410a_input`)

Calculation rules: `normalize_service`. Only separately purchased bulk R410A. Factory precharge inside equipment LCI is not a second bulk input, but its contained mass is an external stock-boundary entry. Other actual refrigerants are separate specific rows.

- Selected flow: Refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`

#### Outputs

##### Product flows

###### Recovered R410A bulk product export (`recovered_r410a`)

Calculation rules: `normalize_service`. Only separately recovered bulk gas accepted as reusable product. Internal storage transfers and charge remaining inside departing equipment are not a second gas export. No automatic avoided-production credit.

- Selected flow: Recovered refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_recovered_r410a)
  - Upper: max(H_recovered_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for recovered_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Complete musical recording download delivery (`accepted_download`)

Fixed output1 Item(s) for one complete promised musical object/quality/version accepted locally. A specified licensed excerpt is complete only for that extent. Never allocate or divide this fixed output; request/rights/payment/HTTP/file acceptance/playback stay distinct.

- Selected flow: Complete musical recording download delivery
- Flow property / unit: Number of items / Item(s)
- Amount rule: 1 Item(s)
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Collection protocol: `cp_function`
- Sources: `itu-l1410-2024`
- Range: Reference output normalization check
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: Item(s)
  - Basis: Qualified reference output per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Waste flows

###### Recovered R410A bulk waste export (`waste_r410a`)

Calculation rules: `normalize_service`. Actual separately exported waste for reclamation/destruction; charged-equipment exit is a separate contained-mass movement unless gas was recovered before exit. Later treatment release is not onsite leakage.

- Selected flow: Waste refrigerant R410A
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_r410a)
  - Upper: max(H_waste_r410a)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_r410a
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling blowdown (`cooling_blowdown`)

Calculation rules: `water_balance`; `normalize_service`. Wastewater sent to treatment, separate from evaporated water and liquid drift; not a direct elementary discharge.

- Selected flow: Cooling tower blowdown wastewater
- Flow property / unit: Volume / m3
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_cooling_blowdown)
  - Upper: max(H_cooling_blowdown)
  - Unit: m3
  - Basis: Per reference flow, independently screened by qa_matched_records for cooling_blowdown
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

##### Elementary flows

###### Cooling evaporation (`water_vapour`)

Calculation rules: `water_balance`; `normalize_service`. Water-only mass, with measured density/composition/storage and all other water outputs supported. Unknown loss is not automatically evaporation; material chemicals in drift are separate species.

- Selected flow: Water vapour, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_vapour)
  - Upper: max(H_water_vapour)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_vapour
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Cooling droplet drift (`water_drift`)

Calculation rules: `water_balance`; `normalize_service`. Water-only mass, with measured density/composition/storage and all other water outputs supported. Unknown loss is not automatically evaporation; material chemicals in drift are separate species.

- Selected flow: Water droplets, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_water_drift)
  - Upper: max(H_water_drift)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for water_drift
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator CO2 (`diesel_co2`)

Calculation rules: `combustion_species`; `normalize_service`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_co2)
  - Upper: max(H_diesel_co2)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_co2
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator NOx (`diesel_nox`)

Calculation rules: `combustion_species`; `normalize_service`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Nitrogen oxides, as NO2, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_nox)
  - Upper: max(H_diesel_nox)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_nox
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Generator PM2.5 (`diesel_pm25`)

Calculation rules: `combustion_species`; `normalize_service`. Use actual engine/load/control-specific measurement or supported species factor and raw fuel consumption. Do not duplicate upstream electricity-generation emissions.

- Selected flow: Particulate matter, below 2.5 micrometres, to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_fuel`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_diesel_pm25)
  - Upper: max(H_diesel_pm25)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for diesel_pm25
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-32 release (`hfc32_air`)

Calculation rules: `refrigerant_release`; `normalize_service`. Use actual whole-boundary release and complete released-mixture fractions, finite/nonnegative and closing to1; chemical mass is not CO2-equivalent mass.

- Selected flow: Difluoromethane (HFC-32), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc32_air)
  - Upper: max(H_hfc32_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc32_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### HFC-125 release (`hfc125_air`)

Calculation rules: `refrigerant_release`; `normalize_service`. Use actual whole-boundary release and complete released-mixture fractions, finite/nonnegative and closing to1; chemical mass is not CO2-equivalent mass.

- Selected flow: Pentafluoroethane (HFC-125), to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_cooling`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_hfc125_air)
  - Upper: max(H_hfc125_air)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for hfc125_air
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: ICT capital and EOL stages (`assets`)

#### Inputs

##### Product flows

###### Rack-mounted release server (`server_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Rack-mounted release server
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Data-storage appliance (`storage_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Data-storage appliance
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Packet router (`router_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Packet router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Ethernet network switch (`switch_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Ethernet network switch
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Stationary lead-acid battery (`battery_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Content-production desktop computer (`creation_desktop_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Content-production desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Content-production computer monitor (`creation_monitor_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Content-production computer monitor
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Studio audio interface (`studio_interface_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate recording-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio audio interface
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_interface_asset)
  - Upper: max(H_studio_interface_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_interface_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio recording microphone (`studio_microphone_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate recording-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio recording microphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_microphone_asset)
  - Upper: max(H_studio_microphone_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_microphone_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio monitor loudspeaker (`studio_loudspeaker_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate recording-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio monitor loudspeaker
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_loudspeaker_asset)
  - Upper: max(H_studio_loudspeaker_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_loudspeaker_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Studio monitoring headphones (`studio_headphones_asset`)

Conditional actual own production device/configuration outside complete master/studio package. Measure count/mass/holding and actual project use. Historical recording work uses its original production window and equipment life before separate recording-content attribution; integrated components and shared uses are deduplicated.

- Selected flow: Studio monitoring headphones
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_studio_headphones_asset)
  - Upper: max(H_studio_headphones_asset)
  - Unit: Item(s)
  - Basis: Per reference flow, independently screened by qa_matched_records for studio_headphones_asset
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Heavy-goods road freight service (`capital_road_tkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods road freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Heavy-goods road vehicle transport service (`capital_road_vkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods road vehicle transport service
- Flow property / unit: Transport performance / vehicle-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Container-ship freight service (`capital_sea`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Container-ship freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Cargo-aircraft freight service (`capital_air`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Cargo-aircraft freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Configured ICT equipment installation service (`capital_install`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Configured ICT equipment installation service
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### ICT equipment installer service (`capital_install_hour`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: ICT equipment installer service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Initial-installation passenger-car crew travel (`capital_crew`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Initial-installation passenger-car crew travel
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`

###### Heavy-goods waste collection road freight service (`eol_road_tkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods waste collection road freight service
- Flow property / unit: Transport performance / tkm
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_eol_road_tkm)
  - Upper: max(H_eol_road_tkm)
  - Unit: tkm
  - Basis: Per reference flow, independently screened by qa_matched_records for eol_road_tkm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Heavy-goods waste collection vehicle transport service (`eol_road_vkm`)

Conditional uncovered linked-cohort stage only. Record actual mode/native LCI quantity, loads/routes/job configuration and supplier scope. Alternative road tonne-km/vehicle-km and installation-job/hour bases replace each other for the same stage. Initial life factor and EOL mode follow capital_attribution; recurring annual maintenance is separate.

- Selected flow: Heavy-goods waste collection vehicle transport service
- Flow property / unit: Transport performance / vehicle-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_capital`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_eol_road_vkm)
  - Upper: max(H_eol_road_vkm)
  - Unit: vehicle-km
  - Basis: Per reference flow, independently screened by qa_matched_records for eol_road_vkm
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

#### Outputs

##### Waste flows

###### Waste studio audio interface (`waste_studio_interface`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio audio interface
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_studio_interface)
  - Upper: max(H_waste_studio_interface)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_studio_interface
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio recording microphone (`waste_studio_microphone`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio recording microphone
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_studio_microphone)
  - Upper: max(H_waste_studio_microphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_studio_microphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio monitor loudspeaker (`waste_studio_loudspeaker`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio monitor loudspeaker
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_studio_loudspeaker)
  - Upper: max(H_waste_studio_loudspeaker)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_studio_loudspeaker
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste studio monitoring headphones (`waste_studio_headphones`)

Lifecycle EOL equivalent of the actual device with measured kg/Item(s) once; not observed-year waste, with actual handling ledger and mutually exclusive EOL model.

- Selected flow: Waste studio monitoring headphones
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_studio_headphones)
  - Upper: max(H_waste_studio_headphones)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_studio_headphones
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste rack-mounted release server (`waste_server`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste rack-mounted release server
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_server)
  - Upper: max(H_waste_server)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_server
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste data-storage appliance (`waste_storage`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste data-storage appliance
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_storage)
  - Upper: max(H_waste_storage)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_storage
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste packet router (`waste_router`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste packet router
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_router)
  - Upper: max(H_waste_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste ethernet network switch (`waste_switch`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste ethernet network switch
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_switch)
  - Upper: max(H_waste_switch)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_switch
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste stationary lead-acid battery (`waste_battery`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste stationary lead-acid battery
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_battery)
  - Upper: max(H_waste_battery)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_battery
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste content-production desktop computer (`waste_creation_desktop`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste content-production desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_creation_desktop)
  - Upper: max(H_waste_creation_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_creation_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste content-production computer monitor (`waste_creation_monitor`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste content-production computer monitor
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_creation_monitor)
  - Upper: max(H_waste_creation_monitor)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_creation_monitor
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Local receiving and verification (`user`)

#### Inputs

##### Product flows

###### Local-receipt low-voltage electricity (`user_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_energy`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_user_power)
  - Upper: max(H_user_power)
  - Unit: MJ
  - Basis: Per reference flow, independently screened by qa_matched_records for user_power
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Portable digital music player (`music_player_asset`)

Actual receiving/local-storage player configuration, not a default receiver or proof of playback. Include only attributable delivery/acceptance device service; later listening is a separately bounded downstream scenario. asset_attribution uses real holding windows and measured mass.

- Selected flow: Portable digital music player
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Tablet computer (`tablet_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Tablet computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Smartphone (`smartphone_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Smartphone
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Laptop computer (`laptop_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Laptop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Desktop computer (`desktop_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Desktop computer
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Household Internet access router (`home_router_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Household Internet access router
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

###### Optical Internet access terminal (`optical_modem_asset`)

Conditional actual cohort only, with unique ID/configuration and measured mass. Includes manufacture/material stages not already in complete supplier/assembly. asset_attribution uses actual observation/holding-date intersection and evidenced calendar life, including idle/off/repair; shared functions are allocated once.

- Selected flow: Optical Internet access terminal
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`

#### Outputs

##### Waste flows

###### Waste portable digital music player (`waste_music_player`)

Conditional lifecycle EOL equivalent for the actual player, not observed annual waste. Measured kg/Item(s) once; actual retirement/storage/treatment ledger remains separate and mode-exclusive.

- Selected flow: Waste portable digital music player
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_music_player)
  - Upper: max(H_waste_music_player)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_music_player
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste tablet computer (`waste_tablet`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste tablet computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_tablet)
  - Upper: max(H_waste_tablet)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_tablet
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste smartphone (`waste_smartphone`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste smartphone
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_smartphone)
  - Upper: max(H_waste_smartphone)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_smartphone
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste laptop computer (`waste_laptop`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste laptop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_laptop)
  - Upper: max(H_waste_laptop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_laptop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste desktop computer (`waste_desktop`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste desktop computer
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_desktop)
  - Upper: max(H_waste_desktop)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_desktop
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste household internet access router (`waste_home_router`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste household internet access router
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_home_router)
  - Upper: max(H_waste_home_router)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_home_router
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

###### Waste optical internet access terminal (`waste_optical_modem`)

Modelled lifecycle EOL equivalent for this physical type, not actual annual waste. Measured kg/Item(s) once; kg stocks unchanged. Retain actual retirement/storage/treatment ledger separately; explicit observed-event model replaces overlapping modelled/supplier EOL.

- Selected flow: Waste optical internet access terminal
- Flow property / unit: Mass / kg
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `modelled_estimate`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Collection protocol: `cp_assets`
- Sources: `itu-l1410-2024`
- Range: Matched-record screening interval
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: min(H_waste_optical_modem)
  - Upper: max(H_waste_optical_modem)
  - Unit: kg
  - Basis: Per reference flow, independently screened by qa_matched_records for waste_optical_modem
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)


### Process: Music-delivery service support (`support`)

#### Inputs

##### Product flows

###### Support low-voltage electricity (`support_power`)

Measured disjoint actual meters/scenario states; only compatible below1kV end-use supply. Retain active/idle/standby and failures; do not duplicate provider electricity or included distribution losses. This UUID applies only to grid-average delivery below 1 kV in China (CN). Count generation, transmission, distribution and included losses once. For other locations or mixes retain measured demand and match a separate supply flow, leaving its identity unresolved until verified.

- Selected flow: Electricity, alternating current `50657322-939c-4829-a87b-47c093bfa6a7`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` (Units of energy `93a60a57-a3c8-11da-a746-0800200c9a66`) / MJ
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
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

###### Passenger-car maintenance travel service (`maintenance_travel`)

Actual observed-period maintenance/support trips, person-km with actual occupancy and route. Not initial capital delivery or EOL hauling; complete supplier trips excluded.

- Selected flow: Passenger-car maintenance travel service
- Flow property / unit: Transport performance / person-km
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

###### Configured music-delivery support virtual-machine service (`support_compute`)

Actual billing/helpdesk/management compute outside complete platform packages; exact VM unit/configuration.

- Selected flow: Configured music-delivery support virtual-machine service
- Flow property / unit: Time / h
- Amount rule: Attributed quantity per reference flow from the linked collection protocol and declared lifecycle model.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per reference flow
- Basis kind: `reference_flow`
- Evidence kind: `calculated_from_collection`
- Collection protocol: `cp_support`
- Sources: `itu-l1410-2024`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| allocation_partition | Subdivide direct work/meter/provider stages first. For each remaining homogeneous pool p and each mutually exclusive temporal slice, f_p=driver_target/sum(driver_all_functions) with a complete compatible physical denominator; Q_attributed=sum(raw_Q_p*f_p). Keep active/load-dependent and reserved/idle baseline pools distinct. Device active time, storage byte-hours, measured CPU/work, reserved capacity and packet traffic apply only to physically related pools, not one universal byte factor. Retain all other works/services/users/formats/channels in denominator. DELIVERY also applies calendar_pool_reconciliation to the complete declared calendar pool, including pre-request/inter-request holding, before cohort normalization; request-active windows never replace that calendar pool. No price-based free=zero assumption; justified fallback economic shares require sensitivity. | itu-l1410-2024 |
| allocation_lifecycle | Apply date/lifetime or actual-event attribution first to raw asset/content/capital stages, then only the still-unapplied physical sharing, then divide once by U. Already supplier-allocated/recording-specific stage data is not allocated again. Track scope/driver/factor ledger at each step. Fixed accepted_download is never allocated/normalized. No automatic recycling/avoided-physical-release credit; treatment model and substitution claims are separately evidenced. | itu-l1410-2024 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_function | platform | complete promised musical-download acceptance | local receiving/version/transaction and resource records | object/master/release/version; ordered tracks/excerpt/audio parameters; required files/hash/DRM/use conditions; intended recipient/copy; licence/payment/request/acceptance/playback event IDs; local storage/integrity/decode evidence; result kind; entry/cutoff; each member terminal status/date/basis; open members/obligations; mandatory-support completion or full included inventory coverage; all failures/partial/resume/retries/prefetch/cache; calendar S/pools/cohort/other outputs/residual; annual totals | Apply profile_denominator with local acceptance evidence or explicitly qualified representative receiving sample; measure uncertainty/coverage and do not extrapolate server HTTP status into local success. Complete cohort or period-throughput scope must match scope_matching. Verify every member terminal outcome and mandatory-support completion/full compatible inventory coverage; cutoff alone cannot close in-progress work or create failure. Open members or unclosed/uncovered support block complete lifecycle results; retain their ledger and use bounded partial/period or explicitly estimated scenario results without invented future output/resources. Build independent calendar S and resource conservation per calendar_pool_reconciliation. Do not invent annual rights, future output or playback; missing acceptance/cohort/baseline support blocks claimed complete result. | Item(s); h; octet | Every object/delivery/version and resource change | Full cohort and independent calendar S; annual slices | Actual source/network/local intended receivers | per reference flow | Manifest/receiving integrity and decode/counters/sampling and conservation |
| cp_energy | all | electricity | meters/state telemetry and provider LCI | meter/topology; voltage/mix/loss; interval kWh; active/idle/off/standby; PUE components; device time states; shared functions; provider coverage | Integrate actual interval meters; unmetered state estimates need measured configuration-specific power/time evidence. Never apply a generic kWh/GB factor or infer listening from powered time. Separate total-facility from IT meters/PUE; count each cooling/UPS component once | kWh; MJ; h | Interval or monthly plus configuration changes | Same resource windows as profile; annual totals retained | Actual sites/content work and user population | per reference flow | Meter calibration; state samples; complete meters/provider overlap map |
| cp_supplier | platform | cloud/storage/CDN/network/authentication | native contracts/counters and supplier LCI | configuration; native unit; replicas/cache layers; reserved vsvariable scope; regions; handovers/layers; actual GB/h/requests; all manufacture/use/EOL/content/user stages; supplier segments | Match actual native units and configuration/quality. Storage1GB-hour package=sum(reserved bytes*hours)/10^9; transfer1GB package=matching measured octets/10^9. Distinguish reserved/used capacity and complete-vs-disjoint baseline/variable models. Trace actual fixed/mobile/satellite access, all lifecycle stages or explicit gaps; do not expand already included segments | h; Item(s); octet; GB | Monthly and supplier/configuration changes | All profile resource windows with zero-use baseline | Actual bounded provider segments | per reference flow | Native invoices/counters and exact stage/segment/replica matrix |
| cp_content | content | master/revision/package/transcode/software | actual original-production project and supplier records | master/release/recording/version/resource IDs; actual composition/arrangement/performance/recording/mix/master/artwork/transcode/software scope; original/revision project dates; own energy/studio devices/instruments/venue/travel; complete supplier job native unit; all download/stream/physical/format/channel beneficiaries; actual release/holding/withdrawal; finite evidenced content life; calendar S/cohort/other-output drivers and unresolved resources | Build each historic own production job at its original project dates, with measured energy/work/travel and equipment/capital/EOL service over that original window; only then apply recording-content life/reuse attribution. A complete supplier master/job replaces its included own stages. Current revision/transcode work uses actual matched dates and includes failed jobs; no automatic repeated master or mandatory re-encoding. Put full release-service equivalents and all pre-request/inter-request holding into calendar_pool_reconciliation, with conserved channel beneficiaries; licensing price/free public domain is not physical burden. Missing historic inventory/life/positive baseline allocation is a gap blocking complete lifecycle delivery. | Item(s); h; kWh; kg; person-km | Every project/job/version and beneficiary change | Original historic windows distinct from finite actual release-service S | Actual production and complete channel beneficiaries | per reference flow | Project/supplier LCI/version/travel/device and conservation ledgers |
| cp_assets | assets; user | each hardware/EOL cohort | physical register and actual treatment records | uniqueID/configuration; measured stock Item(s)/kg; actual install/exit; time slices/stock changes; ongoing proof; total life hours; kg/Item(s); all uses; supplier stages; EOL mode; retirement/storage/treatment masses/dates | Use actual stock-change pieces and half-open observed holding intersection including idle/off/repair. No hypothetical year-end stock*full year. Measure mass per configuration; integrated device/components exclusive. Preserve actual retirement ledger separately from modelled lifetime EOL; use one model per cohort/stage. Add each actual extra host/access-device type as its own specific atomic row, not a combined equipment selector | Item(s); kg; h | Every install/exit/stock change; annual reconciliation | Actual resource windows with dated lifetime evidence | Actual platform/content/user devices outside suppliers | per reference flow | Registers; actual weighing/specification and life evidence; retirement/storage/treatment balance |
| cp_capital | assets | initial freight/install and EOL transport | bills of lading/install/collection records | stage/cohort; native LCI/mode; actual loads/routes/km/return legs; packaging boundary; configured jobs/hours/tools/energy; actual crew/occupancy; covered supplier stages; asset phi; EOL mode/date/carry-in-out | Require complete supplier delivery/install/EOL transport coverage or measured disjoint native stages. Road tkm vsvehicle-km and installationjob vsinstallerhour alternatives are mutually exclusive for one stage; job/hour requires exact configured service LCI. Apply capital_attribution to linked cohort; annual maintenance stays cp_support | tkm; vehicle-km; person-km; Item(s); h; kg; km | Each delivery/install/haul | Actual initial stages may precede observed windows; EOL event/date bridge explicit | Linked asset/cohort stages outside supplier coverage | per reference flow | Loads/routes/occupancy and job logs; native unit/LCI/stage ledger |
| cp_cooling | platform | water/refrigerant and releases | whole-boundary meters/stores/equipment ledger | water in/out/storage; density/water fractions; evaporation/drift; species; installed+store gas opening/closing; bulk/precharged-equipment in; charged-equipment out; recovered external product/waste; transfers; mixture fractions | Close whole-boundary water and installed-plus-store refrigerant balances with actual data. Internal charging/recovery transfers cancel. Factory precharge enters stock but is not second bulk purchase; charged exits and recovered bulk exports are distinct. Separate direct releases from offsite treatment. Unknown residual is unresolved, not assumed evaporation or fixed leakage rate | kg; m3; h | Each event plus monthly/yearly stock closure | Same resource windows; opening/closing on exact dates | Actual water-cooled/R410A systems only; other chemicals/species own cards | per reference flow | Meters; densities/composition; service/weighing and precharge/exit records; conservation checks |
| cp_fuel | platform | diesel and combustion species | fuel stock/meter and stack/engine records | opening/in/out/closing kg; actual tests/load/hours; species-specific measured mass or factors; control/engine scope; upstream included emissions Fuel carbon content and origin by lot, oxidation and capture by source, net measurement boundary, fossil share of net emissions and supporting evidence. | Reconcile actual diesel burned and test/outage operation. Each direct species uses measured emission or applicable species-specific factor times actual fuel once; no carbon mass toCO2e shortcut or duplicated upstream generation Reconcile source-specific releases with the net total on the same boundary. | kg; h | Each fuel/operating event; annual closure | Same resource windows | Actual diesel generator only | per reference flow | Fuel mass balance; stack/engine/control-specific evidence |
| cp_support | support | office/management/maintenance | dated provider/work/travel records | task/configuration; compute hours; office power; actual maintenance trip mode/persons/km/occupancy; supplier inclusions; all supported functions | Attribute actual support to content/platform/user functions with complete drivers. Maintenance person-km preserves actual occupancy/route; never substitute it for initial capital freight. Own/provider complete stages mutually exclusive | h; kWh; person-km | Monthly and event based | Same profile resource windows | Attributable music-delivery/support activities | per reference flow | Work/trip and supplier records; complete sharing ledger |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| profile_denominator | accepted_download | U=N_accepted is the count of complete locally accepted copies of exactly the promised musical object/version/quality in the declared matched cohort or period. Track one logical intended delivery/recipient/copy ID; reconcile all required files/resources, ordered tracks or precisely promised excerpt, byte integrity and usable decoding/local storage under actual conditions. For range/resume, union compatible same-version byte ranges using integrity/strong-validator evidence. Licence grant, payment, request, HTTP200/206/304, partial preview, prefetch cache fill, duplicate sender/receiver logs, retries or alternate formats do not by themselves add an accepted copy. Separately requested repeated complete local copies count only with distinct actual intended delivery IDs and disclosed policy, not duplicate events; multi-recipient packages use declared recipient/copy boundaries. A paid/free excerpt can be the complete object only with explicit extent, never automatically a full track. Zero/unknown/nonfinite U retains total resources and no successful unit result. Fixed accepted_download remains1 Item(s). No entitlement/year/royalty or playback counter substitutes for U. | cp_function; integrity/decode/local acceptance; intended copy IDs | Actual matched accepted copies U | unsd-cpc30-music; rfc9111-cache; rfc9317-media |
| scope_matching | all inventory except fixed output | Declare result_kind=complete_cohort or period_throughput, recording/version/object and exact matched numerator scope before calculation. complete_cohort uses a submitted-request/authorization cohort with explicit entry and completion/failure cutoff and all direct resources through that horizon, including later retries and actual contractually required support. A complete_cohort lifecycle result requires an evidenced terminal outcome for every cohort member (accepted or genuinely failed/cancelled/expired under actual documented conditions), and all mandatory support within the claimed scope must be completed or fully covered by an evidenced compatible complete support inventory. An arbitrary reporting/cutoff date alone is not actual failure or closure. Any still-in-progress member or unclosed/uncovered required support prevents a complete lifecycle claim; preserve the open obligations and report only a bounded partial/period result or a separately labelled estimated scenario. Do not fabricate future completions/resources or use a future-support assumption as observed closure. Add the cohort allocation of the independently declared complete calendar S pool via calendar_pool_reconciliation, including before/between requests. Track opening/closing in-progress, carry-in/out retries, inherited copies/masters, cache stock and support obligations. Never divide one-year resources by multi-year cohort success. period_throughput instead divides complete same-period attributed resources by same-period completed copies, retaining in-progress/opening/closing ledgers, and is only a throughput mean, not a whole-cohort or individual-copy lifecycle. Use actual disjoint annual slices for cross-year resources; preserve total calendar/annual resources, outputs/attempts, zero-output/idle baseline and uncertainty. Historical initial recording production uses original project windows first; its separate recording-content life/reuse attribution covers complete actual declared release-service S, not short request time. Playback/retention beyond acceptance is an explicitly separate finite actual/labelled scenario, never assumed played or used to increase accepted output; required actual support is still inventoried. | cp_function; complete temporal event/resource/calendar ledger | Matched resource scope and annual/cohort results | itu-l1410-2024; rfc9111-cache; rfc9317-media |
| calendar_pool_reconciliation | musical download; shared release/content/ICT calendar resources | Independently declare a finite calendar production/service scope S with actual start/end and all disjoint holding/service time slices, supported by release/retention/reservation records; it need not be a calendar year and must not be shortened to request activity. For every resource/stage pool p, include all actual holding before the first request and between requests within S: initial-content recording-release-service equivalents from content_attribution, reserved capital/capacity, storage/replicas/cache, standby/power and support. Keep direct request work separate to avoid duplication. Partition the complete pool over mutually exclusive tracked request cohorts and actual other compatible outputs/functions using complete supported physical drivers for that pool, including its baseline (e.g. attributable reservation/capacity-time or maintained storage/availability); active bytes/time alone cannot delete baseline. For each pool and slice, Q_total_p=sum(Q_assigned_to_each_cohort_p)+Q_other_outputs_p+Q_unresolved_p. Record drivers, shares, units and boundaries so every resource portion appears exactly once; sum the slice ledger back to the full S pool. Proven other outputs require actual functional owners and driver evidence, not a bucket for unexplained target burden. For a delivery cohort, add its assigned calendar quantities, even those predating its request entry, to its nonoverlapping direct-event and declared post-delivery resource quantities; normalize this matched total once by its N_accepted. Zero-output pools and unsupported/zero-driver allocations stay explicit unresolved quantities: never invent future deliveries, force a year, renormalize only onto active windows, or discard idle stock. If any target-relevant pool lacks evidenced positive attribution or has unresolved quantity, full lifecycle delivery normalization is unavailable even when N_accepted>0; disclose the gap and only clearly bounded partial/period results. | cp_function; cp_content; actual calendar S; complete baseline/resource/driver ledger; all cohort/other-output IDs | Conserved calendar pools and matched disjoint cohort resource totals before normalize_service | itu-l1410-2024 |
| normalize_service | all inventory rows except accepted_download | Per-reference exchange=already attributed Q_scope/U for the declared delivery object/result kind. Do not apply sharing or life fraction again. Fixed accepted_download remains1 Item(s), never allocated/divided. Invalid/zero U triggers unavailable normalization/manual review; do not remove annual/idle/failed burdens or create a zero-impact service. | profile_denominator U; attributed Q_scope | Quantity per1 Item(s) selected profile | itu-l1410-2024 |
| asset_attribution | all equipment input and hardware waste rows | Partition actual stock changes into nonoverlapping pieces j. a=max(actual holding entry,resource_window_start); b=min(actual holding exit,resource_window_end), or window_end for documented ongoing assets. overlap_h=max(0,b-a). Raw input equivalent=q_stock,j*overlap_h/L_h with finite evidenced positive total calendar life consistent with known age; include idle/off/repair. Sum disjoint windows, never duplicate overlapping cohort windows. Default modelled EOL equivalent uses same phi and measured kg/Item(s), while kg stock stays unchanged; complete treatment/retention fractions apply once. Actual retirement mass/date/storage/treatment ledger is separate. An explicitly justified observed-EOL model uses events inside its matching scope and replaces the same supplier/modelled EOL, not adds. Own/provider/assembly components exclude each other. Physical sharing then normalization each once. | cp_assets; actual dates/stock; measured mass; L_h; EOL mode | Date-supported raw equipment/EOL equivalents | itu-l1410-2024 |
| content_attribution | recording_master, package_artwork, audio_transcoding, software_creation and associated own production resources; recording_revision | Assign every production job to actual initial recording/software cohort or actual current update, with disjoint stage coverage. For own initial production, first build the complete historical job inventory: measure its original project energy/work and attribute its equipment/manufacture/EOL/capital stages over that actual production window with equipment life and sharing; then treat that complete job inventory as q_complete_cohort. Do not also count those historical production assets as current release-operation assets. The two life factors concern distinct objects (production equipment service and subsequent recording-content service), each applied once. Initial raw annual content-stage equivalent=q_complete_cohort*overlap_h/evidenced_total_content_life_h for actual released/held version slices, before still-unapplied allocation across downloads/streaming/physical-release/formats/channels. No infinite life, invented lifetime reader/download count or zero legacy burden. Reconcile known age/withdrawal and update/version replacement, avoid allocating the same creation twice via initial job plus own work or via each rendition. Current update job resources are observed in their matched scope and not multiplied by an initial-edition life factor; content-staged substantial new recording version may use a separately evidenced new cohort. Lifetime alternatives require explicit supported denominator and sensitivity; incomplete historic data remains gap. Then allocation_partition and normalize_service once. | cp_content; content stage dates/life/reuse and supplier map | Content-production resource equivalents and actual update resources | itu-l1410-2024 |
| capital_attribution | capital_road_tkm, capital_road_vkm, capital_sea, capital_air, capital_install, capital_install_hour, capital_crew, eol_road_tkm, eol_road_vkm | Initial full stage quantity for cohort j times phi_j=overlap_h/L_h from asset_attribution; do not multiply a full-cohort shipment/job again by installed count. Split shared loads/jobs once by complete measured chargeable mass/volume/work drivers, then each cohort phi. Native tkm=(actual carried kg/1000)*actual attributable km only with matching LCI; vehicle-km/person-km retain actual routes/return/occupancy scope. No default mass/distance/occupancy or worker-hour factor. EOL lifetime stage uses same phi; observed-EOL hauling uses actual matching event/date with retirement/storage/haul carry-in/out bridge and no second phi. Complete supplier/treatment transport excludes overlapping own stage. Then physical allocation/normalization once; maintenance remains observed-period cp_support. | cp_capital; cohort phi/native stages | Native-unit capital and EOL stage equivalents | itu-l1410-2024 |
| water_balance | cooling_water, cooling_blowdown, water_vapour, water_drift | On a water-only kg basis, total release=opening water+external water in-closing water-external liquid/other water out. Each volume uses actual finite positive density times finite water mass fraction in[0,1]; kg water stays same mass basis. Separately determine vapour and droplet drift from measured/supportable observations; close all other streams/storage including chemicals water. Negative/unexplained residual is error/review, not automatic evaporation. Wastewater treatment is not direct water-to-air release. | cp_cooling; storage/density/composition and releases | Separate water-only mass flows | itu-l1410-2024 |
| refrigerant_release | r410a_input, recovered_r410a, waste_r410a, hfc32_air, hfc125_air | For the whole installed-equipment plus store boundary: release=opening contained mass+external bulk in+precharged equipment in-closing contained mass-external recovered product/waste out-charged equipment out-other evidenced external out. Internal equipment/store charging/recovery transfers cancel. Do not double-count factory charge as bulk purchase or charged exit as recovered export. For species s, mass_s=whole release*actual released-mixture fraction_s; fractions finite nonnegative<=1 and all actual constituents close to1 with uncertainty. Do not silently normalize away missing species or assume leakage composition equals factory blend where fractionation matters. Add other real species as separate atomic rows. Offsite reclamation/destruction emissions are not onsite leakage. | cp_cooling; complete stock/equipment/constituent ledger | Actual chemical mass by released species | itu-l1410-2024 |
| combustion_species | diesel_co2, diesel_nox, diesel_pm25 | Direct species mass is measured stack mass or actual diesel burned*applicable engine/load/control-specific kg species/kg diesel factor, once. Preserve fuel tests/outages; factor uncertainty/units and any carbon-toCO2 conversion evidence are required. No invented universal combustion factors or duplicate upstream electricity generation emissions. For the fossil CO2 row, use only net fossil emissions. In a carbon balance convert fossil carbon actually oxidized to CO2 and deduct corresponding capture once. Use a net fossil measurement or factor directly. For mixed exhaust multiply total net CO2 mass by the evidenced fossil fraction of net emitted CO2 (0 to 1) and report biogenic CO2 separately. Do not substitute the fuel blend ratio, deduct capture again or repeat allocation. | cp_fuel; actual burn and species evidence | Separate direct emission mass | itu-l1410-2024 |
| qa_matched_records | Inventory rows with QA intervals | Divide verified qualifying output by that same positive output to check that the normalized reference equals 1. For each other screened row r, form H_r from at least two verified observations independent of the value under test. Match service profile, process, technology, location, time window, load, material state and allocation boundary. Convert each observation once to the row unit per reference flow using its own positive denominator. Keep record IDs, denominators and versions. Investigate values outside the observed minimum and maximum without clipping or replacing measurements. Insufficient or incompatible observations leave the interval undetermined. Never impute a zero or a default quantity from this screen. | Independent comparable records and qualified output | Row-specific bounds or undetermined status |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_function | function and annual/cohort results | Preserve exact promised object/version/quality, local acceptance and U, result_kind and scope. Annual reports retain total resources, attempts/completions, failed/in-progress/idle work, and cannot merely disclose unallocated baseline. Calendar pools enter unit results and conserve; unsupported relevant positive attribution blocks full lifecycle delivery. Playback/retention are separate actual/labelled downstream scenarios, never assumed completed listening or annual rights. | cp_function; profile_denominator; scope_matching; calendar_pool_reconciliation |
| dq_resources | release and delivery | Resource manifest/hash/version and receiving acceptance reconcile complete declared objects; same-version ranges/duplicates/304/cache not counted as new full works. Remote resources and optional accessibility/media remain explicit. | cp_function; actual manifest/logs |
| dq_content | content/software production | Content original/update/format/channel stages have no overlap and no automatic legacy-zero. Evidenced life/reuse/withdrawal matches actual version age and holding; missing historical resources/forecast life uncertainty is explicit sensitivity. | cp_content; supplier/project and version ledger |
| dq_hardware | devices/capital/EOL | Actual stock-change time pieces, measured mass, total calendar life and stage coverage support hardware and freight/install/EOL values. Empty date intersections are valid zero overlap; actual entry/exit dates remain ordered. Distinguish modelled lifetime waste from observed handling and storage carry-in/out. | cp_assets; cp_capital; actual register/haul/treatment |
| dq_supplier | provider/user overlap | Each stage has one owner/native unit and exact included resources; complete services replace included hardware/power/content/user/EOL, uncovered segments remain gaps. Retain fixed capacity and actual receipt/verification scenario and separately declared downstream playback/retention; unknown use remains explicit. | cp_supplier; cp_energy; full supplier matrix |
| dq_identity | identities/quantity uncertainty | Exact reference and nonverified flow identities remain unresolved until direct confirmation. Count/energy support is not service applicability or scientific approval. Do not invent category-wide amounts/lives/listening rates; specific actual studies must disclose measured amounts, uncertainty, calibration and representativeness. | Manifest gaps; actual records and identity receipts outside canonical content |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| validation_profile | Require exact musical object/version/quality, locally accepted U and complete_cohort or period_throughput result kind; fixed accepted_download stays1 Item(s). Reject licence/payment/request/HTTP or playback substitutes for acceptance, mixed object/quality, invented annual rights or unproven complete lifecycle results. For complete_cohort, check an evidenced terminal outcome for every member and completed or fully inventory-covered mandatory support within the claimed scope. Cutoff alone is not failure/closure; in-progress members or unclosed/uncovered required support prohibit a complete lifecycle claim and require bounded partial/period or separately labelled estimated scenario reporting, with open obligations retained and no invented future outputs/resources. | unsd-cpc30-music; itu-l1410-2024; rfc9111-cache; rfc9317-media |
| validation_conservation | Reconcile resources/versions, recipient/range/duplicate counters, cohort temporal bridge, supplier stage matrix, complete sharing drivers, calendar_pool_reconciliation equality and stock/water/species mass balances. Relevant unresolved calendar pools block complete lifecycle delivery results, including when N_accepted is positive; an unproven other-output bucket cannot hide target-applicable baseline. Do not add both ends of transfer or included supplier/assembly stages. | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_numeric | All amounts, dates/durations, powers, loads, counters, lives, weights, densities and factors must be finite; quantities/weights nonnegative; every used denominator U,L_h,total sharing driver, conversion density or intensity counter is strictly positive. Fractions are finite in[0,1]; complete species/destination mixtures close to1. Invalid negative residuals, missing measurements, unmatched unit/temporal scopes or unknown denominators trigger error/manual review. Empty date overlap may be zero without deleting valid annual/idle resources. | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| validation_scope | All physical extra devices/fuels/chemicals/media and constituents are specific atomic exchanges if actually present; omission is evidenced, not assumed from illustrative inventory. Official low-voltage flow only for actual compatible end-use supply. No invented UUID, range, generic intensity, listening-completion or scientific-approval claim. | itu-l1410-2024; rfc9317-media; rfc9111-cache |
| verify_fossil_origin | Keep fossil CO2 unresolved if provenance is missing. Reject posting an undifferentiated total as wholly fossil. | itu-l1410-2024; rfc9317-media; rfc9111-cache |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Musical-download delivery inventory with attributable content/equipment/provider lifecycle and separately bounded downstream use |
| downstream_use | secondary_dataset; background_dataset |
| allowed_use | Only matching recording/object/version/quality, endpoint and complete-cohort or bounded-period scope; supported full music-use model adds explicit downstream stages |
| excluded_use | Universal impact per song/byte/licence/play, unsupported full lifecycle, unequal album/track/excerpt/format comparison or streaming/physical replacement claim |
| required_metadata | All reference qualifiers; original master/hardware windows; calendar and cohort conservation; content and provider overlaps; actual amounts and accepted U |
| required_quality_disclosure | Unverified identities; missing historical/studio/network/receiver stages; life/mass and sampling uncertainty; unresolved calendar pools; downstream playback/retention/support limitations |
| update_trigger | Master/release/excerpt/encoding/quality, files/DRM, suppliers/routes/devices/mix, holding life/capacity, acceptance/cohort/calendar or evidence changes |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc30-music | official_guidance | UNSD CPC3.0 Explanatory Notes30June2025,printed441,84321 and84322; https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf | Exact musical recording electronic-file/local-storage category; not all audio, no quality/intensity/life factor |
| itu-l1410-2024 | standard | ITU-T L.1410(11/2024),7.2.2.4,7.2.3.5,7.3.3.9; https://www.itu.int/rec/T-REC-L.1410-202411-I/en | Annual service where applicable, specific functions, ICT/service/user lifecycle and shared allocation. Music production, content/cohort/calendar implementations are author methods requiring actual foreground records, not prescribed music coefficients |
| rfc9111-cache | standard | IETF RFC9111 HTTP Caching,June2022,3.3–3.4,4.3.3; https://www.rfc-editor.org/rfc/rfc9111.txt | Conditional incomplete/range response reconciliation, strong validators and304 validation; no full-copy or zero cache lifecycle inference |
| rfc9317-media | standard | IETF RFC9317 Operational Considerations for Streaming Media,October2022,1.1–1.2,3.4; https://www.rfc-editor.org/rfc/rfc9317.txt | Streaming versus download-and-play, endpoint/consumer distinctions, preloading/refresh/truncated caches. High-bitrate streaming technical context does not limit musical downloads or supply energy/playback factors |
