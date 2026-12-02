---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.air-and-spacecraft-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contracted first completion of a civilian passenger aircraft cabin

## 1. Scope and Applicability

This PCR applies to retrospective environmental accounting for one separately paid initial manufacturing and completion job at a fixed hangar. A separate original equipment manufacturer delivers a new green airframe, meaning a new aircraft received without its first finished passenger cabin. The owner supplies that airframe to the completion provider, retains title through work in progress and completion, and receives the same aircraft after documented first acceptance of the complete cabin. The documented service charge must be attributable to this cabin work separately from any purchase of the airframe or goods and any out-of-scope work. CPC classifies outsourced manufacture on someone else's physical inputs and values it on the service fee. The specific cabin service is a subset of its aircraft manufacturing services. ISIC Rev. 4 class 3030 supplies independent context for civilian passenger aircraft manufacture and covers additional activities beyond this service. `unsd-cpc-3-0-2025`, `unsd-isic4-3030`

California State Board of Equalization annotation 435.0640 documents receipts for actual first completion jobs on new aircraft customers had already received from another manufacturer. It also records distinct kinds of work and the need to reconcile their charges from the books when billing bundled them. The historical jobs included equipment work outside this PCR. Comlux's 2019 announcement identifies a signed separate cabin contract, DC Aviation's customer as aircraft owner and Airbus as the separate source of the green aircraft. Its September 2020 release reports delivery of its first completed aircraft to an undisclosed customer and identifies the DC Aviation customer's aircraft separately as still in completion. Those releases leave the DC job's completed hand-back, title terms, payment and job-level quantities unverified. Verify eligibility with the actual contract, title evidence, paid and attributable charge, site inventory and matched gate records for the job being modelled. The Bombardier sale agreement illustrates the goods-sale boundary by bundling completion in the aircraft's purchase price, with a conditional option for earlier title passage. Earlier title alone is insufficient to establish an independent service. `cboe-aircraft-outfitting-1965`, `comlux-dc-contract-2019`, `comlux-first-delivery-2020`, `sec-bombardier-purchase-2007`

