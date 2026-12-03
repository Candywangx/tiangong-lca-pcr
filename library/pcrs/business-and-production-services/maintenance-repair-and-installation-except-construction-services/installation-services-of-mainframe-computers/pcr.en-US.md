---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-mainframe-computers
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Onsite physical installation of a customer-owned mainframe frame

## 1. Scope and Applicability

Apply this rule to separately evidenced paid physical installation of one complete large enterprise mainframe frame being installed for the first time. The frame is already delivered to the agreed indoor staging point at an existing prepared computer-room bay and remains customer-owned throughout the job. The service covers contractor unpacking, inspection, local repositioning within the installation area, physical fit-up against prepared interfaces, and the first authorized customer-signed hardware-only physical connection readiness handoff. Record actual attributable mobilization, repeat visits and installation closeout. Where one project spans multiple frames, a frame qualifies only if the paid physical scope, those activities and the first signed acceptance are distinguishable for that frame.

The UN classification covers hardware installation of mainframe and similar computers and places telecommunications or electricity wiring and personal-computer installation in other subclasses. This PCR selects the one-frame physical route within that scope. IBM's standard installation can include both physical and operational work and its charge can be included in the machine price. Require an actual order and invoice, payment or equivalent financial records that evidence a distinct paid installation work package or an auditable split of its paid physical scope, plus corresponding activity and handoff records. Withhold use of this PCR for a lump sum whose physical service and resource boundary cannot be evidenced. The contractual date of installation and delivery or payment dates alone do not establish the PCR acceptance gate.

