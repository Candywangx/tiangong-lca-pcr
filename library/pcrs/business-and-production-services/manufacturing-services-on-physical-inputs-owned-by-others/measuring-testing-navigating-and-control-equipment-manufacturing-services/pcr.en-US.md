---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.measuring-testing-navigating-and-control-equipment-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Toll manufacture of wired industrial force transducers

## 1. Scope and Applicability

Apply to completed factory work that turns a traceable, previously customer-owned, prepared non-sensing steel load member into a new, complete wired force transducer for routine stationary civilian industrial measurement. The released article must have a distinct wired force-measurement output and a matching first factory acceptance record. A transducer can qualify when the customer's station supplies its external readout. The released transducer itself must already convert applied force into a measurable signal.

For the same job, verify customer title to the principal steel member on receipt and throughout manufacture, customer title to the resulting instrument, an identifiable conversion fee, and documented acceptance and first custody handback at the factory gate. Cite the contract or order and fee evidence alongside matching receipt and release records. The service is the charged factory transformation. Track both the incoming member and the physical instrument returned to its owner as custody exchanges.

CPC 3.0 Division 88 applies to work on physical inputs owned by others, with the output owned by someone other than the service provider and service value based on the fee. Subclass 88745 applies these conditions to measuring, testing, navigating and control equipment manufacture. ISIC Rev. 4 class 2651 corroborates measuring-instrument manufacture. CPC 3.0 group 482 provides goods-side context for the finished measuring instrument. PCB reports prior conversion of customer-supplied bolts for force measurement. Texense documents a finished wired measuring article manufactured on a supplied part with factory calibration, and Force Logic independently offers manufacture on supplied structural components. The public sources establish the route and type of output. Use the actual order records to establish ownership, charge, civilian industrial application and accepted handback. (`unsd-cpc3-measurement-services-2025`, `unsd-cpc3-structure`, `unsd-isic4-measuring-equipment`, `pcb-custom-load-2013`, `texense-sgda-catalog`, `force-logic-custom-manufacture`)

