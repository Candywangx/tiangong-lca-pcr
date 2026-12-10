---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.oil-and-gas-extraction-services-on-resources-owned-by-others
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Contract operation of existing conventional onshore crude oil wells

## 1. Scope and Applicability

Apply this PCR to paid, full day-to-day operation of one existing conventional onshore crude oil well or a specified group of such wells. The working-interest holders own the production entitlement and retain title to their entitled crude through the operator's custody and up to the contractual first handover at the site gate. At that gate the owner or its designated receiver takes custody, with any onward title transfer made on the owner's account. Require an executed mandate for whole-unit operation, records showing its performance throughout one declared normal operating period, evidence of payment or accepted operator charges and an actual service acceptance record. Verify the title chain and physical receipt separately. Operator-of-record status and a joint-interest cost statement alone do not demonstrate this paid service or owner title. For a mixed-interest operator, use the method only for a demonstrably separable service to other owners, with a consistent physical share of output and burdens. Hold a model with inseparable own-account activity for applicability review.

UNSD CPC 3.0 explicitly covers operation of another party's oil or gas extraction unit on a fee or contract basis. This method narrows that scope to existing conventional onshore oil wells with a documented first crude handover. The South Texas/Sonterra and Arête operating agreements show actual contracted operations and separate operating compensation arrangements. Some contracts contain additional work or financial functions. Use their provisions as evidence of the service model, and verify the actual study site's scope, compensation, title and completion from its own agreement and ledgers. `unsd-cpc-3-notes`, `sec-south-texas-sonterra-2007`, `sec-arete-2011`.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.oil-and-gas-extraction-services-on-resources-owned-by-others |
| classification_refs | See the CPC 3.0 narrower relation in the manifest and any accepted decision in the canonical mapping. |
| covered_products | Full paid normal-period operation of existing conventional onshore oil wells on behalf of the working-interest owners, through first accepted measured crude custody transfer. |
| excluded_products | Own-account crude or gas sales; royalties, mineral or surface rents and other owner compensation; exploration, drilling, completion, workover, well closure, standalone pumping or monitoring assignments, and stand-alone rental; offshore, unconventional and separately commissioned enhanced recovery; separate gathering, gas sales or transport services, and downstream refining. |
| representative_product | Completed operation service for a declared well cohort with owner-entitled conventional crude accepted at the first custody gate. |
| production_route | Existing well operation, in-boundary separation and stock accounting, and measured first crude handover. |
| market_state | Paid operation under an owner mandate, measured on the contract-accepted crude basis. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver paid whole-well operating service through the first accepted measured handover of owner-entitled conventional crude. |
| How much | Service attributable to 1 kg of accepted net conventional crude at that gate. |
| How well | Documented execution and owner acceptance of the contract scope and receiver acceptance of the declared crude state, lot quality and measurement basis. |
| How long or cycle | One declared normal operating period with a closed, matched production, stock and first-receipt cohort. Disclose the dates and covered well activity. |
| reference_flow_link | service_output |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract operation service for existing conventional onshore crude oil wells |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | mandate and operating responsibilities; operator and working-interest owners with production entitlement; accepted service charge and completion evidence; site, covered wells and dates; crude grade and actual acceptance criteria; gate and first receiver; production and receipt cohort and stock reconciliation; ticket basis with tare and non-crude deductions where relevant; volume base conditions and matched crude density if converted; gas and water fates; applicable shared-burden treatment |