Separate pre-gate freight, dock-to-room haulage and independent moving, hardware production or purchase, machine relocation or repair, upgrades, removal of old devices, new electricity or telecommunications wiring, building and bay preparation, backup-power and cooling construction, wider commissioning, network and software setup, data migration, and computing or operation after handoff. Verification is limited to the physical readiness and any actual electrical verification evidenced in approved site records. Record scope and environmental activity measurements using protected identifiers. Leave equipment component, configuration, access and security details in site systems.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-mainframe-computers |
| classification_refs | The official mainframe installation leaf in the manifest covers this narrower installation route. See the canonical mapping for the acceptance decision. |
| covered_products | Paid physical installation through the first authorized hardware-only readiness acceptance of one customer-owned large enterprise mainframe frame at an existing prepared bay. |
| excluded_products | Hardware sale or manufacture, separate moving and freight, site construction and wiring, relocation, repairs and upgrades, operational commissioning, network and software services, data services and computing. |
| representative_product | One distinctly accepted first physical installation of one complete mainframe frame, with frame serial and site matched across intake and handoff. |
| production_route | Receive custody at indoor staging, perform ordered unpacking and local fit-up, record hardware-only readiness and signed customer handoff, and reconcile packing and service residuals. |
| market_state | Paid onsite hardware installation service delivered at the customer location with evidence of its paid scope and first accepted physical handoff. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Onsite physical installation of one already delivered customer-owned large enterprise mainframe frame at an existing prepared computer-room bay. |
| How much | One accepted installation for one unique frame and designated bay. |
| How well | The qualified installer records the contracted physical fit-up and connection readiness at the assigned bay. For required electrical verification use the approved site record for the same job. An authorized customer representative signs or electronically signs the hardware-only acceptance linked to the frame serial, bay and recorded results. |
| How long or cycle | One closed first-installation job from first attributable mobilization and onsite custody through first authorized signed handoff, including attributable attempts, return legs and closeout. Record actual dates and visit windows. |
| reference_flow_link | `accepted_frame_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Onsite physical installation service for one mainframe frame |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | paid physical scope and commercial evidence, continuous customer title, protected frame serial and site and bay identifiers, prepared-site and indoor staging evidence, first-installation order lineage and visit dates, physical readiness scope and site record status, authorized signoff and timestamp, matched cohort and environmental evidence coverage |

The token `item` denotes the native count unit Item(s). A delivered frame, invoice, installation visit, or open or failed attempt supplies zero accepted service outputs. Frame mass is contextual when needed to attribute shared handling. It does not convert this service count or stand in for an installation amount.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_frame_count | reference flow | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one unique first authorized accepted job per matching frame serial and site. Confirm bay identity and work-order lineage, merge duplicate signatures and revised order IDs, and count subsequent attempts and visits as activity. |
| same_cohort_basis | all exchange amounts | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Normalize the included activity to the accepted job count from the same closed site and route cohort. Include attributable work from repeat, failed and cancelled attempts with work already performed. |
| electricity_conversion | installation electricity and actual check electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | MJ | Keep attributable meter readings and their time windows. Convert kWh to MJ once using 1 kWh = 3.6 MJ. A verified shared-meter difference must use comparable baselines and exclude overlapping readings. |
| net_material_mass | installation materials and residuals | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Measure net mass by material and fate with documented tare, or use a verified mass per issue unit for the exact part or material lot. Keep count and mass distinct. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned frame delivered to the agreed onsite staging point at an existing prepared bay, with documented custody and paid scope and evidence that physical interfaces are already provided. Start contractor mobilization accounting at the first attributable service leg. |
| starting_condition_role | Set eligibility and custody. The frame and its inbound shipping package enter the job ledger as customer property or pre-existing packaging, while service resources enter the inventory as consumed. |
| product_classification_scope | Separately evidenced paid first onsite physical installation of one large enterprise mainframe frame through the signed physical connection readiness handoff. |
| recursive_input_rule | Fold repeat work into the original job. For subcontracted in-scope work use either its verified stage inventory or a supplier service dataset with matching coverage, and match the corresponding order and acceptance once. |
| upstream_dataset_requirement | Link attributable trip and handling resources, metered electricity, consumed materials and in-scope waste treatment once. Keep frame manufacture, incoming freight, prior packaging production and established site infrastructure on their relevant product or site systems. |
| disclosure | Specify paid work boundary, frame custody, site geography and time, prepared interfaces and staging, physical handoff and any site verification, all trip and material dispositions, exclusions, data gaps and uncertainty. |

### Boundary Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| paid_scope_and_title | eligibility and custody | For a standalone service record the paid physical order and commercial evidence. For a bundle retain an auditable financial scope split and physically subdivided activities before assessing burdens. Match title evidence to the delivered frame serial at intake and handoff. Custody movement transfers neither title nor a service co-product. | `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`, `ibm-standard-purchase-terms-2008` |
| prepared_bay_to_handoff | physical work and first acceptance | Start onsite handling at the agreed indoor staging point. Include unpacking, contractor minor repositioning and fit-up at the prepared bay and review of connection readiness. Where the order requires actual electrical verification, use only the signed or otherwise approved site record and measured check resources. Separate unmetered or unevidenced verification as a gap. Stop counting output at the first signed acceptance of those tasks. | `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025`, `ibm-standard-purchase-terms-2008` |
| mobilization_and_closeout | service travel, tools and residuals | Include actual assigned mobilization, site equipment handling, repeat visits, return and closeout resources attributable to this package. Keep independent hardware movements, routine commuting, permanent building work and post-handoff operations outside. Record if packaging is retained, reused, returned, stored or transferred as waste. | `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |
| separate_work_packages | site works and wider technical services | Use ordered work and activity records to separate facilities provision and wiring, manufacturer work or bundled hardware supply, old-device repairs, and network, software and downstream operational tasks. Exclude jobs for which the required physical scope cannot be separated. | `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`, `ibm-standard-purchase-terms-2008` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contractor_mobilization | Contractor mobilization and return | conditional | Attributable dispatch, travel or revisit occurs. | Capture assigned legs and accounting boundary by trip type. | Attributed travel per reference flow |
| physical_fit_up | Onsite unpacking, fit-up and readiness handoff | required | A qualifying paid order, delivered customer-owned frame and prepared indoor bay are documented. | Track contractor resource use, same-frame custody, verification and first accepted service. | `accepted_frame_installation` |
| installation_closeout | Packing custody and installation residuals | conditional | Installation involves packaging or generates material residuals. | Reconcile net material and documented custody or waste destination and allocate closeout resources. | Net waste transfers per reference flow |

