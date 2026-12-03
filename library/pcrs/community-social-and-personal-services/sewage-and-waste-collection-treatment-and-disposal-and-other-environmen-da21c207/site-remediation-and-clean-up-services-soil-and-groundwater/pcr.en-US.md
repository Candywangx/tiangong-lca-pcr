---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-soil-and-groundwater
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Approved-plan soil remediation by excavation through site-cell clearance

## 1. Scope and Applicability

This rule covers on-site implementation of an approved remediation plan for a delineated contaminated soil cell. It applies to excavation of impacted soil above the water table, attributable site handling and controls, and transfer through a documented site gate to a carrier for an eligible external receiver. The excavation milestone requires post-removal soil evidence accepted against the criteria in the site's approved plan and every qualifying load traced to its actual receiver acceptance. Use this route where the plan and applicable legal requirements establish a separable excavation clearance milestone, with any later restoration or stewardship outside that milestone.

CPC 3.0 94413 covers implementation of approved plans for remediation of soil and groundwater on a contaminated site under applicable legislation or regulation. The soil-only excavation route is narrower. Groundwater remediation, in-place soil treatment, pre-approval characterization, remedy design, stand-alone containment or monitoring (94420), ordinary earthmoving and separately supplied transport, treatment or disposal lie outside this profile. Confirmatory sampling and authorized acceptance that complete the excavation milestone are part of this service. The [canonical classification mapping](../../../../../classifications/mappings/cpc-3.0-to-pcr.yaml) records formal acceptance (`unsd-cpc3-notes-2025`).

