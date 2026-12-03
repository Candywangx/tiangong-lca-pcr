---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.septic-tank-emptying-and-cleaning-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Residential septic tank emptying and cleaning by tanker

## 1. Scope and Applicability

This PCR covers scheduled, contracted emptying of an in-use residential septic tank by an operator-controlled diesel vacuum tanker dedicated to septage handling. Include associated non-entry cleaning when recorded and direct haul of residential septage to an authorized septage receiving facility for documented acceptance. The service includes tanker operation from dispatch through the attributable return and routine turnaround. It excludes standalone inspection or repair, septic system installation and ongoing household wastewater generation, cesspools, chemical and portable toilets, commercial grease trap waste, industrial and hazardous waste, routine transfers between trucks, land application and treatment after acceptance. Keep incompatible material on separate loads. A completed service requires evidence of completion of the contracted work and receipt of eligible original material by the authorized receiver. `unsd-cpc3-2025`, `epa-septage-guide-1994`, `spotsylvania-septage-haulers`

The UNSD note for CPC 3.0 subclass 94120 covers emptying and cleaning of cesspools and septic tanks as well as chemical toilet servicing. This PCR selects the residential septic tank route within that subclass. CPC 94110 covers sewer or drain removal and sewage treatment. CPC groups 942 and 943 cover separately identifiable waste collection and waste treatment or disposal services. A wastewater plant accepting septage may provide a separate treatment service under 94110 when applicable. Classification and treatment boundaries are decided from the activity and material at each handoff, even when a single company provides both services. `unsd-cpc3-2025`, `epa-septage-guide-1994`

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.septic-tank-emptying-and-cleaning-services |
| classification_refs | CPC 3.0:94120 (narrower) |
| covered_products | Scheduled contracted emptying and associated non-entry cleaning of a residential septic tank by tanker with accepted septage delivery |
| excluded_products | Cesspool and chemical toilet servicing, grease and industrial or hazardous waste collection, tank installation and repair, sewerage, downstream treatment and land application |
| representative_product | Completed residential septic tank servicing measured by net original residential septage volume accepted at the receiving gate |
| production_route | Tanker dispatch, collection and associated cleaning, loaded haul, authorized handoff, attributable return and turnaround |
| market_state | Completed operating service identified by work order, load and authorized receiving record |

## 3. Reference Flow

### Functional Unit

| Field | Value |
| --- | --- |
| What | Emptying a residential septic tank, with associated non-entry cleaning where recorded, and delivering the collected residential septage to an authorized receiver |
| How much | 1 m3 |
| How well | Match residential origin, service extent and reported completion, net original septage basis, route and receiver acceptance, and treatment of exceptions |
| How long or cycle | One finished service cycle represented by a cohort of tanker dispatches, followed through return, turnaround and final load disposition |
| reference_flow_link | `emptying_service` |

### Reference Flow Definition

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Residential septic tank emptying and cleaning by tanker |
| Reference flow property | Volume `93a60a56-a3c8-22da-a746-0800200c9a66` |
| Reference unit group | Units of volume `93a60a57-a3c8-12da-a746-0800200c9a66` |
| Reference unit | m3 |
| Required qualifiers | Service area and dispatch window; residential source and tank category; completion and any included cleaning; tanker, energy route and duty split; authorized receiver and acceptance gate; methods for measuring original septage, introduced water and accepted loads; dispatch distances, rejected or unresolved deliveries and their treatment; infrastructure exclusion |

