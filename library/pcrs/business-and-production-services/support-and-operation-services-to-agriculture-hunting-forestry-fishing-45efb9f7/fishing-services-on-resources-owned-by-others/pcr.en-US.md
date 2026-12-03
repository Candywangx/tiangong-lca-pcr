---
schema_version: 1
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.fishing-services-on-resources-owned-by-others
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Contract fishing service through first accepted landing of whole chilled yellowfin tuna

## 1. Scope and Applicability

This PCR covers a separately remunerated full commercial fishing-vessel operation performed under contract for a distinct verified fishing rights holder. It applies to retrospective records for one declared authorized wild-capture marine fishery targeting yellowfin tuna (Thunnus albacares), one documented conventional diesel vessel operating class and one first shore-landing gate. The operator runs the unit on the rights holder's behalf. The rights holder owns the retained target catch through the first documented acceptance of whole chilled fish by the rights holder or its authorized receiver. Compare datasets only within the declared fishery, vessel class and whole chilled state unless a study separately establishes comparability.

UNSD describes CPC 3.0 subclass 86151 as fishing-unit operation furnished for a fee or under contract. South Africa's submission in IOTC Circular 2019-32 includes an executed agreement that distinguishes the rights holder, its agent and the vessel operator. Clauses 4–8 distinguish operator control of the vessel, title to the catch, landing and catch-record oversight, and the catching fee. A fee can be settled out of proceeds that the operator receives as sales agent for the rights holder. This historical agreement establishes the distinction between roles and payments. Each dataset requires its own authorization, title, commissioning, landing and acceptance evidence.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.fishing-services-on-resources-owned-by-others |
| classification_refs | CPC 3.0 86151, Fishing services on resources owned by others, narrower. UNSD Explanatory Notes, p. 464 |
| covered_products | Contract operation of the licensed commercial vessel for a distinct fishing rights holder through the first accepted shore landing of the holder's whole chilled yellowfin tuna |
| excluded_products | Bareboat or equipment hire, stand-alone licence or quota transactions, recreational charters, independent port work or catch sorting, scientific surveys, at-sea transshipment routes, own-account catch production or sale, wholesale, retail, aquaculture operation (86152), and post-landing transport, storage and processing |
| representative_product | Completed contract fishing service measured by net accepted whole chilled yellowfin tuna at first shore landing |
| production_route | Documented contracted voyage cohort from attributable vessel preparation through vessel operation, onboard chilling and first verified shore-landing acceptance |
| market_state | Whole intact, unprocessed, chilled yellowfin tuna at first acceptance, excluding added ice or water, containers and packaging from the mass |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted full vessel operation and first shore-landing handoff on behalf of the fishing rights holder |
| How much | Service corresponding to 1 kg net accepted whole chilled yellowfin tuna |
| How well | The authorized receiver records acceptance of the identified whole chilled target lot against the contract specification at first landing using a traceable net weighing record |
| How long or cycle | One closed matched cohort of contracted voyages in the declared reporting period, from attributable preparation to landing acceptance or documented disposition. Include eligible voyages with zero accepted target catch within the positive-output cohort |
| reference_flow_link | completed_fishing_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract fishing service for first accepted landing of whole chilled yellowfin tuna |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Fishery and jurisdiction, rights holder and distinct operator, authorizations valid for the voyages, fee entitlement and settlement basis, vessel operating class and voyage cohort, target species, whole chilled state and acceptance specification, authorized receiver and first landing event, calibrated net mass basis, treatment of zero accepted target catch and unmatched fates |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | completed_fishing_service | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use measured net accepted whole chilled target mass at first shore landing. Separate packaging, containers and added ice or water included in the gross reading. Keep already-net readings unchanged. Nominal live-weight equivalents, reported quota weights, ocean catch estimates and fish-sale weights cannot substitute for first-landing net acceptance. |
| compatible_reporting | resources, catch and all attributable exchanges | Preserve the measured property and distinguish actual, converted and estimated values | Original units and reported units | Reconcile catch quantities only on a compatible physical-state and unit basis. Retain counts or estimated weights as such if conversion is unavailable. Convert fuel volumes only with documented fuel-specific density and temperature basis. Retain the heating-value basis used with energy-based factors. |
| cohort_normalization | all inventory rows | Apply the positive common denominator and preserve the exchange property | Exchange unit per 1 kg reference flow | Normalize cohort totals once by the total net accepted target mass of the same closed voyage cohort. Include attributable use and recorded fates of voyages with zero accepted target mass. A cohort with zero accepted target mass has no intensity per kg. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | An executed contract delegates full commercial operation of the identified vessel to the operator under the named holder's documented fishing entitlement and applicable voyage authorizations. The ledger opens when attributable voyage preparation begins. |
| starting_condition_role | Verified right and commissioning condition for a vessel service. The entitlement and fee are documentary facts. Wild catch enters independently as a resource where supported. |
| product_classification_scope | Fee or contract-based vessel operation in CPC 3.0 86151 for one declared fishery and class through measured first acceptance of whole chilled yellowfin tuna at shore. |
| recursive_input_rule | Trace internal voyage activity and lot movements within the same service once. Reject prior catch, externally supplied fish or transshipped lots as denominator substitutes. Any independently supplied service inside the boundary needs its own evidenced supplier link and disjoint burdens. |
| upstream_dataset_requirement | Identify geography and supply for the actual fuel, electricity, externally supplied ice and other material inputs. Link known treatment separately and document any existing wider model links. Account for fuel supply and vessel combustion once each. |
| disclosure | Declare the authorized fishery and class, contract and role evidence, voyage cohort and first landing, kept-out stages, fuel and cold inputs, catch and waste fates, allocation and the unresolved evidence. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_eligibility | executed service | Match the executed scope, fee or itemized settlement, entitlement and authorizations valid for the voyage, vessel operator control and retained catch title to the actual records. A quota payment, licence fee, bare hire invoice, landing slip or retail receipt by itself is inadequate. | `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32` |
| boundary_voyages | attributable contracted voyages | Include attributable preparation, vessel fuel and auxiliary use, onboard chilling and custody through first shore landing. Keep journeys with zero accepted target catch, documented rejects, their emissions and actual fates in the same closed cohort. End the service at the verified first landing and acceptance or recorded non-acceptance disposition. Place independent port services, transport, storage, sales and further processing outside the gate. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| boundary_fates | target and non-target organisms | Reconcile each observed species or identified taxon, originally recorded basis, condition, retained amount and final observed disposition. Show accepted, rejected, returned, released, discarded and unresolved fractions separately without counting an intermediate movement twice. Preserve a release as an observation at the time of release. Keep subsequent survival, mortality, unobserved catch and stock effects as separate evidence gaps when unmeasured. | `fao-cwp-catch-landings` |
| boundary_direct_energy | fuel and chilling | Record measured fuel consumption and direct emissions by actual source, and distinguish shore electricity and purchased ice from generation and chilling already inside the fuel boundary. Trace destinations of pre-gate waste and evidenced discharges separately. | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| contract_fishing_voyage | Contract fishing through first verified shore landing | required | Documented authorized full vessel operation on the rights holder's behalf and one closed cohort with positive accepted whole chilled yellowfin tuna mass | One unit process with preparation, vessel duties, chilling and handoff tagged separately in the evidence ledger | completed_fishing_service |