The kg measures the amount of service by the net owner crude associated with the accepted performance. Record the crude custody transfer as a separate physical exchange. For a foreground package, declare all required qualifiers in its dataset metadata, process notes, reference comment or equivalent fields.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use the accepted net crude mass of the matched production and receipt cohort. Require a positive total and link the acceptance tickets to the completed service. |
| custody_mass | crude_handover | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Retain reported net crude mass after checking its basis. For gross weighing, reconcile matched gross and tare and the measured non-crude mass. For volume conversion, pair net standard crude volume and crude density at the same base conditions. Apply corrections once. |
| associated_gas_basis | gas_handover | Standard volume | m3 | Retain original unit, temperature, pressure, dry or wet basis and sampled composition. Convert only with a documented common basis. This quantity is independent of the reference mass. |
| auxiliary_energy_basis | electricity | Energy | kWh | Record measured electrical energy at the supply interface. If required, 1 kWh equals 3.6 MJ; distinguish this unit conversion from fuel heat content. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Existing producing conventional onshore wells, eligible rights and a paid whole-unit operating mandate in force at the start of the declared period. Identify associated assets, meters and opening stock. |
| starting_condition_role | Period and custody condition for the commissioned operation, with in-scope material withdrawal, owner stock and background supply links identified separately. |
| product_classification_scope | The reference is fee-based operation on others' resources. Customer crude and any documented useful associated gas or produced water have separate physical handover records. |
| recursive_input_rule | Link compatible purchased supplies once. Keep internal phase transfers, recycled gas, return to inventory and commingled stock movements traceable without treating them as repeated external supply or first handover. |
| upstream_dataset_requirement | Link actual supplied electricity, fuel, water, other material and separately modelled in-boundary management where needed. Record excluded legacy well development, infrastructure and closure as life-cycle scope metadata for the owner model. |
| disclosure | Disclose the rights and service perimeter, covered wells, dates, normal operation and exceptions, first gates, excluded downstream activities, conditional fates, data gaps and upstream links. |

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| boundary_mandate | operating service | Include normal continuous well operation under the executed mandate, actual in-boundary handling through the first crude handover and environmental exchanges from those activities. Where one agreement also covers drilling, workovers, sales, standalone transportation or closure, separate their work orders, activity and burdens. Hold the study where separation cannot be demonstrated. | unsd-cpc-3-notes; sec-south-texas-sonterra-2007; sec-arete-2011 |
| boundary_gate | custody and inventory | The crude gate is the first measured and accepted physical handover to the owner or its authorized receiver. Account separately for actual gas and produced-water fates and their first documented receivers, including movements that remain inside the site. Stop separate upstream or downstream datasets at their matching interfaces. Owner product receipts can corroborate the physical boundary and do not constitute service charges. | ecfr-oil-measurement; ifc-onshore-oil-gas; epa-produced-water |
| boundary_exchange | operating site | Compare the site flow diagram and ledger against the cards. Add a separate row for every applicable additional purchased material, air or water emission, waste or product of the site, and assign it to the normal-period operation or document its exclusion. Record the actual management of solid or liquid residuals and the receiving compartment for any measured direct discharge. | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| well_operations | Normal well operation and on-site separation | required | Active contract and recorded eligible operation in the declared period | Environmental inventory for well operation, on-site separation, gas and water handling, and associated site exchanges | per 1 kg reference flow |
| custody_closeout | Crude custody transfer and service acceptance | required | Matched gate receipt and accepted service performance | Measured crude handover and distinct quantitative reference service output | per 1 kg reference flow |

Assign resources and emissions to their observed operating stage. Stage subledgers must reconcile to one site total and capture any applicable custody-stage utility use or releases once. The inventory below is a core. Identify actual additional exchanges individually with the site flow diagram and records. Mark demonstrated absence and missing evidence separately. No transferable site rates, sulfur or water limits, emission factors or quantitative ranges are specified.

### Process: Normal well operation and on-site separation (`well_operations`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`electricity`)

Record attributable metered purchases at the actual supply interface. Identify the grid, voltage and original billing interval. Split a shared meter by auxiliary meter records or a demonstrated causal driver.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`

###### Diesel fuel (`diesel`)

Include diesel consumed in eligible on-site operation where evidenced. Reconcile receipts, inventory change and matched equipment use. Preserve actual purchase units and batch density if a volume is converted.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`

###### Purchased natural gas for on-site fuel (`purchased_fuel_gas`)

Include evidenced external purchases used by the cohort. Distinguish purchased gas from internally routed associated gas. Keep delivered state and any conversion basis with the gas record.

- Selected flow: Purchased natural gas for on-site fuel
- Flow property / unit: Standard volume / m3
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`

###### Purchased potable water (`potable_water`)

Include observed purchased potable water used in field operations. Keep the source and connection identifiable. Account for other types of water on separate rows.

- Selected flow: Purchased potable water
- Flow property / unit: Volume / m3
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`

