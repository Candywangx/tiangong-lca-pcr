---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-hazardous-medical-and-other-biohazardous-waste
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contracted collection of sealed hazardous hospital sharps waste

## 1. Scope and Applicability

Use this PCR to account retrospectively for externally contracted collection of an already sealed, single solid waste stream from routine non-laboratory hospital care in England. The hospital's existing declaration must establish that the waste is non-medicinally contaminated sharps classified as hazardous. The national classification category alone can cover other material. Require the hospital record to identify the narrower sharps stream separately. No access to the contents is needed for this accounting (`ea-defra-healthcare-waste-classification-2025`).

The UN notes explicitly include specialized sharps collection within the hazardous medical collection subclass. This PCR covers only the hospital service described here. The NHS Supply Chain framework includes sharps removal alongside other services. The NHS trust's service specification records distinct collection and accounting activities, and another trust's public report documents contracted sharps service in use. These sources establish a recognizable purchased service and the need to separate its inventory from other contract components (`unsd-cpc3-notes-2025`, `nhs-sharps-framework-award-2026`, `wwl-nhs-clinical-waste-specification-2025`, `mwl-nhs-waste-report-2025`).

Exclude nonhazardous refuse, non-sharp clinical waste, anatomical material, pathogens or other agent-specific streams, laboratory cultures, specimens, biological or chemical experimental waste, pharmaceuticals, chemically contaminated sharps and radioactive material. Independently supplied consolidation and storage, onward transport after first acceptance, treatment, sterilization and disposal are outside this collection service, even under a bundled contract.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.collection-services-of-hazardous-medical-and-other-biohazardous-waste |
| classification_refs | CPC 3.0 94211, narrower. See the manifest and canonical mapping for the mapping decision. |
| covered_products | Contracted collection of already sealed, generator-declared hazardous sharps without medicinal contamination from routine non-laboratory hospital care in England |
| excluded_products | Nonhazardous refuse, other clinical and hazardous streams, separate consolidation or storage, post-acceptance haulage, treatment, sterilization and disposal |
| representative_product | Contracted collection of sealed hazardous hospital sharps waste |
| production_route | Documented entry into contracted carrier custody followed by documented first authorized acceptance, with resources of unsuccessful and returned jobs attributed to the same collection cohort |
| market_state | Completed collection service verified by the first authorized receiver's acceptance record and matched net mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Contracted collection of eligible sealed hospital sharps waste from carrier custody through first authorized acceptance |
| How much | 1 kg of net accepted eligible waste, as weighed and recorded with documented tare |
| How well | Match generator declaration, carrier custody and receiver acceptance to the same eligible material and verify the receiver's authorization for the declared waste |
| How long or cycle | One declared cohort of collection jobs followed to recorded closure, including attributable failed attempts and returns |
| reference_flow_link | collection_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contracted collection of sealed hazardous hospital sharps waste |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | jurisdiction and generator-declared stream, contracted boundary, deidentified producer and carrier roles, first receiver role and authorization evidence, custody and any title terms, cohort and closure basis, net mass and tare evidence, treatment of rejected and returned quantities, carrier resource coverage and shared resource basis |

