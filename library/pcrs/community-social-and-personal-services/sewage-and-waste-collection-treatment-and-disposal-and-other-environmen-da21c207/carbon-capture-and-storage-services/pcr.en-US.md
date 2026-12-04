---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.carbon-capture-and-storage-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Integrated wood-chip CHP carbon capture and geological storage service

## 1. Scope and Applicability

Apply this PCR to a single executed contract covering end-of-pipe capture of CO₂ from one declared wood-chip-fired combined heat and power (CHP) flue-gas line, conditioning and liquefaction, ship transport through one receiving terminal, and onward pipeline injection into a permitted offshore saline formation. The contracted party is responsible for the full delivery even where a terminal, carrier or storage operator takes custody. Close the service for one reconciled verification period of uniquely identified cargo allocations with independently checked, accepted storage mass.

The Danish Energy Agency’s full-chain award, the subsequent evaluation confirming that the contract was signed, and Ørsted’s stated route support this scope. The example begins at the wood-chip-fired Asnæs source in Kalundborg, uses ship transport from Kalundborg to Øygarden and follows the subsea line into Aurora. Avedøre straw-fired CO₂ and third-party volumes using the same hub are outside the example source cohort. Ørsted’s project page lists a 2027 start. Use the project for contract and route evidence only. The Norwegian government’s Gassnova report and Northern Lights’ first certificates document initial injection and cargo-specific certified storage of Brevik cement-source CO₂ at Aurora in 2025. They establish actual endpoint behavior and an evidence pattern, with a different upstream origin. Require Asnæs-source measurements, chain-of-custody and verified storage acceptance before applying the example as a site dataset.