The service covers the documented first complete civilian passenger cabin. Airframe manufacture or sale, standalone cabin goods sales, design, avionics and software work, flights, downstream use, ordinary maintenance, refurbishment, separate repair or removal work, spacecraft, military or special-mission work, and uncrewed aircraft are outside scope. If actual records cannot separate included cabin work from those activities, the job cannot support this bounded inventory.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.air-and-spacecraft-manufacturing-services |
| classification_refs | The manifest identifies a narrower scope within aircraft manufacturing services. The authoritative classification mapping records any accepted relation and its decision. |
| covered_products | Paid initial manufacture and completion of one complete civilian passenger cabin at one hangar on a new green airframe supplied and continuously owned by its customer. |
| excluded_products | Airframe transactions, standalone goods sales, aircraft design, flights, avionics and software, subsequent use, maintenance, refurbishment, separate repair or removal, spacecraft, military and special missions, and uncrewed aircraft. |
| representative_product | One contractually accepted first passenger cabin at the agreed facility boundary, where custody of the cabin-completed aircraft returns to the same owner. |
| production_route | Documented green-airframe custody intake, attributable on-site cabin completion and pre-handover closeout, first accepted cabin and documented same-owner hand-back. |
| market_state | Completed cabin service purchased for a separately attributable fee. Title to the incoming airframe, work in progress and completed aircraft remains with the customer. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Initial civilian passenger cabin completion service on one new customer-owned green airframe. |
| How much | One first accepted whole-cabin completion job with hand-back of the same aircraft. |
| How well | The job record shows the complete contract cabin scope, resolution of outstanding items, authorized first acceptance and custody returned to the same owner or its documented representative. |
| How long or cycle | The actual job interval from documented hangar receipt to documented hand-back after first contractual acceptance, including attributable pre-handover holding and cabin rework. |
| reference_flow_link | `reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract first completion service for a civilian passenger aircraft cabin |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | job identifier and stable airframe identifier; original manufacturer and new green receipt state; owner and custody roles and continuity of title; signed contract with separately attributable fee and settlement record; fixed hangar and actual job dates; contracted cabin boundary and documented exclusions; full-scope first acceptance and same-owner hand-back; matched material and utility and fate ledgers; location and period of background datasets; uncertainty and unresolved exchange identities |

Declare each qualifier in the dataset or linked evidence. The verified native count property and unit group support the stated quantity. Establish a compatible native service flow before instantiating a TIDAS reference exchange. The inbound and outbound aircraft are linked custody observations with distinct physical states.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_job_count | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one distinct job only when its single airframe has matching first whole-cabin acceptance and hand-back records. Repeat signoffs, partial milestones, quotations, billing lines and unclosed work add zero to the count. |
| material_mass | separately identified cabin materials and residuals | Mass | kg | Use recorded net mass for each actual material and state. Convert supplier counts to mass only from documented net mass for that exact article or lot. Track the airframe by identity and state. Airframe mass, seat count and hours supply no service conversion. |
| meter_energy | grid electricity | Energy `f6811440-ee37-11de-8a39-0800200c9a66` | MJ | Retain attributable meter readings by interval in kWh and convert using 1 kWh = 3.6 MJ. Reconcile parent meters and submeters before summing. Before creating a native exchange, verify that the selected flow’s property, unit and amount are compatible with the metered quantity, and retain the flow’s actual native property identity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | The provider records custody receipt at the fixed hangar of a new green airframe supplied by its customer and sourced from a separate original manufacturer. |
| starting_condition_role | The customer's existing airframe crosses the service gate in custody. The owner retains title and carries the existing airframe's inherited burdens in the customer model. |
| product_classification_scope | One distinct paid on-site initial completion of a complete civilian passenger cabin ending in documented first acceptance and same-owner custody hand-back. |
| recursive_input_rule | Set the incoming boundary at the observed green state. Record site-internal material movement, reuse and rework within the same job. Keep any independently evidenced background supply and treatment activity distinct from work already recorded in the job. |
| upstream_dataset_requirement | Link incremental cabin materials, job-attributed utilities and contracted treatment using compatible background datasets. In a combined customer model carry each pre-existing or incremental burden once. |
| disclosure | State the incoming and outgoing physical states, job period and hangar gate, customer and provider roles, item-level inventory scope, exclusions, allocation and unreconciled gaps. Identify which model carries the inherited airframe and incremental cabin burdens. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| ownership_gate | service contract and arrival | Confirm the separate original manufacturer, pre-work green receipt, title to the incoming airframe, continuity of title through completion, and the distinct paid cabin scope from linked documents. For a transfer bundled with provider sale of the aircraft, use the goods boundary. | `unsd-cpc-3-0-2025`, `comlux-dc-contract-2019`, `cboe-aircraft-outfitting-1965`, `sec-bombardier-purchase-2007` |
| close_gate | on-site completion and custody return | Include documented job-attributed material use and aggregate hangar utility demand, pre-acceptance cabin rework and attributable holding. Close at recorded same-owner hand-back following first complete cabin acceptance, with both events matched to the same job and airframe. If flight or offsite work is inseparable from that acceptance or gate, withhold a bounded result. | `comlux-first-delivery-2020`, `ec-pef-2021` |
| physical_transfers | inherited burdens and new inputs | Keep one incoming green airframe and one outgoing cabin-completed aircraft as separate linked physical observations. If the service dataset cannot represent custody exchanges without duplicating inherited burdens, link its physical ledger and retain the inherited airframe in the customer's model. Assign incremental cabin materials, including applicable owner-supplied new materials, once across the linked models and disclose where each is carried. | `unsd-cpc-3-0-2025`, `ec-pef-2021` |
| waste_gate | attributable residuals | Include recorded job cleanup and management of actual attributable residuals. Record on-site segregation and documented transfer separately from background transport and treatment. Use observed fates and flag unknown destinations. | `ec-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hangar_completion | Hangar custody and initial cabin completion | required | A new customer-owned green airframe and eligible separate contract with actual site records. | Matches incoming custody, new cabin inputs and aggregate attributable hangar utilities to the job. | per 1 item reference flow |
| accepted_return | Acceptance and hand-back | required | Documented first complete cabin acceptance and physical return to the same owner at the declared gate. | Records service delivery and matches outgoing custody to the incoming airframe. | per 1 item reference flow |
| residual_handoff | Segregation and fate recording | conditional | Attributable unused material returned, residual sent offsite or separately evidenced site release. | Reconciles residual fate and records actual treatment scope. | per 1 item reference flow |