US EPA sources document the use of confirmatory soil results, matched site and disposal records, and attributable site resources. Apply the actual approved plan, sign-off authority and receiver acceptance criteria for the site. The cited sites supply examples of evidence and decision structure. Quantities and cleanup criteria come from the modeled site (`epa-soil-excavation-2012`; `epa-basin-review-2013`; `epa-frenchtown-work-plan-2017`; `epa-excavation-footprint-2019`).

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-soil-and-groundwater |
| classification_refs | CPC 3.0 94413, narrower |
| covered_products | Approved-plan excavation remediation of a defined above-water-table soil cell, through verified clearance and reconciled transfer to an eligible external receiver |
| excluded_products | Initial assessment, remedy design, ordinary earthmoving, stand-alone monitoring or containment, groundwater work, in-place soil treatment, separately supplied transport and external treatment or disposal, and later restoration or stewardship |
| representative_product | Approved-plan soil remediation by excavation through site-cell clearance |
| production_route | Approved site-cell release to the contractor → excavation and documented site handling → load handover and verified receiver acceptance, with post-removal confirmation and authorized cell clearance |
| market_state | Completed cell excavation service measured by unique accepted soil mass on the dispatch measurement basis, with excavated soil recorded separately as a physical waste transfer |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | On-site soil remediation by approved-plan excavation through verified site-cell clearance and documented waste handover |
| How much | 1 kg of net as-dispatched impacted soil from the cleared cell or defined compatible cell cohort, traced to final acceptance by an eligible receiver |
| How well | The authorized decision confirms the approved post-removal criteria for each cell. Linked receiving records establish the accepted fate of qualifying soil, with all other material fates reconciled. |
| How long or cycle | From authorized release for field implementation through the later of documented excavation clearance and reconciled material fate, covering attributable rework, temporary stock and delays |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Approved-plan soil remediation by excavation through site-cell clearance |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | site-cell identifier and approved plan revision, governing jurisdiction and approval reference, soil contamination profile and waste class, excavation extent and route, post-removal criteria with sampling basis and acceptance authority, dates and cohort, dispatch gross and tare weights with moisture condition, site gate and carrier, custody and title with retained legal responsibility, receiver authorization and acceptance evidence with intended management, rejection and return history with rework records, site equipment and controls |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `net_soil_mass` | reference product and soil movements | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Subtract matching tare and any separately measured non-soil packaging or free liquid still in gross mass. Verify vehicle and container configuration and avoid subtracting tare components twice. Use kg and convert documented metric tonnes by multiplying by 1,000. Confirm the original unit for tickets marked only as tons. |
| `dispatch_basis` | final accepted soil mass | Mass | kg | Use net mass from the final qualifying site dispatch, including moisture retained in the soil at dispatch. Record actual moisture condition and any measured moisture with its method and wet or dry basis. Match receiver weights and explain differences from scale, tare, moisture or other documented changes. For partial acceptance use separately measured or substantiated accepted portions on the dispatch basis; keep unresolved differences as gaps. |
| `equipment_fuel_basis` | site diesel consumption | Volume | L | Use liters consumed by the identified on-site equipment. Reconcile metered use or fuel issues to stock changes. Use documented fuel density with its applicable reference conditions when a verified linked dataset requires kg. |
| `release_mass_basis` | environmental releases | Mass | kg | Use a measured emitted mass or an independently documented mass model with release pathway, physical basis, time coverage and uncertainty. Retain ambient concentrations and soil assay results as evidence on their own basis. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An identified in-place soil cell assigned to the contractor for implementation under the effective approved plan and applicable legal requirements |
| starting_condition_role | The pre-existing contaminated soil and recorded site conditions define the object of remediation. Start the physical soil ledger when material is excavated and trace its subsequent handling. Source activities that originally caused the contamination lie upstream of this service. |
| product_classification_scope | On-site excavation, associated site controls and validation of a separable soil excavation milestone, with a documented site gate and actual receiving acceptance |
| recursive_input_rule | Keep source-cell and parent-lot links through excavation, staging, re-excavation, splitting, return and re-dispatch. Record internal movements once in the ledger and record each actual physical boundary crossing. Assign the service quantity once to the finally accepted portion. |
| upstream_dataset_requirement | Link actual purchased diesel, water and materials to compatible supply profiles. Include documented site-attributable equipment mobilization, support and required confirmatory laboratory service on their own evidence bases. Separately link external freight and waste management at the verified handoff where the study includes them. |
| disclosure | Report the start and end events, cell map and plan, operator and sign-off authority, ownership and legal responsibilities, actual carriers and receivers, existing contamination and remaining conditions, inventory applicability and any unresolved fate or data gap. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `approved_implementation` | scope entry and on-site operations | Confirm the work order implements the effective approved soil remediation plan and record the cell, applicable legal requirements and documented release to work. Include the actually attributable excavation, staging, site loading, controls, cleanup of service equipment and completion evidence. | `unsd-cpc3-notes-2025`; `epa-soil-excavation-2012`; `epa-excavation-footprint-2019` |
| `verified_clearance` | excavation milestone | Trace the actual excavation limits and final floor and sidewall verification locations to the approved current criteria, analytes, units, analytical methods and sign-off. Record failed or invalid rounds, further work and applicable plan amendments. Require an authorized decision for the identified cell and record remaining conditions. Open exceedances or unresolved conditions affecting this milestone leave the cell unverified. | `epa-soil-excavation-2012`; `epa-basin-review-2013`; `epa-frenchtown-work-plan-2017` |
| `gate_and_receiver` | soil custody and outlet | End physical on-site handling at documented handover to the carrier. Match manifest and scale tickets to authorization and accepted mass at the named receiver. Record whether title, custody and legal duties pass at that point or remain with the site owner or another party. Record actual waste classes and outlet by lot. Account for downstream transport and each treatment or disposal provider separately. | `unsd-cpc3-notes-2025`; `epa-frenchtown-work-plan-2017` |
| `exceptions_and_releases` | holds, rejects and emissions | Keep uncertain, rejected and returned lots linked to their original cell and disposition, and retain held stock through the observed cut-off. Record actual other waste outlets and each significant release to its receiving compartment. Keep historical contamination, transfers to treatment and releases caused by the service in distinct registers. | `epa-soil-excavation-2012`; `epa-frenchtown-work-plan-2017`; `epa-excavation-footprint-2019` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| soil_cell_excavation | Approved-plan soil-cell excavation and clearance | required | Include operations, verification and actual site exchanges attributed to the same closed cell cohort | foreground | reference_product |

Record excavation, staging, loading, on-site controls and confirmatory work as attributable activities within the same unit process. Track any incidental unimpacted overburden or displaced material separately in the material ledger and its own actual destination exchange. Where observed, add each actual fuel, purchased utility, sampling supply, laboratory service, residual and elementary release as an atomic exchange with its own evidence. Where fate, identity or quantity is unknown, retain the coverage gap. Representative equipment fuel rates, water use, residual shares and release factors are unavailable for the declared route. Use site evidence.