Exclude stand-alone equipment sale or installation, capture only, transport or temporary storage sold separately, non-CO₂ pollutant abatement, direct air capture, CO₂ utilization including enhanced recovery, and offset or certificate sales as a service. An integrated delivery can include temporary holding on the way to injection.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.carbon-capture-and-storage-services |
| classification_refs | CPC 3.0 `94450`, narrower integrated route within industrial end-of-pipe carbon capture and storage (`unsd-cpc3-94450`) |
| covered_products | Contracted operation of the linked single-source capture, conditioning, ship transfer, receiving and pipeline injection chain through verified storage acceptance |
| excluded_products | Host heat and power production, stand-alone chain segments, other pollution control, air capture, utilization and offset transactions |
| representative_product | Integrated wood-chip CHP carbon capture and geological storage service |
| production_route | Asnæs wood-chip CHP stack capture → Kalundborg conditioning and ship handoff → Øygarden receipt → subsea pipeline → Aurora geological storage acceptance |
| market_state | Completed service recorded under one contract for a reconciled and independently verified storage period |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed contracted full-chain capture and geological storage service |
| How much | Service attributable to 1 kg of biogenic CO₂ from the qualifying source accepted as stored in the declared permitted formation at the verification cutoff |
| How well | Match contracted quality and custody, verified source share and injection records, and the independently reviewed acceptance statement including any applicable quantity corrections |
| How long or cycle | One declared storage acceptance and verification period with earlier source and voyage records matched by batch and cargo and with stock carried to the actual release period |
| reference_flow_link | `accepted_ccs_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Integrated wood-chip CHP carbon capture and geological storage service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | contract and accountable party; boiler and stack capture interface; origin evidence and source mass fraction; conditioning and metering points; ship legs and receiving terminal; pipeline and storage formation with permit identifier; cargo and injection allocation keys; verification period and cutoff; accepted storage mass and signed corrections; operator custody and monitoring responsibilities; uncertainty and evidence references |

The mass is a measure of the completed service. Separately identify the transferred material, injected mass and storage ledger disposition. The acceptance record must identify the operator, dated period, custody and injection evidence, source allocation, accepted quantity and current revision, alongside confirmation by an independent verifier acceptable under the declared contract or monitoring programme.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `measure_service_mass` | reference product and custody ledger | Mass | kg | Retain measured CO₂ mass on a common composition basis at each stage. For a total stream mass multiply by its validated CO₂ mass fraction on the same basis and for the same interval. Preserve whether the reading is wet or dry and document any conversion with matched composition. Convert metric tonnes to kilograms using 1 t = 1000 kg. |
| `distinguish_mass_stages` | capture outlet, transfers, injection and verified acceptance | Mass | kg | Report gross captured CO₂ at the declared capture outlet, paired dispatch and receipt masses, source-attributed injection at the operator’s approved meter boundary and verified accepted storage as four distinct quantities. Assign measured emissions and inventory movements to the actual stage without repeated subtraction. |
| `measure_resource_bases` | electricity, delivered steam, water, vessel fuel and consumables | Energy and mass | kWh, MJ, kg | Keep raw meter bases and supplier record dates. Use 1 kWh = 3.6 MJ where required. Obtain steam delivery energy net of any returned condensate enthalpy on the declared measurement boundary, and follow the fuel and material record without combining different inputs or claiming an assumed intensity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Flue gas from one identified wood-chip CHP stack line, at the documented take-off supplying the contracted capture unit |
| starting_condition_role | Host-generated stream at the end-of-pipe service interface with documented provenance and a separately accounted host heat and power system |
| product_classification_scope | One contracted chain for industrial end-of-pipe capture, on-route conditioning and transport, and verified storage in a permitted offshore saline formation |
| recursive_input_rule | Same-chain reprocessing, rerouting, returns, tank stocks and pipeline linepack remain linked to the origin and prior-period ledger. Cancel matched internal physical postings in an aggregated service model. |
| upstream_dataset_requirement | Link attributable electricity, supplied steam, water, conditioning chemicals, fuel, contracted assets and downstream waste treatment once at their suppliers' actual boundaries. Keep host biomass supply and ordinary stack operation in the host model. Use matched transport and storage supplier foreground or a disclosed equivalent background for disjoint covered activity only. |
| disclosure | Declare contract, ownership and custody, host and CO₂ origins, all route nodes, meter and composition basis, geographic scope, storage permit and monitoring cutoff, losses and waste fates, allocation, capital and long-term coverage, and uncertainty. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `lock_source_and_contract` | host interface and responsibility | Identify the single stack and record the executed operator agreement and supplier responsibilities. Separate routine host heat, power and biomass supply and assign actual capture-related changes once at the declared interface. Separate and quantify the verified biogenic, fossil and unresolved origin shares. Count only the verified biogenic share from the qualifying source in the service denominator. Exclude incoming Avedøre and third-party CO₂ volumes except their shares in the shared-activity reconciliation. | `unsd-cpc3-94450`, `dea-ccs-contract`, `dea-ccs-requirements`, `orsted-kalundborg-route`, `eu-mrr-ccs` |
| `follow_route_to_verified_storage` | conditioning, marine and storage boundaries | Include separation, purification, compression, liquefaction, interim holding, loading, voyage with attributable positioning, unloading, terminal holding, subsea transfer, injection and attributable verification-period monitoring. Retain permit and signoff for the actual formation. Identify responsibility beyond the cutoff and disclose excluded or separately modeled later monitoring, closure and remediation. Temporary custody, commissioning and injection records alone cannot close the service. | `dea-ccs-contract`, `orsted-kalundborg-route`, `gassnova-annual-2025`, `northern-lights-certificates` |
| `reconcile_gate_coverage` | suppliers, shared assets and capital | Map every included utility, movement, treatment, equipment and reservoir activity to its start and end. Include material attributable contract-specific infrastructure over its justified service basis, or disclose the gap explicitly. For each outsourced stage document covered foreground, embedded supplier burdens and any excluded segments. Use compatible local electricity and fuel supply. | `dea-ccs-contract`, `northern-lights-certificates`, `eu-mrr-ccs` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `capture_condition` | Stack capture, conditioning and release to carrier | required | One identified source and connected conditioning equipment | Track separated mass, resource use and liquid dispatch | 1 kg reference flow |
| `ship_transfer` | Ship transport and delivery at Øygarden | required | Eligible custody at loading and verified receiving terminal | Reconcile delivery, ship burden, transfer stock and losses | 1 kg reference flow |
| `storage_acceptance` | Receiving, subsea transfer, injection and verification | required | Approved storage site and independently verified source-specific acceptance | Track receipt, injection, monitoring and accepted service | 1 kg reference flow |

The cards specify concrete exchange roles. Add separate atomic cards for each actual chemical, refrigerant, distinct treatment stream and elementary emission when present, with the documented compartment for each release. Add compatible supplier records for material infrastructure or support activities with identified coverage. The stack-gas interface and reservoir disposition stay visible in the mass ledger. Host residual stack emissions are reconciled in the host inventory, while actual service-chain vents or leakage are booked at the stage and compartment where they cross to the environment. At unit-process level, pair each dispatch output and receipt input and reconcile their measured difference. Cancel internal transfers at chain level. The bulk physical flow and the output measuring the completed service represent distinct roles.

### Process: Stack capture, conditioning and release to carrier (`capture_condition`)

#### Inputs

##### Product flows

###### Grid electricity (`capture_grid_electricity`)

Use calibrated meter readings for electric auxiliaries, compression and liquefaction. Use this row when the electricity is supplied by the grid and distinguish on-site power as its own flow if used.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

###### Process steam (`capture_process_steam`)

Record the service’s metered delivered steam on a net heat basis. Record condensate recovery in the heat and host balance on the matched basis.

- Selected flow: Process steam
- Flow property / unit: Energy / MJ
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

###### Process makeup water (`capture_makeup_water`)

Use measured makeup entering the capture process when present. Establish supply type and avoid counting internal recirculation.

- Selected flow: Process makeup water
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

###### Monoethanolamine (`capture_mea_makeup`)

Use only when site material records identify monoethanolamine as the actual supplied exchange, with mass and purity basis. An alternative reagent or formulated supply requires its own identity and quantity basis.

- Selected flow: Monoethanolamine
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

#### Outputs

##### Product flows

###### Liquefied captured carbon dioxide (`capture_liquid_co2_dispatch`)

Record measured CO₂ in the liquid cargo dispatched at Kalundborg. Link the parcel and quality check to origin and the carrier’s custody input.

- Selected flow: Liquefied captured carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

##### Waste flows

###### Spent aqueous monoethanolamine solution (`spent_mea_waste`)

Use only for this evidenced waste stream where field records confirm the selected chemistry and actual dispatch for treatment. Record net mass including the water fraction, composition, treatment provider and accepted custody.

- Selected flow: Spent aqueous monoethanolamine solution
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

##### Elementary flows

###### Biogenic carbon dioxide to air (`capture_biogenic_co2_air`)

Book documented capture-line venting or leaks from the captured biogenic stream at the actual atmospheric release point. Reconcile host residual stack CO₂ separately and split other origin fractions if present.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `eu-mrr-ccs`

### Process: Ship transport and delivery at Øygarden (`ship_transfer`)

#### Inputs

##### Product flows

###### Liquefied captured carbon dioxide (`ship_loaded_liquid_co2`)

Record carrier custody at the loading gate against the conditioning dispatch. Resolve or disclose paired measurement discrepancies and the source split.

- Selected flow: Liquefied captured carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `eu-mrr-ccs`

###### Marine gas oil (`ship_marine_gas_oil`)

Use the actual voyage and bunkering record if marine gas oil was consumed. Keep any other bunker fuel as a separate exchange and attribute return or positioning activity only once.

- Selected flow: Marine gas oil
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `northern-lights-certificates`, `eu-mrr-ccs`

#### Outputs

##### Product flows

###### Liquefied captured carbon dioxide (`ship_delivered_liquid_co2`)

Record actual unloaded liquid CO₂ at the Øygarden custody gate and match it to the cargo, loading and terminal receipt.

- Selected flow: Liquefied captured carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `northern-lights-certificates`, `eu-mrr-ccs`

##### Elementary flows

###### Biogenic carbon dioxide to air (`ship_biogenic_co2_air`)

Record evidenced cargo CO₂ released to atmosphere in transport. Attribute the biogenic share and record emissions of other origins or other receiving compartments separately where required.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `northern-lights-certificates`, `eu-mrr-ccs`

###### Fossil carbon dioxide to air (`ship_fossil_co2_air`)

Use verified direct fossil propulsion emissions or calculate them from the actual matched fuel and an evidenced factor. Exclude this elementary duplicate when selecting a supplier process with the same direct emission already inventoried.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `northern-lights-certificates`, `eu-mrr-ccs`

### Process: Receiving, subsea transfer, injection and verification (`storage_acceptance`)

#### Inputs

##### Product flows

###### Liquefied captured carbon dioxide (`terminal_received_liquid_co2`)

Use the measured source-attributed receipt at Øygarden with the matching vessel delivery. Trace the source share through terminal inventory, linepack and injection rather than treating receipt as final service.

- Selected flow: Liquefied captured carbon dioxide
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `orsted-kalundborg-route`, `northern-lights-certificates`, `eu-mrr-ccs`

###### Grid electricity (`storage_grid_electricity`)

Use actual applicable grid electricity for terminal receipt, pumps, injection and verification monitoring. Use disjoint provider meters and report a separately supplied load only once.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `northern-lights-certificates`, `eu-mrr-ccs`

#### Outputs

##### Product flows

###### Integrated wood-chip CHP carbon capture and geological storage service (`accepted_ccs_service`)

Quantify completed delivery using the independently verified and accepted mass of stored biogenic CO₂ from the qualifying source. Keep injection and material custody quantities separately in the site ledger.

- Selected flow: Integrated wood-chip CHP carbon capture and geological storage service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `dea-ccs-contract`, `northern-lights-certificates`, `gassnova-annual-2025`, `eu-mrr-ccs`

##### Elementary flows

###### Biogenic carbon dioxide to air (`storage_biogenic_co2_air`)

Use documented direct atmospheric releases from the included receiving, injection or monitored storage stages, allocated to the actual source. Disaggregate other demonstrated compartments, including water where applicable, and disclose any unresolved fate.

- Selected flow: Biogenic carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable amount per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `northern-lights-certificates`, `eu-mrr-ccs`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocate_causal_resources` | capture, CHP and shared terminal utilities | Assign directly metered capture auxiliaries to the service. For shared CHP steam, document steam flow, net delivered heat and actual effect on host heat and power. Reconcile to plant energy and assign the same heat extraction once across linked systems. Use direct measurement and operation-specific causal shares of the remaining utilities, with totals and uncertainty. When steam main data, causal attribution or actual host burden changes are material and unavailable, report incomplete coverage. | `orsted-kalundborg-route`, `eu-mrr-ccs` |
| `allocate_disjoint_transport` | shared voyage, terminals and injection | First separate attributable operations, including positioning, waiting, failed runs and returns. For inseparable voyage movement use reconciled carried CO₂ mass by actual route leg where it represents load service. Attribute fixed/shared terminal and pipe loads using measured occupancy, runtime or throughput for the same interval where causal. Reconcile all source shares and test sensitivity where allocation is material. Use supplier process data once at the same gate. | `northern-lights-certificates`, `eu-mrr-ccs` |
| `avoid_transfer_and_claim_duplicates` | accepted service, physical CO₂, host products and certificates | Reconcile physical transfers by cargo, source lot and paired gate. Only the verified source share enters the service denominator. Keep co-produced host heat and electricity identified in their own system. Record any independently useful service co-output only with documented purpose and actual use, and justify separate attribution. Keep registry, payment and climate claims as distinct records. Apply no generic avoided emissions, credit, or inferred durability for completing the service. | `dea-ccs-contract`, `northern-lights-certificates`, `eu-mrr-ccs` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