Record the required qualifiers in the dataset metadata or an equivalent evidence statement. The service is the quantitative product output. The hospital material remains a waste transfer and has its own flow direction and mass accounting.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_accepted_mass` | reference product and eligible accepted waste | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the matched receiver's traceable net measurement or subtract the documented corresponding tare from the recorded gross measurement. The measurement basis must exclude the container and other non-waste tare once. Deduct no tare again where a record already reports net. For partial acceptance use a separately supported net mass for the accepted portion. |
| `custody_mass_basis` | admitted, accepted and returned waste | Mass | kg | Compare portions on the same as-weighed net basis and convert reported mass units to kg before aggregation. A metric tonne is 1,000 kg. Keep scale resolution and record-based uncertainty. Container counts, invoices, billed weight, nominal payload and mixed-load mass provide no substitute for matched accepted net kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An existing hospital record identifies the eligible waste as already sealed and legally hazardous. An existing custody record shows when the contracted provider assumed responsibility. |
| starting_condition_role | The hospital establishes waste status. Carrier custody starts the contracted foreground chain. Directly attributable carrier work for a collection attempt remains in that job's resource account, including when the attempt did not result in any custody transfer. |
| product_classification_scope | External hospital collection of the one declared sharps stream through the first documented acceptance by a receiver authorized for that stream. |
| recursive_input_rule | Follow repeated or corrected records through the originating collection job. A continuation within the same contracted service adds attributable carrier resources but creates no additional first-custody input or duplicate accepted output. |
| upstream_dataset_requirement | Link evidenced supplies of diesel and electricity to directly modeled activity where used. Treat diesel supply and direct combustion as disjoint scopes. A verified inclusive provider inventory may cover a defined scope under the direct vehicle emissions rule. Record container responsibility and the exclusions. |
| disclosure | Describe contract roles, any title transfer, authorization evidence status, collection component, measurement basis and tracked exceptions using deidentified and aggregated records. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `custody_start` | contract and carrier | Use records to distinguish the hospital as generator, the contracted carrier as custodian and the first authorized receiver as accepting party. Keep ownership and contract liability terms separate from custody. Report the collection component when invoices bundle services. | `wwl-nhs-clinical-waste-specification-2025`, `ea-hazardous-waste-producer-records` |
| `first_acceptance` | carrier and receiver | End the completed collection at the first documented authorized acceptance of the eligible portion. Preserve the accepted waste as a separate waste output. Receiver activities after acceptance, other independently supplied waste services and empty-container provision or servicing are excluded. | `unsd-cpc3-notes-2025`, `nhs-sharps-framework-award-2026`, `ea-hazardous-waste-receiver-records` |
| `exceptions_and_returns` | failed attempts, partial acceptance and returns | A failed job contributes its attributable resource use and zero accepted mass when no acceptance occurs. Account for any custody transfer back out of the carrier only when documented. For a partial or corrected acceptance, count the verified final eligible portion once. Retain the resources of included retries and closed returns within the same cohort. | `wwl-nhs-clinical-waste-specification-2025`, `ea-hazardous-waste-receiver-records` |
| `direct_vehicle_emissions` | vehicle use within collection | Account for direct combustion once for each attributable fossil-diesel activity pool in the matched cohort. Quantify direct fossil CO₂ to air as an elementary exchange for directly modeled activity. A verified inclusive provider inventory may cover a pool if it matches the declared collection component, cohort, fuel and boundary, identifies its direct fossil CO₂ coverage and documents included resources and non-overlap with all separate inputs and emissions. Exclude the local combustion exchange for its covered activity. Retain a separate fuel or electricity supply exchange only for an evidenced disjoint scope. Keep unsupported coverage open. | `ipcc-mobile-combustion-2006`, `sfc-glec-framework-2025` |
| `accounting_limit` | evidence and release boundary | Use deidentified extracts of existing account and custody records. Show coarse service region and aggregated reporting periods. Leave contents, site identifiers, locations, schedules and access details outside the dataset. An unexplained custody or mass gap is incomplete evidence. Assign no inferred waste release, zero release or downstream fate from that gap. | `ea-hazardous-waste-producer-records`, `ea-hazardous-waste-receiver-records` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hospital_sharps_collection | Contracted hospital sharps collection | required | Eligible single stream, documented entry into carrier custody and qualifying first acceptance, with attributed resource records for the declared cohort | foreground | collection_service |

### Process: Contracted hospital sharps collection (`hospital_sharps_collection`)

#### Inputs

##### Product flows

###### Road diesel consumed for the collection service (`road_diesel`)

Include measured road diesel where the carrier's records identify it as consumed within the collection service, including attributable failed jobs and returns. Reconcile purchases to actual consumption and retain the reported fuel grade.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Divide attributed cohort litres of road diesel consumed by the matched positive accepted cohort mass in kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `sfc-glec-framework-2025`

###### Metered electricity supplied for vehicle charging (`vehicle_charging_electricity`)

Include metered electricity for vehicles attributable to the service when used. State the meter boundary and account for overlapping meter and invoice records once.

- Selected flow: Grid electricity delivered to vehicle charging
- Flow property / unit: Energy / kWh
- Amount rule: Divide attributed cohort kilowatt-hours at the declared meter boundary by the matched positive accepted cohort mass in kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `sfc-glec-framework-2025`

##### Waste flows

###### Eligible waste admitted into carrier custody (`admitted_sharps_waste`)

Use the existing records of net eligible waste entering carrier custody. Each portion enters this accounting once under the original job.

- Selected flow: Sealed hazardous hospital sharps waste
- Flow property / unit: Mass / kg
- Amount rule: Divide the cohort's first-admitted net eligible kilograms by its matched positive accepted kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-hazardous-waste-producer-records`, `wwl-nhs-clinical-waste-specification-2025`

