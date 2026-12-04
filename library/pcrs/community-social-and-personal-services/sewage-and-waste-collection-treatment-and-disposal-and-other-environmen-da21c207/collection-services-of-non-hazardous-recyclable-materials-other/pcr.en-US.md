---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-other
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Dedicated collection of source-separated retail corrugated cardboard

## 1. Scope and Applicability

This PCR covers a commercial carrier's dedicated collection of source-separated old corrugated containers (OCC) from identified retail receiving or unpacking sites. It covers flattened loose boxes presented in a designated reusable bin or at a documented pickup point, whether service calls are scheduled or requested. The route uses a diesel truck carrying only this recycling stream and may serve multiple retail customers. The service runs through documented unloading and acceptance by the first authorized recycling receiver, with attributable return and service exceptions included. Record the actual customer and receiver specifications for wet, food-soiled and non-corrugated material. Orkney Islands Council's trade service is an example of a provider that collects dry, segregated corrugated material (`orkney-trade-recycling`).

This scope is a subset of CPC 3.0 94229, which includes non-residential collection specifically designed for presorted or commingled non-hazardous recyclables. Residential recycling collection is 94221, and general non-residential refuse collection is 94239. Carrier collection does not deliver a separate preparation, consolidation or storage service (94313) or produce a secondary raw material through contracted recovery (89420). Exclude separate transfer-facility services, baling, industrial sorting, pulping, downstream haul and treatment. Gate inspection and partial acceptance document the transfer. They do not bring receiver operations into the collection inventory (`unsd-cpc3-notes-2025`; `ea-waste-acceptance-tracking`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-non-hazardous-recyclable-materials-other |
| classification_refs | CPC 3.0 94229, narrower |
| covered_products | Dedicated diesel-truck collection of source-separated loose OCC from identified non-residential retail receiving and unpacking sites |
| excluded_products | Residential recycling, mixed general waste, multimaterial collection, independent baling or consolidation, conversion into secondary feedstock, recycling and disposal |
| representative_product | Dedicated collection of source-separated retail corrugated cardboard |
| production_route | Depot dispatch → retail loading and stop handling → same-stream multipoint haul → receiver weighing, acceptance and unloading → attributable return |
| market_state | Collection service completed at documented accepted handoff, measured in net kilograms of the accepted OCC stream as received |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Dedicated collection of the declared retail OCC stream through accepted handoff at the first authorized recycling receiver |
| How much | 1 kg of net accepted OCC as received, on the receiver's declared grade basis |
| How well | Dedicated same-stream retail collection, with documented acceptance and measurement of the accepted portion under the actual receiver specification |
| How long or cycle | A declared dispatch cohort whose pickup, retry, downstream handoff and attributable return events are traced through closure |
| reference_flow_link | collection_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Dedicated collection of source-separated retail corrugated cardboard |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | retail origin and pickup-site identifiers; dedicated OCC service and container mode; grade, moisture and contamination acceptance criteria; receiver identifier and authorization; calibrated weighing and matched tare method; dispatch cohort and completion policy; truck, fuel and sharing basis; material custody and any title transfer; reject, return and retry treatment |

Declare all qualifiers in dataset metadata or supporting process records. The mass-quantified service product and the physical accepted waste transfer are distinct exchanges. As-received mass includes ordinary moisture and any incidental material retained under the receiver's specification. Disclose the acceptance limits and report the mass as received.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_accepted_occ` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use a calibrated receiver scale or linked calibrated weights and confirmed acceptance. For a complete unload, deduct matched truck and equipment tare from gross, preferably from the same visit. Adjust a stored tare only with documented configuration, crew and fuel differences. For partial acceptance, use the separately measured accepted portion, or gross minus matched tare minus independently measured retained or separately rejected material. Use consistent equipment and bin tare and convert recorded mass units to kg before aggregation. |
| `origin_mass` | retail pickups and shared motion | Mass | kg | Use calibrated on-board or point-of-pickup net weights for the material added at each stop when assigning shared motion by payload. Keep each retail origin's mass by load and retain measured payload through any partial unload. Report inferred origin mass and carry its uncertainty explicitly if a justified reconstruction is used. |
| `fuel_measurement` | truck fuel and emissions | Volume | L | Reconcile actual fuel used from telematics or a matched fill and stock balance. Keep grade and unit. Convert between litres and cubic metres on a consistent volume basis, or to mass only with a native-unit requirement and documented density for the supplied grade and temperature basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Source-separated loose OCC is presented at an identified retail receiving or unpacking site under the customer collection agreement. |
| starting_condition_role | The carrier takes operational custody of lifted material at loading. Retail unpacking, source separation and activities before presentation are upstream of the collection service. |
| product_classification_scope | Dedicated collection of retail OCC to first authorized recycling receiver acceptance. |
| recursive_input_rule | Link reattempted or redirected material to originating pickup and load IDs. Use the same cohort for its eventual outlet and attributable retry work. A retried payload is counted as newly lifted only on its first admission to the operation. |
| upstream_dataset_requirement | Link diesel supply by actual grade, place and period. Account for direct exhaust once. Declare collection truck, reusable container and other relevant capital or maintenance coverage and use compatible upstream datasets when included. |
| disclosure | Identify customer, carrier, receiver, custody and any title or rebate terms, pickup and receiver grades, in-scope truck operation, return, gate and exception activity, shared resources and facility boundary. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `route_and_stop_work` | Include dispatch, approach, between-stop driving, lifts, onboard equipment used for loading, queueing, carrier unloading, attributable empty return and required service revisits. Separate stop work and moving legs in the route log. A failed stop may consume fuel and time while contributing no mass. | `orkney-trade-recycling`; `glec-framework-3-2` |
| `first_receiver_handoff` | Close the accepted transfer when the first authorized receiver confirms unload and grades the accepted portion. Record custody transfer and contract-specific title separately. Keep receiver processing, storage, baling and onward haul separate, including when billed alongside collection. | `unsd-cpc3-notes-2025`; `ea-waste-acceptance-tracking`; `defra-waste-duty-of-care` |
| `service_exceptions` | Keep a refused set-out at the retailer outside lifted mass. An attempted visit is still a route event. Log full and partial rejects, weigh affected portions, and follow loaded rejects through actual return to the retailer, another authorized outlet, or eligible re-delivery. Keep the truck's handling and movement under the original collection order in this inventory. Exclude separately commissioned downstream transport or treatment. | `orkney-trade-recycling`; `ea-waste-acceptance-tracking`; `defra-waste-duty-of-care` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| retail_occ_route | Retail OCC pickup, haul and accepted handoff | required | Identified commercial origins, dedicated stream and documented receiving gate | foreground | collection_service |

### Process: Retail OCC pickup, haul and accepted handoff (`retail_occ_route`)

#### Inputs

##### Product flows

###### Diesel for route and stop operations (`road_diesel`)

Record the actual fossil diesel grade used, including truck-driven collector equipment and relevant idling. Record diesel blend components consistently with fuel supply and combustion data when the supplied grade is blended.

- Selected flow: Fossil diesel fuel for the collection truck
- Flow property / unit: Volume / L
- Amount rule: Attributed litres of fossil diesel consumed divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `glec-framework-3-2`; `epa-mobile-combustion-2023`

###### Service-provider reusable bin provision (`collection_bin`)

Use this conditional capital exchange for a provider-supplied high-density polyethylene bin when the study includes container provision. Verify bin material and ownership, and attribute measured stock consumption across its documented service life. Record handling of client-owned containers separately in the study's boundary disclosure.

- Selected flow: Reusable high-density polyethylene collection bin
- Flow property / unit: Number of items / Item(s)
- Amount rule: Attributed bin equivalents consumed divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `orkney-trade-recycling`

##### Waste flows

###### OCC loaded at retail pickup (`loose_occ_pickup`)

Track the source-separated stream at first loading, with incidental material reported through load inspection and the downstream mass balance.

- Selected flow: Source-separated old corrugated containers at retail pickup
- Flow property / unit: Mass / kg
- Amount rule: Newly lifted net kilograms for the cohort divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `orkney-trade-recycling`; `defra-waste-duty-of-care`

#### Outputs

##### Product flows

###### Completed collection service (`collection_service`)

The declared product is service delivery measured by accepted OCC, with each accepted portion counted once against a signed or electronic receipt.

- Selected flow: Dedicated collection of source-separated retail corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `ea-waste-acceptance-tracking`

##### Waste flows

###### Accepted OCC delivered (`accepted_occ`)

Account for the physical accepted stream at documented custody transfer, before any later receiver handling or treatment. Keep its accepted mass equal to the mass representing service completion for the cohort.

- Selected flow: Accepted old corrugated containers at the first receiver
- Flow property / unit: Mass / kg
- Amount rule: Accepted net kilograms transferred divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-waste-acceptance-tracking`; `defra-waste-duty-of-care`

###### Wet OCC transferred as reject (`rejected_occ`)

Use this exchange only for a measured wet OCC reject portion actually transferred outside the collector's custody. Loads held pending retry remain in the custody ledger until transferred.

- Selected flow: Rejected wet old corrugated containers at external transfer
- Flow property / unit: Mass / kg
- Amount rule: Net kilograms of wet OCC at the reject outlet divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `orkney-trade-recycling`; `ea-waste-acceptance-tracking`

###### Polyethylene stretch film transferred as reject (`rejected_pe_film`)

Use this exchange only when the acceptance check identifies, separately weighs and documents external transfer of the film. For other verified residuals use separate site-specific atomic rows and retain the underlying release and composition evidence.

- Selected flow: Rejected polyethylene stretch film at external transfer
- Flow property / unit: Mass / kg
- Amount rule: Net kilograms of polyethylene stretch film at the reject outlet divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `orkney-trade-recycling`; `ea-waste-acceptance-tracking`

##### Elementary flows

###### Fossil carbon dioxide in exhaust (`fossil_carbon_dioxide`)

Use the fossil carbon factor applicable to the supplied diesel grade and amount consumed.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed fossil carbon dioxide kilograms divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Fossil methane in exhaust (`fossil_methane`)

Use a factor matched to the truck class, fuel, control technology and evidenced operational activity basis.

- Selected flow: Fossil methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed fossil methane kilograms divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

###### Nitrous oxide in exhaust (`nitrous_oxide`)

Use a separate vehicle-appropriate factor and distinguish exhaust emissions from fuel supply.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed nitrous oxide kilograms divided by accepted cohort kilograms
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-mobile-combustion-2023`

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `direct_then_shared_motion` | Assign customer-specific movements and fuel directly when separable. For the moving pool shared across customer loads, use kg·km by customer from on-board mass and actual leg lengths, including material carried pending rejection or re-delivery. Allocate shared empty approach and return fuel once across the tours they support using the same nonzero associated payload-distance shares. Assign a dedicated empty failed tour directly to its originating dispatch. Where a genuinely shared failed tour has no payload on any leg, use documented dispatch time by service order, with uncertainty disclosed. | `glec-framework-3-2` |
| `stop_and_container_work` | Assign loading, lift, stop idling and wait time to the actual service order first. For a shared stop use measured equipment or idle minutes by order, or actual lift count for comparable cycles. Allocate reusable-bin provision using the actual number of bins and documented service-use fractions over their useful lives. Reconcile direct, shared and excluded activity to source totals and report sensitivity when driver choice is material. | `orkney-trade-recycling`; `glec-framework-3-2` |
| `custody_and_value` | Carry OCC, separately transferred rejects and the product service as distinct exchanges. Record any title transfer, rebate or fee as contract context. The collection inventory makes no recycling-substitution or treatment credit and assigns no service burden to the waste by its sale value. | `unsd-cpc3-notes-2025`; `defra-waste-duty-of-care` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_retail_pickups` | retail_occ_route | retail order and load register | dispatch and stop records | order, origin, stop, truck, load, container, material grade, gross/tare or on-board net, lift count, stationary minutes, refused set-out and return reason | Match driver records to customer dispatch records and scale or lift logs | kg, count, min | every planned stop and revisit | dispatch cohort through closure | named retail pickup sites | Sum newly lifted mass once per material portion and count all attempted stops. Report stops and lifts separately from motion and accepted mass. | linked tickets and dispatch exceptions |
| `cp_receiver_gate` | retail_occ_route | custody and acceptance register | weigh tickets and receiver records | original pickup and load IDs, vehicle, receiver and authorization, gross, tare, portion mass, scale ID, contractual grade, wetness or contamination decision, receipt status, outlet and time | Pair valid calibrated scale tickets with actual unloading, signed or electronic acceptance and all partial rejects or revocations | kg | each receiving attempt and final disposition | each admitted load through closure | collector truck and each transfer gate | Sum accepted mass once by cohort. Sum terminal rejects by evidenced material and disposition. Preserve any mass awaiting closure. | valid tare and calibration checks, receiver decision, waste transfer record |
| `cp_truck_activity` | retail_occ_route | motion and stop resource register | telematics, trip log and fuel records | truck and grade, timestamp, start and end readings, leg distance, cargo by origin, assigned empty legs, stationary and lift minutes, fuel deliveries and stock change | Join GPS or odometer and engine activity to dispatch and receipt logs. Match engine hours and litres to the reported period. | km, min, L | every leg and stop, fuel reconciliation each reporting period | dispatch, retry and attributable return in the closed cohort | depots, sites, route and receiving gates | Sum fuel assigned directly and fuel from independently reconciled motion and stop pools for the matched cohort. | telematics exports, duty and fuel logs, reproducible allocation worksheet |
| `cp_provider_bins` | retail_occ_route | reusable container stock | bin asset and deployment register | bin ID, confirmed polymer, owner, deployment, replacement, collection uses and documented expected life | Join provider bin deployment and replacement records to the customers and service periods served | Item(s), count | each deployment or stock change | cohort deployments and evidenced lifetime | named retail sites and provider depot | Assign observed bin uses to the cohort as a fraction of verified lifetime uses. Track container tare independently of provision. | invoices or asset records, use and retirement history |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_denominator` | collection_service, accepted_occ | Sum final net accepted kg from unique receipt and portion IDs after voids or corrections. Keep a pooled delivery and its activities within one shared acceptance cohort when the receiver cannot attribute partial decisions to individual origins. Declare customer-level accepted kilograms only with origin-linked measurements and decisions. Hold unresolved loads and their resource activity together until closure. | dispatch cohort and receiver ledger | positive accepted cohort kilograms | `ea-waste-acceptance-tracking`; `defra-waste-duty-of-care` |
| `custody_balance` | loose_occ_pickup, accepted_occ, rejected_occ, rejected_pe_film | Reconcile newly lifted mass plus opening carryover with accepted mass plus terminal rejects by material and outlet, closing carryover, and individually documented mass adjustments. Use a scale- and record-based tolerance and investigate the residual. | pickup and gate weights, disposition and truck contents | mass residual and exceptional dispositions by load | `ea-waste-acceptance-tracking`; `defra-waste-duty-of-care` |
| `pickup_intensity` | retail_occ_route | After retaining directly attributable work and disjoint shared pools, sum each compatible exchange across the matched cohort and divide by accepted cohort kilograms. Divide the total over accepted mass rather than averaging per-tour ratios. Keep zero-acceptance tours inside their originating service cohort. | closed cohort numerator ledger and accepted mass | each exchange per 1 kg reference flow | `ea-waste-acceptance-tracking`; `glec-framework-3-2` |
| `exhaust_quantity` | fossil_carbon_dioxide, fossil_methane, nitrous_oxide | Apply the documented species-specific factor to matching attributed fuel use, distance or other supported activity. Include evidenced stop operation and idle emissions using compatible activity data or disclose the limitation. Keep site and factor units consistent before summing. | fuel used, attributed truck and stop activity, factor scope and units | separate exhaust species masses | `epa-mobile-combustion-2023` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `closed_observation_window` | all cohort activity | Declare the dispatch window and follow associated loads through closure. Keep attributable revisits, missed stops, returns and zero-acceptance tours. Disclose seasonal or service interruptions and evaluate representativeness. | calendar, order and transfer audit trail |
| `grade_and_rejects` | accepted mass and rejects | Preserve receiver criteria, actual decisions, contamination observations, partial rejection or hold history and external dispositions. A wet-load observation alone cannot quantify water content or dry fibre yield. | current specifications, scale tickets and nonconformance records |
| `verified_resources` | truck and containers | Report truck class, fuel, position and time coverage, consumption attribution, container inventory coverage, proxy share and unsupported pollutant or upkeep inputs. Interpret uncertain contributors in sensitivity analysis. | activity reconciliation, asset records, emissions basis and process coverage statement |

Use site-specific records for distances, net loads, stops, fuel intensity, reject rates and bin life. The public practice evidence supplies no transferable quantitative ranges for this service configuration.

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `scope_eligibility` | Require identified non-residential retail origins, source segregation and eligible pickup configuration, dedicated same-stream transport and an authorized first recycling receiver. Reject residential routes, general waste, multi-material collections and inventories that fold independent preparation or treatment into collection. | `unsd-cpc3-notes-2025`; `orkney-trade-recycling`; `defra-waste-duty-of-care` |
| `gate_mass_integrity` | Check unique accepted receipt portions, valid matched tare, confirmed unloading, positive cohort kilograms and separate records for rejects and retry. Require a reconstructed mass balance and investigation of differences above the justified tolerance. Reject use of gross weight, unweighed volumes, estimated capacity or billed amounts as accepted mass. | `ea-waste-acceptance-tracking`; `defra-waste-duty-of-care` |
| `commensurate_route_activity` | Reconcile fuel and movement pools to records and distinguish stop workload from shared motion. Include failures and attributable empty legs once. Flag a positive burden from an unresolved load excluded from the denominator, or an unexplained mismatch between the numerator and denominator cohorts. | `glec-framework-3-2`; `ea-waste-acceptance-tracking` |
| `inventory_use_limits` | Verify atomic exchange identities before native linking. Check that service and physical waste exchanges, exhaust and fuel supply, and facility operation and collection each have their own role. Preserve rejected destinations, emission factor applicability and declarations of unmeasured categories. | `unsd-cpc3-notes-2025`; `epa-mobile-combustion-2023` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | secondary_dataset |
| allowed_use | Comparable dedicated diesel retail OCC routes with evidenced matching pickup mode, receiver grade, activity and cohort basis, within disclosed emissions and capital coverage |
| excluded_use | Residential or mixed waste routing, dry fibre yield, recycled pulp, recycling or avoided disposal credit, stand-alone recovery, full-impact comparisons with material emissions or asset burdens missing |
| required_metadata | Service area, retail origin definitions, dispatch dates and closure, truck and fuel, pickup and receiver specifications, tare and mass basis, legal custody and any title terms, accept and reject routes, allocation and scope |
| required_quality_disclosure | Activity data share and coverage, accepted mass uncertainty, exceptions and disposition, fuel and factor boundaries, bin provisioning, omitted assets, unquantified pollutants and sensitivity to shared activity attribution |
| update_trigger | Material change in origin mix, container and stop configuration, vehicle or fuel, accepted grade or gate, rejection practice or resource attribution |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, pp. 488–489 and 514–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Classification subset and distinction between trade collection, transfer facility services and transformation |
| orkney-trade-recycling | official_guidance | [Orkney Islands Council, Commercial waste terms and conditions, Trade Recycling Collection – Recyclate Guide](https://www.orkney.gov.uk/documents/commercial-waste-terms-and-conditions/html) | Primary collection-operator example for separate dry corrugated boxes, container custody, contamination and refused collection |
| ea-waste-acceptance-tracking | official_guidance | [Environment Agency, Non-hazardous and inert waste appropriate measures, section 3](https://www.gov.uk/guidance/non-hazardous-and-inert-waste-appropriate-measures-for-permitted-facilities/3-waste-pre-acceptance-acceptance-and-tracking) | Example for receiver weighing, traceability and nonconformance records at the service handoff |
| defra-waste-duty-of-care | official_guidance | [Defra and Welsh Government, Waste duty of care code of practice](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | Example of authorized custody and transfer documentation, with local obligations checked for the actual service |
| glec-framework-3-2 | method_factor | [Smart Freight Centre, Global Logistics Emissions Council Framework v3.2, 2025](https://smart-freight-centre-media.s3.amazonaws.com/documents/GLEC_FRAMEWORK_v3.2_21_10_25_1.pdf) | Evidence for road activity, distance and empty running; the stop-attribution rule is specific to this collection method |
| epa-mobile-combustion-2023 | method_factor | [US EPA, Greenhouse Gas Inventory Guidance, Direct Emissions from Mobile Combustion Sources, December 2023](https://www.epa.gov/sites/default/files/2020-12/documents/mobileemissions.pdf) | Species-specific direct combustion accounting and compatible factor bases, without default site factors |