### Process: Contractor mobilization and return (`contractor_mobilization`)

#### Inputs

##### Product flows

###### Contracted passenger car travel (`trip_car_transport`)

Use when a carrier supplies the in-scope trip in a passenger car and its verified dataset boundary includes the applicable propulsion and direct emissions. Record a different evidenced mode as a separate exchange.

- Selected flow: Purchased passenger transport by road passenger car
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Assigned vehicle distance for deduplicated in-scope trip legs divided by N. Verify vehicle-distance support before linking.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Gasoline for a contractor-operated vehicle (`trip_gasoline`)

Use when an attributable contractor-operated road leg consumes gasoline and its burdens are inventoried from actual fuel. Keep fuel supply and direct emissions traceable.

- Selected flow: Motor gasoline
- Flow property / unit: Volume / L
- Amount rule: Reconciled attributable gasoline litres across applicable legs divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Diesel for a contractor-operated vehicle (`trip_diesel`)

Use when a contractor-operated road leg actually consumes diesel and is modelled separately from a transport dataset that already covers the leg.

- Selected flow: Road diesel
- Flow property / unit: Volume / L
- Amount rule: Reconciled attributable road diesel litres across applicable legs divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

###### Electricity for a contractor-operated vehicle (`trip_charging`)

Use for independently modelled contractor electric-vehicle legs when attributable charging is evidenced. Keep shared sessions and losses at the recorded supply boundary.

- Selected flow: Electricity supplied at the vehicle charge point
- Flow property / unit: Energy / MJ
- Amount rule: Attributable charging energy in MJ from traceable sessions divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

#### Outputs

##### Elementary flows

###### Direct fossil carbon dioxide from separately modelled fuel combustion (`trip_fossil_co2`)

Report this exchange only for actual contractor combustion represented explicitly with verified emission evidence and compartment. Include other relevant verified combustion releases as their own atomic rows.

- Selected flow: Fossil carbon dioxide emission to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable mass measured or derived using a compatible documented factor and the actual fuel basis, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghgp-product-standard-2011`

### Process: Onsite unpacking, fit-up and readiness handoff (`physical_fit_up`)

#### Inputs

##### Product flows

###### Electricity for contractor tools and powered handling (`handling_grid_electricity`)

Account for actual attributable metered electricity used for powered handling or installation tools. Record manual or unpowered tools in the activity ledger and verify equipment burdens separately where included.

- Selected flow: Grid electricity supplied at the onsite handling meter
- Flow property / unit: Energy / MJ
- Amount rule: Deduplicated and attributable handling and tool energy measured in MJ, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

###### Electricity for short, documented physical verification (`readiness_grid_electricity`)

实际实施获准的仅限硬件电气核验时使用。测试设备和机柜核验用电须能在批准的核验窗口内单独量化且只计一次。机房空调、软件核验和后续运行在边界之外。

- Selected flow: Grid electricity supplied at the verification meter
- Flow property / unit: Energy / MJ
- Amount rule: 依据经批准的现场记录和计量证据，将去重后可归属的核验净电量换算为 MJ，再除以 N。
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

###### Provider-supplied installation fastener (`installation_steel_fastener`)

Use only when a provider-supplied steel fastener is consumed for the agreed fit-up. Reconcile fitted pieces and discarded or returned stock. Customer-owned original hardware stays in custody records.

- Selected flow: Steel installation fastener
- Flow property / unit: Mass / kg
- Amount rule: Net issued and consumed steel fastener mass attributable to the cohort, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

###### Provider-supplied disposable floor protector (`floor_protection_polypropylene`)

Use only for the exact material when single-use polypropylene sheet is supplied and consumed. Reusable installation aids are recorded as tool use and allocated on evidenced service life if included.

- Selected flow: Polypropylene floor protection sheet
- Flow property / unit: Mass / kg
- Amount rule: Net mass of polypropylene sheet consumed in the cohort divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

#### Outputs

##### Product flows

###### Accepted physical frame installation service (`accepted_frame_installation`)

Only the first authorized hardware-only acceptance matching the same frame serial and site produces the service unit. Customer hardware remains customer-owned.

- Selected flow: Onsite physical installation service for one mainframe frame
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Fixed value (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`
- Range: Reference-count QA guardrail for one first accepted installation
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: item
  - Basis: per reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `ghgp-product-standard-2011`