##### Elementary flows

###### Conventional crude petroleum in situ (`crude_resource`)

Account for evidenced conventional oil resource withdrawal on the cohort boundary. Use the assigned phase data and reconciled oil ledger including inventory change and observed losses. Retain the derivation and uncertainty. The service reference quantity alone cannot establish resource withdrawal.

- Selected flow: Conventional crude petroleum in situ
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`

###### Associated natural gas in situ (`gas_resource`)

For evidenced associated gas withdrawal, reconcile distinct measured or traceably modelled gas quantities and the gas ledger. Document the oil and gas phase split at a common basis so that dissolved gas and separated gas are not counted twice.

- Selected flow: Associated natural gas in situ
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`; `epa-oil-gas-sources`

#### Outputs

##### Product flows

###### Separated associated natural gas (`gas_handover`)

Record only the quantity demonstrably accepted as useful gas by the first documented receiver, with condition and end use. Its receipt remains separate from any downstream gas sale or transport service.

- Selected flow: Separated associated natural gas
- Flow property / unit: Standard volume / m3
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`; `epa-oil-gas-sources`

###### Produced water accepted for beneficial use (`water_for_use`)

Use this row only when a compatible recipient accepts the declared water quality for an identified actual authorized use. Keep measured mass, acceptance and beneficial use evidence. Record any rejected amount in its actual separate residual fate.

- Selected flow: Produced water accepted for beneficial use
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-produced-water`

##### Waste flows

###### Produced water transferred for waste management (`water_for_management`)

Record measured produced water crossing to an identified management receiver with actual fate and custody proof. Reconcile the retained stock and on-site internal management separately. Any actual direct discharge must be inventoried by evidenced species and compartment.

- Selected flow: Produced water transferred for waste management
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-produced-water`; `ifc-onshore-oil-gas`

##### Elementary flows

###### Fossil carbon dioxide to outdoor air (`fossil_co2_air`)

Include verified in-scope fossil carbon dioxide released to air. Tag combustion, flaring or other evidenced sources separately in the ledger and reconcile their species totals.

- Selected flow: Fossil carbon dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-oil-gas-sources`; `ifc-onshore-oil-gas`

###### Fossil methane to outdoor air (`fossil_ch4_air`)

Include evidenced methane released to air. Keep unburned methane from combustion or flare events separate in the ledger from venting, equipment leaks and other verified air sources. Do not enter the entire routed gas mass as methane.

- Selected flow: Fossil methane to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `epa-oil-gas-sources`

###### Nitrogen oxides as nitrogen dioxide to outdoor air (`nox_air`)

Include only source-specific nitrogen oxides measured or estimated from admissible actual activity data, with the reporting species convention retained. Keep reported nitrous oxide as a distinct exchange if it occurs.

- Selected flow: Nitrogen oxides as nitrogen dioxide to outdoor air
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ifc-onshore-oil-gas`


### Process: Crude custody transfer and service acceptance (`custody_closeout`)

#### Outputs

##### Product flows

###### Owner-entitled conventional crude oil at first custody transfer (`crude_handover`)

Record accepted net oil owned by the working-interest holders up to the documented gate. Link the physical ticket and title chain to the service ledger. The separate oil exchange reports physical custody and must not duplicate the owner’s product inventory burden.

- Selected flow: Owner-entitled conventional crude oil at first custody transfer
- Flow property / unit: Mass / kg
- Amount rule: Use the reconciled amount for the matched cohort per 1 kg reference flow.
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `ecfr-oil-measurement`; `sec-arete-2011`

###### Contract operation service for existing conventional onshore crude oil wells (`service_output`)

Represent the completed commissioned operation on the qualified accepted net-crude mass basis. Its acceptance evidence is the owner-approved service record with a reconciled fee or operating charge, plus the physical first-gate receipt.

- Selected flow: Contract operation service for existing conventional onshore crude oil wells
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `foreground_record`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc-3-notes`; `ecfr-oil-measurement`; `sec-south-texas-sonterra-2007`

## 7. Allocation and Co-product Handling

