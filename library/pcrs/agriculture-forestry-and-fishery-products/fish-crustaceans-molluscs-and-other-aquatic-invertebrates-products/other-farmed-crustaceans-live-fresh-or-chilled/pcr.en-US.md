---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.other-farmed-crustaceans-live-fresh-or-chilled
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Other farmed crustaceans, live, fresh or chilled

## 1. Scope and Applicability

This PCR guides foreground data package construction for other farmed crustaceans placed on the market as live, fresh, or chilled product when no more specific farmed crustacean PCR applies. It covers declared broodstock, larvae, post-larvae, juveniles, seed, supplier stock, hatchery and nursery activity where controlled by the reporting operator, pond, tank, cage, pen, raceway, recirculating, brackish-water, marine, freshwater, integrated, or other declared aquaculture systems, grow-out or fattening, harvest, grading, live holding, chilling, packaging, and release at the declared gate.

Covered products include aquaculture-produced crustaceans other than farmed crabs, lobsters, Norway lobsters, rock lobsters, cold-water shrimps and prawns, and other farmed shrimps and prawns when the product is live, fresh, or chilled and remains an unprocessed primary product. Excluded products are wild crustaceans, wild catch only held or chilled after capture, all products with a more specific canonical PCR, frozen, dried, salted, brined, cooked, canned, peeled, picked-meat, prepared, preserved, ornamental, seed sold as a separate input, and shell or processing residues modelled as separate products.