### Process: Packing custody and installation residuals (`installation_closeout`)

#### Outputs

##### Waste flows

###### Discarded plywood shipping packaging (`waste_plywood_packaging`)

Use only for verified plywood segregated and transferred as waste within the covered job responsibility. Returned or retained crate material belongs in the custody ledger.

- Selected flow: Plywood packaging waste
- Flow property / unit: Mass / kg
- Amount rule: Net measured plywood waste actually transferred on a documented route, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### Discarded corrugated shipping material (`waste_corrugated_board`)

Record actual job-attributable cardboard waste in a segregated transfer. Identify interim site stock separately until transfer.

- Selected flow: Corrugated paperboard packaging waste
- Flow property / unit: Mass / kg
- Amount rule: Net measured corrugated paperboard waste transferred on a documented route, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### Discarded LDPE packaging film (`waste_ldpe_packaging`)

Include only film confirmed as low-density polyethylene and actually discarded. If polymer identity is unknown, preserve the recorded amount as an unresolved item pending verification.

- Selected flow: Low-density polyethylene packaging film waste
- Flow property / unit: Mass / kg
- Amount rule: Net measured low-density polyethylene film waste transferred on a documented route, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### Discarded polypropylene floor protection sheet (`waste_polypropylene_sheet`)

Use only when the identified sheet is separately accounted as waste and the installation package is responsible for it. Follow actual recorded fate.

