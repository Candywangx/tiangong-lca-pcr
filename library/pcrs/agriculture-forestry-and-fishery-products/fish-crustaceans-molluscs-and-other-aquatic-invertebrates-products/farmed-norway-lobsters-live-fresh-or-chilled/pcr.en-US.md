---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-norway-lobsters-live-fresh-or-chilled
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Farmed Norway lobsters, live, fresh or chilled

## 1. Scope and Applicability

This PCR guides foreground data package construction for farmed Norway lobsters, Nephrops norvegicus, placed on the market as live, fresh, or chilled product. It covers declared aquaculture routes including broodstock or berried-female supply, egg or larval collection, hatchery larviculture, postlarval or juvenile nursery, controlled grow-out in tanks, recirculating systems, sediment or burrow-substrate units, compartments, experimental sea-based systems, or other declared Nephrops aquaculture systems, harvest, grading, live holding, chilling, packaging, and release at the declared gate.

Because commercial Nephrops farming is emerging and often pilot-scale, research-scale, hatchery-based, or enhancement-oriented, a conforming dataset must show foreground-controlled aquaculture records. Wild capture followed only by live holding, chilling, grading, or dispatch is outside this PCR and belongs under wild Norway lobsters. Release of hatchery juveniles without controlled grow-out and traceable harvest lot remains outside the default boundary unless the foreground study can prove the controlled aquaculture period, survival accounting, harvest linkage, and allocation basis.

Excluded products are wild Norway lobsters; Homarus lobsters; rock lobster and other sea crawfish; frozen, dried, salted, brined, cooked, canned, meat-only, prepared, or preserved Norway lobster products; eggs, larvae, postlarvae, or juveniles sold as separate aquaculture inputs; and shells, molts, sludge, and residues modelled as separate products.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.farmed-norway-lobsters-live-fresh-or-chilled` |
| classification_refs | CPC 3.0 `04342`, `Farmed Norway lobsters, live, fresh or chilled` |
| covered_products | farmed Norway lobsters, Nephrops norvegicus, sold live, fresh, or chilled from declared aquaculture, hatchery, nursery, controlled grow-out, sediment-substrate, compartment, recirculating, or enhancement production systems with traceable harvest lots |
| excluded_products | wild Norway lobsters; wild catch only held, chilled, graded, or dispatched after capture; Homarus lobsters; rock lobster and other sea crawfish; frozen, dried, salted, brined, cooked, canned, meat-only, prepared, or preserved products; eggs, larvae, postlarvae, or juveniles sold as seed; shells, molts, sludge, and residues as separate products |
| representative_product | live or chilled farmed Nephrops norvegicus at declared market size and declared whole or in-shell product form |
| production_route | broodstock or berried-female supply, hatchery and larval rearing, postlarval or juvenile nursery, controlled grow-out or sediment-substrate culture, harvest, grading, live holding or chilling, packaging, and declared gate release |
| market_state | live, fresh, or chilled Norway lobster with declared Nephrops species identity, broodstock or seed source, culture system, size grade, whole or declared product basis, holding or chilling condition, packaging state, and gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | farmed Norway lobsters as live, fresh, or chilled market product |
| How much | 1 kg |
| How well | declared Nephrops norvegicus identity, farmed proof, culture system, live/fresh/chilled state, whole or declared product basis, size grade, harvest and holding condition, and gate |
| How long or cycle | one aquaculture production batch, grow-out batch, harvest lot, or reporting period normalized to marketable product output |
| reference_flow_link | `marketable_farmed_norway_lobster_reference_product` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c` |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Nephrops norvegicus identity; broodstock, berried female, egg, larval, postlarval, juvenile, or grow-out stock source; culture system; farmed proof or controlled husbandry period; product state; whole, live, fresh, chilled, tailed if exceptionally declared, or declared product basis; size grade, carapace length, individual mass, or count per kg; sex or maturity class when commercially material; moisture or drainage basis; geography and declared gate; holding or chilling duration; feed regime; water temperature, salinity, sediment or shelter basis, and exchange; health, biosecurity, permit, or certification status |

When constructing a foreground data package, the items listed in `Required qualifiers` must be declared in dataset metadata, process notes, reference flow comment, product description, or an equivalent data package field. Missing required qualifiers make the reference flow definition incomplete.

