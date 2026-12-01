---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-other-hazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Commissioned household hazardous solvent-containing waste paint collection

## 1. Scope and Applicability

Apply this PCR to a separately identifiable municipal service that collects one declared grade of already legally classified hazardous solvent-containing waste paint from residential premises by appointment. The household generated the paint and the program records it in accepted closed containers. Service completion requires first verified custody transfer to a facility authorized to receive the grade, supported by actual net weighing. Establish eligibility with the commissioning or service schedule, booking and residential origin, prior applicable classification, pickup and receiver records. The municipality commissions the service, the household supplies the waste, the collector takes custody at pickup, and the receiver takes custody upon acceptance. Determine title or legal responsibility from the actual agreement and records where applicable. A household fee is optional. A residential address alone cannot establish household origin.

CPC 3.0 subclass 94219 covers collection specifically designed for regulated hazardous waste from non-industrial locations. This PCR covers the narrower combination of household origin, municipal appointment-based pickup, one previously classified grade and an evidenced first acceptance gate. The City of London offers booked household chemical collection including solvent-based paint, and Bromley identifies the City of London as the service provider on its behalf. Greenwich's public register documents a 2020–2025 City of London collection and disposal contract including paints. Universal City's contract §4.10 independently corroborates commissioned residential hazardous waste pickup within a broader municipal service. These sources support the route and institutional roles. Use site records for the actual inventory (`unsd-cpc3-notes-2025`, `city-london-hhw`, `city-london-chemical-sheet`, `bromley-hhw`, `greenwich-hhw-contract`, `universal-city-hhw-contract`).