- Selected flow: Polypropylene floor protection sheet waste
- Flow property / unit: Mass / kg
- Amount rule: Net measured polypropylene floor protection sheet waste transferred on a documented route, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011`

###### Discarded steel installation fastener (`waste_steel_fastener`)

Include confirmed steel fastener waste from this work, separately from installed material, returned stock and retained customer assets.

- Selected flow: Steel installation fastener waste
- Flow property / unit: Mass / kg
- Amount rule: Net measured steel fastener waste transferred on a documented route, divided by N.
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| subdivide_by_activity | bundled charges, visitors, meters and handling | Assign directly observed resources to their work order and activity first. For a mixed leg or tool interval allocate a residual shared amount using a documented physical driver, such as attributable dedicated distance, measured handling time or metered duty time. Reconcile the complete resource, all served orders and excluded shares. A commercial split establishes scope and cannot replace a physical burden driver. If no defensible driver is available, disclose the unresolved share and withhold a complete result. | `ghgp-product-standard-2011`, `ibm-standard-purchase-terms-2008` |
| count_rework_once | failed, aborted and repeated installation | Assign activities and wastes from failed or cancelled attempts with work performed to the same declared cohort. Link later successful attempts to the original order lineage. Count only first unique signed acceptance, keep open jobs and their activities out of the closed cohort with separate disclosure, and withhold normalization when no job is accepted. | `ghgp-product-standard-2011` |
| reconcile_ownership_and_residuals | packaging, equipment and residuals | Separate the service from customer assets and returned containers. Reuse, return and stored stock are documented as custody dispositions. Link actual segregated treatment or recovery in scope once. Subdivide mixed disposal using weighed materials or retain the unresolved quantity and route. Do not subtract generic avoided production or treat recyclable packaging as a service co-product. | `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Create a protected job ledger for the declared closed cohort. Join documentary and physical evidence with consistent protected order, site, frame and event keys. These standalone protocols describe the evidence to retain while service and inventory identities are pending. For each applicable exchange, retain one native flow with its verified support before encoding a complete dataset.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_acceptance` | `physical_fit_up` | eligibility, custody and service output | work order, commercial record, title evidence and signed handoff | protected order lineage, frame serial, site and bay IDs, title and paid split record IDs, readiness criteria, site verification status, signer authorization and time, disposition | Reconcile order and commercial scope to title and intake records. Cross-check same-frame first acceptance and disposition against the signed handoff and attempt register. | item | Each job and authorized disposition | First attributable attempt to closure, grouped by declared closure window | One prepared customer site and its designated bays | Deduplicate by frame serial, site and original job lineage. Sum eligible first accepted jobs only. | Matched order and paid scope, title and acceptance records, plus duplicate and rejected-case reconciliation |
| `cp_assigned_trips` | `contractor_mobilization` | travel resource and allocation evidence | dispatch ledger, trip evidence and carrier or fuel record | event and visit keys, transport mode, dedicated or shared leg, occupied vehicle distance, fuel grade and volume or charging kWh, trip provider boundary, allocation driver and all served orders | Match trip logs to dispatch and revisit times. Use fuel or charger readings for contractor operation or verified carrier data for purchased transport. Reconcile shared legs and trip model coverage. | vehicle-km, L or kWh according to actual mode | Each leg and charging or fueling evidence record | From first eligible mobilization through related return and revisits | Contractor service routes serving the selected site and attributable trip share | Sum by mode, supply geography and documented boundary after physical allocation. | Signed dispatch, recorded distances or supplier activity, consistent shares and overlap checks |
| `cp_handling_and_checks` | `physical_fit_up` | handling and verification energy and tool use | meter readings, tool and site acceptance activity ledger | protected event and work-order keys, handling or verification purpose, meter boundary, supply geography, opening and closing readings, timestamps, tool equipment class and usage duration, approved site record ID where required | Match dedicated meter intervals or subtract a verified comparable unrelated baseline. Separate tool and short test intervals, credit a shared meter only once, and record actual contractor handling activity and powered or manual tools. | kWh and tool-hours | Each distinct handling or authorized verification event | Onsite staging through handoff, including measured repeat checks and failed attempts | Actual bay and associated local tool supply | Reconcile nonoverlapping measured energy by purpose and supply. Sum use time by equipment class for equipment attribution. | Verified meter and readings, baseline comparison where applicable, tool record and approved site verification record |
| `cp_installation_materials` | `physical_fit_up` | provider-supplied material and stock balance | job issue, return and weighing record | provider or customer ownership, exact material, lot, issued and returned units or mass, measured net unit mass if using counts, installed, damaged or discarded disposition, stock change | Reconcile issue and return records and measure actual net quantities by separate material and disposition. Verify unit mass for each lot when direct net mass is unavailable. | kg and supporting count | Each material issue, return or disposition | Receipt through attributable work and closure | Provider stock attribution and site installation area | Sum net consumed materials by identity and disposition after stock reconciliation. | Issue and return reconciliation, traceable weighing or compatible lot evidence and fit-up ledger |
| `cp_packing_and_residuals` | `installation_closeout` | packaging custody, transfer and stock | material weighing record, custody ledger and receiving record | material code, incoming or generated origin, ownership and responsible party, gross and tare, reused or retained mass, returned mass, closing stock and transfer type and receiving record | Weigh each segregated material net of tare. Reconcile reused, retained, returned and waste quantities and match transfers to actual receiver and route. | kg | Each material batch, custody change or waste transfer | Unpacking through closeout and documented transfer, or closing-stock cutoff | Staging and bay plus documented transfer boundary | Sum actual waste transfers by material and destination. Hold pending transfers as stock and retain other custody dispositions separately. | Material identification, scale and tare evidence, custody record and receiver or treatment proof |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_accepted_cohort` | `accepted_frame_installation` and all exchanges | N = count of distinct first signed accepted installations in the closed site and route cohort. Sum in-scope Q over accepted and closed unsuccessful work in the same cohort. Calculate q_ref = Q / N for each exchange if N > 0. Withhold a normalized result if N = 0 or required evidence remains unresolved. | `cp_order_acceptance`, cohort and attempt ledger, matched quantities Q | N and per-reference exchange q_ref, or incomplete result with reason | `ibm-standard-purchase-terms-2008`, `ghgp-product-standard-2011` |
| `calc_attributable_common_activity` | trip legs, shared tool or handling resources and separately modelled combustion | Directly assign dedicated resources first, then set allocated Q = measured shared Q × eligible driver / total driver for a documented positive total. Check that all assigned amounts close to measured Q. For separately modelled combustion use a verified factor for the actual fuel and release compartment on the corresponding quantity; prevent overlap with an integrated transport process. Allocate reusable tool burdens only where a matched service-life or supplier coverage basis is evidenced. | `cp_assigned_trips`, `cp_handling_and_checks`, all served activities and eligible physical driver, applicable factors and dataset boundaries | Allocated travel and handling, supported combustion outputs and included tool burdens by work order | `ghgp-product-standard-2011` |
| `calc_metered_energy` | handling, readiness and charging electricity | E_kWh = recorded load interval minus verified unrelated baseline where applicable. For recorded kWh calculate E_MJ = 3.6 × E_kWh once. Separate handling, short readiness test and vehicle charging, eliminating overlapping measurements. Missing or negative net amounts require reconciliation. | `cp_handling_and_checks`, `cp_assigned_trips`, raw meter readings, windows and verified baseline if needed | Attributable energy E_MJ by job, purpose and evidenced supply | `ibm-machine-installation-bulletin-2024`, `ghgp-product-standard-2011` |
| `calc_material_balance` | service supplies, packaging and waste | Derive net mass as gross minus tare, or documented count × verified per-unit net mass for the exact material. For packing and each residual material reconcile opening plus received or generated mass against retained, reused, returned, transferred and closing mass, using mutually exclusive fates at cohort cutoff. Record unmatched mass and withhold a complete waste result until reconciled. | `cp_installation_materials`, `cp_packing_and_residuals`, weighing and receiver records | Net material use and documented waste exchange by material and route, with separate custody balances | `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_unique_gate` | every declared eligible order | Require auditable paid physical scope, first-installation lineage, serial and site match and authorized signed suitability for hardware-only handoff. Report acceptance and unfinished work separately. | Protected joins of order, financial and title records, approved readiness result and authorized signed handoff |
| `dq_representativeness` | cohort, materials and energy supply | Record site, reporting period, applicable closeout period, acceptance and unsuccessful attempt counts, actual supply geography, measurement type and representativeness of any linked dataset. Report missing evidence distinctly from confirmed zero activity and test sensitivity to material shared-resource assumptions. | Cohort ledger, traceable baseline or physical split and dataset representativeness notes |
| `dq_material_and_site_records` | activity, transport, equipment, waste and actual verification | Reconcile meters and materials net of tare, review allocation closure and transport overlap, and retain actual treatment proof or an explicit custody status. An absent required verification record or unmetered attribution is an evidence gap. | Meter time windows, site approval and check record, equipment activity, mass balances, transport boundary and receiver proof |
| `dq_native_identity` | reference flow and inventory rows | Verify one compatible native service product flow on the declared count basis and each applicable atomic exchange with its relevant property, unit and supplier or treatment boundary. Preserve unresolved exchanges in the site ledger pending native support. | Native direct reads and row-level measurement and scope evidence, with ID and unit crosswalk |