Mass is the primary reference basis. Count, crate, tote, live-tank, compartment, burrow unit, size-grade, carapace-length, or individual-weight records may be used only when net mass, count per kg or mean individual mass, product form, sampling method, and tare method are retained.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | The reference flow must be expressed as kg farmed Norway lobster in the declared live, fresh, or chilled product form. |
| `farmed_production_evidence` | all datasets | Record identity and production evidence | declared records | Dataset records must show controlled aquaculture, hatchery, nursery, grow-out, sediment-substrate, compartment, recirculating, or enhancement activity, not only wild capture followed by live holding, chilling, grading, or dispatch. |
| `product_form_mass_basis` | whole, live, fresh, chilled, tailed, drained, or packed records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Product mass must state live whole weight, chilled whole weight, drained mass, tail mass if exceptionally declared, or another contract-declared basis. Convert between bases only with measured yield evidence. |
| `count_to_mass_conversion` | stocking, mortality, grading, harvest, sales, and count-grade records | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Count-based records must include count per kg or mean individual mass, carapace length or size grade, sampling method, and product form before normalization to kg reference product. |
| `life_stage_identity` | broodstock, berried females, eggs, zoea larvae, postlarvae, juveniles, and transferred stock | Mass or count | kg, item, egg count, larval count, or juvenile count | Life-stage records must retain species, life stage, supplier or hatchery, batch, count, mass where measurable, development stage, health status, and transfer date. |
| `feed_mass_basis` | Artemia, enriched nauplii, mussel or shrimp pieces, formulated feed, pelleted diet, bait, and broodstock feed | Mass, count, or service basis | kg, g, item, cyst count, or tank-day | Feed records must state wet, dry, as-fed, live-feed, formulated-feed, or natural-foraging basis. |
| `burrow_substrate_and_shelter_basis` | sediment, muddy sand, artificial burrows, tubes, shelters, compartments, trays, and tanks | Mass, area, volume, or item count | kg, m2, m3, or item | Records must retain substrate type, replacement or cleaning rate, area or item count, animal density, and fate of spent material. |
| `water_temperature_salinity_and_volume` | hatchery, nursery, grow-out, live holding, washing, chilling, and wastewater | Temperature, salinity, mass, or volume | deg C, ppt, kg, or m3 | Preserve controlled water volume, temperature, salinity, water-exchange, recirculation, make-up water, and discharge basis. |
| `energy_and_fuel_inventory` | pumps, aeration, oxygenation, chilling, heating, filtration, lighting, live holding, vessel work, vehicles, and delivery | Energy or fuel quantity | kWh, MJ, L, or kg | Record original electricity, fuel, oxygen, or energy carrier units before normalizing to the reference flow. |
| `chemical_and_health_treatment_basis` | disinfectants, probiotics, medicines, water-treatment chemicals, oxygen, anesthetic, salt, and biosecurity inputs | Mass, volume, or active ingredient | kg, L, g active ingredient, or m3 gas | Record product quantity, active ingredient where applicable, treatment purpose, diagnosis or health plan link, legal status, and harvest eligibility consequence. |
| `packaging_and_ice_basis` | crates, boxes, bags, liners, bands, labels, insulated containers, ice, gel packs, oxygenated bags, and pallets | Mass or item count | kg or item | Packaging, ice, live packs, and containers must retain material type, item count, tare or fill mass, reuse rate, and destination before normalization. |

## 5. System Boundary

The default boundary covers foreground-controlled farmed Norway lobster production to the declared farm, hatchery, harvest, packhouse, dispatch, or delivery gate:

1. Broodstock, berried female, egg, larval, postlarval, juvenile, or grow-out stock sourcing, including wild-sourced broodstock only when used as biological input to a controlled aquaculture production route.
2. Hatchery, larval, nursery, controlled grow-out, sediment-substrate, burrow-shelter, compartment, recirculating, or enhancement husbandry, including stocking, feed, water intake and exchange, aeration, oxygenation, filtration, temperature control, salinity control, health management, biosecurity, mortalities, molts, and directly controlled maintenance.
3. Harvest, grading, washing, banding if used, live holding, chilling, packaging, and declared gate release.
4. Delivery to the declared gate when the reference flow is delivered product rather than farm, harvest, dispatch, or packhouse gate product.

Capital goods and long-lived infrastructure are included only when the declared data package scope requires them. Purchased feed, live feed, broodstock, eggs, larvae, postlarvae, juveniles, containers, shelters, substrate, packaging, ice, oxygen, electricity, fuel, and chemicals require upstream datasets unless the same operator controls and reports their production in the foreground package.

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | declared_broodstock_berried_female_egg_larval_postlarval_juvenile_or_growout_stocking_event |
| starting_condition_role | aquaculture_stock_identity_and_biological_starting_condition |
| product_classification_scope | current CPC 3.0 product category `04342`, `Farmed Norway lobsters, live, fresh or chilled` |
| recursive_input_rule | farmed Norway lobster broodstock, berried females, eggs, larvae, postlarvae, juveniles, or grow-out stock used to produce market product are recorded as declared biological starting conditions with supplier, hatchery, farm, life-stage, source, and health disclosure, not recursively as finished reference product output |
| upstream_dataset_requirement | broodstock, hatchery, egg, larval, postlarval, juvenile, grow-out stock, or supplier dataset, or documented source, species, batch, count or mass, life stage, health or biosecurity status, movement permission, and certification or permit evidence |
| disclosure | disclose Nephrops identity, culture system, biological starting condition, farmed production evidence, stocking density or compartment count, feed regime, water source, temperature, salinity and water exchange, substrate or burrow-shelter basis, aeration or oxygenation, health treatments, mortality and molt records, harvest and holding conditions, product form, packaging state, declared gate, and unresolved Tiangong UUID substitutions |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| broodstock_hatchery_nursery_and_stocking | Broodstock, Hatchery, Nursery, and Stocking | required | biological starting condition must be declared; on-site hatchery and nursery rows are included when controlled by the reporting operator | foreground/upstream bridge | viable larvae, postlarvae, juveniles, or stocked Nephrops entering grow-out |
| growout_and_burrow_husbandry | Grow-out and Burrow Husbandry | required | include tank, RAS, sediment-substrate, artificial burrow, compartment, sea-based, or declared grow-out system | foreground production | harvest-size Norway lobsters before final handling |
| harvest_live_holding_chilling_and_packout | Harvest, Live Holding, Chilling, and Pack-out | required |  | foreground conditioning and gate release | declared marketable live, fresh, or chilled Norway lobster |
| delivery_to_declared_gate | Delivery to Declared Gate | conditional | include when the reference flow is delivered product beyond the farm, harvest, dispatch, or packhouse gate | foreground transport | delivered product at declared gate |

### Process: Broodstock, Hatchery, Nursery, and Stocking (`broodstock_hatchery_nursery_and_stocking`)

#### Inputs

##### Product flows

###### Broodstock, berried females, eggs, larvae, postlarvae, or juveniles (`biological_stock_input`)