This is a fallback PCR. A conforming dataset must state the species or species group and why a more specific farmed crustacean PCR does not apply.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.other-farmed-crustaceans-live-fresh-or-chilled` |
| classification_refs | CPC 3.0 `04392`, `Other farmed crustaceans, live, fresh or chilled` |
| covered_products | farmed crustaceans not covered by a more specific canonical PCR, sold live, fresh, or chilled from declared aquaculture, nursery, grow-out, or fattening systems |
| excluded_products | farmed crabs; farmed lobsters; farmed Norway lobsters; farmed rock lobsters and sea crawfish; farmed shrimps and prawns with specific PCRs; wild crustaceans; frozen, dried, salted, brined, cooked, canned, peeled, picked-meat, prepared, preserved, ornamental, or seed products; shells, molts, mortalities, wastewater, and residues as separate products |
| representative_product | live or chilled other farmed crustacean at declared species or species group, culture route, market size, product form, holding condition, and gate |
| production_route | broodstock, larvae, post-larvae, juvenile, seed, or supplier stock input, hatchery or nursery where controlled, grow-out or fattening husbandry, harvest, grading, live holding or chilling, packaging, and declared gate release |
| market_state | live, fresh, or chilled farmed crustacean with declared species, fallback justification, seed or broodstock source, culture system, product basis, size grade, holding condition, packaging state, and gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | other farmed crustaceans as live, fresh, or chilled market product |
| How much | 1 kg |
| How well | declared species or species group, farmed proof, fallback justification, culture system, live/fresh/chilled state, whole or declared product basis, size grade, harvest and holding condition, and gate |
| How long or cycle | one aquaculture production batch, fattening batch, harvest lot, or reporting period normalized to marketable product output |
| reference_flow_link | `marketable_live_fresh_or_chilled_other_farmed_crustacean` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Other farmed crustaceans, live, fresh or chilled |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | species or species group; fallback justification; broodstock, larval, post-larval, juvenile, seed, supplier, or fattening stock source; culture system; farmed proof or controlled husbandry period; product state; whole, live, fresh, chilled, soft-shell, molted, fattened, or declared product basis; size grade or count per kg; moisture, drainage, or ice-excluded basis; geography and declared gate; holding or chilling duration; feed regime; water source, salinity, and exchange; health, biosecurity, permit, certification, and unresolved Tiangong UUID substitutions |

The selected Tiangong reference flow is a candidate CPC 04392 identity with a broader display name. Replace it with an exact `Other farmed crustaceans, live, fresh or chilled` flow when Tiangong provides one, while retaining this PCR identity.

Mass is the primary reference basis. Count, basket, box, tub, live-tank, pond, cage, or size-grade records may be used only when net mass, count per kg or mean individual mass, product form, and sampling or tare method are retained.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | The reference flow must be expressed as kg other farmed crustacean in the declared live, fresh, or chilled product form. |
| `fallback_identity_check` | all datasets | PCR selection evidence | declared records | Dataset metadata must state why a more specific farmed crustacean PCR does not apply and must retain species or species-group identity for future mapping. |
| `farmed_production_evidence` | all datasets | Record identity and production evidence | declared records | Dataset records must show controlled aquaculture, grow-out, nursery, or fattening activity, not only wild capture followed by live holding, chilling, grading, or dispatch. |
| `product_form_mass_basis` | whole, soft-shell, molted, fattened, live, fresh, or chilled records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Product mass must state live whole weight, chilled whole weight, soft-shell or molted product weight, drained mass, ice-excluded mass, or another contract-declared basis. Convert only with measured yield evidence. |
| `count_to_mass_conversion` | stocking, mortality, grading, harvest, sales, and count-grade records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Count-based records must include count per kg or mean individual mass, size grade, sampling method, and product form before normalization to kg reference product. |
| `life_stage_identity` | broodstock, eggs, larvae, post-larvae, juveniles, seed, molted animals, and transferred stock | Mass or count | kg, item, or life-stage count | Life-stage records must retain species, life stage, supplier or hatchery, batch, count, mass where measurable, health status, and transfer date. |
| `feed_mass_basis` | formulated feed, fresh bait, live feed, mollusc meat, trash fish, and supplementary feed | Mass | kg | Feed records must state wet, dry, as-fed, live-feed, or formulated-feed basis. Convert between bases only with measured moisture, supplier data, or retained farm recipe. |
| `water_salinity_and_volume` | hatchery, nursery, grow-out, fattening, live holding, washing, chilling, and wastewater | Salinity, mass, or volume | ppt, kg, or m3 | Preserve controlled water volume, salinity, water exchange, make-up water, recirculation, and discharge basis. |
| `energy_fuel_chemical_and_packaging_basis` | pumps, aeration, oxygenation, water exchange, filtration, lighting, chilling, live holding, boats, vehicles, chemicals, packaging, and ice | Energy, fuel, mass, volume, or item | kWh, MJ, L, kg, m3, or item | Record original electricity, fuel, oxygen, chemicals, packaging, ice, and energy carrier units before normalizing to the reference flow. |

## 5. System Boundary

The default boundary covers foreground-controlled other farmed crustacean production to the declared farm, harvest, packhouse, dispatch, or delivery gate:

1. Broodstock, egg, larval, post-larval, juvenile, seed, or supplier stock sourcing, including on-site hatchery and nursery activity when controlled by the reporting operator, or purchased stock disclosure when supplied by another hatchery, collector, fisher, or farm.
2. Hatchery, nursery, grow-out, or fattening husbandry, including stocking, feed, water intake and exchange, aeration, oxygenation, filtration, salinity control, health management, biosecurity, molting management where relevant, mortalities, and directly controlled maintenance.
3. Harvest, grading, washing, live holding, chilling, packaging, and declared gate release.
4. Delivery to the declared gate when the reference flow is delivered product beyond the farm, harvest, dispatch, or packhouse gate.

Capital goods and long-lived infrastructure are included only when the declared data package scope requires them. Purchased seed, larvae, juveniles, feed, packaging, ice, oxygen, electricity, fuel, chemicals, and transport services require upstream datasets unless the same operator controls and reports their production in the foreground package.

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | declared_broodstock_larval_post_larval_juvenile_seed_or_supplier_stocking_event |
| starting_condition_role | aquaculture_stock_identity_and_biological_starting_condition |
| product_classification_scope | current CPC 3.0 product category `04392`, `Other farmed crustaceans, live, fresh or chilled` |
| recursive_input_rule | farmed crustacean broodstock, larvae, post-larvae, juveniles, seed, molted animals, or fattening stock used to produce market product are recorded as declared biological starting conditions with supplier, hatchery, farm, life-stage, source, and health disclosure, not recursively as finished reference product output |
| upstream_dataset_requirement | broodstock, hatchery, seed, juvenile, molted-stock, fattening-stock, feed, or supplier dataset, or documented source, species, batch, count or mass, life stage, health or biosecurity status, movement permission, and certification or permit evidence |
| disclosure | disclose species or species group, fallback justification, culture system, biological starting condition, farmed production evidence, stocking density, feed regime, water source, salinity and water exchange, aeration or oxygenation, health treatments, molting and mortality records, harvest and holding conditions, product form, packaging state, declared gate, and unresolved Tiangong UUID substitutions |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| hatchery_nursery_and_stocking | Hatchery, Nursery, and Stocking | required | biological starting condition must be declared; on-site hatchery and nursery rows are included when controlled by the reporting operator | foreground/upstream bridge | viable larvae, post-larvae, juveniles, seed, or stocked crustaceans entering grow-out or fattening |
| growout_and_fattening_husbandry | Grow-out and Fattening Husbandry | required |  | foreground production | harvest-size crustaceans before final handling |
| harvest_live_holding_chilling_and_packout | Harvest, Live Holding, Chilling, and Pack-out | required |  | foreground conditioning and gate release | declared marketable live, fresh, or chilled product |
| delivery_to_declared_gate | Delivery to Declared Gate | conditional | include when the reference flow is delivered product beyond the farm, harvest, dispatch, or packhouse gate | foreground transport | delivered product at declared gate |

### Process: Hatchery, Nursery, and Stocking (`hatchery_nursery_and_stocking`)

#### Inputs

##### Product flows

###### Biological stock input (`biological_stock_input`)

This row records the selected exchange within the declared process and system boundary.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Broodstock (aquaculture organisms) `dca0167d-f48e-4260-bebe-0bb5687f08d6`; route-specific larvae, post-larvae, juveniles, seed, or fattening stock selected from foreground records
- Flow property / unit: Mass or count with life stage / kg, item, or stage count
- Amount rule: measured count, mass where measurable, life stage, and accepted quantity entering hatchery, nursery, grow-out, or fattening
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_biological_stocking_records`
- Sources: `asc-farm-standard-2025`
- Range: Provisional biological stock screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.001
  - Upper: 10
  - Unit: kg biological stock live mass/kg marketable product
  - Basis: broad first-pass broodstock, seed, juvenile, or fattening-stock live mass input relative to marketable output
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hatchery and nursery — metered AC electricity (`nursery_electricity`)