Exclude workplace and industrial sources (94212 for industrial hazardous collection), medical and biohazardous collection (94211), ordinary mixed household refuse (94231), nonhazardous paint including water-based paint recorded as nonhazardous, other waste grades, and stand-alone self-delivery. Model preparation, consolidation, storage and separate transfer stations (94311), onward transport, treatment, recovery and disposal outside this collection unit. This PCR addresses retrospective environmental accounting for waste already identified under the applicable framework (`unsd-cpc3-notes-2025`, `ea-wm3`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-other-hazardous-waste |
| classification_refs | CPC 3.0 94219, narrower |
| covered_products | Commissioned municipal household pickup for one legally classified hazardous solvent-containing waste paint grade through first authorized receipt |
| excluded_products | Workplace, industrial and clinical waste, other grades, ordinary refuse, stand-alone drop-off and transfer operations, downstream treatment, recovery and disposal |
| representative_product | Commissioned household hazardous solvent-containing waste paint collection |
| production_route | Recorded booked household pickup and collector custody, attributable collection activity, first authorized weighed acceptance and collector closeout |
| market_state | Completed collection service quantified by accepted net paint mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Commissioned residential collection of one declared hazardous solvent-containing waste paint grade through first authorized receipt |
| How much | 1 kg of accepted as-received net paint mass, excluding containers and carrier equipment |
| How well | A dated authorized receiver verifies custody and grade-specific weight for uniquely linked residential-origin pickups |
| How long or cycle | The declared enrolment period of booked attempts followed through custody resolution and attributable collector closeout |
| reference_flow_link | completed_collection |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Commissioned household hazardous solvent-containing waste paint collection |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Municipality and commissioning scope; residential origin and booking cohort; applicable prior hazardous classification and one paint grade; accepted closed-container class and tare basis; authorized first receiver and receipt criterion; fleet and site activity; route attribution and exception closure; weighing uncertainty |

The kg basis quantifies delivered collection service. Record the actual paint custody transfer as a physical waste exchange using the same receiving evidence. Report service and waste separately and do not add their quantities.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `received_net_mass` | reference product and accepted paint | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use actual receiver-verified net paint weight or derive it from actual gross less matching verified tare. Retain scale verification, resolution and uncertainty. Count only independently weighed and identified accepted portions in partial receipts. |
| `tare_and_conversion` | custody and receiving mass records | Mass | kg | Convert readings to kg before subtraction and aggregation. Retain original units and declared tare basis, supported by actual same-configuration weight or a traceable tare record matched to the actual containers and equipment weighed. Exclude unrelated grades. Capacity, density, booking estimates and mixed-load weights cannot establish qualifying net weight. |
| `energy_and_factors` | fleet and site resource records | Volume or Energy | L or kWh | Retain actual fuel grade and native unit and electricity in kWh. Use documented conversions and actual applicable fuel density if the provider or factor requires mass. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One previously classified household hazardous solvent-containing waste paint grade in closed containers recorded as accepted by the program |
| starting_condition_role | Physical waste enters at documented collector custody. Attributable effort starts with the booked attempt and can occur without waste entry. Paint manufacture, household use and waste generation are upstream of this collection foreground. |
| product_classification_scope | Commissioned household pickup and associated collector activity through first authorized and evidenced custody acceptance |
| recursive_input_rule | Preserve original pickup and lot keys for retries, rerouting and reversals. Reconcile before counting each physical portion once. |
| upstream_dataset_requirement | Match actual energy providers by grade or region, time and native unit. Keep purchased supply and direct emissions disjoint. Declare collection capital and other input coverage. |
| disclosure | Report municipality or service area, cohort, fleet, resource and receiver coverage, custody and title where recorded, share driver, exceptions and omissions. Publish aggregated activity and pseudonymous or aggregate identifiers. |

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `collector_boundary` | Include attributable dispatch, depot activity, travel and energy before and between pickups, first delivery, collector-side handoff and attributable empty return or closeout. Include effort for failed attempts, refusals and retries. Restrict receiver activity to evidence of handoff and keep receiver preparation, consolidation, storage, treatment and onward transport outside this unit. | `unsd-cpc3-notes-2025`; `city-london-hhw`; `eu-ilcd-general-lca-2010` |
| `first_custody_gate` | Count first dated acceptance only when the actual authorized receiver verifies custody and positive grade-specific net mass for the same lot or separately weighed accepted portion. Use legally applicable records or equivalent service and receiving records where a specific form does not apply. At a multifunctional facility isolate first acceptance from subsequent facility work. | `unsd-cpc3-notes-2025`; `ea-duty-of-care`; `ea-consignee-return` |
| `exceptions_and_outlets` | Preserve missed pickups, site refusals, rejected or partial receipts, voids, retries, returns, carryover and losses. Track the actual source, responsibility and final outcome for each portion and include attributable effort. Keep undocumented fates open and distinguish accepted, separate terminal transfer, continued custody and documented loss. | `ea-duty-of-care`; `ea-consignee-return`; `eu-ilcd-general-lca-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| collection | Commissioned household pickup and first receiving handoff | required | Booked residential service for the eligible grade with documented actual receiving acceptance | foreground | completed_collection |

### Process: Commissioned household pickup and first receiving handoff (`collection`)

#### Inputs

##### Product flows

###### Road diesel (`collection_diesel`)

Use this row where recorded diesel was consumed. Model any other observed fuel as an individual grade-specific input.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributed litres of road diesel consumed / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca-2010`

###### Purchased grid electricity (`grid_electricity`)

Include metered charging or service-side depot consumption if observed. Reconcile overlapping meter records to one supply quantity.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributed kWh of purchased grid electricity / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `eu-ilcd-general-lca-2010`

##### Waste flows

###### Paint entering collector custody (`paint_picked_up`)

Use matching net pickup measurements or document a reconstruction from independently evidenced custody outcomes. Keep container mass separate.

- Selected flow: Declared household hazardous solvent-containing waste paint at pickup
- Flow property / unit: Mass / kg
- Amount rule: Net paint mass first entering collector custody / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `city-london-hhw`; `ea-duty-of-care`

#### Outputs

##### Product flows

###### Completed collection service (`completed_collection`)

Require verified receiver acceptance, custody and net weighing by accepted portion.

- Selected flow: Commissioned household hazardous solvent-containing waste paint collection
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `greenwich-hhw-contract`; `ea-consignee-return`

##### Waste flows

###### Paint transferred at first acceptance (`paint_received`)

Report actual physical paint transfer. Keep container mass in its ledger and record distinct material exchanges by actual identified container type and fate when applicable.

- Selected flow: Declared household hazardous solvent-containing waste paint accepted at first receiver
- Flow property / unit: Mass / kg
- Amount rule: Accepted net paint mass / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-duty-of-care`; `ea-consignee-return`

###### Rejected paint transferred through a separate outlet (`paint_reject_outlet`)

Use only when paint already in collector custody leaves through a distinct documented outlet. Retained material is carryover. A refusal at the residence is an activity event without material input or output.

- Selected flow: Declared household hazardous solvent-containing waste paint transferred at a separate rejection outlet
- Flow property / unit: Mass / kg
- Amount rule: Net paint mass at separate documented rejection outlets / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-duty-of-care`; `ea-consignee-return`

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_co2`)

Use a constituent-specific direct measurement or an applicable vehicle and duty factor when combustion occurs.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct mass of fossil carbon dioxide / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `uk-ghg-conversion-method`

###### Combustion methane to air (`combustion_ch4`)

Use a constituent-specific direct measurement or an applicable vehicle and duty factor when combustion occurs.

- Selected flow: Combustion methane to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct mass of combustion methane / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `uk-ghg-conversion-method`

###### Nitrous oxide to air (`combustion_n2o`)

Use a constituent-specific direct measurement or an applicable vehicle and duty factor when combustion occurs.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed direct mass of nitrous oxide / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `uk-ghg-conversion-method`

Add observed material inputs, container exchanges, auxiliary wastes and releases as separate identified dataset exchanges where applicable. For incidents retain recorded quantity, constituent, compartment and fate when evidenced. A documented physical residual delivered to a receiver is a waste transfer. Disclose unavailable flows and quantities separately from evidenced absence. No representative site ranges support default fuel intensity, paint loss, route yield or direct emissions.

## 7. Allocation and Co-product Handling

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `recorded_route_share` | Directly assign dedicated effort, including failed attempts. Subdivide shared resources using actual meters, shifts or service activity before allocating an inseparable pool. Use eligible measured activity divided by all measured activity for the same pool and interval. Match the recorded causal driver to the resource, such as aggregate distance for comparable motion, vehicle duty time for shared idling, or equipment time for depot electricity. Keep service for other grades in the shared activity denominator and qualify paint net weight separately. Verify shares sum to one, retain attempted-service effort, and check sensitivity when more than one driver is plausible. Treat a missing defensible driver as an inventory gap. | `eu-ilcd-general-lca-2010`; `uk-ghg-conversion-method` |
| `single_service_output` | Assign all attributable effort to the one service. Represent paint and its containers as physical custody records and exchanges where applicable. Keep subsequent treatment, material recovery and any products outside the service, with no avoided treatment, substitution or recycling credit. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Use site evidence ledgers independently of exchange identities. Restrict exact residential locations and detailed route records to the authorized evidence custodian.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_service | collection | Commissioning, eligibility and custody | Booking and custody ledger | Commissioning record, municipality, cohort date, original attempt, pseudonymous lot and residential origin, existing classification and grade, container class and condition, actual custody roles and outcome | Join municipal commissioning, booking, dispatch and custody records using restricted event and lot keys. | Event counts and record keys | Each first attempt and change of custody | Original enrolment period through closure of linked attempts | Commissioning area, collector and first authorized receiver | Keep one original attempt-key per enrolled event and preserve lot links through later outcomes. | Service schedule, grade record, residential origin, custody and authorization evidence |
| cp_net | collection | Actual received mass | Receiving, weighing and container ledger | Lot, receipt, receiver, receipt date and eligibility, accepted portion, gross, tare and net, weighing unit, scale verification and resolution, tare configuration, container type and count, amendments and uncertainty | Match receiver custody and acceptance to scale and tare records. Require separate mass evidence for the accepted part of a partial lot. | kg net received paint, original weighing units and container count | Each first receipt and amendment | Original cohort through receipt or alternate documented outcome | First authorized receiver and its weighing records | Sum verified accepted net portions once. Reconcile excluded tare and container fate separately. | Original weight and acceptance records, matched configuration and amended receipts |
| cp_activity | collection | Energy and shared effort | Vehicle and site meter ledger | Shift, meter interval, actual fuel by grade, applicable stock change, charging and depot electricity, vehicle type and duty, aggregate distance and time, eligible and other activity, driver, share and capital coverage | Join dispatch, fleet, fuel and meter records by shift or interval. Subdivide direct use before allocating shared use. | L, kWh, aggregate distance or time units, fraction | Each shift or meter interval | Original cohort through attributable closeout | Collector fleet and collector-side depot, including attributable return activity | Sum direct and allocated resources without overlap. Reconcile pool totals and shares. | Meter logs, fleet records and reconciled attribution with sensitivity where needed |
| cp_exceptions | collection | Rejects, rework and losses | Lot closure and exception ledger | Original lot and attempt links, refusal, failed or voided receipt, retry, carryover, separate transfer or return proof, net mass, container fate, loss, constituent, compartment and fate where known | Compare booking, weight, custody and incident records with the final documented outcome. | kg by material, event count | Each failed, corrected or exceptional event | Through closure of original cohort lots or disclosed unresolved closeout | Declared service area, collector custody and documented receiver, return or outlet | Link each portion and its exception effort to the original cohort and preserve reversals. | Superseded receipt, signed or verified custody, corroborated weight and incident evidence |
| cp_exhaust | collection | Direct vehicle emissions | Constituent, factor or measurement ledger | Attributed fuel or duty, fleet class, operating mode, constituent, receiving compartment, direct factor or measured amount, source and year, native unit | Match actual duty to constituent-specific measurements or applicable factor and document coverage. | Recorded activity units and kg by constituent after conversion | Each matched vehicle and activity interval | Same cohort and attributed activity periods | Attributable vehicle duty | Sum only disjoint activities by constituent. Disclose unsupported modes and constituents. | Validated factor applicability, unit match and activity evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted` | completed_collection, paint_received | Convert to kg and use verified actual net or Net = actual gross − matching verified tare. Require Net > 0 and unique authorized acceptance for each enrolled portion. Independently verify net mass for the accepted part of partial lots. Sum eligible and unvoided portions into Q. Failed or voided receipts contribute zero to Q and retain their linked activity. Enrol by original booked attempt and follow receipts through closure. | cp_service, cp_net, cp_exceptions | Q in kg of accepted net paint | `ea-duty-of-care`; `ea-consignee-return` |
| `calc_balance` | paint_picked_up, paint_received, paint_reject_outlet | Opening net paint in custody + newly collected net paint = accepted net paint + separately transferred reject or return + closing net paint in custody + documented net paint loss. Compare independent readings against evidenced uncertainty. Document reconstructed pickup amounts and do not present a reconstructed balance as independent evidence. Reconcile container mass and fate separately. Keep retries linked to original entries. | cp_service, cp_net, cp_exceptions, independent pickup or custody evidence | Net material balance and separate tare and fate ledger | `ea-duty-of-care`; `ea-consignee-return` |
| `calc_pool` | collection_diesel, grid_electricity, fossil_co2, combustion_ch4, combustion_n2o | Attributed amount = direct amount + sum of each shared residual pool times its eligible share. Eligible share = matching eligible driver activity divided by all activity for that driver and pool. Require a positive activity denominator and nonoverlapping pools. | cp_activity including evidence for each residual pool, driver and share | Attributed resource quantity or activity in compatible units | `eu-ilcd-general-lca-2010`; `uk-ghg-conversion-method` |
| `calc_exhaust` | fossil_co2, combustion_ch4, combustion_n2o | For each constituent use a matching direct measurement or attributed activity multiplied by a compatible direct constituent factor. Convert to kg and verify geography, fleet, duty, fuel, period and units. A total CO2 equivalent cannot be used as mass of a specific constituent. Keep fuel supply and direct exhaust disjoint. | cp_activity, cp_exhaust | kg by direct constituent | `uk-ghg-conversion-method` |
| `calc_normalize` | all inventory rows | Sum attributed amounts over the matched cohort and closeout, retaining effort that produced no accepted mass. Divide each total by Q once after confirming Q > 0. The reference output is 1 kg of completed service. | Positive Q, reconciled resources, custody and exceptions | Exchange amount per 1 kg reference flow | `eu-ilcd-general-lca-2010`; `ea-consignee-return` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope` | collection | Confirm municipal commissioning, residential origin, previously classified eligible grade, actual collection and first authorized handoff. Verify custody and responsibility from actual records. | Commissioning record, anonymized origin, prior classification, collector record and receiver authorization and acceptance |
| `dq_mass` | completed_collection, paint_received | Require matched final custody and positive scale-based net mass, verified tare, scale resolution and grade-specific partial acceptance. Evaluate discrepancies against actual measurement uncertainty. | Original weight, confirmation of scale and tare, acceptance and exception ledger |
| `dq_coverage` | collection | Verify cohort coverage, conservation of shared effort and exception closeout. Disclose evidence, representativeness, uncertainty and relevant coverage of capital, containers, energy and releases. | Dispatch, meter and receiver totals, allocation calculation, omissions and uncertainty register |
| `dq_identity` | all inventory rows | Verify specific flow identity, reference unit and provider links before interoperable use. Maintain a distinct record of unverified rows and evidence for genuinely absent exchanges. | Native flow and provider records and data completeness register |

## 9. Validation Rules

| rule_id | Rule | source_ids |
| --- | --- | --- |
| `validate_scope` | Fail eligibility when evidence does not establish commissioning, household origin, prior applicable hazardous grade classification, booked physical pickup or authorized first acceptance. Reject mass inferred from a booking, drop-off, later treatment ticket or unresolved mixed load. | `unsd-cpc3-notes-2025`; `city-london-hhw`; `greenwich-hhw-contract`; `ea-duty-of-care` |
| `validate_mass` | Require one reference output of 1 kg and positive Q from unique accepted net weights. Check tare, original units, grade-specific partial acceptance and material reconciliation. Exclude refused, duplicate, voided and unresolved masses from Q. Mark materially unresolved custody, weighing or cohort closure inconclusive. | `ea-consignee-return`; `eu-ilcd-general-lca-2010` |
| `validate_cohort` | Match vehicle, site resources, emissions, losses and exceptional effort to the same cohort and closeout. Verify shared activity conservation and keep direct emissions disjoint from upstream supply. Disclose missing or inapplicable inputs and how gaps affect completeness. | `eu-ilcd-general-lca-2010`; `uk-ghg-conversion-method` |
| `validate_reporting` | Report coverage, findings and material uncertainty. Verify native identities separately from numerical completeness. Comparative use requires matching grade, gate, route coverage, basis and allocation. | `eu-ilcd-general-lca-2010`; `unsd-cpc3-notes-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific collection unit process quantified as completed service by accepted net paint mass |
| downstream_use | Link at the documented first authorized handoff, with separate units for subsequent activities. |
| allowed_use | Retrospective accounting for the declared cohort. Comparisons require aligned grade, weighing basis, geography, gate, route coverage, allocation and uncertainty. |
| excluded_use | Household disposal instructions, hazardous classification decisions, operational procedures, downstream treatment performance and recycling credits |
| required_metadata | Municipality, cohort, commissioning, declared grade, accepted net and tare basis, authorized receiver role, custody closure, aggregated route and energy activity and allocation |
| required_quality_disclosure | Receipt completeness, scale and tare uncertainty, meter and factor coverage, unresolved flows and outcomes, omitted capital and activities, allocation sensitivity and privacy-preserving reporting |
| update_trigger | Material change in commissioning, grade, tare basis, receiver gate, fleet, site activity, allocation driver or exception accounting |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [United Nations Statistics Division, CPC 3.0 Explanatory Notes, PDF pp. 513–515](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | Non-industrial hazardous collection boundary and separate industrial, clinical, ordinary refuse, transfer and treatment services |
| city-london-hhw | official_guidance | [City of London, Hazardous waste collection, resident chemical collection including paint](https://www.cityoflondon.gov.uk/services/waste-and-recycling/hazardous-waste-collection) | Actual municipal booked residential paint collection |
| city-london-chemical-sheet | official_guidance | [City of London, Hazardous Waste Collection and Disposal Service chemical information](https://www.cityoflondon.gov.uk/assets/Services-Environment/chemical-information-sheet.pdf) | Solvent-based paint within the existing program |
| bromley-hhw | official_guidance | [London Borough of Bromley, Household hazardous waste disposal](https://www.bromley.gov.uk/household-waste-recycling/household-hazardous-waste-disposal) | City of London provision on behalf of the borough |
| greenwich-hhw-contract | official_guidance | [Royal Borough of Greenwich, January 2022 contract variation register, Appendix 11](https://greenwich.moderngov.co.uk/Data/Corporate%20Finance%20%26%20Performance%20Scrutiny%20Panel/202201191800/Agenda/Agenda%20Document%20Pack%20-%20Corporate%20Finance%20%26%20Performance%20Scrutiny%20Panel%20-%2019_01_2022.pdf) | Actual historical inter-authority collection and disposal contract including hazardous waste paint |
| universal-city-hhw-contract | official_guidance | [City of Universal City, Ordinance 525-Z and Frontier Waste Solutions contract, §4.10](https://www.universalcitytexas.gov/DocumentCenter/View/8871/Ordinance-525-Z-2026-Frontier-Waste-Solutions-Contract?bidId=) | Separate residential hazardous waste collection within the broader municipal award |
| ea-wm3 | official_guidance | [UK environment agencies, Waste Classification Technical Guidance WM3](https://www.gov.uk/government/publications/waste-classification-technical-guidance) | Classification evidence for distinguishing hazardous paint from other paint waste |
| ea-duty-of-care | official_guidance | [Environment Agency and Defra, Waste duty of care code of practice](https://www.gov.uk/government/publications/waste-duty-of-care-code-of-practice/waste-duty-of-care-code-of-practice) | Waste transfer roles and distinctions in applicable record types |
| ea-consignee-return | official_guidance | [Environment Agency, Hazardous waste consignee returns](https://www.gov.uk/guidance/hazardous-waste-returns-supplementary-guidance) | Receiver acceptance, grade, quantity and rejection fields where applicable |
| eu-ilcd-general-lca-2010 | official_guidance | [European Commission JRC, ILCD Handbook General Guide for LCA, detailed guidance](https://eplca.jrc.ec.europa.eu/uploads/ILCD-Handbook-General-guide-for-LCA-DETAILED-GUIDANCE-12March2010-ISBN-fin-v1.0-EN.pdf) | Foreground boundaries, subdivision, causal allocation and data quality |
| uk-ghg-conversion-method | official_guidance | [UK DESNZ, Government conversion factors for company reporting and annual methodology](https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting) | Activity and factor bases by direct GHG constituent and disjoint fuel-supply burdens |