The cubic metre expresses the amount of eligible original material served and accepted. The product output is the completed service. The physical septage shipment is a separate waste transfer with its own as-delivered quantity. Neither a cubic metre nor a facility ticket alone demonstrates completion of the contracted tank service or conformity with local requirements. `epa-septage-guide-1994`, `spotsylvania-septage-haulers`

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_volume | emptying_service | Volume | m3 | Use D, the positive sum of original residential septage amounts from completed site work and documented as finally accepted for the covered dispatch cohort. Retain measured collected and as-delivered quantities separately. Exclude introduced water, unaccepted portions and repeat entries from D. |
| measurement_basis | Septage volume records | Volume | m3 | Read calibrated totalizers or other traceable calibrated net-volume measurements on the matching transfer. If only net wet mass is available, derive volume from matching measured bulk density for the same load, composition and state. Preserve native units and convert only explicitly identified units. Truck and tank capacities, fees and scale weights without matched density do not establish actual volume. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A declared residential tank holds existing septage, and the service provider allocates a tanker to the covered work order at dispatch |
| starting_condition_role | Customer material awaiting collection and operating resources committed to the service |
| product_classification_scope | Residential septic tank emptying and associated non-entry cleaning by diesel tanker with receiver-confirmed acceptance |
| recursive_input_rule | Record collected residential septage as a physical waste input from the customer site, including any portion later rejected. Keep wastewater generation and operation of the existing household system outside the service. Cancel internal tanker movements in the aggregate inventory. |
| upstream_dataset_requirement | Link actual diesel, supplied water and other operating inputs to representative supply-only data. Add compatible direct tanker and service emissions once. |
| disclosure | Declare custody points, dispatch cohort and route, acceptance point, returns and load exceptions, background links, and operating and capital coverage |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| start_and_route | Work orders and tanker duty | Include attributable dispatch and deadhead legs, travel between covered properties, pumping and recorded non-entry cleaning, loaded haul, queueing, handoff, return and routine turnaround. The household retains its system. Attribute the hauled material to tanker custody from collection through confirmed acceptance or other documented disposition. Include actual service operations at the receiving interface performed by the hauler. | `unsd-cpc3-2025`, `epa-septage-guide-1994`, `spotsylvania-septage-haulers` |
| acceptance_gate | Receiving facility interface | End the covered loaded route at documented acceptance and completed transfer to the authorized receiver. Keep receiver screening, storage, blending, treatment, final disposal and beneficial use outside the service. Link compatible treatment separately to the actual as-delivered waste and record handoff, water content where available and any burden already represented at the interface. | `epa-septage-guide-1994`, `spotsylvania-septage-haulers` |
| exceptional_loads | Rejection, return, repeat visit and release | Keep travel, queueing, rework, return and incident burdens attributable to the original dispatch cohort. Track partial acceptances, refusals and reroutes by load and accepted portion. Count only each finally accepted eligible portion once. Log permanent refusals and other dispositions separately. Open material remains in custody and uncredited, and an unresolved material disposition makes the cohort inventory incomplete. Record actual attributable releases and separately handed-off response residues. | `epa-septage-guide-1994`, `michigan-egle-septage` |
| operation_only | Equipment and infrastructure | Count actual operating consumables and attributable replacements. Exclude manufacture and end of life of tanker and permanent equipment, depot construction, septic tank infrastructure and receiving plant capital from this operational profile. Disclose and align this boundary for comparison. | `eu-environmental-footprint-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| tanker_service | Residential septic tank emptying and cleaning by tanker | required | Covered dispatch cohort with documented accepted delivery | Aggregate foreground exchange record for dispatch, site work, haul, handoff, return and routine turnaround; retain individual duties in ledgers | per 1 m3 reference flow |

The cards describe the principal exchanges. Add each other applicable operating input, waste and elementary release separately with its actual identity, direction and compartment. Combine dispatch, site work, travel and return only after the activity ledgers reconcile. Keep rows with unresolved Tiangong identities as measured site evidence until exact flow identities are confirmed. Identify the applicable scope and coverage for each emission estimate. Current evidence does not support transferable fuel, water or process emission intensity ranges for this route.

### Process: Residential septic tank emptying and cleaning by tanker (`tanker_service`)

#### Inputs

##### Product flows

###### Diesel consumed by the tanker (`road_diesel`)

This product input supplies the propulsion and pump duty of the diesel tanker.

- Selected flow: Road diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attribute measured consumption including covered road, idle and truck-powered pumping duty. Separate modes in the ledger and divide fuel consumed by D. Retain blend and stock evidence.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-moves-onroad`

###### Supplied potable tap water (`potable_water`)

Meter this external operating input separately from inherited water in residential septage.