### Process: Approved-plan soil-cell excavation and clearance (`soil_cell_excavation`)

#### Inputs

##### Product flows

###### On-site diesel fuel (`site_diesel`)

Include actual fuel consumed by on-site diesel excavators, loaders or other attributable equipment, including idling, repeats and site support. Subdivide separately documented road haul fuel.

- Selected flow: Diesel fuel delivered for on-site equipment
- Flow property / unit: Volume / L
- Amount rule: Attributed diesel consumed in L / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-excavation-footprint-2019`

###### Water supplied for site controls (`control_water`)

If used, record supplied process water for attributed dust control and equipment washing, with source and quantity evidence. Keep each materially different actual supply as its own exchange.

- Selected flow: Supplied process water for site controls
- Flow property / unit: Volume / m3
- Amount rule: Attributed process water in m3 / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-soil-excavation-2012`; `epa-excavation-footprint-2019`

###### Temporary polyethylene soil cover (`polyethylene_sheet`)

Record documented use of new polyethylene sheet if consumed by this cell's containment activities. For reusable material document stock and allocate actual use over the supported use periods.

- Selected flow: Polyethylene sheet for temporary soil covering
- Flow property / unit: Mass / kg
- Amount rule: Attributed polyethylene sheet mass in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-soil-excavation-2012`

##### Waste flows

###### Physically returned soil (`returned_soil`)

Use this input when rejected soil actually re-enters site custody and crosses back into the site. Retain the original outbound ticket, return weight, waste profile, reopened stock record and eventual fate. Document rejection without physical return in the off-site fate register.

- Selected flow: Rejected excavated impacted soil physically returned to site
- Flow property / unit: Mass / kg
- Amount rule: Net soil kg across actual return movements / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-frenchtown-work-plan-2017`

#### Outputs

##### Product flows

###### Completed site-cell remediation service (`reference_product`)

Use the accepted soil quantity from the completed cell cohort as the basis for the service. Physical waste movements have their own directional exchanges.

- Selected flow: Approved-plan soil remediation by excavation through site-cell clearance
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `epa-basin-review-2013`; `epa-frenchtown-work-plan-2017`

##### Waste flows

###### Excavated soil handed to the carrier (`dispatched_soil`)

Record each actual outbound crossing on its own ticket, including original and repeat dispatches. Instantiate distinct rows where waste identities or destination providers differ. Link any paired physical return and identify which transfer leg reached the receiver. Represent carrier legs and only actual receiver transfers when connecting to treatment.

- Selected flow: Excavated impacted soil handed over to an external carrier
- Flow property / unit: Mass / kg
- Amount rule: Net dispatched kg for physical outbound soil movements / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-soil-excavation-2012`; `epa-frenchtown-work-plan-2017`

###### Equipment washwater sent to treatment (`equipment_washwater`)

When used, record captured washwater that actually crosses the gate for external treatment. Keep held quantities in stock and substantiate any separate discharge under the relevant permit and receiving compartment.

- Selected flow: Contaminated equipment washwater transferred for external treatment
- Flow property / unit: Volume / m3
- Amount rule: Traced washwater volume transferred in m3 / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-soil-excavation-2012`; `epa-excavation-footprint-2019`

###### Discarded polyethylene covering (`spent_polyethylene_sheet`)

Record separately weighed, contaminated spent covering actually transferred to an eligible outlet, with waste status and receipt. Account for retained or reused sheets in the material stock ledger.

- Selected flow: Discarded contaminated polyethylene sheet
- Flow property / unit: Mass / kg
- Amount rule: Net mass of discarded contaminated sheet transferred in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-soil-excavation-2012`; `epa-excavation-footprint-2019`

##### Elementary flows

###### On-site combustion carbon dioxide (`fossil_carbon_dioxide`)

Record direct fossil carbon dioxide from attributable on-site diesel combustion, with measured mass or a factor documented for the actual fuel and declared basis. Check coverage of the fuel or machine datasets before adding direct combustion emissions.

- Selected flow: Fossil carbon dioxide emitted to air by on-site diesel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributed fossil carbon dioxide released to air in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-excavation-footprint-2019`

###### Excavation-generated PM10 (`excavation_pm10`)