This row records purchased, wild-sourced, or internally produced biological stock entering the declared farmed Nephrops route.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Nephrops broodstock, berried females, eggs, larvae, postlarvae, juveniles, or grow-out stock selected from foreground records
- Flow property / unit: Mass or count with life stage / kg, item, egg count, larval count, or juvenile count
- Amount rule: measured count, mass where measurable, life stage, and accepted quantity entering hatchery, nursery, grow-out, or controlled enhancement culture
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_biological_stocking_records`
- Sources: `nephrops-hatchery-handbook-2019`, `fao-nephrops-synopsis-1975`, `asc-farm-standard-2025`
- Range: Provisional biological stock screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0.001
  - Upper: 10
  - Unit: kg biological stock live mass/kg marketable product
  - Basis: broad first-pass broodstock, juvenile, or postlarval live mass input relative to marketable output
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Formulated starter feed (`nursery_fry_feed`)

Keep lot, species, life stage and issue records. Deduct returns and count each feed once.

Provisional hatchery feed screening estimate (Default estimate (`default_estimate`)) applies to the group only. Check 0 to 5000 kg or feed-unit/1,000 kg marketable product on the following basis — broad first-pass hatchery and nursery feed input relative to marketable output (Process output (`process_output`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Fry feed `3b09065d-9675-4dad-8d0e-1035b5cca324`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh fry feed only for a verified species and life-stage match. Record broodstock and other formulations separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `nephrops-hatchery-handbook-2019`, `nephrops-larval-diet-1998`, `nephrops-feed-consumption-2015`

###### Fresh hatchery bait (`nursery_bait`)

Use only for a separately documented exchange in this process.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Fresh bait `40685ba7-0e7f-41bc-92b0-cec9e6696f19`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh fresh hatchery bait by species and moisture basis. Exclude frozen and live feed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `nephrops-hatchery-handbook-2019`, `nephrops-larval-diet-1998`, `nephrops-feed-consumption-2015`

###### Live hatchery feed (`nursery_live_feed`)

Use only for a separately documented exchange in this process.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Live hatchery feed
- Flow property / unit: Mass, volume or count / kg, L or item
- Amount rule: Record live feed such as Artemia by species and delivery state. Keep cyst counts, volumes and masses distinct unless matched batch measurements establish a conversion.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `nephrops-hatchery-handbook-2019`, `nephrops-larval-diet-1998`, `nephrops-feed-consumption-2015`

###### Hatchery and nursery water (`hatchery_nursery_water`)

This row covers controlled seawater, freshwater, brackish water, process water, make-up water, and recirculation replacement water used in on-site hatchery and nursery operations.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Process water `ec205030-248c-496f-9cf2-06d9d26dc6ff`
- Flow property / unit: Mass or volume / kg or m3
- Amount rule: measured intake, make-up water, treated water, or recirculation replacement volume with temperature and salinity basis retained
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water_temperature_salinity_and_discharge_records`
- Sources: `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- Range: Provisional hatchery and nursery water screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 5000
  - Unit: m3/1,000 kg marketable product
  - Basis: broad first-pass controlled hatchery and nursery water relative to marketable output
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Hatchery and nursery electricity (`hatchery_nursery_electricity`)

This row covers electricity for pumps, aeration, oxygenation, filtration, lighting, chilling or heating, UV or other water treatment, live-feed culture, and individual-compartment systems.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

Use the AC input at the point of use. Record the actual supply, voltage and loss boundary separately. Exclude electricity already counted in a purchased service. Keep the meter reading. When reporting in MJ, convert only kWh readings, once, using 1 kWh = 3.6 MJ.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: metered electricity or allocated electricity records for hatchery and nursery operations
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy_and_fuel_records`
- Sources: `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- Range: Provisional hatchery electricity screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 20000
  - Unit: kWh/1,000 kg marketable product
  - Basis: broad first-pass on-site hatchery and nursery electricity relative to marketable output
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Elementary flows

No default elementary input is specified for hatchery and nursery. Add site-specific seawater withdrawal, waterborne emissions, direct refrigerant loss, or land or marine area occupation flows when the Tiangong identity and site scope are selected.

#### Outputs

##### Product flows

###### Accepted larvae, postlarvae, or juveniles for grow-out (`accepted_larvae_postlarvae_or_juveniles_for_growout`)

This output carries viable Nephrops larvae, postlarvae, juveniles, or stocked lobsters into grow-out, sediment-substrate culture, or controlled enhancement.

Source basis — accepted stock entering grow-out or enhancement.

- Selected flow: Nephrops larvae, postlarvae, juveniles, or stocked lobsters selected from foreground records
- Flow property / unit: Mass or count with mean size / kg, item, larval count, postlarval count, or juvenile count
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
  - Basis: accepted stock fraction after receipt, grading, and nursery transfer
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `nephrops-hatchery-handbook-2019`

##### Waste flows

###### Discarded hatchery biomass (`nursery_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Provisional hatchery residue screening estimate (Default estimate (`default_estimate`)) applies to the group only. Check 0 to 2 kg residue/kg accepted juveniles or postlarvae on the following basis — broad first-pass residue or mortality mass relative to accepted juveniles or postlarvae (Process output (`process_output`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per hatchery or nursery batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Discarded hatchery biomass
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Record mortality counts, rejected stock and collected residues such as moults separately. Use measured wet mass by fraction or documented batch-specific count-to-mass factors.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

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
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

### Process: Grow-out and Burrow Husbandry (`growout_and_burrow_husbandry`)

#### Inputs

##### Product flows

###### Formulated grow-out ration (`growout_feed`)

Keep lot, species, life stage and issue records. Deduct returns and count each feed once. Document natural foraging, stock, culture unit, period and evidence for any zero-added-feed claim. Track feed losses separately.

Provisional grow-out feed screening estimate (Default estimate (`default_estimate`)) applies to the group only. Check 0 to 10000 kg feed/1,000 kg marketable product on the following basis — broad first-pass added-feed input; zero applies only when natural-foraging systems retain evidence (Process output (`process_output`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Formulated grow-out ration
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh each purchased ration by formulation, moisture and stock batch. Exclude starter feed. Separate medicated feed and do not repeat ingredients in complete feed.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `nephrops-feed-consumption-2015`, `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`

###### Fresh grow-out bait (`growout_bait`)

Use only for a separately documented exchange in this process.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Fresh grow-out bait
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh fresh bait by species and supply state. Keep frozen and live bait separate. The hatchery bait record alone does not establish a grow-out match.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `nephrops-feed-consumption-2015`, `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`

###### Separately supplied feed supplement (`growout_supplement`)

Use only for a separately documented exchange in this process.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Separately supplied feed supplement
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh net supplements or additives by formulation and batch. Exclude components included by the feed supplier.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_feed_records`
- Sources: `nephrops-feed-consumption-2015`, `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`

###### Sediment substrate, burrow shelters, and compartments (`sediment_substrate_burrow_shelters_and_compartments`)

This row records muddy sand, sediment, artificial burrows, tubes, shelters, trays, compartments, tanks, and substrate-support materials that are consumed, replaced, cleaned, or allocated to the culture batch.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Site-specific sediment, shelter, compartment, tray, tube, tank, or substrate-support material selected from foreground records
- Flow property / unit: Mass, area, volume, or item count / kg, m2, m3, or item
- Amount rule: measured material addition, replacement, cleaning, loss, and disposal or reuse route
- Value mode: Foreground record (`foreground_record`)
- Specificity: Technology-specific (`technology_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_substrate_shelter_and_culture_unit_records`
- Sources: `fao-nephrops-synopsis-1975`, `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- Range: Provisional substrate and shelter screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 5000
  - Unit: kg material/1,000 kg marketable product
  - Basis: broad first-pass sediment, shelter, compartment, or support material input
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Grow-out water, exchange, and life-support service (`growout_water_exchange_and_life_support`)

This row records make-up water, exchanged water, recirculated water, seawater pumping, oxygenation, shelter or compartment life-support services, and water-quality management.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Process water `ec205030-248c-496f-9cf2-06d9d26dc6ff`
- Flow property / unit: Mass or volume / kg or m3
- Amount rule: measured water intake, exchange, recirculation replacement, or life-support volume with temperature, salinity, and culture unit retained
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_water_temperature_salinity_and_discharge_records`
- Sources: `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- Range: Provisional grow-out water screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 10000
  - Unit: m3/1,000 kg marketable product
  - Basis: broad first-pass grow-out water intake or exchange relative to marketable output
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Grow-out — metered AC electricity (`growout_electricity`)

Allocate pump, aeration, oxygenation, temperature control, filtration, lighting and equipment loads to the batch. Reconcile vessel and backup generator fuel separately. Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy_and_fuel_records`
- Sources: `asc-farm-standard-2025`, `nephrops-hatchery-handbook-2019`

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
- Collection protocol: `cp_energy_and_fuel_records`
- Sources: `asc-farm-standard-2025`, `nephrops-hatchery-handbook-2019`

###### Health, biosecurity, and water-treatment inputs (`health_biosecurity_and_water_treatment_inputs`)

This row covers disinfectants, therapeutants, probiotics, oxygen, salt, anesthetic, water-quality improvers, and other health or biosecurity inputs.

Source basis — per treatment event and per 1,000 kg marketable reference product after normalization.

- Selected flow: Site-specific health, biosecurity, oxygen, salt, anesthetic, or water-treatment input selected from foreground records
- Flow property / unit: Mass, volume, active ingredient, or gas volume / kg, L, g active ingredient, or m3
- Amount rule: measured product quantity, active ingredient where applicable, treatment reason, legal status, and harvest eligibility consequence
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_treatment_biosecurity_and_health_records`
- Sources: `nephrops-hatchery-handbook-2019`, `asc-farm-standard-2025`
- Range: Provisional treatment input screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 500
  - Unit: kg or L product/1,000 kg marketable product
  - Basis: broad first-pass health and water-treatment product input
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

#### Outputs

##### Product flows

###### Harvest-size farmed Norway lobsters (`harvest_size_farmed_norway_lobsters`)

This output carries harvest-size farmed Norway lobsters from grow-out to harvest, live holding, chilling, or pack-out.

Source basis — grow-out output entering harvest and final handling.

- Selected flow: Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c`
- Flow property / unit: Mass / kg
- Amount rule: measured harvest-size live mass before final handling, with count, size grade, and product basis retained
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_and_product_mass_records`
- Range: Harvest mass-balance QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg stocked biomass plus biomass gain
  - Basis: harvestable biomass fraction after mortality, culling, and grading
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `mass-balance-identity`

##### Waste flows

###### Removed culture residues (`growout_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Provisional grow-out residue screening estimate (Default estimate (`default_estimate`)) applies to the group only. Check 0 to 5 kg residue/kg marketable product on the following basis — broad first-pass mortality, molt, sludge, spent substrate, and residue mass relative to marketable output (Process output (`process_output`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Removed culture residues
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh collected mortalities, feed residues and other removed biomass separately. Retain applicable shell, moult, biofouling, mortality count and fate records. Document escapes and uncollected losses separately from transferred waste.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`
- Sources: `asc-farm-standard-2025`, `nephrops-hatchery-handbook-2019`

###### Separated treatment sludge (`growout_removed_sludge`)

Use only for a separately documented exchange in this process.

Source basis — per grow-out batch and per 1,000 kg marketable reference product after normalization.

- Selected flow: Sludge `725c8f6e-7975-4155-a250-1f95ef70c508`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh only removed semi-solid water treatment sludge as handed over. Document solids content and exclude residues already in wastewater or biomass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`
- Sources: `asc-farm-standard-2025`, `nephrops-hatchery-handbook-2019`

##### Elementary flows

###### Direct waterborne emissions and escapes (`direct_waterborne_emissions_and_escapes`)

This row records direct nutrient releases, suspended solids, treatment residues, and known escapes when they leave the foreground system to the environment.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Site-specific waterborne emission or escape flow selected from foreground records
- Flow property / unit: Mass, count, or concentration-load / kg, g, item, or kg nutrient
- Amount rule: measured or calculated load from water-quality records, effluent volume, treatment records, known escape counts, and mass-balance checks
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_water_temperature_salinity_and_discharge_records`
- Sources: `asc-farm-standard-2025`
- Range: Provisional direct release screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 500
  - Unit: kg released material/1,000 kg marketable product
  - Basis: broad first-pass direct waterborne release, solids, nutrient, or residue load
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

### Process: Harvest, Live Holding, Chilling, and Pack-out (`harvest_live_holding_chilling_and_packout`)

#### Inputs

##### Product flows

###### Treated process water supplied (`packout_water`)

Reconcile measured or allocated issues to this event. Keep supplies included by a service provider out of direct purchases.

Provisional pack-out material screening estimate (Default estimate (`default_estimate`)) applies to the group only. Check 0 to 1000 kg material or water/1,000 kg marketable product on the following basis — broad first-pass holding water, ice, oxygen, and packaging input (Reference flow (`reference_flow`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Process Water `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Meter treated process water added and convert volume with density at the recorded temperature. Exclude recirculation. Record seawater and withdrawals separately.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `asc-farm-standard-2025`

###### Supplied gaseous oxygen (`packout_oxygen`)

Use only for a separately documented exchange in this process.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: oxygen `f804eb52-65c3-4db0-9d2d-e463b29e6e4b`
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Meter gas at recorded temperature and pressure. Convert kg with documented density at those conditions. Exclude aeration electricity and oxygen included in services.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `asc-farm-standard-2025`

###### Purchased cooling ice (`packout_ice`)

Use only for a separately documented exchange in this process.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Ice `24f9f87d-3f3e-49cb-9413-c7471f5d290b`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh conventional industrial water ice added here. Exclude incoming ice and ice included in cooling or transport.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `asc-farm-standard-2025`

###### Consumable packaging (`packout_packaging`)

Use only for a separately documented exchange in this process.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Packaging materials, unspecified `7336a8ee-9e4d-49a6-9fe5-ce285f613245`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use net mass issued by material. Use the unspecified flow only for unidentified primary or secondary packaging. Identify bands, boxes and liners separately when known. Record returnable crates by documented trips and tare.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_packaging_live_holding_and_chilling_records`
- Sources: `asc-farm-standard-2025`

###### Final handling — metered AC electricity (`packout_electricity`)

Allocate live-tank pumps, aerators, refrigeration, grading and packing loads. Exclude energy embedded in purchased ice or outsourced chilling. Source basis — per 1,000 kg marketable reference product. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy_and_fuel_records`
- Sources: `asc-farm-standard-2025`

###### Final handling — diesel consumed (`packout_diesel`)

Verify use on the actual route and retain the lot record.

- Selected flow: Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use fuel logs and stock changes for directly operated equipment only. Convert litres with documented batch density at the metering temperature. Verify diesel grade and the named 42.652 MJ/kg basis before binding. Exclude fuel included in a purchased service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_energy_and_fuel_records`
- Sources: `asc-farm-standard-2025`

##### Elementary flows

No default elementary flow is specified for final handling. Add refrigerant losses, wastewater emissions, or direct air emissions when measured or required by study scope.

#### Outputs

##### Product flows

###### Marketable farmed Norway lobster reference product (`marketable_farmed_norway_lobster_reference_product`)

This output is the PCR reference product released at the declared gate.

Output measurement — measured net marketable live, fresh, or chilled product mass after grading and pack-out.

- Selected flow: Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c`
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_and_product_mass_records`
- Range: Reference flow identity
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 1
  - Unit: kg/kg reference product
  - Basis: PCR reference flow
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `mass-balance-identity`

##### Waste flows

###### Discarded processing rejects (`packout_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Provisional pack-out waste screening estimate (Default estimate (`default_estimate`)) applies to the group only. Check 0 to 2 kg waste/kg marketable product on the following basis — broad first-pass reject, wastewater solids, and used packaging mass (Reference flow (`reference_flow`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Discarded processing rejects
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh discarded biomass by fraction. Keep rejects, mortalities, trimmings and shell residues separate where applicable. Retain counts and reconcile handling losses without counting marketed by-products.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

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
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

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
- Collection protocol: `cp_mortality_molt_residue_and_sludge_records`

### Process: Delivery to Declared Gate (`delivery_to_declared_gate`)

#### Inputs

##### Product flows

###### Delivery fuel, electricity, refrigerant service, and live transport supplies (`delivery_fuel_energy_and_live_transport_supplies`)

This row records delivery fuel, electricity, refrigerant service, ice, oxygen, water, packaging supplements, or other live transport supplies when the declared gate is beyond farm or packhouse release.

Source basis — per delivered 1,000 kg reference product or tonne-km where transport is modelled as service.

- Selected flow: Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`; electricity, ice, oxygen, water, refrigerant, or transport service selected from route records
- Flow property / unit: Fuel, energy, mass, volume, or transport service / L, kg, kWh, MJ, m3, or tonne-km
- Amount rule: route-specific measured fuel, energy, transport service, or supply use with distance, load factor, live transport condition, and allocation basis retained
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Transport service (`transport_service`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_and_route_records`
- Range: Provisional delivery screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 5000
  - Unit: tonne-km/1,000 kg delivered product
  - Basis: broad first-pass delivery transport service
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Elementary flows

No default elementary flow is specified for delivery. Add direct vehicle emissions only when the selected modelling approach records elementary emissions in the foreground rather than through an upstream fuel or transport process.

#### Outputs

##### Product flows

###### Delivered farmed Norway lobster (`delivered_farmed_norway_lobster`)

This output records delivered reference product only when the declared gate is a customer, market, airport, live seafood hub, or other off-site gate.

- Selected flow: Farmed Norway lobsters, live, fresh or chilled `f0aa8238-2fb7-4077-9428-4b72a2cff37c`
- Flow property / unit: Mass / kg
- Amount rule: delivered net marketable mass at declared gate
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_and_route_records`
- Range: Delivery mass-balance QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 1
  - Unit: kg/kg packed product loaded for delivery
  - Basis: delivered product fraction after route losses
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Method formula (`method_formula`)
  - Sources: `mass-balance-identity`

##### Waste flows

###### Discarded delivery rejects (`delivery_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Source basis — per delivered 1,000 kg reference product.

- Selected flow: Discarded delivery rejects
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Measure discarded delivery losses by lot and fate. Retain mortality counts, reject reasons and transport residue records. Exclude product returned for sale.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Route-specific (`route_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Transport service (`transport_service`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_delivery_and_route_records`
- Range: Provisional delivery loss screening estimate
  - Range role: Default estimate (`default_estimate`)
  - Lower: 0
  - Upper: 0.5
  - Unit: kg loss/kg delivered product
  - Basis: broad first-pass route loss relative to delivered product
  - Basis kind: Transport service (`transport_service`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

## 7. Allocation and Co-product Handling

Avoid allocation where feasible by collecting separate batch, tank, substrate unit, compartment, holding, and pack-out records. When the same foreground system produces multiple saleable species, size grades, seed, juveniles, market lobsters, shells, molts, or other products, apply the hierarchy below:

1. Use physical subdivision when records identify separate culture units, batches, species, size grades, or handling lots.
2. Use causal physical allocation when resource use is driven by measured biomass, count, compartment occupancy, feed intake, water volume, holding duration, tonne-kilometres, or live-tank service.
3. Use economic allocation only when physical subdivision and causal physical allocation are not possible; disclose prices, period, market, and sensitivity.
4. Treat mortalities, culls, molts, wastewater, sludge, spent substrate, and used packaging as waste unless they leave the system as saleable co-products with documented market value and handling.

Wild Norway lobsters, Homarus lobsters, rock lobster and other sea crawfish, and processed Norway lobster products must be separated into their own PCR categories or modelled as co-products with explicit classification disclosure.

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_biological_stocking_records` | `broodstock_hatchery_nursery_and_stocking` | biological starting stock, accepted stock, stocking, transfers | hatchery logs, supplier invoices, movement permits, batch records | species, life stage, source, batch id, count, mass where available, mean size, health status, movement date, accepted count, rejected count | collect from hatchery, nursery, supplier, stocking, and transfer records. sum accepted stock and losses by species, life stage, and batch before normalization to reference product | kg, item, egg count, larval count, juvenile count | each batch or transfer | full production batch or reporting period | all biological stock entering the declared production route | per 1 kg reference flow | supplier document, hatchery log, health certificate, movement permit, count or weighing record |
| `cp_feed_records` | `broodstock_hatchery_nursery_and_stocking`; `growout_and_burrow_husbandry` | feed, bait, live feed, natural-foraging claim | feed invoices, recipes, feeding logs, compartment records | feed type, supplier, batch, wet/dry/as-fed basis, live-feed counts, quantity, feeding date, target life stage, zero-added-feed evidence where claimed | collect from invoices, hatchery recipes, feed logs, and grow-out records. aggregate by feed type and basis, convert only with measured moisture or supplier data | kg, g, L, item, cyst count, compartment-month | each feeding event or batch summary | full production batch or reporting period | all feed and natural-foraging evidence for included production units | per 1 kg reference flow | invoice, recipe, feed log, natural-foraging system record, mass or count measurement |
| `cp_substrate_shelter_and_culture_unit_records` | `growout_and_burrow_husbandry` | sediment, shelters, artificial burrows, compartments, tanks, density | culture-unit log, substrate issue record, cleaning log, maintenance record | substrate type, shelter type, item count, mass, area, volume, animal count, density, deployment date, cleaning or replacement date, fate | collect from culture-unit records, inventory logs, weighing, and cleaning records. allocate substrate and shelter service by culture unit, batch duration, or product mass | kg, item, m2, m3, animal count | each deployment, replacement, cleaning, or batch | full grow-out period | all grow-out culture units | per 1 kg reference flow | inventory record, culture-unit map, cleaning record, disposal record |
| `cp_water_temperature_salinity_and_discharge_records` | all foreground processes | water, temperature, salinity, discharge, direct releases, escapes | water meter, pump log, salinity and temperature records, water-quality tests, discharge records, escape logs | intake volume, exchange volume, recirculation, temperature, salinity, dissolved oxygen where measured, effluent volume, nutrient or solids concentration, escape count | collect from meters, monitoring logs, laboratory tests, and incident records. normalize intake, discharge, and calculated loads to reference product; retain salinity and temperature basis | m3, kg, deg C, ppt, mg/L, kg load, item | at least per batch and when discharge or escape events occur | full production batch or reporting period | all controlled water systems and direct releases | per 1 kg reference flow | meter records, monitoring sheets, lab reports, incident reports |
| `cp_energy_and_fuel_records` | all foreground processes | electricity, fuel, temperature control, vessel work, equipment | meter readings, invoices, vessel logs, fuel receipts, allocation records | energy carrier, quantity, meter id, equipment or process, date, allocation key, vessel trip, refrigeration or oxygenation link, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts | collect from meters, invoices, fuel logs, and allocation worksheets. allocate by direct meter first, then equipment hours, biomass, compartment service, or batch duration | kWh, MJ, L, kg | monthly, per batch, or per trip | full production batch or reporting period | all energy and fuel used by included processes | per 1 kg reference flow | meter record, invoice, fuel receipt, vessel or equipment log |
| `cp_treatment_biosecurity_and_health_records` | `growout_and_burrow_husbandry` | health, disinfectant, treatment, biosecurity | treatment logs, veterinary records, chemical invoices, health plans | product name, active ingredient, dose, quantity, target unit, diagnosis or reason, legal status, date, withdrawal or harvest eligibility | collect from treatment records, prescriptions, health plans, and invoices. aggregate by product and active ingredient, retain event purpose and legal status | kg, L, g active ingredient, m3 gas | each treatment event | full production batch or reporting period | all included culture units and holding systems | per 1 kg reference flow | treatment log, health plan, veterinary record, invoice |
| `cp_mortality_molt_residue_and_sludge_records` | all foreground processes | mortality, molts, shells, sludge, culls, residues, rejects | mortality logs, grading records, cleaning logs, waste transfer notes | count, mass, life stage, process, reason, disposal route, recovery route, date | collect from mortality, cleaning, grading, and waste records. sum by residue type and route; calculate loss fraction against accepted or marketable mass | kg, item, m3 | each event or batch summary | full production batch or reporting period | all included production and handling units | per 1 kg reference flow | mortality log, waste note, weighing record, disposal certificate |
| `cp_harvest_and_product_mass_records` | `growout_and_burrow_husbandry`; `harvest_live_holding_chilling_and_packout` | harvest-size output, reference product, product grade | harvest records, grading logs, sales records, packing records | harvest date, species, count, net mass, size grade, product state, mortality, culls, packed mass, gate | collect from harvest weighing, grading, packing, and sales records. reconcile harvested, packed, rejected, and delivered mass before normalization | kg, item, count per kg | each harvest or packing lot | full production batch or reporting period | all product lots included in the reference flow | per 1 kg reference flow | scale ticket, packing record, sales note, batch reconciliation |
| `cp_packaging_live_holding_and_chilling_records` | `harvest_live_holding_chilling_and_packout` | packaging, holding water, ice, oxygen, live transport preparation | packaging inventory, live tank logs, ice logs, oxygen logs | material type, item count, mass, reuse rate, water volume, oxygen quantity, ice mass, holding duration | collect from inventory, tank logs, and pack-out records. allocate by product lot mass, holding duration, or direct issue record | kg, item, m3, L, m3 gas, hour | each pack-out lot | full production batch or reporting period | all final handling and pack-out activities | per 1 kg reference flow | inventory issue, live tank log, weighing record, oxygen invoice |
| `cp_delivery_and_route_records` | `delivery_to_declared_gate` | delivery transport and route losses | delivery log, vehicle record, fuel receipt, customer receipt | origin, destination, distance, product mass, vehicle or service, fuel, electricity, ice, oxygen, delivery condition, loss count or mass | collect from delivery, vehicle, freight, and receipt records. calculate tonne-km or direct route inventory and normalize to delivered mass | km, tonne-km, L, kg, kWh, item | each delivery route | deliveries within reporting period | all delivery routes included in the declared gate | per 1 kg reference flow | route log, fuel receipt, freight invoice, delivery receipt |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_reference_product_mass` | reference product | net marketable product mass = packed or delivered acceptable mass minus rejects and mortalities within the declared product boundary | `cp_harvest_and_product_mass_records`; `cp_packaging_live_holding_and_chilling_records`; `cp_delivery_and_route_records` when delivery is included | kg reference product | `mass-balance-identity` |
| `calc_count_to_mass` | count-based records | mass = count x measured mean individual mass, or count / measured count per kg; retain sampling method and grade | `cp_biological_stocking_records`; `cp_harvest_and_product_mass_records` | kg equivalent mass | `mass-balance-identity` |
| `calc_stock_acceptance_and_survival` | biological stock and grow-out | accepted or surviving fraction = accepted or surviving count or biomass divided by input count or biomass for the same life stage and batch | `cp_biological_stocking_records`; `cp_mortality_molt_residue_and_sludge_records`; `cp_harvest_and_product_mass_records` | accepted stock, survival, loss, and residue indicators | `nephrops-hatchery-handbook-2019` |
| `calc_waterborne_load` | discharge and direct releases | load = discharge volume x measured concentration, adjusted for units and background where documented | `cp_water_temperature_salinity_and_discharge_records` | kg nutrient, solids, treatment residue, or other load | `asc-farm-standard-2025` |
| `calc_energy_allocation` | shared energy systems | allocate direct meters first; otherwise allocate by equipment hours, batch duration, water volume, compartment occupancy, or product mass with the selected key disclosed | `cp_energy_and_fuel_records`; `cp_harvest_and_product_mass_records` | kWh, MJ, or fuel per reference flow | `asc-farm-standard-2025` |
| `calc_delivery_transport_service` | delivery | tonne-km = delivered product mass in tonnes x route distance in km; route-specific fuel may replace tonne-km where direct records are available | `cp_delivery_and_route_records` | tonne-km or direct delivery inventory per reference flow | `mass-balance-identity` |
| `calc_stage_to_reference` | Exchanges measured at process level | For a stage rate, recover the total as rate × actual activity on its original basis, including the recorded yield and losses. Use measured totals directly. Report the attributable total / positive conforming final output in kg for the same lot or period. Apply allocation once. Skip this conversion for values already on the declared basis. | stage rate and corresponding activity or measured total; allocation basis; final output | exchange per 1 kg reference flow |  |
| `calc_tonne_to_kg` | Results per 1,000 kg of the same final product | Divide by 1,000 once for reporting per 1 kg. Keep screening ranges on their source basis. Do not apply this step to stage rates, batch totals or values already reported per kg. | exchange per 1,000 kg of final product | exchange per 1 kg of final product |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_species_and_category_identity` | all datasets | Dataset must identify Nephrops norvegicus and show that the reference product belongs to CPC `04342`, not wild Norway lobster, Homarus lobster, rock lobster, sea crawfish, or processed Norway lobster categories. | species records, classification mapping, product description, sales record |
| `dq_farmed_proof` | all datasets | Dataset must prove controlled aquaculture production through hatchery, nursery, grow-out, sediment-substrate, compartment, recirculating, or enhancement records. | stocking log, hatchery record, grow-out record, permit, production plan |
| `dq_mass_balance` | biological stock, harvest, reference product | Biological input, mortality, cull, residue, harvest, packed, and delivered product records must reconcile at batch or reporting-period level. | batch reconciliation, scale tickets, mortality logs, packing records |
| `dq_water_and_energy_completeness` | water, discharge, energy, fuel | Water, temperature, salinity, discharge, electricity, fuel, oxygenation, and temperature-control records must cover all foreground processes in scope. | meter logs, invoices, monitoring records, allocation worksheet |
| `dq_substrate_and_shelter_traceability` | grow-out systems | Sediment, artificial burrow, shelter, tank, and compartment records must retain material, density, cleaning, replacement, and fate. | culture-unit map, substrate log, cleaning log, disposal record |
| `dq_treatment_and_biosecurity_traceability` | health and treatment inputs | Treatments, disinfectants, anesthetics, oxygen, salt, and water-quality inputs must retain purpose, active ingredient where applicable, legal status, and harvest eligibility consequence. | treatment log, health plan, veterinary record |
| `dq_live_product_handling` | final product and delivery | Live holding, chilling, packaging, delivery duration, and mortality or rejection must be traceable to the final product lot. | live tank log, pack-out record, delivery receipt |
| `dq_unresolved_uuid_disclosure` | any row with site-specific flow selection | Any blank or generic flow identity must be disclosed before reviewed publication and replaced with selected Tiangong UUIDs where available. | manifest review metadata, UUID review record |

## 9. Validation Rules

| validation_id | Severity | Rule |
| --- | --- | --- |
| `val_reference_flow_uuid` | error | The reference product flow must use `f0aa8238-2fb7-4077-9428-4b72a2cff37c` unless an approved Tiangong replacement is recorded with the same CPC `04342` meaning. |
| `val_reference_unit` | error | The reference amount must be expressed as kg with Mass `93a60a56-a3c8-11da-a746-0800200b9a66` and Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66`. |
| `val_farmed_not_wild` | error | A dataset based only on wild capture, wild landing, or post-capture live holding without controlled aquaculture production is non-conforming. |
| `val_adjacent_lobster_categories` | error | Wild Norway lobster, Homarus lobster, rock lobster and other sea crawfish, and processed Norway lobster products must not be reported under this PCR as the main reference product. |
| `val_required_qualifiers` | error | Nephrops identity, culture system, biological starting condition, product state, size grade or count basis, declared gate, and farmed proof must be present. |
| `val_collection_protocol_coverage` | error | Each foreground inventory row with `foreground_record` or `calculated_value` must link to a collection protocol or calculation rule. |
| `val_mass_balance` | warning | Biological stock, mortality, residue, harvest, packed, rejected, and delivered mass should reconcile; unexplained imbalance must be disclosed. |
| `val_range_review` | warning | Reasoned-estimate ranges are candidate QA screens and must be replaced or justified before reviewed or published use. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground production dataset for farmed Norway lobster |
| downstream_use | secondary_dataset; background_dataset when reviewed and geographically representative |
| allowed_use | LCA modelling of live, fresh, or chilled farmed Norway lobster at the declared gate with disclosed production route, product state, and quality qualifiers |
| excluded_use | wild Norway lobster; Homarus lobster; rock lobster and other sea crawfish; frozen, dried, salted, brined, cooked, canned, meat-only, prepared, or preserved Norway lobster; seed-only production; shell, molt, sludge, or residue co-products without separate modelling |
| required_metadata | canonical PCR id; CPC code; Nephrops norvegicus identity; culture system; biological starting condition; farmed production evidence; product form; size grade; mass basis; water temperature and salinity basis; substrate or shelter basis; feed regime; health and treatment disclosure; packaging state; declared gate; geography; reporting period; allocation method; unresolved UUID substitutions |
| required_quality_disclosure | source and completeness of biological stock, feed, water, substrate, shelter, energy, health treatment, mortality, residue, product mass, packaging, delivery, and allocation records; reasoned-estimate range use; missing Tiangong UUIDs; deviations from the default boundary |
| update_trigger | update when Tiangong flow identities change, CPC mapping changes, reviewed Nephrops aquaculture evidence becomes available, source-backed ranges replace candidate estimates, or production route changes materially |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `nephrops-hatchery-handbook-2019` | handbook | Powell, A. et al. Nephrops norvegicus Hatchery handbook. <https://www.gu.se/sites/default/files/2020-05/Hatchery%20manual.pdf> | Nephrops broodstock procurement, hatchery systems, larval and postlarval stages, feed, water exchange, biosecurity, and pilot-scale aquaculture context |
| `fao-nephrops-synopsis-1975` | official_guidance | Farmer, A.S.D. 1975. Synopsis of biological data on the Norway lobster Nephrops norvegicus. FAO Fisheries Synopsis No. 112. <https://www.fao.org/4/h2350e/h2350e.pdf> | Nephrops species identity, burrow ecology, biological context, and substrate or habitat disclosure |
| `nephrops-larval-diet-1998` | literature | Anger, K. et al. Effects of diet on Nephrops norvegicus larval and postlarval development, growth, and elemental composition. <https://epic.awi.de/id/eprint/4801/> | larval diet candidates, Artemia use, larval development, and hatchery feed records |
| `nephrops-feed-consumption-2015` | literature | Cristo, M. and Cartes, J.E. Measurement of the feed consumption of Nephrops norvegicus. <https://academic.oup.com/jcb/article-pdf/35/1/11/10345968/jcb0011.pdf> | captivity feed-consumption context, mussel and pelleted diet records, and grow-out feed disclosure |
| `asc-farm-standard-2025` | standard | Aquaculture Stewardship Council. ASC Farm Standard, ASC-STD-001, Version 1.0.1, 2025. <https://programme-centre.asc-aqua.org/app/uploads/2025/08/ASC-STD-001-ASC-Farm-Standard-V1.0.1-Aug-2025.pdf> | aquaculture data quality, traceability, water quality, energy, feed, health, welfare, escapes, biosolids, and certification-related collection rules |
| `mass-balance-identity` | method_factor | Conservation of mass applied as a PCR calculation identity for stock acceptance, grow-out, pack-out, delivery, and reference-flow normalization. | QA guardrails, survival, yield, pack-out reconciliation, delivery-service calculation, and normalization rules |