### Process: Contract fishing through first verified shore landing (`contract_fishing_voyage`)

Keep vessel, voyage, meter, lot, acceptance and disposition identifiers in the site ledgers. Bind the dataset to each underlying record with a stable evidence ID and a controlled-access source location or exact document digest. Distinguish measured quantities, documented zero, estimates with a stated method, and unobserved or unresolved quantities. Split additional actual supplies, measured fuels, refrigerant losses, emitted constituents, waste treatments and non-target resource exchanges into individually evidenced flows. Record incidental species and observations separately even when no defensible native flow or compatible measured mass is available. The sources establish no transferable consumption, catch, loss, discard or emission ranges for this service.

#### Inputs

##### Product flows

###### Marine gas oil (`marine_gas_oil_in`)

Use only for the fuel identified as marine gas oil in issue and supplier records. Reconcile consumed mass for propulsion and auxiliary work using metered use or verified stock, bunkering and transfer balances. Show other actual fuel grades individually.

- Selected flow: Marine gas oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Shore-supplied grid electricity (`shore_electricity_in`)

Include only measured electricity imported from the shore grid and attributed to the cohort before first acceptance. Metered onboard generator output is an internal use record of fuel, while non-grid supply needs its own actual supply identity.

- Selected flow: Shore-supplied grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Externally supplied freshwater ice (`purchased_freshwater_ice_in`)