Preserve these primary records for the same verified source cohort. Hold unverified native exchange bindings open until the underlying flow and property are substantiated.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `record_capture_and_origin` | `capture_condition` | Source origin, gross capture and loaded liquid CO₂ | Stack history, plant historian, lab report and signed loading record | Line, batch, contract, timestamps, origin evidence, measured stream mass, CO₂ composition and basis, meter IDs, loaded mass, tank openings/closings, reprocessing and vent events | Reconcile calibrated readings and representative matched composition records. Verify carbon origin against source inputs and any measurement required for a mixed stream. Map loading to the same batch or reconciled pooling ledger. | kg and CO₂ mass fraction | Each meter interval, sample, storage cutoff and loading | Source batch history through cargo loading | Stack take-off through conditioning and loading gate | Keep capture and load subtotals separate and normalize attributable exchanges per reference flow. | Source feed records, calibration, representativeness, signed load and stock reconciliation |
| `record_capture_utilities_and_waste` | `capture_condition` | Energy, water, makeup chemicals and waste | Submeter, supplier, stock and waste custody records | Time, meter hierarchy, electricity, grid region and voltage, steam flow and delivery enthalpy, condensate return, water, chemical identity, dates, issued mass, waste identity, mass and destination | Use nonoverlapping matched meter intervals and stock issues. Retain supplier identity and actual disposal or recovery receipts. | kWh, MJ, kg | Each matched utility interval, stock issue and waste dispatch | Matched capture/conditioning cohort including held and reworked batches | Host interface, capture equipment, tank and release facilities | Reconcile direct and shared totals and normalize each attributable exchange per reference flow. | Utility meter checks, inventory and waste documentation, resource and allocation reconciliation |
| `record_ship_custody` | `ship_transfer` | Paired transfers, movements and ship resources | Dispatch and receipt, voyage fuel and condition logs | Cargo ID and source fractions, paired timestamps, departure and receiving meters, cargo stock, loaded and received mass and composition, reached ports, leg distances, fuel mass and grade, vents, waiting and positioning records | Match custody events and confirm carrier records and terminal receipt. Calculate eligible voyage shares using allocated activity tied to actual route legs. | kg, km and CO₂ mass fraction | Each cargo, leg, cargo movement or reported event | Voyage, associated positioning and receiving gates matched to the accepted cohort | Kalundborg load point, cargo tanks and Øygarden receipt | Keep serial transfers separate and normalize each attributable burden per reference flow. | Signed transfer records, fuel log and factor provenance, meter calibration and discrepancy resolution |
| `record_storage_and_acceptance` | `storage_acceptance` | Storage receipt, injection, monitoring and verified service | Permit, operator meter and storage monitoring records, cargo certificates and independent verification | Receiving and injection IDs, source and cargo allocation, tank inventory and linepack, injection meter and composition, start and end dates, losses and compartments, acceptance quantity and amendments, signatory and verification reference | Reconcile accepted cargo share with the operator’s injection meter, permit-boundary monitoring and current signed acceptance. Document corrections once and match delayed releases to their actual cutoff. | kg and CO₂ mass fraction | Each receipt, injection interval, incident and verification cutoff | Storage verification period with preceding source journey linked and stock carried forward | Øygarden terminal, subsea pipeline, Aurora injection and permit monitoring | Compile accepted mass once per source allocation and retain raw quantities and signed corrections separately. | Valid permit, calibrated records, parcel attribution, signed certificates and independent verification |
| `record_storage_resources` | `storage_acceptance` | Receiving, pipeline, injection and monitoring resources | Facility submeter records and supplier activity reports | Meter hierarchy, terminal, pumps and injection electricity, monitoring activity, supplier segments, facility time, coverage and attribution | Reconcile nonoverlapping meters and supplier process boundaries. Match actual operational and monitoring loads to the acceptance cohort. | kWh and MJ | Each meter interval, activity and supplier delivery | Matching injection and covered monitoring period | Receiving terminal, subsea line, storage and monitoring facilities | Sum nonoverlapping attributable resource quantities per reference flow. | Meter reconciliation, supplier boundary declaration and share records |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calculate_co2_at_each_gate` | capture, ship transfer and injection | Convert each metered total stream mass to CO₂ mass using its validated composition on the same basis. Preserve directly measured CO₂ mass without a second composition adjustment. Allocate pooled mass using reconciled source contributions and applicable event time and stocks. | Meter totals, direct readings or matched mass fractions, pooling and stock ledger | CO₂ mass by gate, interval and source | `eu-mrr-ccs`, `northern-lights-certificates` |
| `close_stage_balance` | conditioning, cargo and storage-stage records | For each source and stage, compare opening stock plus measured inflow against closing stock plus measured outflow, including qualified injection at the storage stage, and documented rejected transfers, venting and leakage. Keep separately metered fates distinct. Carry tank stock or linepack forward with its origin, cancel paired internal posts at chain level and retain the signed discrepancy against justified measurement uncertainty. | Inflow and outflow, opening and closing stocks, injection, actual fates and uncertainty | Stage mass closure and unexplained difference in kg | `eu-mrr-ccs`, `northern-lights-certificates` |
| `derive_accepted_service_mass` | reference output and corrections | Sum only current independently verified accepted storage quantities of biogenic CO₂ from the qualifying source for unique allocations in the declared period. Apply signed quantitative corrections once, retaining versions and whether each correction is already included. Reconcile to source-attributed injection and permitted storage evidence. Defer pending or disputed amounts. A later correction restates the affected cohort or is carried as an explicit linked correction under the documented convention without a second accepted quantity. | Source-cargo link, injection mass, acceptance records and correction ledger | Positive accepted source-attributed storage mass in kg for the covered period | `dea-ccs-contract`, `dea-ccs-requirements`, `northern-lights-certificates`, `gassnova-annual-2025` |
| `normalize_attributable_exchanges` | full-chain inventory | Divide each attributable total for the matched source cohort by its positive accepted storage mass. Keep justified shares of failed and reworked batches, idling, repeated transfer, eligible positioning and clean-up. Defer an unmatched balance until a qualified allocation is supported. | Attributable exchange totals, supplier coverage, matched cohort and accepted storage mass | Covered exchange quantities per 1 kg reference flow | `dea-ccs-contract`, `northern-lights-certificates` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_origin_and_time` | source and custody continuity | Preserve origin, custody and dates through each source-to-cargo-to-injection link. For pooled cargo verify the source allocation, reconcile with the origin balance and keep other source and out-of-period shares separate. | Host records, sampling, paired handoffs, stock records and signed storage ledger |
| `quality_uncertainty_and_corrections` | measured and accepted storage quantity | Provide calibration, representativeness, measurement uncertainty and a justified reconciliation tolerance. Trace every adjustment to an authority and record. Keep unresolved material differences, missing values and nonconforming transfers explicit. Record a measured absence or a defensible exclusion before entering zero. | Calibrations and uncertainty assessment, source-fraction evidence, incident and correction logs, independent signoff |
| `quality_utility_and_boundary` | resources, treatment and supplier coverage | Match resource records and calculated burdens to stages and windows. Prevent duplicate meter totals and vendor backgrounds, verify residual destination and responsibility, and report unresolved material gaps as incomplete. | Energy reconciliation, supplier process coverage matrix, manifest or receiving ticket and uncertainty assessment |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_contract_and_storage_gate` | eligibility and completion | Confirm single wood-chip CHP source, executed whole-chain contract, validated ship and end points, permit and operator records, and independent verification. Treat capture-only, transport-only and commissioning evidence as insufficient for a completed service. | `unsd-cpc3-94450`, `dea-award-2023`, `dea-tender-evaluation`, `orsted-kalundborg-route`, `gassnova-annual-2025` |
| `validate_amount_and_cutoff` | reference mass, balance and accepted quantities | Recalculate the corrected positive kg denominator from distinct accepted source allocations. Check composition, stock transfer, paired gates, signed corrections and source-attributed injection. Escalate over-attribution or material balance differences outside evidenced uncertainty. Require actual departure, receipt and injection records for the accepted cohort. | `eu-mrr-ccs`, `northern-lights-certificates` |
| `validate_exchange_identities_and_coverage` | line, ship, storage and model links | Review metered utilities, stage-specific releases, actual fates and supplier coverage including treatment and infrastructure. Verify independent service and physical flow identities with property and units before native linkage. Verify one inventory link for each included activity and record failed, skipped and unresolved checks. Missing verified acceptance, material identity, or cohort evidence prevents qualified reuse. | `dea-ccs-contract`, `eu-mrr-ccs`, `northern-lights-certificates` |
| `validate_claim_boundary` | storage and climate reporting | Confirm the dossier uses acceptance solely as service output evidence. Any separately modeled climate balance requires its own boundary, origin attribution, host and upstream emissions, monitoring and declared claim ownership. Do not infer avoided emissions, permanence performance or a negative emission per kg accepted. | `dea-ccs-contract`, `northern-lights-certificates`, `eu-mrr-ccs` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Route-specific secondary dataset (`secondary_dataset`) after source, inventory and verification quality gates pass |
| downstream_use | Link once to the matching contracted service per kg of accepted stored CO₂ while maintaining separate host heat, power and physical transfer records. |
| allowed_use | Attributional service inventory for a matched single wood-chip CHP source class, conditioning and marine route, permitted saline site and comparable boundary with independently verified service acceptance |
| excluded_use | Capture only, temporary holding, utilization, other sources or route classes without requalification, carbon offsets, regulatory assurance and net removals or avoided emissions claims |
| required_metadata | Source and contract, origins, physical state, each custody and meter point, permit, cohort and cutoff, acceptance and corrections, supplier endpoints, infrastructure basis and monitoring boundaries |
| required_quality_disclosure | Submit measured evidence coverage, signed acceptance, corrections, stock and joint utility reconciliation, fate, exclusions and uncertainty. Route-specific ranges for capture load, losses, utility and fuel intensities and verified storage outcomes require matched foreground records. |
| update_trigger | Change in source or traceability, contract, route node, permits, meter basis, supplier coverage, acceptance or correction, or material monitoring evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-94450 | official_guidance | [UN Statistics Division, CPC Ver. 3.0 Explanatory Notes, 30 June 2025, PDF p. 517](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=517) | Industry end-of-pipe capture and storage scope of 94450 and exclusion from non-CO₂ pollutant subclass 94440 |
| dea-ccs-contract | official_guidance | [Danish Energy Agency, draft contract on subsidy for carbon capture, transport and storage, §§1.3, 3, 5.7–5.8 and 11](https://ens.dk/media/4679/download) | Public tender contract design, full-chain operator responsibilities, auditing of measurement and storage and mass-based payment design |
| dea-ccs-requirements | official_guidance | [Danish Energy Agency, CCS contract Appendix 3, requirements R-19 and R-20](https://ens.dk/media/4652/download) | Contract design for independently verified storage metering, period delivery totals, captured-to-stored traceability and adjustment for other CO₂ sources |
| dea-award-2023 | official_guidance | [Danish Energy Agency, full-scale CCS award to Ørsted, 15 May 2023](https://ens.dk/en/press/first-tender-ccus-subsidy-scheme-has-been-finalized-danish-energy-agency-awards-contract) | Evidence of the awarded integrated contract, with announced quantities identified as commitments |
| dea-tender-evaluation | literature | [BDO for the Danish Energy Agency, evaluation of the first CCUS tender, March 2024, §2 and §4.1.5](https://ens.dk/media/440/download) | Confirmation that the awarded whole-chain contract was signed and independent assessment of public specification design |
| orsted-kalundborg-route | literature | [Ørsted, Kalundborg CO₂ Hub, route stages 1–3](https://orsted.com/en/other-energy-sources/bioenergy/carbon-capture-and-storage) | Wood-chip Asnæs source, separate Avedøre origin, conditioning, Kalundborg–Øygarden ship leg and subsea connection to Aurora, and operator schedule |
| gassnova-annual-2025 | official_guidance | [Gassnova, 2025 Annual Report, Northern Lights section](https://www.regjeringen.no/contentassets/98bccb1372ab47c99cc0a08e25752066/2026/arsrapport-gassnova-for-2025.pdf) | First actual Brevik delivery and August injection acceptance test, fourth-quarter chain testing and custody certificate records for the shared endpoint |
| northern-lights-certificates | literature | [Northern Lights, first CO₂ storage certificates, 8 December 2025](https://norlights.com/news/northern-lights-has-issued-first-co%E2%82%82-storage-certificates/) | Brevik cargo-specific measured storage evidence and linked lifecycle-emission disclosure, supporting separate transport, injection and accepted storage records |
| eu-mrr-ccs | official_guidance | [EU Implementing Regulation 2018/2066, consolidation 27 May 2025, Articles 40–46 and 49 and Annex IV §§21–23](https://eur-lex.europa.eu/eli/reg_impl/2018/2066/2025-05-27/eng/pdf) | Technical context for transferred CO₂, transport endpoints, measurement uncertainty and storage-site releases, subject to the study’s actual approved monitoring method |