Use the named material and utility cards only where the actual records show those exchanges. The cards illustrate specific ledger entries and impose no material selection. Add each other observed material, packaging item, utility, residual stream and evidenced release as its own exchange, at the documented identity and quantity. For composition not known, retain the recorded physical state and classify the unresolved identity for review. Keep verified absences distinct from missing evidence. Keep the quantitative job ledgers available while compatible native exchange identities are unresolved. The card amounts define job-level quantities under `job_inventory`; section 8 specifies the independent records from which their actual values are derived.

### Process: Hangar custody and initial cabin completion (`hangar_completion`)

#### Inputs

##### Product flows

###### One new customer-owned green airframe (`green_airframe_received`)

Record the single new aircraft in its actually received green state. Link the intake and hand-back using the same airframe ID. Keep its inherited production burden in the owner's model.

- Selected flow: One new customer-owned green airframe
- Flow property / unit: Number of items / item
- Amount rule: One recorded airframe receipt matched to the qualifying job
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `comlux-dc-contract-2019`

###### Aluminum sheet (`aluminum_sheet_input`)

Include this exchange where the material ledger identifies aluminum sheet crossing the allocated job boundary. Record the actual grade or supplier designation, purchaser and measured or verified net lot mass.

- Selected flow: Aluminum sheet
- Flow property / unit: Mass / kg
- Amount rule: Net input mass of documented aluminum sheet allocated to the job
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

###### Wool carpet (`wool_carpet_input`)

Include this exchange where the received product is recorded as wool carpet. Use the carpet article's actual net mass, including its backing when supplied as one article, and account for that backing once.

- Selected flow: Wool carpet
- Flow property / unit: Mass / kg
- Amount rule: Net input mass of documented wool carpet allocated to the job
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

###### Grid electricity (`hangar_grid_electricity`)

Include grid electricity where the hangar's purchase and meter records show it. Attribute only the observed job share and retain the raw meter hierarchy and time intervals.

- Selected flow: Grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Reconciled job-attributed grid electricity in MJ
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

### Process: Acceptance and hand-back (`accepted_return`)

#### Outputs

##### Product flows

###### Contract first completion service for a civilian passenger aircraft cabin (`reference_product`)

The service output is earned once when the documented first complete cabin acceptance and same-owner hangar hand-back both close the same verified job.

- Selected flow: Contract first completion service for a civilian passenger aircraft cabin
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `comlux-first-delivery-2020`

###### Customer-owned aircraft with its first passenger cabin completed (`cabin_completed_aircraft_returned`)

Record the outgoing physical aircraft in its cabin-completed state. Match its ID and owner to the incoming green aircraft and document the physical hand-back separately from the service output.

- Selected flow: Customer-owned aircraft with its first passenger cabin completed
- Flow property / unit: Number of items / item
- Amount rule: One recorded aircraft hand-back matched to intake and first complete cabin acceptance
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `comlux-first-delivery-2020`

### Process: Segregation and fate recording (`residual_handoff`)

#### Outputs

##### Product flows

###### Unused owner-supplied aluminum sheet (`unused_owner_aluminum_sheet_return`)

Record this product transfer only for identified usable surplus from an owner-supplied lot actually returned to that owner. Match it to the input lot and keep waste segregated.