Include PM10 from soil handling when the site's supported quantification identifies emitted mass and its time and activity coverage. Identify the air compartment and separate combustion PM10, if supported. Review evidence gaps for significant uncertain air releases, including individual contaminant species where applicable.

- Selected flow: Excavation-generated PM10 released to air
- Flow property / unit: Mass / kg
- Amount rule: Attributed fugitive excavation PM10 released to air in kg / Q
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `epa-soil-excavation-2012`; `epa-excavation-footprint-2019`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `assign_site_effort` | directly attributable and shared work | Assign dedicated resources and emissions by cell work order, equipment meter or shift record first. For shared diesel use, apply measured machine-level consumption where available, or recorded duty hours weighted by supported fuel rates for matching equipment and activities. Assign support, sampling, laboratory work and staging to the cells that caused the demand using documented physical drivers. Reconcile the assigned and excluded shares to project totals, including idle time and rework. Document coverage and uncertainty when using indirect drivers. | `epa-excavation-footprint-2019`; `epa-frenchtown-work-plan-2017` |
| `keep_service_and_waste_distinct` | service, removed soil and residuals | Assign the foreground burden to the verified excavation service. Keep soil and residuals as physical waste exchanges with matched providers. Apply the study's treatment convention at the appropriate linked process and document it. Exclude credits for historical damage removal, avoided disposal, soil reuse and site value from the excavation inventory. | `unsd-cpc3-notes-2025`; `epa-soil-excavation-2012` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_cell_clearance` | soil_cell_excavation | authorized cell and clearance ledger | plan, daily field records, laboratory results and clearance decision | site, cell ID, boundaries, plan revision and approval, excavation extent and dates, criteria and analyte, measured results, unit and basis, test locations, laboratory method and limits, custody links, invalid or failed rounds, rework, sign-off and remaining conditions | Join approved drawings and actual excavation records to the final confirmatory records and authorized decision. Retain the complete history for any reopened cell. | cell identifier, m and assay units as recorded | each cell and every verification round | authorized release through accepted excavation milestone | delineated excavation cell and required verification locations | Identify each documented eligible closure once and retain unresolved cells separately | Signed approval and closure records, laboratory QA, location map and field log |
| `cp_soil_movements` | soil_cell_excavation | stock, gate and receiving ledger | site load register, scale tickets, manifests and receiver receipts | cell and source lot, parent or split links, event ID and status, timestamps, gross, tare, excluded material, unit, moisture condition and method, site stock, waste class, carrier, custody and legal status, receiver authority, receiving weight, rejection, return and final acceptance | Join site movements and stocks by source cell and lot, verify each physical crossing and reconcile dispatch to receiver receipts and their acceptance status. | kg and recorded moisture basis | every movement, weigh event and outlet receipt, and stocktake at each reporting cut-off | first excavation through matched fate, including later receipts and re-dispatch | cell, site staging and gate, with each receiver as external evidence | Reconcile physical movements per accounting window and count a final accepted portion once on its dispatch basis for Q | Scale checks, matched tickets, receiver acceptance, stocktake and hold or return trail |
| `cp_site_resources` | soil_cell_excavation | field equipment, supplies and verification ledger | fuel and meter readings, invoices, operations and sample logs | equipment ID and fuel grade, meter or fuel quantities, stock, shifts and duty, cell assignment, water source and quantity, sheet issue and return, other individual resources, verification effort and subcontract scope, shared activity drivers | Reconcile issues, measured consumption and purchases to site totals. Tie sampled, metered and activity data to the same cells and trace attributable rework and idle duty. | L, m3, kg or documented native activity unit | each shift, meter interval, purchase, issue or verification batch as relevant | mobilization and work through cohort completion, including carryover | equipment, site supplies, staging and attributed verification | Subdivide dedicated demand and allocate shared demand by measured physical driver, with all shares accounted for | Validated meter logs, fuel invoices, stocktake, work orders and named collection periods |
| `cp_residuals_releases` | soil_cell_excavation | residual outlet and service-caused release ledger | waste transfer records, equipment emission evidence and monitoring records | waste ID and class, stock and outlet, transfer amount and units, release identity, activity, source or compartment, quantity or model inputs, coverage and uncertainty, exception event | Confirm actual recipient and fate by outbound record. Tie each direct release to service activity, with a measured mass or documented mass estimation basis, and mark unquantified significant releases. | kg, m3 or declared observed basis | every residual transfer, monitoring interval and release event | site work and service-related exceptions until reconciled closure | excavation, staging, loading, equipment controls and affected compartments | Aggregate each distinct actual material transfer or release once by identity, route or compartment | Outlet receipts, verified analytical or meter evidence, model documentation, and exception register |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `eligible_soil_quantity` | reference_product | For each closed eligible cell, sum the net as-dispatched kg of unique impacted soil portions on their final qualifying dispatch, with accepted recipient evidence. Exclude tare, separate packaging or free liquid, unimpacted excavation, samples or residuals treated separately, held or unresolved masses, and earlier legs of eventually accepted returns. Record all constituent portions and assign a new portion only on documented split. Require a positive finite Q and reconciled soil fates for every included cell. | Verified cell register, matched final site tickets and receiver acceptances, portion history | Positive Q in net as-dispatched kg | `epa-soil-excavation-2012`; `epa-basin-review-2013`; `epa-frenchtown-work-plan-2017` |
| `physical_soil_balance` | dispatched_soil and returned_soil | Reconcile opening stock + new excavated soil + physical returns = physical dispatches + closing stock + separately measured retained samples or other soil removals + independently supported net mass losses. Compare amounts on a compatible mass and moisture basis and account for measured gains with their sign. Confirm new excavation using independent site movement or stock evidence where available, and disclose the uncertainty of survey-based quantities. Review discrepancies against documented measurement uncertainty. Match dispatch and reception, tracking unresolved off-site status separately from site stock. | Stock and movement ledger, site measurement evidence, sample records, scale and moisture evidence, confirmed receipts | Reconciled site balance and off-site disposition register, with gaps and uncertainty | `epa-frenchtown-work-plan-2017`; `epa-excavation-footprint-2019` |
| `normalized_site_inventory` | all non-reference foreground exchanges | Divide each attributable exchange quantity by Q once using the same closed cohort. Retain failed work, repeat excavation, staging and re-dispatch associated with that cohort in its numerator. Separate other cohorts only by documented attribution. Record unresolved work or quantities and review before a complete-service claim. | Q, site fuel and consumable totals, verification effort, actual physical transfers and release quantities | Each non-reference exchange per 1 kg reference flow | `epa-frenchtown-work-plan-2017`; `epa-excavation-footprint-2019` |
| `direct_release_quantity` | fossil_carbon_dioxide, excavation_pm10 and other independently identified releases | Use independently measured released mass or sum measured activity multiplied by matching documented mass factors over covered operating intervals. Check units, operating context and air compartment. Carry only supported direct releases and resolve overlaps with foreground combustion datasets. Keep unsupported significant release quantities unresolved. | Activity, measured release mass or documented factor, coverage and uncertainty | Release mass by substance and receiving compartment, and reported coverage gaps | `epa-soil-excavation-2012`; `epa-excavation-footprint-2019` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_clearance` | scope and cell eligibility | Require a traceable approved plan, the actual excavation boundary, legible analytical QA and sign-off against the criteria effective for the cell. For each decision-critical result, check sampling coverage, laboratory reporting limits, units, wet or dry basis, and the approved decision convention for nondetects. Record open issues and limitations. | Approved plan and change records, georeferenced as-built or equivalent map, laboratory results, QA notes, chain of custody and signed decision |
| `dq_custody_and_mass` | soil cohort and outgoing waste | Trace the original and final lot identities and the receiving status. Check matching tare, site and receiver scales and comparable net bases. Require all stock, refusals, returns and final off-site dispositions to be resolved for cohort closure, and preserve uncertainty and differences. | Site load history, stocktakes, dispatch and receiver tickets, waste authority and facility records, exception log |
| `dq_resources_and_releases` | inventory, providers and manual checks | Identify actual resource coverage, shared duties, test efforts, emissions and residuals for the declared period. Distinguish confirmed absence from missing coverage. Verify native service and exchange identities, properties, units and providers before interoperable release. | Fuel and resource records, emission evidence, site activity and allocation logs, native flow and provider records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_approved_route` | scope and reference service | Require the declared qualifiers, effective approval, delineated cell, documented above-water-table excavation route and separable milestone. Check the actual floor and sidewall evidence, documented resolution of failed rounds, laboratory QA and authorized clearance. Escalate unsupported scope, required sign-offs or remaining conditions that affect clearance. | `unsd-cpc3-notes-2025`; `epa-basin-review-2013`; `epa-frenchtown-work-plan-2017` |
| `validate_unique_accepted_mass` | reference quantity and physical soil flows | Verify positive finite Q, comparable units, coherent tare and source-to-recipient lot mapping. Review discrepancies, split lots, all stock and exception outcomes. Keep final acceptance distinct from a dispatch authorization. Demonstrate that repeat dispatch and return crossings are physically recorded and that each accepted portion contributes to Q once. | `epa-frenchtown-work-plan-2017` |
| `validate_site_inventory` | resources, releases and links | Check matched cell and temporal coverage, fuel, shared attribution and rework. Verify quantity evidence for each significant release, route and receiving compartment, and avoid duplicated combustion emissions. Check legal waste profile and compatibility with the documented provider. Report incomplete data and unresolved links. | `epa-soil-excavation-2012`; `epa-frenchtown-work-plan-2017`; `epa-excavation-footprint-2019` |
| `validate_distinct_boundaries` | interpretation and downstream linkage | Verify that the service is the sole quantitative reference and physical soil and residual transfers match external records. Check the separate carrier and downstream treatment boundaries, that existing contamination remains the declared starting condition, and that avoided burdens and general risk conclusions are excluded. | `unsd-cpc3-notes-2025`; `epa-soil-excavation-2012` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Unit-process inventory for on-site approved-plan soil excavation through verified cell clearance, expressed per 1 kg net as-dispatched soil with verified acceptance |
| downstream_use | Match actual physical waste movements to compatible carriers and to receiver-specific treatment or disposal using linked manifests, class and comparable quantity bases |
| allowed_use | Compare this declared soil-only service where plan, clearance conditions, waste profile, moisture and cohort coverage are comparable |
| excluded_use | Whole-site clearance, remediation design, regulatory or health risk conclusions, groundwater remediation, downstream treatment outcomes, and avoided-contamination or avoided-disposal claims |
| required_metadata | Section 3 qualifiers, site map and legal basis, operative criteria and closure references, quantity and waste fate records, supply and disposal links and site attribution basis |
| required_quality_disclosure | Report scope and intervals, unresolved cases, measurement and sampling uncertainty, moisture and balance treatment, provider coverage and exclusions |
| update_trigger | Material change in approval, cell or criteria, affected soil or waste classification, excavation or control route, custody or receiving arrangement, support inventory or accounting basis |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 514–516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | Approved-plan implementation and neighbouring collection, waste management and stand-alone monitoring scopes |
| epa-soil-excavation-2012 | official_guidance | [US EPA, A Citizen's Guide to Excavation of Contaminated Soil, EPA 542-F-12-007, pp. 1–2](https://www.epa.gov/sites/default/files/2020-06/documents/excvtn_cg_fs_eng.pdf) | On-site excavation and handling, confirmatory testing, soil transfer routes and site control inventory context |
| epa-basin-review-2013 | official_guidance | [US EPA Region 8, Second Five-Year Review Report, Basin Mining Area Superfund Site, May 2013, §§4.2.1–4.2.2](https://semspub.epa.gov/work/HQ/181015.pdf) | Documented floor and sidewall confirmation, site-specific decisions, re-excavation records and limits |
| epa-frenchtown-work-plan-2017 | official_guidance | [Former Frenchtown Mill, EPA-approved Addendum 5 to the Remedial Investigation Work Plan, 22 November 2017, §2.9](https://semspub.epa.gov/work/08/100002482.pdf) | Example of an approved record plan joining delineated excavation, validated results, landfill scale tickets and manifests |
| epa-excavation-footprint-2019 | official_guidance | [US EPA, Green Remediation Best Management Practices: Excavation and Surface Restoration, EPA 542-F-19-002, August 2019, pp. 1–3](https://www.epa.gov/system/files/documents/2022-04/gr_quick_ref_fs_exc_rest_2019.pdf) | Differentiation of on-site equipment from external transport, and evidence context for fuel, air emissions, water, materials and waste coverage |