- Selected flow: Potable tap water
- Flow property / unit: Volume / m3
- Amount rule: Include actual water drawn for covered cleaning or turnaround divided by D, whether supplied by the contractor or the customer. Track the portion entering the load separately from other destinations.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-septage-guide-1994`

###### Supplied reclaimed water (`reclaimed_water`)

This conditional input represents externally supplied reclaimed water used in the operation.

- Selected flow: Reclaimed water
- Flow property / unit: Volume / m3
- Amount rule: Include where the declared source is externally supplied reclaimed water, using metered actual use divided by D. Internally reused liquid is tracked in the balance as an internal movement.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-septage-guide-1994`

###### Urea solution for diesel exhaust aftertreatment (`diesel_exhaust_fluid`)

This operating material serves an actual vehicle with selective catalytic reduction.

- Selected flow: Aqueous urea solution for diesel exhaust aftertreatment
- Flow property / unit: Mass / kg
- Amount rule: Include actual solution consumed for covered operation when the vehicle uses it. Document concentration and source, reconcile stock or dispensing records and divide by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-moves-onroad`

###### Cellulose absorbent used for incident response (`cellulose_sorbent`)

Record this operating consumable when actually used on the covered route.

- Selected flow: Cellulose absorbent
- Flow property / unit: Mass / kg
- Amount rule: When used, record dry material issued and consumed to respond to covered incidents, excluding unused returns. Divide the cohort consumption by D.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `michigan-egle-septage`

##### Waste flows

###### Original residential septage taken into custody (`collected_septage`)

The material exists before the service and crosses the boundary at documented collection.

- Selected flow: Original residential septic tank septage
- Flow property / unit: Volume / m3
- Amount rule: Use measured original volume collected, including covered septage later rejected or lost, divided by D. Keep contractor-introduced water and material remaining in the household tank separate.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-septage-guide-1994`

#### Outputs

##### Product flows

###### Completed residential tank service (`emptying_service`)

The single product output is the completed tanker service measured by original septage accepted at the gate.

- Selected flow: Residential septic tank emptying and cleaning by tanker
- Flow property / unit: Volume / m3
- Amount rule: 1 m3
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `method_formula`
- Sources: `spotsylvania-septage-haulers`

##### Waste flows

###### Residential septage at authorized handoff (`accepted_septage`)

This waste output is the physical material accepted by the authorized facility.

- Selected flow: Delivered residential septic tank septage
- Flow property / unit: Volume / m3
- Amount rule: Use actual transferred volume in its delivered state, including any water mixed with the accepted load, divided by D. Record receiving facility, date, receipt and composition information where available. Retain measured wet mass separately when available.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `spotsylvania-septage-haulers`

###### Residential septage transferred to an alternate disposition (`other_septage_handoff`)

This conditional waste output records an actual final transfer that does not qualify for the service denominator.

- Selected flow: Unaccepted residential septic tank septage
- Flow property / unit: Volume / m3
- Amount rule: If eligible-source material is finally handed over without covered acceptance, record its actual volume, destination and status, then divide by D. A return to the tanker, an internal movement or a refusal with no transfer remains in the custody ledger. A rerouted load that is finally accepted under this method goes to the accepted exchange only.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `michigan-egle-septage`

###### Separately collected tanker washwater (`aqueous_rinsate`)

This waste output covers a distinct liquid dispatch from covered turnaround.

- Selected flow: Septage-contaminated tanker washwater
- Flow property / unit: Volume / m3
- Amount rule: Where collected and transferred separately, document measured delivered amount and receiving destination, and divide by D. If washwater is already part of the delivered septage, retain its origin and quantity in the water ledger only.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-septage-guide-1994`

###### Septage-contaminated absorbent sent to a receiver (`spent_cellulose`)

This conditional waste flow leaves the service after a documented incident response.

- Selected flow: Septage-contaminated cellulose absorbent
- Flow property / unit: Mass / kg
- Amount rule: For actual event response residues sent off site, use measured wet mass divided by D and retain the receipt and destination. Classify the residual on its actual recorded properties.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `michigan-egle-septage`

##### Elementary flows

###### Fossil carbon dioxide to air (`fossil_co2_air`)

The release is direct combustion of fossil fuel carbon by the covered equipment.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Record the attributable fossil carbon dioxide from actual covered vehicle and pump-engine modes, with an evidenced carbon basis, divided by D. Keep fuel-supply emissions separate.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-hub-2025`

###### Biogenic carbon dioxide from fuel to air (`biogenic_co2_air`)