- Selected flow: Unused owner-supplied aluminum sheet
- Flow property / unit: Mass / kg
- Amount rule: Net mass of the lot quantity returned to its owner
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc-3-0-2025`, `ec-pef-2021`

##### Waste flows

###### Aluminum sheet scrap (`aluminum_sheet_scrap`)

Use the quantity of segregated aluminum sheet scrap actually assigned a waste transfer. Record observed destination and fate separately, and retain any untransferred balance in the job residual ledger.

- Selected flow: Aluminum sheet scrap
- Flow property / unit: Mass / kg
- Amount rule: Net mass of documented aluminum sheet scrap by actual destination
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

###### Wool carpet offcuts (`wool_carpet_offcuts`)

Use the quantity of wool carpet offcuts actually transferred as waste. Record their documented composition and distinct fate. Returns to stores for use stay in the material ledger.

- Selected flow: Wool carpet offcuts
- Flow property / unit: Mass / kg
- Amount rule: Net mass of documented wool carpet offcuts by actual destination
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 item reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ec-pef-2021`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| attributable_first | materials and hangar utilities | Assign job-tagged material and directly metered hangar use first. For shared resources, use an independently evidenced physical partition for the same meter, zone and intervals. Reconcile included jobs, excluded work and the unassigned balance against each shared total. If a material share is unresolved, disclose the gap and withhold a complete result. Service fees are eligibility evidence. | `ec-pef-2021` |
| single_service | accepted job and physical hand-back | Assign included burdens to the one accepted service. Retain the physical aircraft hand-back and unused owner material returns as custody movements and reconcile them separately. Repaired or reworked cabin items within the original scope carry their actual attributable inputs and residual burdens under the original job. Keep open, cancelled and rejected jobs visible and segregate their burdens. | `unsd-cpc-3-0-2025`, `ec-pef-2021` |
| actual_fates | residuals and recovered materials | Keep internal reuse, unused returns and each waste destination distinct. Attribute evidenced treatment and transport once. If recoverable scrap leaves the gate, disclose the actual treatment path and any method-specific downstream modelling separately. The foreground job inventory carries no automatic avoided-production credit. | `ec-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody_scope | hangar_completion | input custody, title and paid service scope | contract, OEM delivery, receiving and settlement records | job and airframe IDs, parties and roles, new green state, incoming owner, title continuity, charge line and payment evidence, scope/exclusion split, gate and date | Match signed order and amendments to custody receipt, ownership documentation and paid job charge. Retain traceable redacted references in the dataset. | event and item | per job and change | receipt, all amendments and settlement evidence for the same job | one provider hangar | One verified incoming custody event for the airframe associated with the accepted job. | Same owner and identified aircraft through contract, receipt, first acceptance and hand-back. |
| cp_material_ledger | hangar_completion | actual material use and stock reconciliation | receiving, issue, return, supplier mass and weigh records | job and lot IDs, material identity, source and purchaser, net mass basis, opening and closing job stock, issue, incorporation, reuse, return and residual | Trace each physical material by lot or article and verify net mass using inventory and supplier mass or weighing records. Keep internal movements and actual boundary transfers distinct. | kg | each stock or material event | actual job, including any carried balance across reporting dates | attributable work and stock at one hangar | Reconcile each observed material identity in the accepted job to incorporated mass, owner or stock return, waste and evidenced losses. | Matching lots, inventory balance, traceable measurement method and disclosed residual differences. |
| cp_utility_ledger | hangar_completion | job-attributed aggregate utilities | hangar meter, invoice and allocation records | carrier, meter and parent IDs, zone, interval, raw reading and unit, direct job reading or documented share, excluded and unassigned quantities, allocation evidence | Match interval records and bills to the job window. Record a measured or physically supported share and reconcile parent and child meters before summing. | kWh, or the observed native unit for each separately evidenced utility | each reading or billing interval | custody receipt through accepted hand-back including attributable holding | utility perimeter of the stated hangar and shared measurement areas | Sum attributable intervals separately by carrier and report the excluded and unassigned parts of each source total. | Meter hierarchy, interval coverage, source totals, closing reconciliation and uncertainty. |
| cp_accepted_handover | accepted_return | observed service count and output custody | signed acceptance, open-item disposition and hand-back records | job and airframe IDs, accepted scope, owner or authorized recipient, first acceptance and hand-back timestamps, gate and unresolved holds | Join actual first whole-cabin acceptance and subsequent or simultaneous hand-back to intake using both IDs. Deduplicate event copies and reconcile outstanding cabin items. | item | each acceptance and actual hand-back | complete corresponding custody cycle with hand-back date | agreed boundary at the same fixed hangar | Record one accepted job only after both events are observed and the outgoing aircraft matches the incoming airframe. | Traceable signatures and aligned parties, IDs, date sequence and gate. |
| cp_residual_fate | residual_handoff | usable returns, waste and evidenced losses | job cleanup, stock return, waste weight and destination records | job and material IDs, quantity and basis, reuse or return record, waste transfer, destination and verified fate, documented observation for any release | Trace handover or measured release to the job and avoid counting the same internally circulated quantity twice. Use destination confirmation where available and mark unresolved fates. | kg | each transfer or documented release | all attributable job residuals up to the recorded transfer and related treatment evidence | hangar and identified first external destination | Reconcile each material and destination separately, including residue held pending transfer. | Signed receipts, mass basis and documented assignment of downstream transport and treatment. |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| closed_job_count | reference_product | N is 1 for the unique scoped job and airframe with qualifying documented first complete cabin acceptance and documented same-owner hand-back. N is 0 for an incomplete or ineligible job. A reference result requires N = 1. | cp_custody_scope and cp_accepted_handover | Accepted job count N | `unsd-cpc-3-0-2025`, `comlux-first-delivery-2020` |
| material_balance | actual distinct material exchanges | By material identity and job, opening stock plus attributable inward material equals closing stock plus incorporated quantity, boundary returns, recorded waste and evidenced losses. Reused internal material stays inside this balance. Record remaining differences as unresolved. | cp_material_ledger and cp_residual_fate | Mass balance and observed exchange quantities in kg | `ec-pef-2021` |
| reconcile_utility | aggregate hangar utility exchanges | For each source interval, direct partitions plus supported shared partitions plus excluded and unassigned quantities sum to the measured source total without overlap. Sum the included job's parts over its actual cycle. Multiply attributable grid kWh by 3.6 for MJ. | cp_utility_ledger and the job gate dates | Job-attributed quantity by utility and disclosed remainder | `ec-pef-2021` |
| job_inventory | all inventory rows | For N = 1, report each observed, reconciled job quantity per 1 item reference flow. Carry actual attributable earlier-period work on that job until closeout. Preserve both custody observations and the one service output. Withhold a completed normalized inventory if N = 0 or material scope or quantities remain unverified. | Reconciled ledgers and accepted job count | One retrospectively quantified job inventory with custody and gap evidence | `unsd-cpc-3-0-2025`, `ec-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| same_job | eligibility and count | Match contract, fee and settlement, recorded receipt state, first complete acceptance and owner hand-back to one job and physical airframe. Confirm separate OEM and uninterrupted customer title. | Contract and title record pointers, dated gate records and a stable join key. |
| material_trace | mass inventory and residuals | Document unit, net mass basis, material lot, origin, use, stocks and each actual fate. Keep inventory shortages and unknown dispositions explicit. | Supplier or weighing evidence, stock reconciliations, disposal and return records. |
| measured_utilities | shared utility attribution | Cover actual job dates, including relevant periods across reporting boundaries. Document measured main and submeter totals, exclusions, physical apportionment and unexplained balance. | Original intervals, mapped meters and documented allocation relationship. |
| representativeness | exchange identity and downstream use | State site, interval, scope, representativeness, unresolved identities, separate activity bounds and measurement uncertainty. Identify where each inherited and incremental burden is counted. | Job record index, exchange compatibility evidence, background dataset metadata and reconciliation report. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| verify_title_and_fee | applicability | Reject application where actual title, separate OEM supply, the paid attributable cabin scope or the absence of overlaps with excluded work cannot be demonstrated. An order announcement, aircraft sale amount or invoice by itself gives insufficient evidence. | `unsd-cpc-3-0-2025`, `cboe-aircraft-outfitting-1965`, `comlux-dc-contract-2019`, `sec-bombardier-purchase-2007` |
| verify_first_return | reference output | Require matching first complete cabin acceptance and documented hand-back to the same owner on one airframe after receipt at the hangar gate. A duplicate, interim release, repeat acceptance, missing return or conflicting aircraft ID cannot support the reference count. | `comlux-first-delivery-2020`, `unsd-cpc-3-0-2025` |
| reconcile_before_use | physical and environmental ledger completeness | Check dates, material flows, unit conversions, actual fate and non-overlapping utility numerators against the same closed job. Flag missing evidence separately from a documented absent exchange. Require verified native identity and measurement compatibility for each native exchange. | `ec-pef-2021` |
| prevent_double_count | model linkage | Check the service count independently of the physical hand-back and trace the original airframe and each incremental burden to its one modelling location. Carry unresolved balance, unknown destinations and unsupported shared loads as explicit gaps. | `unsd-cpc-3-0-2025`, `ec-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | A job-specific service module can represent the separately purchased cabin completion stage in a wider customer aircraft inventory after scope and burden reconciliation. |
| allowed_use | Retrospective use for the documented job and hangar. Reuse for another study requires demonstrated scope, material and utility comparability and matching burden treatment. |
| excluded_use | An aircraft or cabin goods dataset, an industry average, a national utility proxy, an aircraft use-phase result, or a technical acceptance or certification conclusion. |
| required_metadata | Reference service, gate dates, origin and receipt state, title/risk and custody evidence as applicable, signed scope and fee linkage, first acceptance and hand-back, fixed site and period, actual ledger bounds and attribution, native identities and background links. |
| required_quality_disclosure | Record missing identities, coverage, allocation rationale, actual fate evidence, material and utility uncertainty, inherited burden placement and excluded activities. Public case sources provide no transferable material masses, utility intensities, waste factors, service durations or emission ranges for this scope. |
| update_trigger | A change in site, gate, cabin scope, title or remuneration, material and utility coverage, fate, measurement, or custody evidence requires renewed applicability and dataset review. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-2025 | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 484](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership and fee criteria and the aircraft manufacturing service parent scope. |
| unsd-isic4-3030 | official_guidance | [UNSD, ISIC Rev. 4 class 3030, Explanatory Note](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/3030) | Independent activity classification for civilian passenger aircraft manufacture within a wider manufacturing class. |
| cboe-aircraft-outfitting-1965 | official_guidance | [California State Board of Equalization, annotation 435.0640, 6 April 1965, pp. 1–2](https://cdtfa.ca.gov/lawguides/annotations/435-0640.pdf) | Original administrative account of actual paid completion jobs on new aircraft already received from a third-party manufacturer, and separation of job charges by evidence. |
| comlux-dc-contract-2019 | literature | [Comlux, announcement of DC Aviation Group cabin contract, 26 August 2019](https://comlux.com/comlux-gets-4th-acj320neo-completion-order-with-new-cabin-contract-awarded-by-dc-aviation-group/) | Named separate original manufacturer, customer-owned green aircraft and separately awarded cabin work. |
| comlux-first-delivery-2020 | literature | [Comlux, first ACJ320neo cabin completion, 1 September 2020](https://comlux.com/comlux-completes-its-first-acj320neo-cabin-interior/) | Reports a completed handover on a first aircraft and separately identifies the DC customer's then-incomplete job. |
| sec-bombardier-purchase-2007 | literature | [Bombardier–MicroStrategy aircraft purchase agreement, SEC Exhibit 10.1, 2007, Articles 2 and 3](https://www.sec.gov/Archives/edgar/data/1050446/000119312507017616/dex101.htm) | Contrasting goods sale with completion included in the purchase price and a conditional earlier title option. |
| ec-pef-2021 | method_factor | [Commission Recommendation (EU) 2021/2279, Annex I, sections 4.5 and 4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/oj) | Inventory quality, subdivision and physical attribution principles. |