## 9. Validation Rules

### Validation Checks

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope_gate | eligibility and signoff | Return the record if paid physical scope or customer title cannot be demonstrated, if the bay was not already prepared, or if the authorized physical readiness acceptance does not match the same newly installed frame and site. A shipped or powered frame, a technician closure or a generic contractual installation date does not meet the gate. | `unsd-cpc3-mainframe-installation-2025`, `ibm-machine-installation-bulletin-2024`, `ibm-standard-purchase-terms-2008` |
| validate_count_and_cohort | service output and all normalized rows | Require one service output per distinct first signed acceptance and N > 0 for normalization. Reject duplicate count or a denominator from a different site, route or reporting cohort. Require reconciled attempts and disclose open-job coverage and missing resources. | `ghgp-product-standard-2011` |
| validate_attribution_and_residuals | travel, meters, tools and material fates | Verify trip and equipment allocation closure and absence of overlapping purchased transport and separate combustion inventories. Verify short-check evidence, meter windows and conversion, net mass and custody versus waste. Require documented receiving routes and report unverified quantities or fates as incomplete. | `ibm-machine-installation-bulletin-2024`, `ibm-z17-physical-planning-2025`, `ghgp-product-standard-2011` |
| validate_native_coverage | reference and inventory identities | Require verified native service-flow compatibility with Item(s), verified identities and compatible units for applicable atomic exchanges, and explicit downstream-use limits. A candidate with unresolved identity, missing actual site evidence or unclosed balances cannot qualify as a complete native dataset. | `ghgp-product-standard-2011` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset or background_dataset only after a matching study has the required job evidence, verified exchange identities and review. |
| downstream_use | Use a completed installation service unit process as one paid physical installation stage in a broader customer product system. Link the owned frame supply and operation separately. |
| allowed_use | Matching geography, time, prepared bay, service scope, first physical acceptance and fit-up or handling conditions. Compare representative cohorts only after matching treatment, trip coverage and shared-resource methods. |
| excluded_use | Hardware production, full commissioning, configuration or infrastructure, actual computing output, continuous energy operation, other computer categories, and generic comparisons to jobs with different boundaries or undocumented costs. |
| required_metadata | Declared cohort and acceptance count, eligibility and paid split evidence references, protected site and serial linkage, time window, interfaces already provided, measured activity coverage, travel and allocation, and residual responsibility. |
| required_quality_disclosure | Evidence provenance and coverage, metering and allocation quality, excluded scope and open cases, uncertain and unverified quantities, native identity status, material disposition and route, and known treatment or supply gaps. Sources provide no site-independent quantity ranges, durations, test thresholds or waste yields for this narrower service. |
| update_trigger | Update when the paid scope or acceptance criteria, service cohort, meter boundary, tools or travel mode and supply, packaging or treatment routes, or native row identities change. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-mainframe-installation-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 472](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) | Mainframe and similar computer hardware category scope and explicit separate wiring and personal-computer installation. |
| ibm-machine-installation-bulletin-2024 | handbook | [IBM Machine Installation Client Bulletin, version 3, September 2024, §§2 and 3.1–3.2](https://public.dhe.ibm.com/systems/support/warranty/pdfs/install/Machine_Installation_Client_Bulletin_9-2024.pdf) | Scope evidence for actual unpacking, local positioning, hardware installation tasks and potential charge bundles, and vendor exclusions for site works and wider operational services. |
| ibm-z17-physical-planning-2025 | handbook | [IBM 9175 Installation Manual for Physical Planning, GC28-7049-00, ch. 1 Checkpoint 13 and ch. 3](https://www.ibm.com/docs/en/module_1721331612225/pdf/GC28-7049-00.pdf) | Mainframe-specific separation of preparation and delivery from physical installation, frame and bay context and packaging handling routes. |
| ibm-standard-purchase-terms-2008 | handbook | [IBM Standard Terms and Conditions, EE-4575-08, §§1.3, 1.6.1, 3.2 and 3.3](https://www.ibm.com/ibm/files/Z642184B88041I99/terms_and_conditions.pdf) | Example purchase contract distinguishing service charges, contractual installation date, title and site responsibility. Actual signed job records govern this method's eligibility. |
| ghgp-product-standard-2011 | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 6–10](https://ghgprotocol.org/sites/default/files/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Boundary, traceable data and quality, subdivision before allocation and disclosure of uncertainty. |