Attribute life-support equipment to the nursery batch. Record each live feed species, chemical and nursery material separately. Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hatchery_nursery_input_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Hatchery and nursery — treated process water (`nursery_water`)

Verify use on the actual route and retain the lot record.

- Selected flow: Process Water `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count metered treated water added, excluding recirculation and seawater. Convert volume with density at the recorded temperature. Record any untreated intake separately by source.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hatchery_nursery_input_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Hatchery and nursery — fry feed supplied (`nursery_fry_feed`)

Verify use on the actual route and retain the lot record.

- Selected flow: Fry feed `3b09065d-9675-4dad-8d0e-1035b5cca324`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use net feed issued by formulation and batch only when the supplied fry feed is suitable for the species and life stage. Record other formulated feeds separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hatchery_nursery_input_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Hatchery and nursery — fresh hatchery bait (`nursery_bait`)

Verify use on the actual route and retain the lot record.

- Selected flow: Fresh bait `40685ba7-0e7f-41bc-92b0-cec9e6696f19`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh fresh bait issued for hatchery feeding, net of returns. Keep live feed and prepared feed separate.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hatchery_nursery_input_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Hatchery and nursery — supplied gaseous oxygen (`nursery_oxygen`)

Verify use on the actual route and retain the lot record.

- Selected flow: oxygen `f804eb52-65c3-4db0-9d2d-e463b29e6e4b`
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered gas volume at declared conditions. Convert from mass only with documented gas density on the same pressure and temperature basis. Exclude electricity for on-site aeration.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hatchery_nursery_input_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Hatchery and nursery — untreated seawater intake (`nursery_culture_water`)

Verify use on the actual route and retain the lot record.

- Selected flow: Seawater `30b66d0f-c9ca-4773-ad0d-793190866293`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count controlled additions of untreated seawater. Retain volume, salinity, temperature and density for conversion. Exclude ambient currents and recirculation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_hatchery_nursery_input_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

#### Outputs

##### Product flows

###### Accepted stock for grow-out or fattening (`accepted_stock_for_growout_or_fattening`)

This row records the selected exchange within the declared process and system boundary.

Source basis — accepted stock entering grow-out or fattening.

- Selected flow: route-specific other farmed crustacean seed or juvenile selected from foreground records
- Flow property / unit: Mass or count / kg or item
- Amount rule: calculated accepted stock after receipt, hatchery, nursery, grading, acclimation, and transfer losses
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_biological_stocking_records`
- Range: Stock acceptance mass-balance QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg biological stock input
  - Basis: accepted stock fraction after receipt, hatchery, nursery, grading, acclimation, and transfer
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Waste flows

###### Discarded hatchery biomass (`nursery_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Provisional hatchery residue screening estimate (QA guardrail (`qa_guardrail`)) applies to the group only. Check 0 to 5 kg residue/kg accepted seed or stocked biomass on the following basis — broad hatchery and nursery mortality, molt, shell, sludge, and residue check (Process output (`process_output`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Discarded hatchery biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record mortality counts, rejected stock and collected residues such as moults separately. Use measured wet mass by fraction or documented batch-specific count-to-mass factors.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`

###### Separated treatment sludge (`nursery_removed_sludge`)

Use only for a separately documented exchange in this process.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh only removed semi-solid water treatment sludge as handed over. Document solids content and exclude residues already in wastewater or biomass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`

### Process: Grow-out and Fattening Husbandry (`growout_and_fattening_husbandry`)

#### Inputs

##### Product flows

###### Grow-out — metered AC electricity (`growout_electricity`)

Allocate pond equipment and husbandry power by cohort. Reconcile stock transfers and record individual pond chemicals, other fuels and culture materials separately. Source basis — per grow-out or fattening batch and per 1,000 kg marketable reference product after normalization. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Grow-out — diesel consumed (`growout_diesel`)

Verify use on the actual route and retain the lot record.

- Selected flow: Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use fuel logs and stock changes for directly operated equipment only. Convert litres with documented batch density at the metering temperature. Verify diesel grade and the named 42.652 MJ/kg basis before binding. Exclude fuel included in a purchased service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Grow-out — treated process water (`growout_water`)

Verify use on the actual route and retain the lot record.

- Selected flow: Process Water `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count metered treated water added, excluding recirculation and seawater. Convert volume with density at the recorded temperature. Record any untreated intake separately by source.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Grow-out — formulated grow-out feed (`growout_feed`)

Verify the crustacean species, grow-out stage and complete feed formulation on the supplier label. Record each formulation separately. Exclude nursery feed and ingredients already included in the purchased ration.

- Selected flow: Formulated grow-out feed
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use net mass issued for each formulation with lot and moisture records. Separate fresh bait from manufactured feed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Grow-out — fresh bait for grow-out (`growout_bait`)

Use only fresh bait actually fed during grow-out. Retain supplier and lot records for each bait species and physical state. Exclude hatchery rations and bait already included in a prepared feed.

- Selected flow: Fresh bait for grow-out
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh fresh bait issued to the grow-out batch, net of returns. Verify species, moisture and supplier separately from hatchery bait.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Grow-out — supplied gaseous oxygen (`growout_oxygen`)

Verify use on the actual route and retain the lot record.

- Selected flow: oxygen `f804eb52-65c3-4db0-9d2d-e463b29e6e4b`
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered gas volume at declared conditions. Convert from mass only with documented gas density on the same pressure and temperature basis. Exclude electricity for on-site aeration.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