#### Outputs

##### Product flows

###### Completed collection service (`collection_service`)

The reference product is the contracted collection service measured by the carrier's eligible net kilograms with matched first acceptance.

- Selected flow: Contracted collection of sealed hazardous hospital sharps waste
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`, `ea-hazardous-waste-receiver-records`

##### Waste flows

###### Eligible waste accepted by the first authorized receiver (`accepted_sharps_waste`)

Record the physical transfer evidenced by the matched acceptance. Its reported net mass supplies the service denominator and its inventory row represents the material transfer.

- Selected flow: Sealed hazardous hospital sharps waste
- Flow property / unit: Mass / kg
- Amount rule: Divide the cohort's unique matched net accepted kilograms by the same positive accepted kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-hazardous-waste-receiver-records`

###### Eligible waste returned to recorded external custody (`returned_sharps_waste`)

Include eligible waste in this row only when the existing record establishes terminal return from the carrier's custody during the original collection job. Intermediate refused or pending receipts remain part of the open custody record until closure.

- Selected flow: Sealed hazardous hospital sharps waste
- Flow property / unit: Mass / kg
- Amount rule: Divide documented terminal returned eligible kilograms by the cohort's matched positive accepted kilograms.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-hazardous-waste-receiver-records`, `wwl-nhs-clinical-waste-specification-2025`

##### Elementary flows

###### Fossil carbon dioxide emitted to air from collection diesel use (`fossil_diesel_co2`)

Use this conditional exchange where directly modeled attributable diesel consumption includes fossil fuel and the direct emissions are outside any verified inclusive provider inventory. Use the unspecified-air compartment for the aggregate vehicle record. The calculation is defined in `diesel_fossil_co2_intensity`.