Keep the operator service and the owner material accounts reconciled in one unallocated foreground ledger. A service charge, royalty, rent or product-sale value establishes neither a physical split nor an additional quantity of crude. If useful products leave the site, map burden assignments across the service and upstream/owner model so that the same extraction or custody activity is included once.

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| allocation_direct | shared meters and useful cooutputs | First subdivide traced activity into directly attributable crude operation, gas use or delivery, produced-water management or useful delivery, and services or wells outside the cohort. In a fully evidenced useful co-output case, allocate residual shared burdens using a justified causal driver specific to each burden, such as independently measured auxiliary energy used for the two output paths. Check that assignments sum to the measured shared total. | ec-pef-multifunctionality |
| allocation_fallback | inseparable useful cooutputs | Document why subdivision and a relevant physical relationship are unavailable before adopting another defensible study-specific relationship. Show the unallocated ledger, selected factors and resulting changes under a plausible alternative. Keep unsupported shared assignments open for review. kg, gas volume, service invoices, ownership percentages and crude revenue alone are not causal drivers. | ec-pef-multifunctionality |
| allocation_fates | associated gas and produced water | An accepted gas or produced-water handover qualifies as a cooutput only with receiver acceptance and documented actual useful use. In-boundary reuse is an internal transfer. Disposal and unutilized gas have their evidenced management burdens or species releases. Give no avoided product credit for venting, flaring, disposal or proposed reuse. | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water; ec-pef-multifunctionality |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_contract | custody_closeout | Service and custody evidence | service_record | Executed agreement and amendments, rights and entitlement schedules, well list, start and end, scope and exclusions, owner approval, invoice or accepted charge ID, receiver mandate | Join the operative mandate and title evidence to dated operating reports and actual owner acceptance or its auditable equivalent. Reconcile charges and receipts in separate ledgers. | records and kg | agreement changes and period close | full declared period | named contract wells and first gate | one completed service record and matched first receipts per cohort | signed mandate, entitlement records, accepted operating statement, fee billing and receiver authorization |
| cp_custody | custody_closeout | Accepted net crude | measurement_record | source cohort, ticket and replacement IDs, gate and receiver, date, quality and acceptance, accepted part, net mass or source readings, tare, deductions, standard volume, base conditions, density, water/sediment, permitted non-crude additions, uncertainty | Use audited first-transfer tickets and linked calibrated scale or meter and same-ticket or demonstrably representative sample results. Preserve gross and net statuses. Cross-check acceptance, where relevant against owner settlement. | kg; preserve source units | each transfer and ticket correction | all linked first receipts at declared cutoff | fixed measured gate and entitled cohort | sum unique final accepted net kilograms | calibration or proving records, receiver tickets, quantity and quality records, rejection and revision history |
| cp_oil_stock | custody_closeout | Crude stock and movement | balance_record | well and tank lot tags, cutoff, opening and closing quantities by eligible cohort, incoming phase records, tank transfers, return, rejection, loss, dispatch ID and measured basis | Read stock and throughput records at both actual cutoffs. Join transfer chains to the receipt log with owner and batch provenance. Resolve commingled attribution with documented origin-specific records and reconcile period movement in a common net-crude mass basis. | kg; preserve source units | period opening and closing and each movement or exception | same cutoffs as operating ledger and traced receipt window | cohort wells, in-boundary tanks and first gate | closing stock minus opening stock by cohort; reconcile movements before normalizing | both stock readings, meter or gauge reconciliation, origin and evidence of return or loss |
| cp_inputs | well_operations | Attributable utility and material use | measurement_record | meter or stock ID, site and asset, source and delivery state, raw reading and unit, opening and closing stocks, invoice, occupancy or causal driver, process and dates | Match submeters and material or fuel ledgers to covered activities. Reconcile owner-provided and operator-purchased supplies once. Subdivide mixed meter readings and retain the corresponding equipment evidence. | original units; kWh, m3 or kg by exchange | per metered interval or delivery with period reconciliation | same production and receipt cohort | eligible facility, well and supplier interfaces | matched amount by each atomic exchange per 1 kg reference flow | meter calibration, invoice, stock, activity and attribution reconciliation |
| cp_gas | well_operations | Associated gas fate | balance_record | phase source, dates, gas meter, condition and composition, initial and ending stock if applicable, first receiver, evidenced beneficial use, internal consumption or return, flared and vented quantities, attributable fugitive estimate, uncertainty | Reconcile each independently observed or documented gas fate on a common phase basis. Use first receiver confirmation for useful delivery. Link any release to separate species evidence and reconcile transfer ledger with source records. | m3 at stated base conditions; kg only with compatible measured conversion data | per metered interval, event or receipt | same attributable cohort and declared dates | covered separators, observed site gas paths and first receiver | close gas fate ledger before allocation; include recognized external output once | meter records, representative sample, receiver confirmation, source and fate uncertainty |
| cp_water | well_operations | Produced-water fate | balance_record | stream ID, quantity and basis, matched density if needed, source, initial and ending stock, internal transfers, management destination, receipt and actual useful end use if declared, discharge data if applicable | Compare site logs, matching measurements and signed transfer or receiving records. Reconcile stock and internal management. For any claimed direct discharge, verify monitored species and receiving compartment separately. | kg; retain m3 and density if converted | each metered or receipt interval and end-of-period inventory | same attributable cohort, including closing inventory | covered water system and first receiver | close by fate before allocation; count only true boundary crossings as outputs | site meters or weight records, receiver records, waste status and observed end use or discharge evidence |
| cp_emissions | well_operations | Species-resolved direct releases | measurement_record | source, category, interval or event ID, species and compartment, observed amount or measured activity, gas assay, method and assumptions, overlapping sources, error and detection coverage | Use traceable direct measurements or a documented source-specific calculation fed by applicable measured activity and site composition. Map overlapping source records to one ledger entry and differentiate combustion, flaring, intentional venting and equipment leaks. | kg per identified species | per measured interval, survey or evidenced event | all covered dates with coverage and gaps stated | eligible assets and actual receiving compartments | deduplicate by source, event, interval, species and compartment before normalizing | test and survey records, raw activity, method provenance, overlap check and uncertainty |
| cp_allocation | well_operations | Shared burden assignment | allocation_record | direct and shared source records, output ownership and fates, meter IDs and intervals, causal measure, factors and sensitivity case | Reconcile subdivision and residual factors to original data and disclose the alternative case. Reconcile owner and operator inventories by source ID. | original units and dimensionless shares | period close and each allocation basis change | same closed cohort | all affected in-boundary facilities and uses | sum direct and shared assignments back to the unallocated ledger | submeter or other causal data, totals before split, factors, and alternate result |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_custody_ticket | crude_handover | Use a validated ticket net mass where supplied. For weighing, derive net oil as matched gross loaded mass minus tare and independently measured non-crude mass on that basis. For metered volume, derive net oil as net standard crude volume times measured oil density at the same reference temperature and pressure. If the record starts from gross standard volume, apply evidenced water/sediment and applicable non-crude deductions once on the recorded basis before multiplying. Preserve any measured correction for admixed diluent when it falls outside the declared crude basis. A gross emulsion mass, API gravity alone, a nominal barrel-to-kg factor or a generic water-cut is insufficient. | cp_custody | accepted net crude kg by ticket | ecfr-oil-measurement |
| cohort_and_stock | crude_handover, service_output | Before normalization, reconcile opening net crude stock plus new eligible net oil and evidenced returns against closing net stock plus external net oil dispatch and observed removals or losses on the same basis. Offset a rescinded receipt using its linked revision. Merge duplicate or replacement tickets and use only accepted parts. Keep rejected, reprocessed and returned quantities in the stock and fate ledger. Count the first valid accepted transfer once. Carry independently attributable stock and its burdens to the matched receipt cohort. Exclude unrelated opening lots and defer closing lots without qualifying receipt. Hold unresolved commingled attribution or stock imbalance. | cp_contract; cp_custody; cp_oil_stock | closed stock and receipt cohort | ecfr-oil-measurement; sec-arete-2011 |
| cohort_normalization | all inventory rows | Sum the accepted net crude kilograms over the unique matched first receipts as the denominator. The denominator must be positive and finite. Divide each evidenced, attributable exchange total for the same matched cohort by that denominator after any justified allocation. Include eligible burdens from routine delays, failed acceptance and rechecking in the matched ledger or trace them to deferred stock. Reconcile the separate crude handover total to the underlying denominator. | cp_custody; cp_oil_stock; cp_inputs; cp_gas; cp_water; cp_emissions; cp_allocation | exchange amount per 1 kg reference flow | ecfr-oil-measurement; ec-pef-multifunctionality |
| gas_and_water_reconcile | gas_resource, gas_handover, water_for_use, water_for_management | Balance each phase independently before allocation. Reconcile measured inflows and stock change against evidenced useful delivery, internal consumption or return, waste management, vented or flared quantities, or other measured loss as applicable. Normalize gas records to one measured or documented phase basis and water to compatible mass using sample-specific density where needed. Do not substitute an administrative disposition code for a measured fate. | cp_gas; cp_water | separate gas and water fate balances | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water |
| direct_emission_totals | fossil_co2_air, fossil_ch4_air, nox_air | Sum distinct evidenced source contributions separately for each species and compartment. Use measured releases or source-specific results supported by measured activity and applicable method evidence. Reconcile gas routed to management with actual species released. Record coverage and uncertainty, including method gaps, rather than assuming unobserved emissions equal zero. | cp_gas; cp_emissions | nonoverlapping period mass by species and compartment | epa-oil-gas-sources; ifc-onshore-oil-gas |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_service_chain | service_output | Verify an executed operating mandate, retained owner entitlement, service performance acceptance and service fee or charge distinct from hydrocarbon settlements. The receiver must be the owner or have its documented authorization. | agreement, owner schedule, operating-period approval, invoice and accepted first ticket |
| dq_comparable_mass | crude_handover | Use calibrated measurement and documented, compatible reference conditions and quality deductions. Retain original and converted quantities plus sampling, vehicle or container tare if used and computed uncertainty. Use the actual contract specification and applicable measurement rule for the site. | calibration, samples, readings, tare, rule version and receiver receipt |
| dq_temporal_match | all inventory rows | Keep well, period, stock, gate and recipient identifiers joinable. Document attributed meter coverage, genuine absence, measurements, computed estimates and missing coverage separately. Use representative operating dates for the stated study claim, including observed interruptions. | dated records, exceptions, coverage and exclusion register |
| dq_environment | site exchanges | Reconcile site pathways, stocks, meter readings, direct emissions and receipts. Disclose pairwise evidence for any proposed empirical range. Generic venting, flaring, fugitive or water yields are not assigned. Where causal burdens are split, retain original totals and sensitivity. | site diagram, source and fate registers, tolerances, original sources and allocation workbook |