###### Grow-out — untreated seawater intake (`growout_culture_water`)

Verify use on the actual route and retain the lot record.

- Selected flow: Seawater `30b66d0f-c9ca-4773-ad0d-793190866293`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count controlled additions of untreated seawater. Retain volume, salinity, temperature and density for conversion. Exclude ambient currents and recirculation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_growout_husbandry_records`
- Sources: `asc-feed-standard-2026`, `asc-farm-standard-2025`

#### Outputs

##### Product flows

###### Harvest-size farmed crustacean biomass (`harvest_size_farmed_crustacean_biomass`)

This row records the selected exchange within the declared process and system boundary.

Source basis — harvest-size biomass entering final handling.

- Selected flow: Harvested live farmed crustaceans
- Flow property / unit: Mass / kg
- Amount rule: calculated harvest-size biomass after stocking, growth, mortalities, escapes, molts or shell losses, and grading
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harvest_product_packout_records`
- Range: Harvest biomass mass-balance QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 50
  - Unit: kg harvest-size biomass/kg stocked biomass
  - Basis: broad growth, survival, and fattening mass-balance check
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Waste flows

###### Removed culture residues (`growout_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Provisional grow-out residue screening estimate (QA guardrail (`qa_guardrail`)) applies to the group only. Check 0 to 5 kg residue/kg marketable product on the following basis — broad mortality, molt, shell, sludge, discharge, and escape check (Reference flow (`reference_flow`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per grow-out or fattening batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Removed culture residues
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh collected mortalities, feed residues and other removed biomass separately. Retain applicable shell, moult, biofouling, mortality count and fate records. Document escapes and uncollected losses separately from transferred waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`
- Sources: `asc-farm-standard-2025`

###### Wastewater transferred for treatment (`growout_wastewater_transfer`)

Use only for a separately documented exchange in this process.

Source basis — per grow-out or fattening batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Wastewater transferred for treatment
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered volume or a documented water balance excluding recirculation, retention and separately managed streams. Track bleed water, spent ice and drainage only where collected. Keep direct releases by substance and receiving compartment separate. A mass link requires measured stream density at handover.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`
- Sources: `asc-farm-standard-2025`

###### Separated treatment sludge (`growout_removed_sludge`)

Use only for a separately documented exchange in this process.

Source basis — per grow-out or fattening batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh only removed semi-solid water treatment sludge as handed over. Document solids content and exclude residues already in wastewater or biomass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`
- Sources: `asc-farm-standard-2025`

### Process: Harvest, Live Holding, Chilling, and Pack-out (`harvest_live_holding_chilling_and_packout`)

#### Inputs

##### Product flows

###### Final handling — metered AC electricity (`packout_electricity`)

Measure grading, holding, chilling and packing loads. Record each live-pack component and refrigerant charge separately by actual substance and mass. Source basis — per 1,000 kg marketable reference product. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — treated process water (`packout_water`)

Verify use on the actual route and retain the lot record.

- Selected flow: Process Water `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count metered treated water added, excluding recirculation and seawater. Convert volume with density at the recorded temperature. Record any untreated intake separately by source.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — shipping box (`packout_box`)

Use this flow only for an injection-moulded plastic crate outside a container service. Check the material and forming method against the supplier specification. For cartons, insulated boxes or other constructions, select a separate matching flow for each type.

- Selected flow: Plastic crate `3eec684a-d54a-4c38-94af-77fd14d7f9b1`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the number of boxes by construction multiplied by the verified empty box mass. Exclude separately weighed liners and boxes supplied under a reusable container contract. Allocate owned reusable boxes over documented trips.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — shipping pallet (`packout_pallet`)

Use this flow only for finished wooden pallets made from boards or slats. Check the actual pallet specification. Select a matching flow separately for other materials or designs. Keep pooling charges and physical pallets mutually exclusive for the same use.

- Selected flow: Wooden pallets `e882bdf4-1cf6-4f51-93e9-c6b91855ba02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Allocate pallet tare by documented trips and lot share of each load. Exclude rented pallets already covered by service records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — box liner (`packout_liner`)

Use this flow only for separately supplied plastic film used as a liner. Retain the film specification. Select a separate matching flow for a formed insert, composite liner or other material.

- Selected flow: Plastic Film `8c3dd40c-a22b-48b5-bdec-7da4d3282bfa`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh liners by material or multiply the count by the documented tare per liner. Exclude liners already counted in box tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — harvested live farmed crustaceans (`packout_harvest`)

Link each internal receipt to the same farmed species and live lot leaving grow-out. Use the transfer record to reconcile live weight before final handling. Exclude wild catch and purchases already recorded upstream.

- Selected flow: Harvested live farmed crustaceans
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Reconcile the weighed live harvest transferred from grow-out with incoming lots before handling losses. Carry forward the same batch burdens once. Exclude dried products, water, ice and tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — purchased cooling ice (`packout_ice`)

Count only ice added during final handling. Use this flow only for separately purchased water ice made by conventional industrial refrigeration. Record transport from the ice plant separately where applicable. Count each issue once at the stage of addition. Exclude ice already supplied with incoming goods or included in a cooling or freight service.

- Selected flow: Ice `24f9f87d-3f3e-49cb-9413-c7471f5d290b`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh purchased water ice added to the lot. Do not count meltwater as an additional input. For ice made on site, account once for the actual water and energy used and exclude that ice from purchases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

###### Final handling — supplied gaseous oxygen (`packout_oxygen`)

Verify use on the actual route and retain the lot record.

- Selected flow: oxygen `f804eb52-65c3-4db0-9d2d-e463b29e6e4b`
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered gas volume at declared conditions. Convert from mass only with documented gas density on the same pressure and temperature basis. Exclude electricity for on-site aeration.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_product_packout_records`
- Sources: `codex-cxc-52-2003`, `asc-farm-standard-2025`