- Selected flow: carbon dioxide (fossil) `08a91e70-3ddc-11dd-923d-0050c2490048`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Sum measured or compatible-factor-based fossil carbon dioxide in kilograms for the directly modeled cohort activity and divide by the matched positive accepted kilograms of eligible waste.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Collection protocol: `cp_direct_combustion`
- Sources: `ipcc-mobile-combustion-2006`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `direct_assignment` | purchased service and vehicle resources | Assign measured resources that are directly traceable to the contracted collection component first. Traceable collection attempts with no acceptance remain in that component. Treat an invoice as evidence of scope and responsibility. Use measured activity or reconciled consumption for assignment. | `nhs-sharps-framework-award-2026`, `wwl-nhs-clinical-waste-specification-2025`, `sfc-glec-framework-2025` |
| `shared_resource_pool` | remaining shared vehicle resource records | Use non-overlapping pools for each measured resource and comparable vehicle group and period. Use the service's recorded aggregate vehicle-use hours divided by all users' hours for the same measured pool only where hours represent consumption for the comparable vehicle group and duty. Multiply the pool's measured total by that fraction. Check that shares are nonnegative and sum to one across users. Keep the ledger evidence and disclose sensitivity to the sharing basis. Hold any pool lacking a representative driver as a data gap. | `sfc-glec-framework-2025` |
| `waste_transfer_no_credit` | collection product and waste outputs | Deliver one quantitative service product. Account for accepted and returned waste as custody transfers, with no co-product or avoided-treatment credit assigned to either. Link separate downstream services only outside this inventory. | `unsd-cpc3-notes-2025`, `ea-hazardous-waste-receiver-records` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_contract_scope` | hospital_sharps_collection | purchase and scope evidence | contract and audited account extract | deidentified contract and job keys, jurisdiction, producer stream declaration, carrier and receiver roles, receiver authorization status, custody and title terms, container responsibility, separately purchased activities | Cross-check the applicable purchase and transfer terms against the existing declarations and record references in an abstracted register. | record | when scope or contractual responsibility changes | terms applicable during the declared cohort | England, recorded at broad service region and role level | Use one applicable version of the terms per job. Separate the collection component from bundled services. | Versioned contract extract and authorization evidence reference |
| `cp_custody_mass` | hospital_sharps_collection | custody and matched mass ledger | generator declaration, carrier custody and first receiver records | deidentified job and portion keys, eligibility, event sequence, acceptance or return status, measurement unit, recorded net or matched gross and tare, measurement basis and uncertainty, linked corrective record | Match existing job, custody and acceptance records by abstracted keys. Verify the declared mass basis from traceable measurement records and retain exception flags. | kg | each job and each reported custody outcome | defined entry cohort followed to closure | producer, carrier and receiver roles, aggregated service region | Sum portions once per recorded boundary crossing. Retain accepted, returned and unresolved mass separately and count final eligible first acceptance only once. | Matched acceptance record, mass and tare evidence, exception reconciliation |
| `cp_carrier_resources` | hospital_sharps_collection | attributed carrier resource ledger | fuel consumption, charging and aggregate activity records | deidentified pool and job keys, carrier and vehicle group, resource type and grade, measured quantity and unit, meter boundary, attributable failed and return activity, pool totals and allocation evidence | Reconcile actual consumed fuel and metered electricity with the cohort resource account. Verify the declared accounting boundary and exclude overlaps with other services. | L, kWh | each declared resource accounting period | same jobs through closure, including attributable failed attempts and returns | carrier activity at aggregate service region level | Sum each resource separately, with direct quantities and disjoint attributed shares of shared pools. | Recorded consumption, meter or stock reconciliation, coverage and allocation checks |
| `cp_direct_combustion` | hospital_sharps_collection | direct vehicle emissions evidence | deidentified emissions, fuel composition and provider inventory records | cohort and disjoint pool keys, reporting period, documented diesel grade, fossil share and its basis, fuel amount and unit, fossil CO₂ measurement and attribution evidence or factor value, unit, source, version, geography, period and direct boundary, conversion basis, inclusive provider covered components and sources | Match existing measurement or documented factor evidence to the attributed fuel records. For the provider option verify the direct fossil CO₂ and resource coverage against account and cohort records. Assign one evidence route per disjoint activity pool. Sum directly modeled fossil CO₂ in kg before normalization and retain covered provider quantities, overlaps and gaps separately. | kg fossil CO₂ and factor-compatible fuel unit | each covered resource accounting period or evidence revision | same attributed jobs and period through closure | aggregated carrier vehicle group and broad service region | per 1 kg reference flow | Matched fuel and emissions records, factor and conversion references, recorded scope and non-overlap reconciliation |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_accepted_mass` | collection_service, accepted_sharps_waste | Convert recorded amounts to kg. Use confirmed net or the corresponding gross less matched tare. After documented voids and corrections, sum the positive eligible accepted portions once per first documented authorized acceptance. | cp_contract_scope, cp_custody_mass | positive matched accepted mass in kg | `ea-hazardous-waste-receiver-records` |
| `custody_mass_balance` | admitted_sharps_waste, accepted_sharps_waste, returned_sharps_waste | For the declared job cohort after closure, subtract accepted and terminal returned eligible mass from first-admitted eligible mass. Compare the residual with the documented combined measurement uncertainty. Require evidence for every custody closure regardless of residual size. Keep an open or otherwise unexplained portion and its associated resources together in an incomplete cohort. | cp_custody_mass | custody reconciliation and net mass residual in kg | `ea-hazardous-waste-producer-records`, `ea-hazardous-waste-receiver-records` |
| `collection_intensity` | hospital_sharps_collection | For each resource or waste exchange add all attributable quantities for the matched cohort, then divide the total by its positive net accepted kg. Use the same accepted population and closure period across the output and all numerators. | cp_carrier_resources, cp_custody_mass, eligible_accepted_mass | separate amounts per 1 kg reference flow | `sfc-glec-framework-2025`, `ea-hazardous-waste-receiver-records` |
| `diesel_fossil_co2_intensity` | fossil_diesel_co2 | For each directly modeled pool use evidenced measured fossil CO₂ mass or multiply the matched attributed fuel quantity by a compatible direct fossil CO₂ factor after aligning units. For blends apply the fossil share once, either by converting the quantity to the factor's fossil-fuel basis or by using a factor for the actual blend that already accounts for fossil content. Use documented density or net calorific value only when needed to reconcile the factor basis. Sum the result in kg fossil CO₂ across directly modeled pools and divide by the cohort's matched positive accepted net kg. A verified inclusive provider inventory accounts for its pool once under the boundary rule. | cp_carrier_resources, cp_direct_combustion, eligible_accepted_mass | separate kg fossil CO₂ per 1 kg reference flow for directly modeled pools, with provider coverage recorded separately | `ipcc-mobile-combustion-2006` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `matched_and_closed` | cohort representativeness | Define cohort entry and closure, cover all associated attempted jobs and retain any exceptions. Record period and service coverage and disclose if unresolved jobs prevent a representative result. | Aggregate job count by outcome, linked custody records, cutoff reconciliation and documented missing coverage |
| `mass_basis_and_scope` | accepted quantity | Use comparable net mass after matching tare and stream scope at both boundaries. Flag an aggregate ticket that cannot distinguish the eligible accepted portion as incomplete. Suppress small groups when publication could reveal participating facilities. | Traceable mass record abstract and matched authorization and acceptance evidence |
| `resource_quality` | fuel and electricity | State consumption coverage, meter boundaries, direct and allocated shares, missing periods and pool uncertainty. Maintain separate source records for each measured resource. Use the diesel or charging exchange only when that resource is evidenced. Disclose any other material vehicle resource as outside these inventory rows and qualify completeness. Treat missing measurements as gaps. | Reconciled totals, disjoint pools and coverage statement |
| `combustion_quality` | direct and inclusive provider emissions | Keep the actual grade, fossil share basis, fossil-specific measured mass or factor provenance and uncertainties. For provider records disclose the included fuel supply and direct species and substantiate non-overlap. Identify other material emissions separately, including biogenic CO₂ where relevant and material non-CO₂ pollutants. Model each with compatible evidence where available and disclose each material gap and its effect on completeness. | Matched deidentified direct evidence or provider coverage statement, factor and conversion records, separate species and coverage inventory |