This exhaust release is linked to the documented biogenic fraction in the fuel.

- Selected flow: Carbon dioxide, biogenic, to air
- Flow property / unit: Mass / kg
- Amount rule: Where the blend contains a documented biogenic carbon fraction, quantify direct combustion carbon dioxide for that fraction and divide by D. Keep the fossil and biogenic fractions disjoint.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-hub-2025`

###### Methane released to air (`methane_air`)

Attribute methane to exhaust or material handling at the covered source.

- Selected flow: Methane to air
- Flow property / unit: Mass / kg
- Amount rule: Quantify documented exhaust methane and assess evidence for methane released during collection, transport or turnaround while attributable to this service. Record each mechanism in disjoint ledger entries and divide supported mass by D. No tank-operation or receiver-treatment estimate substitutes for missing service observations.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-hub-2025`, `epa-septage-guide-1994`

###### Nitrous oxide from combustion to air (`n2o_air`)

This card covers nitrous oxide from the covered combustion duties.

- Selected flow: Nitrous oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use attributable emissions for the matching vehicle, fuel and duty divided by D. Preserve the mass of nitrous oxide itself before characterization.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-ghg-hub-2025`

###### Nitric oxide from combustion to air (`no_air`)

Identify nitric oxide separately where its pollutant basis is supported.

- Selected flow: Nitric oxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide evidenced speciated nitric oxide emissions for covered duty by D. An aggregate nitrogen oxides value supplies no species split by itself.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-moves-onroad`

###### Nitrogen dioxide from combustion to air (`no2_air`)

Identify nitrogen dioxide separately where its pollutant basis is supported.

- Selected flow: Nitrogen dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Divide evidenced speciated nitrogen dioxide emissions by D. A nitrogen oxides result expressed as nitrogen dioxide equivalent is an aggregate reporting basis and cannot be entered here as molecular nitrogen dioxide.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-moves-onroad`

###### Fine particulate matter in exhaust to air (`pm25_air`)

This card is for exhaust particles up to the specified aerodynamic size.

- Selected flow: Combustion particulate matter of aerodynamic diameter up to 2.5 micrometres to air
- Flow property / unit: Mass / kg
- Amount rule: Divide mode-matched exhaust PM2.5 by D. Treat other size fractions and sources separately without adding overlapping totals.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-moves-onroad`

###### Carbon monoxide from combustion to air (`co_air`)

Include direct carbon monoxide from the covered engine duty.