#### Outputs

##### Product flows

###### Marketable live, fresh, or chilled other farmed crustacean (`marketable_live_fresh_or_chilled_other_farmed_crustacean`)

This row records the selected exchange within the declared process and system boundary.

Output measurement — fixed reference output after declared grading, chilling, drainage, packaging tare exclusion, and product-form normalization.

- Selected flow: Marketable other farmed crustaceans, live, fresh or chilled
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed value (`fixed_value`)
- Specificity: Product-specific (`product_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Identity reference (`identity_reference`)
- Range: Fixed reference output QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: kg/kg reference product
  - Basis: fixed reference flow output
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Identity reference (`identity_reference`)

##### Waste flows

###### Discarded processing rejects (`packout_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Final handling residue QA guardrail (QA guardrail (`qa_guardrail`)) applies to the group only. Check 0 to 5 kg residue/kg marketable product on the following basis — broad reject, mortality, shell, wastewater, packaging waste, and residue check (Reference flow (`reference_flow`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Discarded processing rejects
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh discarded biomass by fraction. Keep rejects, mortalities, trimmings and shell residues separate where applicable. Retain counts and reconcile handling losses without counting marketed by-products.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`

###### Wastewater transferred for treatment (`packout_wastewater_transfer`)

Use only for a separately documented exchange in this process.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Wastewater transferred for treatment
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered volume or a documented water balance excluding recirculation, retention and separately managed streams. Track bleed water, spent ice and drainage only where collected. Keep direct releases by substance and receiving compartment separate. A mass link requires measured stream density at handover.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`

###### Discarded packaging material (`packout_discarded_packaging`)

Use only for a separately documented exchange in this process.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Discarded packaging material
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh discarded packaging by material and treatment at the point of discard. Deduct contents, returnable items and packaging already counted at an earlier stage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_residue_and_discharge_records`

### Process: Delivery to Declared Gate (`delivery_to_declared_gate`)

#### Inputs

##### Product flows

###### Delivery — metered AC electricity (`delivery_electricity`)

Include only for an actual input on a delivery leg inside the declared gate. Allocate refrigeration, live support and loading from shipment records. Document distance, mode, load factor, return logistics, temperature, and any holding or storage conditions. Record protective materials and pallet services separately where used. Source basis — per 1,000 kg delivered reference product or tonne-km. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

###### Delivery — diesel consumed (`delivery_diesel`)

Include only for an actual input on a delivery leg inside the declared gate.

- Selected flow: Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use fuel logs and stock changes for directly operated equipment only. Convert litres with documented batch density at the metering temperature. Verify diesel grade and the named 42.652 MJ/kg basis before binding. Exclude fuel included in a purchased service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

###### Delivery — purchased cooling ice (`delivery_ice`)

Include only the actual delivery leg within the declared boundary. Count only additional ice supplied after dispatch. Use this flow only for separately purchased water ice made by conventional industrial refrigeration. Record transport from the ice plant separately where applicable. Count each issue once at the stage of addition. Exclude ice already supplied with incoming goods or included in a cooling or freight service.

- Selected flow: Ice `24f9f87d-3f3e-49cb-9413-c7471f5d290b`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh purchased water ice added to the lot. Do not count meltwater as an additional input. For ice made on site, account once for the actual water and energy used and exclude that ice from purchases.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

###### Delivery — supplied gaseous oxygen (`delivery_oxygen`)

Include only for an actual input on a delivery leg inside the declared gate.

- Selected flow: oxygen `f804eb52-65c3-4db0-9d2d-e463b29e6e4b`
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered gas volume at declared conditions. Convert from mass only with documented gas density on the same pressure and temperature basis. Exclude electricity for on-site aeration.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

###### Delivery — seawater for live holding (`delivery_seawater`)

Include only for an actual input on a delivery leg inside the declared gate.

- Selected flow: Seawater, used for holding (marine water) `ba91a2e3-7142-4ca5-bcbb-88697b5999c0`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measure marine water added to holding tanks, excluding circulation. Convert volume using recorded salinity, temperature and density. Do not also count the same water as process water.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

###### Delivery — purchased freight transport (`delivery_freight`)

Include only the actual delivery leg within the declared boundary. Use this flow only for contracted road haulage. Verify that the provider covers the actual leg and temperature regime. Select a matching flow for each other mode or specialised service. Count refrigeration, ice and handling separately only to the extent excluded from the contract.

- Selected flow: freight transport `4f1a3f30-7b3b-11dd-ad8b-0800200c9a66`
- Flow property / unit: Goods transport (mass*distance) `838aaa20-0117-11db-92e3-0800200c9a66` / tonne-km
- Amount rule: Use consignment tonnes multiplied by actual loaded distance for each contracted leg. Record mode, load factor, return trips and temperature control. Exclude direct fuel and electricity already covered by the carrier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Transport service (`transport_service`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`
- Range: Provisional delivery screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 5000
  - Unit: tonne-km/1,000 kg reference product
  - Basis: broad first-pass delivery activity check when delivery is in scope
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Delivery — refrigerant servicing (`delivery_cold`)

Include only the actual delivery leg within the declared boundary. Count an independently billed refrigerant maintenance intervention from its work order. Allocate shared work once across batches and stages. For in-house work, record actual inputs and releases separately. A refrigerant purchase alone is not a maintenance event.

- Selected flow: Refrigerant servicing
- Flow property / unit: Service count / service
- Amount rule: Allocate documented service interventions to this lot. Exclude work included in freight and record separately purchased refrigerant by substance and mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

###### Delivery — reusable container service (`delivery_reuse`)

Include only the actual delivery leg within the declared boundary. Count a container use only under a separate returnable-container agreement. Reconcile dispatches with returns. Exclude cycles included in freight. For owned containers, allocate the container and its actual operating inputs instead.

- Selected flow: Reusable container service
- Flow property / unit: Use count / use
- Amount rule: Record the number of contracted container uses and the return and cleaning boundary. Exclude container manufacture already covered by that service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_records`

#### Outputs

##### Product flows

###### Delivered other farmed crustacean at declared gate (`delivered_other_farmed_crustacean_at_declared_gate`)

This row records the selected exchange within the declared process and system boundary.

- Selected flow: Other farmed crustaceans, live, fresh or chilled
- Flow property / unit: Mass / kg
- Amount rule: delivered mass at the declared gate, excluding transport packaging tare and ice unless contractually part of the product basis
- Value mode: Calculated value (`calculated_value`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_delivery_records`
- Range: Delivered product mass QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: kg/kg delivered reference product
  - Basis: delivered reference product mass after route allocation and product-basis normalization
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| allocation_id | Applies to | Rule | Required data | Source |
| --- | --- | --- | --- | --- |
| `single_reference_product_default` | marketable live, fresh, or chilled other farmed crustacean output | Treat the declared reference product as the single reference product unless shells, molts, mortalities, residues, or processing outputs are intentionally recovered as co-products. | marketable mass, rejected mass, recovered co-product mass, destination, and revenue or physical relation where co-products are claimed | `mass-balance-identity` |
| `fallback_scope_priority` | all datasets | If a more specific canonical farmed crustacean PCR exists for the species or product state, use that PCR instead of this fallback category. | species, route, product state, classification mapping, and PCR selection note | `mass-balance-identity` |
| `shared_system_allocation` | multi-species, multi-lot, polyculture, or shared-service farms | Allocate shared stock, feed, water, electricity, fuel, oxygen, chemicals, packaging, and infrastructure by direct measurement, batch log, biomass-time, pond-time, cage-time, package count, or another declared physical driver before economic allocation. | meters, service logs, pond or cage occupancy, biomass-time, harvest mass, and allocation driver | `asc-farm-standard-2025` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_biological_stocking_records` | `hatchery_nursery_and_stocking` | biological stock, life stage, accepted stocking | hatchery log, supplier invoice, permit, transfer log, stocking log, mortality log | species, n.e.c. justification, supplier, life stage, count, mean mass, total mass, transfer route, stocking date, pond/cage/tank, accepted count, accepted mass, transfer mortality | batch records reconciled to culture-unit inventory. reconcile source stock plus transfers minus mortalities and rejects to accepted stocked biomass; normalize to marketable output | kg, item, date, permit id | each stocking event | full reporting period or production cycle | hatchery, supplier, transfer route, pond, cage, tank, or farm site | per 1 kg reference flow | supplier documents, permits, transfer logs, culture-unit inventory, mortality records, and manager sign-off |
| `cp_hatchery_nursery_input_records` | `hatchery_nursery_and_stocking` | feed, live feed, water, energy, chemicals, nursery materials | feed invoice, live-feed log, water meter, electricity meter, chemical log, nursery log | feed type, supplier, mass, basis, water, salinity, electricity, oxygen, chemical, life stage, batch, culture unit, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts | invoices, meters, hatchery logs, and supplier declarations. sum by batch and basis; convert only with measured moisture, supplier, or formulation evidence | kg, m3, kWh, L, dose, item, date | each batch and monthly reconciliation | hatchery and nursery period | hatchery, nursery, tank, pond, or supplier | per 1 kg reference flow | invoices, logs, meter readings, supplier specifications, and operator review |
| `cp_growout_husbandry_records` | `growout_and_fattening_husbandry` | stock, feed, bait, water, energy, fuel, chemicals, husbandry inputs | farm log, feed log, water meter, fuel invoice, electricity meter, chemical log, treatment record | stocked biomass, feed, bait, water, salinity, electricity, fuel, oxygen, chemical, treatment, culture unit, dates, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts, feed formulation, target species, stage, lot and moisture, bait species, state, growth stage and returns | farm logs, meters, invoices, and treatment records. allocate shared records by direct meter, batch log, biomass-time, culture-unit-time, or declared physical driver | kg, m3, kWh, L, MJ, dose, item | each batch and monthly reconciliation | full grow-out or fattening cycle | pond, cage, tank, raceway, RAS, or farm site | per 1 kg reference flow | farm logs, invoices, meter readings, allocation worksheet, and supervisor review |
| `cp_harvest_product_packout_records` | `growout_and_fattening_husbandry`; `harvest_live_holding_chilling_and_packout` | harvest biomass, product form, packaging, marketable output, AC electricity | harvest log, grading sheet, live-holding log, temperature log, packout record, sales note, meter log | harvest date, species, culture unit, live mass, product form, count, size grade, chilled or live state, packaging, ice, rejected mass, marketable mass, destination, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts, box material and construction, ownership, empty mass and trips, pallet construction, tare, trips and batch share, liner material and mass excluded from box tare, transfer lot, species, farmed origin, live weight and tare, ice purchase and production method, mass added by stage, ice included in service | calibrated scales, grading records, temperature logs, sales records, and packhouse reconciliation. reconcile harvested biomass plus purchases minus rejects and residues to marketable output; normalize all flows to 1 kg reference product | kg, item, grade, date, kWh, m3 | each harvest and packing lot | full reporting period or cycle | harvest site, live-holding unit, packhouse, or dispatch gate | per 1 kg reference flow | scale calibration, harvest sheets, packout records, dispatch records, and sales reconciliation |
| `cp_mortality_residue_and_discharge_records` | all foreground processes | mortalities, molts, shells, sludge, wastewater, escapes, packaging waste | mortality log, residue log, discharge record, waste ticket, escape report | date, species, count, mass, cause, culture unit, fate, disposal route, recovery route, receiving environment | husbandry records, incident reports, waste tickets, and discharge records. sum and classify by fate; reconcile stock, residue, and product mass; normalize to reference output | kg, m3, item, date | each event and monthly reconciliation | full reporting period or cycle | culture unit, hatchery, harvest area, packhouse, or waste route | per 1 kg reference flow | mortality logs, waste transfer notes, discharge files, incident records, and supervisor review |
| `cp_delivery_records` | `delivery_to_declared_gate` | delivered product, transport energy, live or chilled delivery condition | delivery note, transport invoice, fuel record, route plan, temperature or live-holding log, meter log | origin, destination, distance, mode, load mass, fuel, electricity, ice, oxygen, temperature, live-holding duration, return logistics, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts, ice purchase and production method, mass added by stage, ice included in service, contracted legs, payload in tonnes, loaded kilometres, temperature control and bundled supplies, maintenance order, serviced equipment, covered lots and materials, container contract, dispatches, returns and cleaning coverage | carrier documents, vehicle logs, meter records, and dispatch reconciliation. calculate tonne-km and allocate fuel or service by load mass, distance, temperature zone, and return logistics where relevant | kg, km, tonne-km, L, kWh, h, deg C, m3, service, use | each delivery route | delivery period in declared scope | delivery route, vehicle, vessel, or carrier | per 1 kg reference flow | carrier invoice, route record, temperature log, and dispatch sign-off |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_to_reference_product` | all inventory rows | normalized amount = collected amount / marketable reference product mass, with unit and product-form basis retained | collected amount, marketable product mass, product basis | kg, kWh, L, item, m3, or tonne-km per kg reference product | `mass-balance-identity` |
| `stock_acceptance_balance` | stocking and transfer | accepted stocked biomass = source stock mass + transferred-in mass - transfer mortalities - rejected stock - documented transfer losses | source stock, transfers, mortalities, rejects, transfer loss | accepted stocked biomass | `mass-balance-identity` |
| `growth_and_survival_balance` | grow-out and fattening | harvest-size biomass = stocked biomass + biological growth - mortalities - escapes - rejects, checked against harvest records | stocked biomass, feed, mortalities, escapes, harvest records | harvest-size biomass and survival disclosure | `asc-farm-standard-2025` |
| `product_form_yield` | harvested and packed product | marketable product mass = harvested mass - rejected mass - mortality mass - drainage, ice, tare, and handling losses according to declared product basis | harvest mass, rejected mass, product-form records, packout records | marketable live, fresh, or chilled mass | `codex-cxc-52-2003` |
| `delivery_tonne_kilometres` | delivered reference product | tonne-km = delivered product mass in tonnes x one-way or contract-declared route distance; allocate live-holding or temperature-control inputs by load share | delivered mass, distance, route, load factor, temperature or live-holding condition | tonne-km and delivered product inventory | `mass-balance-identity` |
| `calc_stage_to_reference` | Exchanges measured at process level | For a stage rate, recover the total as rate × actual activity on its original basis, including the recorded yield and losses. Use measured totals directly. Report the attributable total / positive conforming final output in kg for the same lot or period. Apply allocation once. Skip this conversion for values already on the declared basis. | stage rate and corresponding activity or measured total; allocation basis; final output | exchange per 1 kg reference flow |  |
| `calc_tonne_to_kg` | Results per 1,000 kg of the same final product | Divide by 1,000 once for reporting per 1 kg. Keep screening ranges on their source basis. Do not apply this step to stage rates, batch totals or values already reported per kg. | exchange per 1,000 kg of final product | exchange per 1 kg of final product |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | reference product and biological stock | Species or species group, fallback justification, farmed status, biological starting condition, culture route, product form, and declared gate must be explicit. | reference flow metadata, stocking records, PCR selection note, harvest records, and sales or dispatch records |
| `dq_mass_balance` | stock, feed, mortality, harvest, and packout | Stocking, growth, mortality, escape, molt or shell residue, harvest, reject, and marketable product records must reconcile within declared tolerance; unexplained gaps require disclosure. | mass-balance worksheet, scale tickets, culture-unit records, packout records, and supervisor review |
| `dq_feed_and_water_basis` | feed, bait, water, and chemicals | Feed and bait basis, water salinity and exchange, treatment chemicals, and discharge route must be explicit. | invoices, feed declarations, farm logs, water-quality logs, treatment records, and discharge records |
| `dq_temporal_coverage` | all foreground rows | Data must cover the full production, grow-out, fattening, and final handling period, or disclose partial-cycle, partial-batch, or proxy coverage. | reporting calendar, batch records, harvest records, and coverage statement |
| `dq_boundary_disclosure` | all datasets | The dataset must disclose whether upstream stock, feed, water, packaging, delivery, capital goods, and infrastructure are foreground, linked upstream datasets, or excluded by scope. | dataset boundary statement, supplier records, upstream dataset links, and scope declaration |

## 9. Validation Rules

| rule_id | Rule | Severity | Failure message |
| --- | --- | --- | --- |
| `val_reference_flow_uuid` | Require a documented match to the eligible farmed species, live, fresh or chilled condition and declared gate before linking a UUID. Refer unresolved identities for manual review. Exclude dried products and species covered by more specific PCRs. | error | Reject unverified or incompatible product flow links. |
| `val_fallback_scope` | Dataset states why no more specific farmed crustacean PCR applies. | error | Other farmed crustaceans fallback PCR requires species and PCR-selection justification. |
| `val_farmed_proof` | Dataset has controlled aquaculture, nursery, grow-out, or fattening evidence beyond wild capture and post-capture handling. | error | Wild capture only belongs under a wild crustacean PCR, not this farmed product PCR. |
| `val_product_state` | Product state is live, fresh, or chilled and excludes frozen, dried, salted, brined, prepared, preserved, ornamental, or processed product. | error | Product state is outside the other farmed crustacean live, fresh, or chilled PCR scope. |
| `val_mass_basis` | Product mass basis is declared as live, fresh, chilled, drained, ice-excluded, whole, soft-shell, molted, or another stated basis. | error | Product mass basis is missing or ambiguous. |
| `val_structured_sync` | `structured.yaml` is regenerated from the bilingual Markdown after edits. | error | Structured projection is out of sync with authored PCR Markdown. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground production dataset for other farmed crustaceans, live, fresh, or chilled |
| downstream_use | `secondary_dataset`; `background_dataset`; foreground reference for process or lifecyclemodel construction when aquaculture records are retained |
| allowed_use | LCA modelling of declared other farmed crustacean live, fresh, or chilled product at farm, harvest, dispatch, packhouse, or delivered gate |
| excluded_use | products covered by a more specific crustacean PCR; wild crustaceans; frozen, dried, smoked, salted, brined, cooked, canned, peeled, picked-meat, prepared, preserved, ornamental, seed, shell, molt, mortality, wastewater, or residue products; ecosystem-service claims without a separate reviewed method |
| required_metadata | canonical PCR id; CPC 3.0 code; species or species group; fallback justification; farmed status; biological starting condition; culture system; stocking date and biomass; product form; size grade; live/fresh/chilled state; feed and water basis; mortality and discharge disclosure; harvest and holding condition; packaging state; declared gate; geography; reporting period; data owner; unresolved UUID substitutions |
| required_quality_disclosure | candidate reference-flow caveat, fallback PCR justification, farmed production evidence, mass balance closure, feed and water basis, temporal coverage, allocation basis, upstream dataset links, missing foreground records, proxy rows, and reasoned-estimate ranges used only for QA screening |
| update_trigger | new Tiangong flow identities for exact CPC 04392 product, species-specific crustaceans, larvae, juveniles, feed, bait, water, oxygen, chemicals, molts, shells, mortalities, residues, packaging, ice, refrigerant, or delivery services; reviewed quantitative evidence for feed conversion, survival, fuel, water exchange, chemical, packaging, or chilling ranges; new specific PCR that supersedes this fallback; updated Codex, ASC, FAO, or legal requirements; classification mapping change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `codex-cxc-52-2003` | standard | Codex Alimentarius Code of Practice for Fish and Fishery Products, CXC 52-2003, https://www.fao.org/input/download/standards/10273/CXP_052e.pdf | live, fresh, chilled crustacean handling, hygiene, transport, and product-state context |
| `asc-farm-standard-2025` | standard | Aquaculture Stewardship Council, ASC Farm Standard v1.0.1, 2025, https://programme-centre.asc-aqua.org/app/uploads/2025/08/ASC-STD-001-ASC-Farm-Standard-V1.0.1-Aug-2025.pdf | farm management, traceability, mortality, escape, health, welfare, and environmental disclosure |
| `asc-feed-standard-2026` | standard | Aquaculture Stewardship Council, ASC Feed Standard v1.2 update, https://asc-aqua.org/producers/get-certified-feed-mill/asc-feed-standard-v1-2-update/ | feed supplier and ingredient disclosure context |
| `mass-balance-identity` | method_factor | PCR internal mass-balance identity: output equals measured inputs plus biological growth minus mortalities, escapes, rejects, and losses under declared product basis | normalization, allocation, stock balance, yield, and delivery calculations |