Published evidence establishes the category, contract structure and types of custody records. No transferable quantitative range for net payload, rejection, fuel consumption or electricity consumption is established by those sources.

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `scope_match` | study boundary | Require the generator's narrowed stream declaration, documented carrier and receiver roles and evidence of authority for the accepted stream. Exclude aggregate invoices or waste codes as sole proof of eligibility or completion. | `unsd-cpc3-notes-2025`, `ea-defra-healthcare-waste-classification-2025`, `ea-hazardous-waste-receiver-records` |
| `positive_denominator` | reference flow and inventory basis | Require positive net eligible accepted kilograms based on matched measured records and first authorized acceptance. Flag missing or inconsistent tare, duplicate receipts and unsupported partial allocations. Without positive matched kg, retain the records as evidence only. | `ea-hazardous-waste-receiver-records` |
| `closure_and_attribution` | exceptions and carrier resources | Reproduce the custody reconciliation and calculate each resource once for the identical cohort. Check zero-acceptance attempts, retries, terminal returns and overlap between attributed pools and direct records. Open or unexplained custody and resource gaps prevent claiming complete coverage. | `wwl-nhs-clinical-waste-specification-2025`, `ea-hazardous-waste-receiver-records`, `sfc-glec-framework-2025` |
| `combustion_completeness` | attributable diesel activity | Require each in-scope fossil-diesel pool to resolve to quantified fossil CO₂ mass from direct evidence or a verified inclusive provider inventory with matching coverage and documented non-overlap. Reproduce unit conversions and the matched net-kg denominator, confirm the fossil share was applied once, and reconcile fuel-supply and direct-emissions coverage. An unsupported factor, unverified provider total, unresolved overlap or material emissions gap prevents a complete inventory claim. Aggregated CO₂ equivalent alone is insufficient evidence of fossil CO₂ mass. | `ipcc-mobile-combustion-2006`, `sfc-glec-framework-2025` |
| `boundary_and_disclosure` | foreground dataset | Require separate service and waste exchanges, disclosure of excluded lifecycle stages and a deidentified aggregate evidence view. Reject inferred releases or downstream credits derived from discrepancies or acceptance alone. | `unsd-cpc3-notes-2025`, `ea-hazardous-waste-receiver-records` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Collection-stage component in healthcare waste service inventories |
| allowed_use | Use for the equivalent declared stream and first-acceptance boundary after checking period, service, fleet resource and acceptance comparability. |
| excluded_use | Broader mixed medical waste, clinical care, waste treatment or disposal, specific site or operational reconstruction, and comparative claims made without harmonized scope and evidence |
| required_metadata | Jurisdiction, broad region, reporting period, deidentified roles, eligible stream basis, contract perimeter, receiver authorization status, measured net kg basis, cohort and measured resource coverage |
| required_quality_disclosure | Tare and measurement evidence, custody closure and reconciliation, attributed and shared resource coverage, direct combustion evidence and any inclusive provider coverage and non-overlap checks, material species gaps, exclusions and unresolved identity or evidence gaps |
| update_trigger | Change in eligible stream definition, legal jurisdiction, contract components, first-acceptance boundary, mass basis, fleet resource mix or quality of evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 513–514](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | Primary classification evidence for specialized sharps collection and for separating it from independent waste preparation, consolidation and storage |
| ea-defra-healthcare-waste-classification-2025 | official_guidance | [Environment Agency and Defra, Healthcare and related wastes, classification guidance, 2025](https://www.gov.uk/guidance/healthcare-and-related-wastes-how-to-classify#sharps-and-related-waste) | England's existing hazardous legal category for non-medicinally contaminated sharps and distinction from broader healthcare waste categories |
| nhs-sharps-framework-award-2026 | official_guidance | [Find a Tender, Reusable Clinical and Sharps Waste Management, contract record 006332-2026](https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/ocds-h6vhtk-051ddd) | Public record of an awarded NHS collection component bundled with other services. Supports contractual separability, without a collection-only inventory. |
| wwl-nhs-clinical-waste-specification-2025 | standard | [Wrightington, Wigan and Leigh NHS Trust, Clinical Waste Services specification, sections 2c, 2g and 2p](https://www.wwl.nhs.uk/media/FOI/202425/March%202025/10498%20-%20APPENDIX%20A%20-%20Clinical%20Waste%20Services%20Service%20Requirementv2_Redacted.pdf) | Client contract specification for distinguishing consignment, accounts and non-conformance records |
| mwl-nhs-waste-report-2025 | official_guidance | [Mersey and West Lancashire Teaching Hospitals NHS Trust, public board papers, Estates and Facilities Annual Report, section 18.5](https://www.merseywestlancs.nhs.uk/media/.resources/689dfb70a76b48.29852908.pdf#page=137) | Public hospital report documenting a contracted sharps waste service in use |
| ea-hazardous-waste-producer-records | official_guidance | [Environment Agency, Hazardous waste, producer and holder records](https://www.gov.uk/dispose-hazardous-waste/producers-and-holders#records-you-must-keep) | Roles, generator record evidence and correspondence with recipient records in England |
| ea-hazardous-waste-receiver-records | official_guidance | [Environment Agency, Hazardous waste, consignee records](https://www.gov.uk/dispose-hazardous-waste/consignees#records-you-must-keep) | First receiver authorization and acceptance, rejection and mass documentation in England |
| sfc-glec-framework-2025 | method_factor | [Smart Freight Centre, GLEC Framework v3.2, October 2025](https://smart-freight-centre-media.s3.amazonaws.com/documents/GLEC_FRAMEWORK_v3.2_21_10_25_1.pdf) | Primary transport resource data and the separation of direct and aggregated transport activity. Cohort normalization is defined by this PCR. |
| ipcc-mobile-combustion-2006 | method_factor | [IPCC, 2006 Guidelines for National Greenhouse Gas Inventories, volume 2, chapter 3, sections 3.2.1 and 3.2.1.4](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Supports fuel-based direct road combustion accounting, fuel/factor compatibility and the distinction between fossil CO₂, biogenic CO₂ and other combustion emissions. No default factor is adopted. |