- Selected flow: Carbon monoxide to air
- Flow property / unit: Mass / kg
- Amount rule: Use measured or compatible modelled carbon monoxide for covered duty divided by D. Document missing modes and local transferability.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-moves-onroad`

###### Hydrogen sulfide from septage handling to air (`h2s_air`)

Hydrogen sulfide is a possible direct release within the service custody interval.

- Selected flow: Hydrogen sulfide to air
- Flow property / unit: Mass / kg
- Amount rule: Assess material releases during service custody separately from receiver operations. Use pollutant-specific supported mass divided by D. Odor complaints or concentration alone establish no emission mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 m3 reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-septage-guide-1994`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| single_service | Covered jobs and tanker loads | Attribute all covered burdens and direct emissions to one service product. Residential septage and separated residues remain physical waste handoffs. Downstream energy or material recovery gives this service no co-product allocation or substitution credit. | `epa-septage-guide-1994`, `eu-environmental-footprint-2021` |
| shared_dispatch | Common truck legs, depot and multipurpose shifts | Subdivide first using measured fuel, route and duty by covered and other jobs. Attribute a shared running leg using a justified physical driver that represents the burden, such as measured load-distance for load-dependent running fuel, with the empty leg assigned to the jobs it supports. Use measured operating time or energy where appropriate for pumping, queueing or support. Reconcile fractions over all served activities, disclose sensitivity and treat data as incomplete if a material distinct service cannot be separated. Allocate no burdens using truck capacity, job price or equal job shares without a demonstrated causal basis. | `eu-environmental-footprint-2021`, `epa-moves-onroad` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Build a dispatch cohort for the declared window and follow each job and load to documented disposition. State geography, fleet, service density and period. Report unusual routing, material gaps and adequacy of seasonal coverage. Collect personal location information only to the extent needed to match underlying records and disclose non-identifying service area and job references in the dataset. The following site ledgers specify evidence to collect. Exchange-level protocol links require confirmed flow identities.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_dispatch | tanker_service | Work order and route ledger | Job reports, dispatch log, odometer or telematics | Coded job, route, load and vehicle identifiers; source type; completion; service and receiving timestamps; origin and destination; unloaded and loaded distance; queue, site and pump time; return and turnaround; exceptions | Match visits and repeated attempts to original jobs. Join legs and activities to their covered and out-of-scope assignments, preserving depot and empty return legs. | km, h | Each job and leg | Dispatch window and follow-through | Customer sites, route, receiver interface and tanker depot | Sum disjoint legs and duty by category over the dispatch cohort | Odometer or telematics trace, fleet and route scope, signed job completion |
| cp_volume | tanker_service | Collection, introduced water and handoff ledger | Calibrated transfer records, water readings, manifests and receiving receipts | Job and load IDs; collection reading and unit; meter and location; gross and tare where used; density and sample basis where used; independently introduced and recovered water; receipt, receiver and authorization; actual accepted amount; rejected, returned, diverted or still-held amount | Join work orders and collection measurements to each physical shipment and receipt. Distinguish acceptance status from amount measurement. Verify whether the ticket uses unloaded volume, mass or capacity-based billing. Use representative matched density for mass-based transfers and preserve the unit of origin. | m3, L, specified gal, kg wet, kg/m3 where used | Each collection, measured addition, transfer and final disposition | Covered jobs through disposition, including cross-period returns | Tank, tanker and declared receiving point | Sum distinct original volume accepted and distinct gross as-delivered transfers, and reconcile stocks and water separately | Calibration, source and date match, unit and density evidence, linked receipt, rejected load log and uncertainty |
| cp_vehicle | tanker_service | Vehicle fuel, consumption and emissions ledger | Fuel and stock records, telemetry, work orders, emissions tests or compatible factors | Fuel grade, blend and volume; vehicle and engine class; stock and non-cohort use; road, idle and pump duty; start count, load and aftertreatment; source factor, pollutant and units or measured release | Reconcile fuel consumption with fleet or vehicle records. Match measured emissions or estimates to recorded duty and local vehicle and fuel. Separate drive and engine or pump use without assigning one litre twice. Document source and basis of estimates. | L, km, h and kg per pollutant | Each vehicle and shift, with representative measurements or operating profiles | Covered dispatch window and follow-through | Covered tanker fleet and road, site and handoff duty | Sum attributable fuel and disjoint direct releases by substance and duty | Stock reconciliation, fuel blend record, vehicle metadata, measured or modelled coverage and uncertainty |
| cp_residuals | tanker_service | Other inputs, residues and direct release ledger | Store and meter records, residual receipts, incident logs and measured or modelled releases | Input grade, mass or volume, use and provenance; residual type, wet quantity and receiver; incident, affected medium, species and quantity or estimation basis; gas monitoring and method coverage | Match operating supplies, incident logs and physical waste receipts to jobs or supported shared duty. Distinguish documented no release, non-detect, estimate and missing coverage. Retain residual destination and evidence of material releases by substance and compartment. | kg, m3, kg per pollutant | Each use or stock period, handoff and event; representative routine observations where relevant | Covered dispatch window and follow-through | Tanker operation, customer site, receiving interface and turnaround area | Sum disjoint attributable inputs, handoffs and releases by validated identity | Measured amount, incident and receiver records, release estimates and coverage disclosure |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| units_and_density | Collection and handoff records | Convert L to m3 with 0.001 m3/L. Use 0.003785411784 m3 per US liquid gallon only when the record confirms that unit. When mass is used, net wet mass is gross less matched tare. Divide net wet mass in kg by representative measured bulk density in kg/m3 for the same load and state. | Native amount and unit, matching tare and measured density where needed | Matched net transfer volume in m3 with uncertainty | `nist-hb133-2026`, `spotsylvania-septage-haulers` |
| accepted_original | Service denominator | Sum original residential septage portions matched to completed site work and final acceptance. Direct measurement on the original basis is preferred. If the accepted quantity includes water introduced in the service, remove only the independently traced added-water portion of that accepted quantity on a demonstrated compatible basis. For a whole accepted unmixed load, independently metered original collection can establish the original amount after receipt and reconciliation confirm that same transfer. For a partial acceptance or mixed water basis, use only an evidenced eligible portion. A whole-load original measurement alone cannot establish a partial accepted amount. | Matched original collection readings, manifests, acceptance and actual transfer quantity, water and stock logs | Positive completed-service volume D in m3 | `epa-septage-guide-1994`, `spotsylvania-septage-haulers`, `raleigh-septage-receiving` |
| custody_balance | Tanker material ledger | Compare opening stock, collected septage, water taken into the load and documented other inputs against actual accepted transfers, other terminal dispositions, losses and closing stock. Use compatible measured volume or net wet mass. An unresolved difference above documented measurement uncertainty requires investigation. Match all changes to original cohorts and cancel internal and repeat movements. | Volume and transfer records, return and stock logs, water fate, residuals and event records | Material balance with reasoned closure tolerance and unresolved difference | `epa-septage-guide-1994`, `michigan-egle-septage` |
| attributable_emissions | Direct releases | Sum measured emissions or supported mode-specific amounts for the same jobs and loads. Compute each estimated amount from its matching recorded activity and rate, keeping fuel carbon origin, pollutant convention and mass units. Replace any overlapping proxy scopes, never add them. Surface or site emissions lacking measured or compatible evidence stay as disclosed coverage gaps. | Fuel and mode activity, pollutant-specific evidence, load incidents, test or factor units and scope | Attributable mass by substance and receiving compartment | `epa-moves-onroad`, `epa-ghg-hub-2025`, `epa-septage-guide-1994` |
| service_normalization | Foreground exchanges | Sum each attributable amount over the same dispatch cohort, including confirmed burdens of unsuccessful attempts and final dispositions in scope. Divide the cohort amount in its declared unit by D. Normalize once after aggregation. Keep the service output fixed at 1 m3. | Reconciled cohort ledgers, allocation and D | Exchange amount per 1 m3 reference flow | `eu-environmental-footprint-2021`, `epa-septage-guide-1994` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| cohort_matching | All reported exchanges | Establish the match between job, load, scope and receipt. Follow late handoffs and early or late duty for the same dispatches. Describe numerator and denominator coverage, date rules, gaps and corrections. An incompletely traced material cohort cannot support a complete profile. | Joinable job, route and load ledger, endpoint reconciliation and coverage table |
| volume_evidence | Accepted volume and actual transfer | Verify the measurement basis of each volume or mass and its uncertainty. Record cleaning water drawn, its fate, and any introduced part transferred. Keep as-delivered material as a physical transfer even where its quantity differs from D. | Calibration, density evidence, manifests, discharge receipts and water balance |
| estimates_and_zero | Inputs, residuals and releases | Distinguish measured, estimated, evidenced zero, below reporting limit and unknown. Report material omissions and coverage by duty, substance and compartment. State site specificity, transferability limits and uncertainty for all used factors. | Source measurement, activity logs, explicit exclusion or evidence-gap record |
| comparison | Service profile | Compare only with matching origin, service extent, accepted-volume basis, route, receiving boundary, allocations and capital coverage. Report material differences in distances, loads, fuel and exception incidence. | Reference metadata and sensitivity or comparability assessment |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| service_identity | Reference flow and metadata | Require one product output of 1 m3 and a positive D for in-scope residential tank service. Verify the service and waste exchanges are distinct, the operator and receiving roles and gate are declared, and required qualifiers are present. Flag unverified flow identity or incompatible property, unit or direction. | `unsd-cpc3-2025`, `epa-septage-guide-1994` |
| original_volume_check | Accepted deliveries and quantity | Require traceable original quantity, load-level acceptance, actual quantity basis and consistent units. Reconcile introduced water, partial loads, reroutes and multiple receipts. Reject capacity, billing, unknown gallon types, assumed septage density and double-counted original volume as evidence for D. | `spotsylvania-septage-haulers`, `raleigh-septage-receiving`, `nist-hb133-2026` |
| cohort_and_exceptions | Activity, incidents and material balances | Reject unmatched activity and volume cohorts, release or loss without disposition accounting, and unexplained closure differences above documented uncertainty. Verify empty and return legs, rework and unsuccessful attempts remain in attributable activity and no refused or unreconciled portion is counted in D. Keep failed site work outside D even if a receiver took custody of material. Mark incomplete material coverage explicitly. | `epa-septage-guide-1994`, `michigan-egle-septage` |
| emission_and_allocation | Resources, releases and shared activities | Require matching duty, grade, unit and pollutant basis for estimated releases. Reconcile vehicle fuel and allocations to full shared totals, prevent overlap between fuel supply and direct exhaust or multiple emission estimates, and distinguish missing evidence from zero. Reject duplicate receiving treatment or recovered-product credits. | `epa-moves-onroad`, `epa-ghg-hub-2025`, `eu-environmental-footprint-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Operational inventory for scheduled residential septic tank emptying and associated non-entry cleaning by diesel tanker through authorized handoff |
| downstream_use | Model a residential collection service and, where in study scope, connect the separately reported actual delivered septage to a compatible treatment inventory |
| allowed_use | Comparably documented residential service with an accepted original-volume basis and aligned route, quality and handoff |
| excluded_use | Whole septic system life cycle, generic sewage collection or treatment, emergency cleanup routes, chemical toilet servicing, receiving treatment or regulatory certification |
| required_metadata | Reference qualifiers, work and load cohort, count of completed and unsuccessful visits, actual and net original volume measures, transfer and exception records, activity and allocation basis and links to purchased inputs |
| required_quality_disclosure | Known quantity and release uncertainties, estimated shares, missing identities or evidence, exclusions, and comparability limitations |
| update_trigger | Change to servicing scope, tanker fuel or duty class, routing distances or acceptance gate, handling of rejected loads, or material new measurement or emissions evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 513–516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=513) | Classification boundary for septic tank emptying, sewerage, and separately classified waste services |
| epa-septage-guide-1994 | official_guidance | [U.S. EPA, Guide to Septage Treatment and Disposal, EPA/625/R-94/002, chapters 1, 2, 5, 6, 8 and 12](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=30004NKA.TXT) | Domestic septage scope, manifest per load, acceptance and custody interface, and separation of receiving from later treatment |
| spotsylvania-septage-haulers | official_guidance | [Spotsylvania County, Septage Haulers, Massaponax receiving station](https://www.spotsylvania.va.us/2024/Septage-Haulers) | Example of authorization, source manifest and a receipt for actual unloaded gallons. Check local authorization and the actual quantity basis independently. |
| raleigh-septage-receiving | official_guidance | [Raleigh Water, Septage Receiving Program](https://raleighnc.gov/water-and-sewer/services/septage-receiving-program) | Example of capacity-based billing and facility-specific accepted waste and permissions |
| michigan-egle-septage | official_guidance | [Michigan EGLE, Septage Waste Program FAQ](https://www.michigan.gov/egle/faqs/drinking-water/septage-waste) | Separate transfer and disposal dates and quantities, record final receiving facility, and account for rejected deliveries and incidents |
| nist-hb133-2026 | standard | [NIST Handbook 133, 2026, Appendix E, General Tables of Units of Measurement](https://www.nist.gov/system/files/documents/2025/12/23/2026_NIST_HB133_AppendixE-20251222.pdf) | Liter and specifically US liquid gallon conversion |
| epa-moves-onroad | method_factor | [U.S. EPA, MOVES Onroad Technical Reports](https://www.epa.gov/moves/moves-onroad-technical-reports) | Duty-dependent heavy-duty vehicle exhaust and documentation of model configuration and pollutant basis. Local tanker or power-take-off applicability needs separate evidence. |
| epa-ghg-hub-2025 | method_factor | [U.S. EPA, Emission Factors for Greenhouse Gas Inventories, 2025, mobile combustion tables](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf) | Distinguish direct combustion and fuel supply and distinguish fuel and mode applicability. No default intensity for this service or generic factor for pump duty is prescribed. |
| eu-environmental-footprint-2021 | official_guidance | [Commission Recommendation (EU) 2021/2279, Annex I, section 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Subdivision and physical allocation principles. This PCR defines its own operational boundary and handoff. |