Include separately issued freshwater ice of verified external origin, across matching opening and closing stocks where applicable. Record onboard ice as an internal transfer and trace its actual water and energy supplies separately.

- Selected flow: Externally supplied freshwater ice
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

##### Elementary flows

###### Wild yellowfin tuna biomass (`wild_yellowfin_resource_in`)

Record only an evidenced mass of wild yellowfin tuna under the verified resource-flow convention and documented receiving environment. Use the species and fate ledger to separate confirmed withdrawals from observations of release or condition with unresolved ultimate fate. Retain counts and uncertainties in the ledger where no defensible mass or native exchange is available.

- Selected flow: Wild yellowfin tuna biomass
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

#### Outputs

##### Product flows

###### Contract fishing service for first accepted landing of whole chilled yellowfin tuna (`completed_fishing_service`)

Record one commissioned service as the quantitative reference. Its measure is the traceable net accepted whole chilled yellowfin tuna mass from the first landing on the holder's behalf.

- Selected flow: Contract fishing service for first accepted landing of whole chilled yellowfin tuna
- Flow property / unit: Mass / kg
- Amount rule: 1 kg.
- Value mode: Fixed reference quantity (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32`

###### Accepted whole chilled yellowfin tuna (`accepted_yellowfin_custody_out`)

Preserve the customer's physical transfer separately with the same declared first acceptance and measured net mass. It is the material delivered by the service, with no second burden or revenue share created by its parallel ledger entry.

- Selected flow: Accepted whole chilled yellowfin tuna
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings`

###### Returned off-specification whole chilled yellowfin tuna (`returned_yellowfin_custody_out`)

Use solely for a separately tracked physical return of off-specification target fish that has a documented non-waste recipient and continued use. Keep it outside the reference denominator and distinct from disposal or an unresolved hold.

- Selected flow: Returned off-specification whole chilled yellowfin tuna
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

##### Waste flows

###### Rejected whole chilled yellowfin tuna sent to waste treatment (`landed_yellowfin_waste_out`)

Include only evidenced terrestrial waste handoffs of rejected target fish under the defined gate with independently recorded net mass and treatment recipient. Keep physical returns and releases at sea on their own paths.

- Selected flow: Rejected whole chilled yellowfin tuna sent to waste treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `fao-cwp-catch-landings`

##### Elementary flows

###### Fossil carbon dioxide to air from vessel combustion (`fuel_co2_air`)

Use applicable direct measurements where available or a documented fuel-compatible calculation. Keep upstream fuel emissions outside this air exchange.

- Selected flow: Fossil carbon dioxide to air from vessel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Methane to air from vessel combustion (`fuel_ch4_air`)

Account for measured or supported calculated methane by actual combustion source. Retain engine and factor applicability. A factor for another vessel class is inadequate without a compatibility demonstration.

- Selected flow: Methane to air from vessel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

###### Nitrous oxide to air from vessel combustion (`fuel_n2o_air`)

Account for measured or supported calculated nitrous oxide independently from methane and carbon dioxide. Preserve its underlying measured activity and factor units.

- Selected flow: Nitrous oxide to air from vessel combustion
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured or documented derived quantity for the matched cohort.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ipcc-mobile-combustion-2006`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | actual ship and shore duties | Assign dedicated fuel, shore electricity, ice and other exchanges directly using metered duty or attributable stock issues. Where meter scope is shared, subdivide before allocating. Use a measured physical driver relevant to that duty for any remaining share, such as independently metered equipment energy or documented operating intervals with measured load. Reconcile to the total and disclose any unassigned load. | `ipcc-mobile-combustion-2006` |
| allocation_no_double_count | fee, service and custody records | Treat the net accepted target mass and the linked physical handoff as one service delivery with one set of burdens. Keep the catching fee, client revenue and any licensing payments separate in evidence; these amounts are ineligible as physical drivers. Include the burdens of failed and zero-accepted voyages and attributable pre-acceptance work once. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| allocation_incidental | retained non-target catch and other separate outputs | First reconcile retained catch, recipient, title, actual use and whether it is a separable function. A custody record, release or waste transfer conveys no co-product credit. When a distinct retained output has a verified use and shares joint burdens, subdivide directly attributable burdens, then apply a documented study allocation informed by the actual joint function and test sensitivity. Disclose unresolved joint shares and restrict downstream use until a defensible allocation is available. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_authority | contract_fishing_voyage | Operator and rights holder, authorized scope and fee | Executed service agreement, authority records and fee settlement | Contract ID, holder, operator, vessel ID and class, regulatory references, effective dates, fishery, fee line and revenue agency, landing receiver authority and title | Verify agreement, right and vessel authorizations against each voyage, then reconcile the service fee separately from the proceeds received on the holder's behalf | Document or event | Each contract, change and voyage | Entire declared cohort and settlement | Rights holder, vessel operator and authorized receiver | Link one valid right and authorization chain and the accountable fee scope to every voyage | Executed documents, authoritative scope records, itemized settlement and provenance |
| cp_voyages | contract_fishing_voyage | Cohort membership and activities | Certified voyage register and completion log | Vessel ID, voyage ID, authorization link, preparation and close timestamps, voyage status, landing IDs, inventory cutoffs, zero accepted target status, excluded activity | Cross-check voyage records against fleet schedule, individual close and custody evidence retrospectively | Voyage or event | Each dispatched voyage and cohort close | Declared reporting period plus traceable opening and closing events | Contracted vessel and actual pre-gate shore work | Retain every eligible voyage including those with zero accepted mass; carry unresolved voyage and stock lineage until closed | Voyage records, complete cohort reconciliation and logs |
| cp_landing | contract_fishing_voyage | Net target acceptance | Scale ticket and receiver's first landing acceptance | Voyage, unique landing event and lot IDs, target taxon, whole chilled state, timestamp, closing custody, scale ID, gross or already-net weight, tare, included ice or water, holds and accepted splits, original unit | Match calibrated first landing net measurements to the receiver's documented acceptance of each lot portion and check the contract specification | kg | Every landing and first accepted lot portion | Through first acceptance or resolved non-acceptance of every eligible lot | One declared shore landing gate and authorized receiver | Sum distinct accepted net target portions only, preserve refusals or held amounts separately and exclude repeat same-lot weighings | Raw tickets, calibration, signed acceptance and reconciled lot lineage |
| cp_consumption | contract_fishing_voyage | Measured fuel, shore power and cold supplies | Meter, stock, supplier and issue records | Voyage and meter IDs, class and duty, dates, opening and closing stocks, deliveries and transfers, fuel identity, density and basis, heating value if needed, kWh, external ice quantity and supply, shared shares | Use calibrated meters or reconciled stock and issue records, attribute by duty and cross-check fuel, power and cold sources to avoid overlap | kg, L or kWh in raw records, using the stated conversion | Per voyage, meter interval and receipt | Preparation through first landing and accountable stock cutoffs | Vessel tanks and utilities, shore meter and cold supplier | Sum each attributable physical input independently and reconcile included, excluded and unassigned shares | Meter logs and calibration, supplier evidence, tank/stock balance, duty records and load shares |
| cp_catch_fates | contract_fishing_voyage | Target and non-target observations, including releases, returns and waste | Voyage log, monitoring record, landing and destination evidence | Event, voyage and lot IDs, taxon and confidence, observed state, quantity, original unit and physical basis, observed condition and fate, destination and acceptance, rejects, returns, coverage and uncertainty | Pair dated observations, landing lots, subsequent linked gate records and receipt of disposal or return. Preserve directly observed, sampled, estimated and unknown records as distinct evidence | kg or count, with original basis | Every recorded catch or fate event and lot split | Entire matched voyage cohort including zero accepted target voyages | Vessel log and monitoring, first receiver and actual destination | Reconcile eligible same-basis quantities by species and exclusive fate; preserve counts, unmatched amounts and unknowns separately | Logbooks, observation coverage, accepted and rejected lots, release observations and signed return or waste receipts |
| cp_direct_air | contract_fishing_voyage | Each direct combustion emission | Emission measurement or fuel activity and compatible factor evidence | Source, voyage and duty IDs, pollutant, equipment and fuel identity, measurement result and scope or activity, energy basis, factor provenance and units, uncertainty | Use compatible source measurements where available or calculate from fuel actually consumed with a justified matching pollutant factor | kg of each emitted substance | Per measured interval or applicable documented activity interval | Included duties and voyages only | Attributable onboard emission sources | Sum each substance and source once and document explicitly any unmeasured source | Measurements and calibration or checked fuel/factor inputs, report lineage and factor applicability |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_net_acceptance | completed_fishing_service, accepted_yellowfin_custody_out | For each unique accepted lot portion, use verified already-net fish mass or subtract verified included tare, added ice and added water from gross weighed mass on the same basis. Add only mutually exclusive accepted target portions at their first verified landing. The sum must be strictly positive to normalize. | cp_authority, cp_voyages, cp_landing | Cohort accepted net target mass in kg | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| calc_voyage_use | attributable supplies and shared duties | For the same fuel or externally supplied ice, use reconciled metered or stock-based use. For a stock balance add opening stock and actual receipts, then subtract closing stock and verified transfers out. Reconcile separately evidenced non-service use or losses and shared duties. Convert fuel volume only on a documented density and temperature basis. Keep purchased power and internal generation distinct. | cp_voyages, cp_consumption | Attributable cohort amounts in kg or kWh by input | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |
| calc_fate_reconcile | each observed target or non-target taxon | Compare observed on-voyage quantities with exclusive recorded terminal fates and documented basis changes or losses. Balance only compatible mass or count records. Link rejects to return, release, treatment, hold or other evidenced disposition and carry an unreconciled balance explicitly. Preserve observations of release without inferring subsequent survival or mortality. | cp_voyages, cp_landing, cp_catch_fates | Reconciled quantities by taxon, state and fate plus unresolved coverage | `fao-cwp-catch-landings` |
| calc_direct_air | each reported vessel air constituent | Use measured emitted mass when compatible. Otherwise multiply attributable consumed fuel or documented net fuel energy by a source-appropriate factor per matching mass or energy unit. Sum across unique applicable sources and retain factor and measurement uncertainty. | cp_consumption, cp_direct_air | kg of each actual emission before normalization | `ipcc-mobile-combustion-2006` |
| calc_cohort_intensity | all inventory rows | Divide each total attributable exchange quantity by the same strictly positive net accepted target mass in kg. Preserve the numerator unit and use once for physical handoff and service linkage. All eligible zero-accepted voyages remain in the numerator, and the cohort with no target acceptance remains an unnormalized inventory. | cp_voyages, cp_landing, cp_consumption, cp_catch_fates, cp_direct_air | Exchange units per 1 kg reference flow | `fao-cwp-catch-landings`, `ipcc-mobile-combustion-2006` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_role_chain | applicability | Require verified holder, separate operator and authoritative scope, operations and fee evidence for the actual voyages, with catch title through first acceptance. Distinguish fees, regulatory payments and sales receipts. | Executed agreement, authorization provenance, role and ownership records, settlement |
| dq_gate_integrity | quantity and cohort | Require a closed eligible voyage cohort in one declared class and a unique first acceptance for each credited portion with calibrated weighing, confirmed whole chilled product state and the same net mass basis. Keep missing acceptance and zero acceptance distinct. | Voyage ledger, first-landing acceptance and meter calibration, reconciliation and exception register |
| dq_sources_and_fates | supplies, emissions, target and non-target record | Reconcile attributable resource and energy scopes, retain original basis and uncertainty by taxon or substance, and separate observably verified absence from incomplete coverage. Any unresolved native identity remains explicit. | Source and factor provenance, emissions or estimates, landings, coverage and disposition evidence |
| dq_downstream_fit | secondary dataset | Report study-period and technology representativeness, uncertainty, allocation and linked fuel supply, treatment and custody. Record evidence gaps for removals, unobserved catch and post-release fate. | Metadata, quality report, exchange and stock reconciliation, evidence register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_roles | each voyage and acceptance | Require verifiable authorization, independent rights-holder title, operator control and the itemized service fee or documented fee settlement. Require handoff by the operator to the holder or its authorized receiver. Exclude own-account or unmapped activity from this service cohort. | `unsd-cpc-3-0-explanatory-notes-2025`, `iotc-vessel-charter-2019-32` |
| validate_denominator | reference and material records | Require one service reference, strictly positive net accepted target mass, actual first shore-landing acceptance, intact whole chilled state, original metrology and complete voyage linkage. Reject unmatched lots, cold mass and tare still included in fish mass, live-equivalent conversion in place of weighing and duplicate counting. | `iotc-vessel-charter-2019-32`, `fao-cwp-catch-landings` |
| validate_attribution | all resources and direct air | Require attributable and disjoint exchange totals covering eligible zero-acceptance voyages, reconciled fuel, separately evidenced shore and ice inputs, input and discharge identities, compatible units and verified allocation basis. An unmeasured or unresolved exchange cannot pass as a confirmed zero. | `ipcc-mobile-combustion-2006`, `fao-cwp-catch-landings` |
| validate_fates | catch and residuals | Require the observed catch/fate ledger by taxon and physical basis and mutually exclusive dispositions where evidenced. Reject unsupported survival, credit or disappearance claims. Unresolved fate or coverage remains explicit with its effect on intended reuse. | `fao-cwp-catch-landings` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Use for the declared contract-service stage at first shore landing in a compatible fish supply inventory, linking service burdens and accepted physical custody to their single event. |
| allowed_use | Retrospective matched-scope studies of authorized, paid full commercial vessel operation for another rights holder, aligned by fishery, vintage, vessel class, product state and gate. |
| excluded_use | Standalone fish-product or cradle-to-consumer claims, own account or recreational trips, vessel or rights rental, independently supplied port services, aquaculture, post-landing processes, and stock health or survival claims. |
| required_metadata | PCR ID, evidence IDs by controlled access, rights holder and operator roles, geographic and temporal scope, target taxon and product state, voyage and acceptance coverage, denominator, metrology, linked inputs and treatments, inventory scope and allocations. |
| required_quality_disclosure | Meter, log and observation coverage, zero-accepted voyages, rejects and returns, stock and balances, emissions and estimation methods, uncertainty, unknown amounts and fates, exchange identity gaps, modeled system exclusions and limits on reuse. |
| update_trigger | Change in the authorized scope or economics, vessel class, accepted target state, landing gate, coverage of fuel or fate records, supplied cooling, allocation or significant new evidence. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc-3-0-explanatory-notes-2025` | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, 30 June 2025](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), p. 464, subclasses 86151 and 86152 | Fee- or contract-based fishing unit operation and the separate aquaculture subclass |
| `iotc-vessel-charter-2019-32` | official_guidance | [IOTC Circular 2019-32, 15 July 2019, Annex 2, filed South African agreement](https://iotc.org/sites/default/files/documents/2019/07/Circular_2019-32_-_Vessel_chartering_Japan_South_AfricaE.pdf), clauses 4–8 | Historical evidence for commissioned operation, catch title, oversight of landing and catch records, and the separate catching fee and sale proceeds |
| `fao-cwp-catch-landings` | official_guidance | [FAO Coordinating Working Party on Fishery Statistics, Catch and landings](https://www.fao.org/cwp-on-fishery-statistics/handbook/capture-fisheries-statistics/catch-and-landings/en/) | Distinct net landed product weight, nominal estimates, retained and discarded catch and separate post-release fate evidence |
| `ipcc-mobile-combustion-2006` | method_factor | [2006 IPCC Guidelines, Volume 2, Chapter 3, section 3.5 and equation 3.5.1](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/2_Volume2/V2_3_Ch3_Mobile_Combustion.pdf) | Direct waterborne combustion inventory by fuel consumed and compatible pollutant factors |