Exclude temporary instrumentation that leaves the customer with readings alone, coating-only and bare bonding work, a bundle of separate parts, load-bearing hardware without new sensing, provider-owned manufacture for goods sale, and factory work on an existing sensor for repair or recalibration. Exclude separate testing or calibration services, field instrumentation or installation, downstream operation, scales, control systems, telemetry, software and configuration, and medical, aerospace, military and safety-critical applications. First verification of the newly made transducer belongs to the factory service. The scope covers retrospective inventory and record review. (`unsd-cpc3-measurement-services-2025`, `unsd-isic4-measuring-equipment`, `texense-sgda-catalog`, `force-logic-custom-manufacture`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.measuring-testing-navigating-and-control-equipment-manufacturing-services |
| classification_refs | CPC 3.0 `88745`, narrower first manufacture of customer-owned wired industrial force transducers under the Division 88 fee and ownership conditions |
| covered_products | Factory manufacture of a new complete wired force transducer from a customer's prepared non-sensing steel load member |
| excluded_products | Temporary instrumentation, incomplete parts, load hardware without added measuring function, goods sold on the provider's own account, repair, calibration-only or testing-only work, installation, and specialized applications excluded in section 1 |
| representative_product | One completed, separately identifiable wired force transducer for routine measurements at a fixed civilian industrial station |
| production_route | Verified steel member receipt, factory conversion, first instrument verification, accepted factory handback |
| market_state | Completed paid service at documented first factory handback of the accepted customer-owned instrument |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed factory conversion service for a new wired force transducer from a customer-owned non-sensing steel load member |
| How much | 1 accepted complete instrument at first factory handback |
| How well | The released instrument has a traceable serial or unique item identifier and a distinct wired force signal. Its first factory verification meets the acceptance criteria in the applicable order or specification revision. |
| How long or cycle | One closed production cycle from documented receipt to first accepted factory handback, including attributable same-order rework and repeat verification |
| reference_flow_link | `completed_force_transducer_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacture service for a new wired industrial force transducer |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Same order fee and documented title to principal input and instrument, manufacturing site and cohort dates, incoming member ID and prior non-sensing condition, finished instrument ID and revision, stationary civilian industrial purpose, declared wired force-measurement output and acceptance criteria, first verification and handback records, responsibility for residuals |

Count each unique manufactured transducer once at accepted handback. A repeated check, separately billed line item or movement within the factory adds zero service items. The measured force, the physical instrument's mass and the conversion fee supply no multiplier for the reference count.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_unique_service` | `completed_force_transducer_service`, `accepted_transducer_out` | Number of items | item | Join each unique finished ID to its incoming member, current specification, first acceptance and custody handback. Maintain separate service and physical counts and reconcile them one to one. |
| `measure_steel_custody` | customer steel balance | Mass | kg | Use tared receipt and destination weights or traceable order records for the steel member. Reconcile estimated retained steel against observed finished net mass with provider additions separately accounted for. Preserve the actual weighing basis, date and resolution. |
| `measure_metered_electricity` | `grid_electricity_in` | Energy | kWh, MJ | Retain interval kWh by equipment or reconciled meter; use 1 kWh = 3.6 MJ only where the linked dataset uses MJ. Use nonoverlapping readings for production, rework and accepted-release verification. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Prepared steel load member of known identity accepted at the factory with traceable customer title and records of its prior non-sensing state |
| starting_condition_role | Customer-owned principal physical input to the conversion foreground |
| product_classification_scope | Distinct fee-based first manufacture of a complete wired force transducer through documented factory acceptance and handback |
| recursive_input_rule | Keep staged parts, fixture cycles and repeat checks internal to the job. Link the actual customer-owned member and applicable background flows once in a combined goods-and-service model. |
| upstream_dataset_requirement | The service model covers attributable provider supplies, electricity and treatment for provider-managed waste. Link production of the customer member and external logistics separately in the customer's goods model. Preserve any supplied member that was lost or rejected in that model. |
| disclosure | Record cohort and dates, process and meter coverage, applicable part and release revisions, fee and both title facts, material responsibility and residual destinations, and any unquantified exchanges. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_job_gate` | every included order or closed sublot | Match the title and distinct fee evidence for the incoming steel and finished instrument to actual gate receipt, first acceptance and handback. Exclude orders with a missing link or mixed service and goods charges that cannot establish the conversion fee. | `unsd-cpc3-measurement-services-2025`; `unsd-isic4-measuring-equipment` |
| `boundary_factory_records` | receiving, conversion and first release | Include attributable intake, handling, materials, conversion, same-order corrections, initial verification and any actual factory-gate packing. Include direct energy and justified shared use; add observed exchanges as separate rows. Exclude prior manufacture of the steel member, off-site freight, field work, downstream operation and eventual instrument end of life. | `pcb-custom-load-2013`; `texense-sgda-catalog`; `force-logic-custom-manufacture`; `eu-pef-method-2021` |
| `boundary_transfer_fates` | customer property, rejects and collected waste | Record unused and rejected items as physical returns when the customer actually takes custody. Record actual generator, recipient and treatment when a residual goes to a waste route. Retain title and responsibility for customer-owned metal losses. Count each disposition once, including an attributable treatment linked to this service; disclose any treatment responsibility carried in the customer's separate model. | `unsd-cpc3-measurement-services-2025`; `eu-pef-method-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `member_receipt` | Member receipt and custody | required | Every covered job | Identify and reconcile incoming customer steel and unused returns | 1 item reference flow |
| `factory_conversion` | Conversion and same-order rework | required | Every covered job | Account for issued additions, material losses and attributable plant resources | 1 item reference flow |
| `factory_release` | First verification and accepted handback | required | Every covered job | Verify the first accepted release and record the two corresponding gate outputs | 1 item reference flow |

The cards are gate-level exchanges assigned to the process responsible for the evidence. Record actual additional materials, consumables, packaging materials, utilities, separate waste materials and direct releases in separate atomic rows. An absence needs a documented check. Disclose an unresolved amount or destination as a gap. For elementary emissions, identify the actual substance and receiving compartment from site evidence.

### Process: Member receipt and custody (`member_receipt`)

#### Inputs

##### Product flows

###### Prepared steel load member received in custody (`steel_member_in`)

Record the traceable customer member in its prepared non-sensing condition. Retain the item and lot ID, specification and net steel mass.

- Selected flow: Prepared non-sensing steel load member
- Flow property / unit: Mass / kg
- Amount rule: Net attributable received mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-measurement-services-2025`; `pcb-custom-load-2013`

#### Outputs

##### Product flows

###### Unused steel load member returned (`unused_member_return`)

Record a qualifying unused member only when the original customer took custody back. Leave any unchanged member still on site in closing stock.

- Selected flow: Unused prepared steel load member
- Flow property / unit: Mass / kg
- Amount rule: Net attributable custody return mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-measurement-services-2025`

### Process: Conversion and same-order rework (`factory_conversion`)

#### Inputs

##### Product flows

###### Metal-foil strain gauge (`foil_gauge_in`)

Record the net issue by gauge specification and trace actual use in acceptable items, rework and rejects from the parts issue records.

- Selected flow: Metal-foil strain gauge
- Flow property / unit: Number of items / item
- Amount rule: Issued items less unused returns, adjusted for in-scope stock and normalized per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `texense-sgda-catalog`

###### Insulated copper signal cable (`signal_cable_in`)

Record attributable cable mass by cable specification using net issue weight or measured length and verified mass per length for the same cable. Keep it separate from the strain gauge and any other installed material.

- Selected flow: Insulated copper signal cable
- Flow property / unit: Mass / kg
- Amount rule: Attributable net cable consumption per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `texense-sgda-catalog`

###### Grid electricity (`grid_electricity_in`)

Consolidate attributable site grid consumption, including separate first-verification and rework readings where present. Identify supply geography, interval and actual point of use in the study.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable nonoverlapping electricity total per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

#### Outputs

##### Waste flows

###### Separated steel offcut sent for waste treatment (`steel_offcut_out`)

Use for segregated steel removed from the customer member that actually leaves under a waste treatment or recovery arrangement. Account for usable returns, mixed electronic rejects and retained stocks separately.

- Selected flow: Separated steel offcut waste
- Flow property / unit: Mass / kg
- Amount rule: Verified attributable offcut mass sent to the recorded treatment per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

### Process: First verification and accepted handback (`factory_release`)

#### Inputs

##### Product flows

###### Corrugated board box for handback (`handback_carton_in`)

Record the corrugated box only when it is attributable to factory-gate handback. Use measured or verified net box mass and account for liners and other packing materials in their own exchanges.

- Selected flow: corrugated board boxes `4f197bec-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Mass / kg
- Amount rule: Net attributable corrugated box mass per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_carton_mass`
- Sources: `eu-pef-method-2021`

#### Outputs

##### Product flows

###### Completed manufacture service (`completed_force_transducer_service`)

Tie every count to a first accepted handback of the uniquely identified complete wired transducer covered by the fee agreement.

- Selected flow: Toll manufacture service for a new wired industrial force transducer
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-measurement-services-2025`; `texense-sgda-catalog`

###### Accepted physical customer instrument returned (`accepted_transducer_out`)

Reconcile the instrument's serial and actual physical custody back to the customer. Carry its verified net mass separately where needed for material reconciliation.

- Selected flow: New wired industrial force transducer
- Flow property / unit: Number of items / item
- Amount rule: 1 instrument returned per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-measurement-services-2025`; `texense-sgda-catalog`

##### Waste flows

###### Intact rejected transducer sent for waste treatment (`rejected_transducer_out`)

Record the whole rejected article where the actual disposition is treatment as a mixed waste item. An instrument held for rework or physically returned to the customer follows its actual stock or custody record. Keep physically separated fractions on their own rows.

- Selected flow: Rejected wired force transducer waste
- Flow property / unit: Mass / kg
- Amount rule: Net attributable mass of intact rejected instruments sent to the recorded treatment per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-pef-method-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_order_direct` | dedicated resources and attributable rejects | Assign direct resources, first verification, repeat checks, same-order rework and terminal rejects to the closed job or sublot that incurred them. Divide by accepted releases only after including those burdens. An order without any accepted release has no service denominator. Include its documented attributable failure losses only within the defined representative cohort for that same route, with the rationale disclosed. | `eu-pef-method-2021` |
| `allocate_shared_equipment` | shared meters and equipment | Subdivide using direct readings first. For a genuinely shared residual, use matched measured power and equipment time or validated runtime fractions for comparable loads, using the same interval for covered and other jobs. Reconcile child measurements and residual to the parent total. Without a supported driver, leave the share unresolved and identify its coverage. Order price is evidence of the service boundary. | `eu-pef-method-2021` |
| `allocate_custody_and_residuals` | physical handback, recovered steel and rejects | Keep the accepted physical return as the material result paired with the service. Assign no additional service count or co-product share to that return, unused customer steel or rejected articles. Document actual receiving parties and use the declared study waste method once for an applicable recovery or treatment route. A generic recycling outlet alone establishes no credit. | `unsd-cpc3-measurement-services-2025`; `eu-pef-method-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_custody` | `member_receipt` | Eligibility and customer member balance | Contract, invoice and goods receipt | order ID, fee line, owner at each gate, item ID, prior condition, receipt date, steel mass, stock and returns | Join signed terms, distinct fee evidence and receipt inspection to lot/serial records; use tared net mass or verified supplier weights | item, kg | Each covered order and movement | Closed job dates and opening/closing stock cutoffs | Receiving and production stock at the declared factory | Reconcile by job and member ID, retaining customer custody separately | Title and fee records, condition evidence, scale resolution and dated custody register |
| `cp_conversion_records` | `factory_conversion` | Added supplies, rework and utilities | Parts issue, work order and interval-meter log | order and part IDs, actual issues/returns, stock change, added material masses, meter IDs, covered interval and equipment minutes, rework and reason | Match actual net issues, metered readings, shared drivers and rework to each eligible job | item, kg, kWh, min | Each work event and metered interval | Same matched cohort, including attributable rework and first verification | Declared workstations and parent and child meter coverage | Total by actual material type and nonoverlapping electricity interval, then normalize to accepted service | Meter map and checks, issue slips, time logs and reconciliation of shared energy |
| `cp_release_and_fate` | `factory_release` | Acceptance, handback and residual destination | Serial release, custody note and disposition ledger | incoming and finished IDs, applicable revision, force-output acceptance evidence and date, handback proof, net instrument mass where measured, corrugated box net mass when used, rejected ID, residual mass, owner, recipient and treatment | Match first verification disposition and handback at item level; reconcile measured or ticketed residual amounts to actual recipient and outcome | item, kg | Each verification, handback, return and waste transfer | Same job or sublot through final reconciliation, with dated late tickets | Factory release gate and first documented destination | Deduplicate first accepted IDs; sum each actual output or residual fate once | Signed release or acceptance packet, custody note and applicable transfer or treatment ticket |
| `cp_carton_mass` | `factory_release` | Corrugated board box | Packaging issue record and release note | order, handback ID, box specification, number issued and returned, measured net box mass or verified mass per box | Weigh empty boxes or use a documented unit mass for the matching specification; attribute only the boxes leaving at the factory gate | kg | Every packed handback | Same matched production cohort and release dates | Packing station at the declared factory | per reference flow | Packaging issue and custody records, scale check or verified mass specification |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_closed_order_count` | `completed_force_transducer_service`, `accepted_transducer_out` | N = number of unique linked instruments reaching first documented acceptance and factory handback. Normalize each attributable exchange by N only for a closed cohort with N greater than zero. Count repeat releases of the same ID once. | Eligibility fields, verification and custody records, assigned exchange totals | Accepted count N and inventory per reference flow | `unsd-cpc3-measurement-services-2025`; `eu-pef-method-2021` |
| `calc_steel_custody_balance` | Principal steel and provider additions | Opening steel plus received steel equals closing steel plus retained steel in accepted instruments plus unused or rejected steel returned plus actual steel losses; compare in kg using the same cohort and weighing basis. Keep the steel share of an intact rejected instrument separate in the steel ledger. Reconcile provider additions by net issue, use, residual and stock in their own ledger. | Opening and closing stock, received and net weights, returns, material use and final disposition | Steel and additions balance with documented residual and uncertainty | `eu-pef-method-2021` |
| `calc_site_electricity` | `grid_electricity_in` | Add exclusive readings and attributable shares of the remaining covered meter intervals. For an allocated interval, divide the in-scope equivalent equipment-time driver by the total comparable driver over that interval, and multiply by the residual reading. Convert kWh to MJ by multiplying by 3.6 only if needed. | Dedicated and parent readings, intervals, verified equipment drivers, declared unit | Attributable energy per reference flow and residual coverage | `eu-pef-method-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_complete` | Each included order | Evidence must demonstrate same-order title on input and finished output, actual fee, original non-sensing condition, new force-output functionality, and first accepted factory handback. | Linked order, fee line, intake evidence and signed acceptance and custody records |
| `quality_cohort_matched` | Inventory and denominator | Match revision, site, stock cut and production conditions for numerator, accepted count and shared drivers. Report held units, reopened rework and unreconciled stock separately until verified. | Closed job ledger, inventory cutoffs, unique ID reconciliation and meter interval map |
| `quality_missing_data` | Consumption, waste and emissions | State measurement coverage, calibration and proxy limitations, residual responsibilities and unresolved exchange identities or amounts. Record a documented absence only when supported and classify unexplained gaps as incomplete. | Site records, measurement uncertainty, supplier specs, meter and waste evidence and gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `val_route_eligibility` | applicability and records | Reject eligibility where title, distinct conversion fee, prior non-sensing status, completed wired force output, civilian industrial application or first accepted handback lacks matching evidence. Where only repairs or readings were delivered, route the record outside this PCR. | `unsd-cpc3-measurement-services-2025`; `unsd-isic4-measuring-equipment`; `texense-sgda-catalog` |
| `val_service_count` | reference and normalization | Require one product-output service row for the reference and one independently traceable physical handback per service item. Reconcile unique accepted IDs with N and every normalized quantity. Flag duplicated IDs, unfinished items, omitted rework and denominator zero. | `unsd-cpc3-measurement-services-2025`; `eu-pef-method-2021` |
| `val_energy_and_fates` | material and energy balances | Check chronology, stock and actual destinations for accepted, returned, rejected and held parts. Compare material residuals to documented measurement uncertainty. Reconcile meter totals and subtract overlap. Flag a missing material fate, unsupported zero, missing build contribution or unexplained difference as incomplete. | `eu-pef-method-2021` |
| `val_native_and_disclosure` | dataset release | Verify each selected native flow against actual direction, identity, property, unit and geographical scope before a native dataset release; record unresolved items and disclosure separately. The method supplies no generic inventory ranges, certification or use performance. | `eu-pef-method-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset for completed site-specific manufacture service |
| downstream_use | Combine the service with matching customer steel member provenance, losses and external transport in the customer goods model. Track handback once. |
| allowed_use | Closed cohorts of the same conversion route, ownership, gate and application with measured or disclosed record coverage |
| excluded_use | Whole product life cycle, temporary or field instrumentation, calibration-only, own-account sale, software and controls, medical, aerospace, military or safety-critical application, and performance or conformity claims |
| required_metadata | Site, observation dates, job and item matching, starting steel specification and condition, title and fee basis, acceptance configuration and gate, and provider/customer separation |
| required_quality_disclosure | Meter coverage, shared driver and reconciliation, mass uncertainty, rework and reject shares, residual responsibility/destinations, native identity and foreground gaps, and any data substitutions |
| update_trigger | Change in gate, charge/title condition, starting member, accepted instrument family, site energy or allocation method, or residual treatment route |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-measurement-services-2025 | official_guidance | [United Nations Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 481](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 service ownership/fee definition and subclass 88745 |
| unsd-cpc3-structure | official_guidance | [United Nations Statistics Division, CPC Version 3.0 classification structure](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Structure_30Jun2025.csv) | Group 482 as goods-side context for complete measuring instruments |
| unsd-isic4-measuring-equipment | official_guidance | [United Nations Statistics Division, ISIC Rev. 4 class 2651, Manufacture of measuring, testing, navigating and control equipment](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/27/2651) | Measuring instrument manufacture and separation from installation activity |
| pcb-custom-load-2013 | literature | [PCB Load & Torque, Custom Load Solutions, 25 September 2013](https://www.pcb.com/about/press-room/2013-press-releases/13_9_25_pcb_load_and_torque_offer_custom_solutions) | Previously performed instrumentation of customer-supplied bolts for force measurement |
| texense-sgda-catalog | handbook | [Texense by Texys, Sensors Catalogue, Load/Effort Sensors, SGDA, p. 76](https://catalog.texense.com/texense-catalog.pdf) | Documented manufactured wired measuring article on a supplied part, with its own force signal and per-part calibration |
| force-logic-custom-manufacture | literature | [Force Logic UK, Custom Load Cell and Force Measurement Solutions](https://www.force-logic.co.uk/custom-solutions/) | Independent offer of manufacture on supplied structural components and complete transducer output distinguished from bonding alone |
| eu-pef-method-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02021H2279-20211230) | Inventory quality, subdivision, allocation and treatment principles |