## 9. Validation Rules

Use these checks before relying on an authored dataset. Retain the underlying signed, measured or versioned evidence in the study records and state which checks remain open.

| rule_id | applies_to | Rule | source_ids |
| --- | --- | --- | --- |
| validate_service | service_output | Accept applicability only with evidenced full contracted normal-period operation, owner title up to first gate, actual service receipt and matching first physical receipt. Escalate if operating compensation, royalty or sale, or any own-account share cannot be distinguished. | unsd-cpc-3-notes; sec-south-texas-sonterra-2007; sec-arete-2011 |
| validate_net_receipt | crude_handover and service_output | Check that the reference is 1 kg service on the accepted net oil basis. Recalculate original ticket corrections using their actual basis, remove duplicates and unresolved or rejected portions, and verify a finite positive cohort total, same-period stock and burden reconciliation. Require an origin-specific recorded split when lots are commingled. Hold unresolved differences beyond the evidence-backed meter or method uncertainty. | ecfr-oil-measurement |
| validate_fates | field gas, water and emissions | Reconcile gas and water fate ledgers. Confirm useful deliveries and record unmanaged or unknown fates as incomplete. Check species, compartment, evidence, coverage and source overlap for direct emissions. Treat gas sent to a flare as a routed amount and compare its actual species releases separately. | ifc-onshore-oil-gas; epa-oil-gas-sources; epa-produced-water |
| validate_burdens | attributed exchanges and linked owner inventory | Check that direct and shared assignments recover the original foreground totals, and the owner and operator views do not duplicate shared physical activity. Validate sensitive shared allocations and report remaining uncertainty. | ec-pef-multifunctionality |
| validate_native_identity | reference product and inventory exchanges | Resolve actual exchange identity, flow type, state, compartment when relevant, and property/unit support before claiming dataset completeness. An absent UUID remains open. The mass property and unit group do not identify a service product flow. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | An input to the working-interest owner's compatible crude life cycle model, or site-level service analysis with equivalent boundaries. |
| allowed_use | Model the actual contracted operating service and measured first-site-custody gate with disclosed shared burden accounting. |
| excluded_use | Commodity crude or gas sales dataset, well development or closure service, independent transport, refining, other field routes, or comparisons with unmatched gates or mixed owner-service scopes. |
| required_metadata | Role and title chain, well cohort and period, meter and acceptance cuts, quality state, gas and water paths, linked supplier datasets and shared-burden basis. |
| required_quality_disclosure | Data coverage, calibration and uncertainty, repeated or failed receipts, held stock, estimates and unresolved identity or missing data, allocation sensitivity and excluded asset life-cycle stages. |
| update_trigger | Change in operating mandate, title, well cohort or production route, gate, accepted quality or metering basis, environmental flow paths or cooutput assignment. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-notes | official_guidance | [UNSD, CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 465](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Separate full fee or contract operation of others’ extraction unit from separately supplied support services. |
| sec-south-texas-sonterra-2007 | literature | [South Texas Oil Company and Sonterra, Contract Operating Agreement, SEC Exhibit 10.38, recitals and §§2, 6 and 12](https://www.sec.gov/Archives/edgar/data/1288946/000122752808000064/ex_10-38.txt) | Operator carries out day-to-day production operations for the owners’ account. Monthly invoiced fee and reimbursements are distinct from production proceeds. |
| sec-arete-2011 | literature | [Arête Industries, response to SEC, 2012, Attachment 1, 2011 Amended and Restated Contract Operator Agreement, recitals and §§1 and 4](https://www.sec.gov/Archives/edgar/data/820901/000119312512407230/filename1.htm) | Independent agreement corroborates continuing physical operation of existing owner assets, owner production proceeds, joint-interest statements and a fee separate from reimbursements. |
| ecfr-oil-measurement | standard | [US Bureau of Land Management, 43 CFR 3174, §§3174.1, 3174.5–6 and 3174.12](https://www.ecfr.gov/current/title-43/subtitle-B/chapter-II/subchapter-C/part-3170/subpart-3174) | Primary custody measurement example for definitions, base conditions, water/sediment adjustment and measurement tickets. Apply the modelled site’s governing measurement method and contract. |
| ifc-onshore-oil-gas | official_guidance | [World Bank Group/IFC, Environmental, Health, and Safety Guidelines for Onshore Oil and Gas Development, 2007, pp. 2–5 and 27](https://www.ifc.org/content/dam/ifc/doc/2000/2007-onshore-oil-gas-development-ehs-guidelines-en.pdf) | Independent technical evidence of existing onshore production stages, combustion and releases, associated gas, and produced-water source and potential fates. |
| epa-oil-gas-sources | official_guidance | [US EPA, GHGRP Petroleum and Natural Gas Systems: Emission Sources, reporting categories](https://www.epa.gov/ghgreporting/ghgrp-petroleum-and-natural-gas-systems-emission-sources) | Classifies relevant direct emissions for source identification and overlap review. Site evidence determines occurrence and quantities. |
| epa-produced-water | official_guidance | [US EPA, Oil and Gas Extraction Effluent Guidelines, covered waste streams and produced-water study](https://www.epa.gov/eg/oil-and-gas-extraction-effluent-guidelines) | Defines produced water and distinguishes managed waste, documented beneficial use and actual discharge. Local applicability and receipt must be checked. |
| ec-pef-multifunctionality | official_guidance | [European Commission Recommendation (EU) 2021/2279, Annex I §4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Evidence for subdivision, underlying physical relationships and justification of alternative allocation for remaining shared burdens. |
