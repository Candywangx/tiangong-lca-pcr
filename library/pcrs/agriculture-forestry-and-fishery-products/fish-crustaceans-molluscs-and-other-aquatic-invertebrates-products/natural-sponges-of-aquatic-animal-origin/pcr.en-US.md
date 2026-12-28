---
pcr_id: pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.natural-sponges-of-aquatic-animal-origin
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Natural sponges of aquatic animal origin

## 1. Scope and Applicability

This PCR guides foreground data package construction for natural sponges of aquatic animal origin placed on the market as harvested, landed, or primary prepared sponge product. It covers declared diving, cutting, hand collection, trawl or hook collection where legal, onboard handling, landing, washing or rinsing, draining, trimming of unusable tissue, drying or simple preservation where it remains a primary natural sponge product, packaging, storage, dispatch, and release at the declared gate.

Covered products include natural marine or freshwater animal sponges of declared species or commercial grade when sold as unprocessed, landed, washed, drained, dried, or simply prepared primary biomass. Excluded products are synthetic sponges, plastic foam sponges, shaped bath articles, chemically finished or manufactured sponge goods, composite cleaning products, cosmetic or medical finished articles, extracted compounds, and residues or damaged sponge biomass modelled as separate products.

A conforming dataset must retain species or commercial grade, harvest area, collection method, wet or dry mass basis, cleaning or drying state, and gate. Sponge bed management, permit, protected habitat, and regeneration practices must be disclosed when relevant.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.agriculture-forestry-and-fishery-products.fish-crustaceans-molluscs-and-other-aquatic-invertebrates-products.natural-sponges-of-aquatic-animal-origin` |
| classification_refs | CPC 3.0 `04920`, `Natural sponges of aquatic animal origin` |
| covered_products | natural aquatic animal sponges harvested, collected, landed, washed, drained, dried, or simply prepared as primary natural sponge product |
| excluded_products | synthetic sponges; plastic foam sponges; shaped, cut-to-retail, chemically finished, manufactured, composite, cosmetic, medical, or industrial sponge articles; extracted compounds; damaged biomass, waste, wash water, or trimming residues as separate products |
| representative_product | natural aquatic animal sponge at declared species or grade, harvest area, wet or dry mass basis, cleaning or drying state, packaging state, and declared gate |
| production_route | harvest or collection by diver, vessel, hand, hook, trawl, or declared legal method, landing, washing/rinsing, draining, trimming, simple drying or preservation where primary, packaging, storage, and declared gate release |
| market_state | harvested or primary prepared natural sponge with declared species or grade, collection method, wet/dry/cleaned/dried basis, quality grade, packaging state, and gate |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | natural sponge of aquatic animal origin as harvested or primary prepared product |
| How much | 1 kg |
| How well | declared species or commercial grade, natural animal origin, harvest area, collection method, wet or dry mass basis, cleaning/drying state, packaging state, and gate |
| How long or cycle | one harvest trip, collection lot, landing lot, handling lot, sales lot, or reporting period normalized to marketable sponge output |
| reference_flow_link | `marketable_natural_sponge` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Natural sponges of aquatic animal origin `972e9d63-d123-4b6e-ad97-5b72d0735453` |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | species or commercial grade; natural aquatic animal origin; harvest or collection area; collection method; permit or access right where relevant; wet, drained, dry, cleaned, or simply prepared mass basis; drying or preservation state; quality grade; packaging state; declared gate; habitat, protected-area, bed regeneration, and unresolved Tiangong UUID substitutions |

Mass is the primary reference basis. Piece, bundle, sack, basket, crate, diver lot, or trip records may be used only when net mass, wet or dry basis, grade, tare, and sampling method are retained.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | The reference flow must be expressed as kg natural sponge in the declared wet, drained, cleaned, dried, or primary prepared product basis. |
| `natural_origin_identity` | all datasets | Product identity and origin evidence | declared records | Dataset records must show natural aquatic animal sponge origin and must not mix synthetic, plastic, shaped manufactured, or chemically finished sponge articles with the reference product. |
| `wet_dry_cleaned_basis` | harvested, washed, drained, dried, or cleaned sponge lots | Mass and moisture or drying state | kg, %, or kg dry sponge | Product mass must state wet, drained, cleaned, dried, or declared basis. Convert between wet and dry basis only with measured moisture, drying yield, or retained lot evidence. |
| `harvest_lot_identity` | collection, landing, grading, and sales records | Mass, count, or lot | kg, item, bundle, sack, basket, or crate | Harvest records must retain species or grade, harvest area, method, diver/vessel/collector, trip, lot, landing date, accepted mass, rejected mass, and permit or access record where relevant. |
| `cleaning_preservation_basis` | washing, trimming, drying, disinfecting, bleaching, or preservation | Mass, volume, concentration, or energy | kg, L, %, kWh, MJ, or h | Simple primary preparation may be included only when it preserves natural sponge identity. Record water, chemical, drying energy, time, rejected tissue, and product-state conversion basis. |
| `energy_fuel_and_delivery_inventory` | diving, vessel operation, air compression, landing, drying, storage, and dispatch | Energy or fuel quantity | kWh, MJ, L, or kg | Record original electricity, fuel, compressed-air, drying, storage, and delivery units before normalizing to the reference flow. |
| `packaging_basis` | sacks, bales, cartons, liners, labels, reusable crates, and pallets | Mass or item count | kg or item | Packaging records must retain material type, item count, tare or fill mass, reuse rate, and destination before normalization. |

## 5. System Boundary

The default boundary covers foreground-controlled sponge harvest or collection to the declared landing, drying, dispatch, packhouse, or delivery gate:

1. Sponge harvesting or collection, including diver, vessel, hand, hook, trawl, or legal collection method, gear operation, access or permit compliance, and onboard handling.
2. Landing, grading, washing, rinsing, draining, trimming, simple drying or preservation where the product remains a primary natural sponge, residue handling, packaging, storage, and declared gate release.
3. Delivery to the declared gate when the reference flow is delivered product beyond landing, drying yard, dispatch, or packhouse gate.

Capital goods and long-lived vessels, diving equipment, air compressors, gear, tanks, drying structures, and infrastructure are included only when the declared data package scope requires them. Purchased fuel, electricity, compressed air, water, cleaning chemicals, packaging, and transport services require upstream datasets unless the same operator controls and reports their production in the foreground package.

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | declared_natural_sponge_harvest_or_collection_lot |
| starting_condition_role | aquatic_animal_sponge_lot_identity_and_product_state |
| product_classification_scope | current CPC 3.0 product category `04920`, `Natural sponges of aquatic animal origin` |
| recursive_input_rule | natural sponge collected as an input to primary sponge product is recorded as a declared harvest or collection lot with area, method, species or grade, wet/dry basis, and gate disclosure, not recursively as finished reference product output |
| upstream_dataset_requirement | fishing or collection trip records, supplier harvest records, landing documents, permit or traceability evidence, fuel, electricity, water, chemicals, packaging, and delivery datasets where outside foreground control |
| disclosure | disclose species or commercial grade, harvest or collection area, collection method, diver or vessel, permit or access right, habitat or protected-area status where relevant, wet/dry/cleaned/dried basis, washing, trimming, drying or preservation route, rejects and residues, packaging state, declared gate, and unresolved Tiangong UUID substitutions |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| harvest_collection_and_landing | Harvest, Collection, and Landing | required | harvest or collection lot must be declared | foreground production | landed natural sponge entering primary preparation |
| primary_preparation_drying_and_packout | Primary Preparation, Drying, and Pack-out | required | include cleaning, trimming, drying, or simple preservation when performed before declared gate | foreground conditioning and gate release | marketable natural sponge |
| delivery_to_declared_gate | Delivery to Declared Gate | conditional | include when the reference flow is delivered product beyond landing, drying, dispatch, or packhouse gate | foreground transport | delivered natural sponge at declared gate |

### Process: Harvest, Collection, and Landing (`harvest_collection_and_landing`)

#### Inputs

##### Product flows

###### Harvest — metered AC electricity (`harvest_electricity`)

Use trip or landing records for compression and collection equipment. Record each actual gear item, basket and other collection input separately, excluding contracted supplies. Source basis — per harvest trip or landing lot and per 1,000 kg marketable reference product after normalization. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`

###### Harvest — diesel consumed (`harvest_diesel`)

Verify use on the actual route and retain the lot record.

- Selected flow: Diesel oil `9d258d75-6792-4f1c-9856-81602ed8f816`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use fuel logs and stock changes for directly operated equipment only. Convert litres with documented batch density at the metering temperature. Verify diesel grade and the named 42.652 MJ/kg basis before binding. Exclude fuel included in a purchased service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`

###### Harvest — untreated seawater intake (`harvest_seawater_intake`)

Verify use on the actual route and retain the lot record.

- Selected flow: Seawater `30b66d0f-c9ca-4773-ad0d-793190866293`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count controlled additions of untreated seawater. Retain volume, salinity, temperature and density for conversion. Exclude ambient currents and recirculation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`

###### Harvest — contract diving service (`harvest_diving`)

Use only for separately purchased diver time. Sum actual hours by diver for the task and reconcile with the invoice. Exclude time billed within another service. For in-house operations, inventory direct inputs instead.

- Selected flow: Contract diving service
- Flow property / unit: Time / h
- Amount rule: Allocate documented diver-hours to the lot. Exclude air supply and vessel operation included in the contract.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`

###### Harvest — contracted vessel service (`harvest_vessel`)

Use only for separately contracted vessel time. Match trip and task logs to billed hours. Exclude hours included in a diving or freight contract. For an owned vessel, record direct operating inputs instead.

- Selected flow: Contracted vessel service
- Flow property / unit: Time / h
- Amount rule: Allocate logged vessel-hours to the lot. Exclude fuel or labour already included in the service.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`

###### Harvest — purchased compressed breathing air (`harvest_air`)

Require supplier documentation for breathing air delivered for diving. Record cylinder conditions and the volume basis used for billing. Exclude air supplied under a diving contract. Do not substitute industrial or instrument air.

- Selected flow: Purchased compressed breathing air
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Record supplied air volume at documented pressure and temperature. Exclude on-site compression already accounted through electricity.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`

#### Outputs

##### Product flows

###### Accepted landed natural sponge (`accepted_landed_natural_sponge`)

This row records the selected exchange within the declared process and system boundary.

Source basis — accepted landed sponge entering primary preparation.

- Selected flow: Natural sponges of aquatic animal origin `972e9d63-d123-4b6e-ad97-5b72d0735453`
- Flow property / unit: Mass / kg
- Amount rule: calculated accepted landed sponge after sorting, rejection, drainage, and lot identification
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_harvest_collection_and_landing_records`
- Range: Accepted landing mass-balance QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 20
  - Unit: kg accepted landed sponge/kg marketable product
  - Basis: broad landing-to-marketable mass-balance check before cleaning and drying
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

##### Waste flows

###### Discarded landing residues (`landing_discarded_biomass`)

Track each material by lot, quantity, reason and destination. Include only waste leaving this process. Exclude internal reuse and separately marketed products.

Source basis — per harvest trip or landing lot and per 1,000 kg marketable reference product after normalization.

- Selected flow: Discarded landing residues
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh discarded non-target material and rejected biomass separately. Retain species, counts, bycatch fate and landing records. Exclude live returns and free drainage.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reject_residue_and_discharge_records`
- Range: Provisional landing residue screening estimate
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 0
  - Upper: 10
  - Unit: kg residue/kg accepted landed sponge
  - Basis: broad reject, damaged sponge, tissue, and residue check at harvest and landing
  - Basis kind: Process output (`process_output`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Landing wastewater sent for treatment (`landing_wastewater_transfer`)

Include only collected wastewater with a separate treatment handover at landing. Exclude free drainage. If held for combined treatment during preparation, record the transfer only under `packout_wastewater_transfer`.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Landing wastewater sent for treatment
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Meter the liquid volume delivered by lot, excluding reuse. Record direct releases separately by substance and receiving compartment. Convert m3 to kg only with measured density of the same stream at handover.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reject_residue_and_discharge_records`

### Process: Primary Preparation, Drying, and Pack-out (`primary_preparation_drying_and_packout`)

#### Inputs

##### Product flows

###### Accepted sponge entering primary preparation (`accepted_sponge_entering_primary_preparation`)

This row records the selected exchange within the declared process and system boundary.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Natural sponges of aquatic animal origin `972e9d63-d123-4b6e-ad97-5b72d0735453`
- Flow property / unit: Mass / kg
- Amount rule: measured accepted sponge entering washing, rinsing, trimming, drying, simple preservation, grading, or packing
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_product_state_and_mass_records`
- Sources: `fao-sponge-production`, `martinangeli-commercial-sponges-2022`
- Range: Primary preparation input QA guardrail
  - Range role: QA guardrail (`qa_guardrail`)
  - Lower: 1
  - Upper: 20
  - Unit: kg accepted sponge/kg marketable product
  - Basis: broad wet-to-cleaned or wet-to-dry product-yield check
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Reasoned estimate (`reasoned_estimate`)

###### Preparation and drying — metered AC electricity (`preparation_electricity`)

Measure cleaning, drying and storage loads. Enter each disinfectant, bleach, preservative and drying fuel separately by grade and quantity. Distinguish sacks, bales, cartons and pallets. Source basis — per 1,000 kg marketable reference product. Normalize each input once against the corresponding actual reference output mass. Do not rescale a quantity already expressed per kg.

- Selected flow: Electricity, alternating current `455f0ef5-6118-4f2b-a3f5-1f75e0afe3ca`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / kWh
- Amount rule: Use attributable AC meter readings at the point of use. Document voltage, supplier, loss boundary and shared-meter allocation. Convert once at 1 kWh = 3.6 MJ when required. Exclude energy embedded in services and avoid counting self-generation twice.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_packaging_and_storage_records`
- Sources: `fao-sponge-production`

###### Preparation and drying — treated process water (`preparation_water`)

Verify use on the actual route and retain the lot record.

- Selected flow: Process Water `94a04f7e-2d5c-41f0-b182-d54a3b373a02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count metered treated water added, excluding recirculation and seawater. Convert volume with density at the recorded temperature. Record any untreated intake separately by source.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_packaging_and_storage_records`
- Sources: `fao-sponge-production`

###### Preparation and drying — shipping box (`preparation_box`)

Use this flow only for an injection-moulded plastic crate outside a container service. Check the material and forming method against the supplier specification. For cartons, insulated boxes or other constructions, select a separate matching flow for each type.

- Selected flow: Plastic crate `3eec684a-d54a-4c38-94af-77fd14d7f9b1`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the number of boxes by construction multiplied by the verified empty box mass. Exclude separately weighed liners and boxes supplied under a reusable container contract. Allocate owned reusable boxes over documented trips.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_packaging_and_storage_records`
- Sources: `fao-sponge-production`

###### Preparation and drying — shipping pallet (`preparation_pallet`)

Use this flow only for finished wooden pallets made from boards or slats. Check the actual pallet specification. Select a matching flow separately for other materials or designs. Keep pooling charges and physical pallets mutually exclusive for the same use.

- Selected flow: Wooden pallets `e882bdf4-1cf6-4f51-93e9-c6b91855ba02`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Allocate pallet tare by documented trips and lot share of each load. Exclude rented pallets already covered by service records.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_packaging_and_storage_records`
- Sources: `fao-sponge-production`

###### Preparation and drying — packing sack (`preparation_sack`)

Use this flow only for polyethylene bags made by blown-film extrusion and bag forming. Verify material and construction. Record paper or woven sacks separately under their actual product flows.

- Selected flow: Polyethylene bag `10647902-9822-4b06-bc95-f1f30f10c261`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Use the documented tare of a sack of the same material and size multiplied by the number issued to this lot. Exclude the packed sponge mass.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_packaging_and_storage_records`
- Sources: `fao-sponge-production`

###### Preparation and drying — untreated seawater intake (`preparation_seawater_intake`)

Verify use on the actual route and retain the lot record.

- Selected flow: Seawater `30b66d0f-c9ca-4773-ad0d-793190866293`
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Count controlled additions of untreated seawater. Retain volume, salinity, temperature and density for conversion. Exclude ambient currents and recirculation.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_preparation_packaging_and_storage_records`
- Sources: `fao-sponge-production`

#### Outputs

##### Product flows

###### Marketable natural sponge (`marketable_natural_sponge`)

This row records the selected exchange within the declared process and system boundary.

Output measurement — fixed reference output after declared cleaning, trimming, drying, packaging tare exclusion, and product-state normalization.

- Selected flow: Natural sponges of aquatic animal origin `972e9d63-d123-4b6e-ad97-5b72d0735453`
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

Primary preparation residue QA guardrail (QA guardrail (`qa_guardrail`)) applies to the group only. Check 0 to 10 kg or m3/kg marketable product on the following basis — broad reject, trimming, wash water, spent bath, packaging waste, and residue check (Reference flow (`reference_flow`)). Evidence comes from Reasoned estimate (`reasoned_estimate`). Keep unlike units separate and do not assign the group range to each exchange.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Discarded processing rejects
- Flow property / unit: Mass `93a60a56-a3c8-11da-a746-0800200b9a66` / kg
- Amount rule: Weigh discarded biomass by fraction. Keep rejects, mortalities, trimmings and shell residues separate where applicable. Retain counts and reconcile handling losses without counting marketed by-products.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reject_residue_and_discharge_records`

###### Wastewater transferred for treatment (`packout_wastewater_transfer`)

Use only for a separately documented exchange in this process.

Source basis — per 1,000 kg marketable reference product.

- Selected flow: Wastewater transferred for treatment
- Flow property / unit: Volume `93a60a56-a3c8-22da-a746-0800200c9a66` / m3
- Amount rule: Use metered volume or a documented water balance excluding recirculation, retention and separately managed streams. Include wash water and spent baths transferred together only once. Exclude wastewater already handed over at landing. Keep direct releases by substance and receiving compartment separate. A mass link requires measured stream density at handover.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `cp_reject_residue_and_discharge_records`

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
- Collection protocol: `cp_reject_residue_and_discharge_records`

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

###### Delivered natural sponge at declared gate (`delivered_natural_sponge_at_declared_gate`)

This row records the selected exchange within the declared process and system boundary.

- Selected flow: Natural sponges of aquatic animal origin `972e9d63-d123-4b6e-ad97-5b72d0735453`
- Flow property / unit: Mass / kg
- Amount rule: delivered mass at the declared gate, excluding transport packaging tare unless contractually part of the product basis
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
  - Basis: delivered reference product mass after route allocation and product-state normalization
  - Basis kind: Reference flow (`reference_flow`)
  - Evidence kind: Calculated from collection (`calculated_from_collection`)

## 7. Allocation and Co-product Handling

| allocation_id | Applies to | Rule | Required data | Source |
| --- | --- | --- | --- | --- |
| `single_reference_product_default` | marketable natural sponge output | Treat the declared reference product as the single reference product unless trimming residues, damaged sponge, or non-target material are intentionally recovered as co-products. | marketable mass, rejected mass, recovered co-product mass, destination, and revenue or physical relation where co-products are claimed | `mass-balance-identity` |
| `habitat_and_reject_handling` | damaged sponge, non-target material, residues, and protected habitat disclosure | Do not allocate away rejected sponge, damaged material, or habitat disturbance by excluding them from the foreground package. Record fate and disclose bed or protected-area status where relevant. | damaged mass, reject mass, non-target material, harvest area, disposal or recovery route, permit, and habitat disclosure | `fao-sponge-production` |
| `shared_trip_and_preparation_allocation` | multi-product trips or shared preparation services | Allocate shared vessel fuel, diving support, electricity, water, drying, storage, and packaging by direct measurement, trip log, accepted mass, dry-mass output, holding or drying time, package count, or another declared physical driver before economic allocation. | trip records, landed mass, accepted mass, dry mass, service logs, package counts, drying time, and allocation driver | `mass-balance-identity` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_harvest_collection_and_landing_records` | `harvest_collection_and_landing` | harvest or collection, accepted landing, fuel, diver, gear, landing inputs, AC electricity | vessel log, diver log, collector log, landing note, catch ticket, fuel invoice, gear log, permit, meter log | species or grade, harvest area, method, diver, vessel or collector, trip, date, fuel, air compression, gear, gross sponge, rejected mass, accepted landed mass, landing site, permit, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts, diver time sheets by task, contracted air and boat coverage, vessel contract, billed vessel-hours by trip and included fuel, breathing air specification, pressure, temperature and billed volume | trip records, landing records, weigh tickets, diver logs, and permit or traceability documents. reconcile collected mass plus purchases minus rejects and losses to accepted landed sponge; normalize to marketable output | kg, L, kWh, MJ, item, h, date, area, m3 | each trip or landing lot | full reporting period or declared season | diver, vessel, collector, harvest area, landing site, or supplier | per 1 kg reference flow | landing tickets, scale records, trip logs, diver logs, permits, invoices, and operator sign-off |
| `cp_preparation_product_state_and_mass_records` | `primary_preparation_drying_and_packout` | cleaning, drying, trimming, product state, marketable output | wash log, drying log, trimming record, grade sheet, packout record, sales note | accepted mass, wet/dry/cleaned basis, washing, drying time, drying temperature where relevant, rejected mass, grade, marketable mass, package count, destination | calibrated scales, handling logs, drying records, packout records, and sales reconciliation. reconcile accepted landed mass minus rejects, trimming, moisture loss, and handling losses to marketable output; normalize all flows to 1 kg reference product | kg, %, item, h, date | each preparation or packing lot | full handling and dispatch period | landing site, drying yard, packhouse, dispatch gate | per 1 kg reference flow | scale calibration, drying logs, packout sheets, sales records, and supervisor review |
| `cp_preparation_packaging_and_storage_records` | `primary_preparation_drying_and_packout` | water, chemicals, electricity, drying fuel, packaging, storage | water meter, chemical invoice, electricity meter, drying fuel record, packaging invoice, storage log, dispatch sheet | water, chemical type, concentration, electricity, fuel, drying time, packaging material, item count, tare, lot, destination, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts, box material and construction, ownership, empty mass and trips, pallet construction, tare, trips and batch share, bag material, construction, tare and count | invoices, meters, drying logs, and dispatch records. allocate to product lots by measured lot, product mass, dry-mass output, drying time, or package count | kg, L, m3, kWh, MJ, %, item, h | each preparation lot and monthly reconciliation | handling, storage, and dispatch period | preparation site, drying yard, storage room, dispatch gate | per 1 kg reference flow | invoices, meter readings, drying logs, dispatch sheets, and operator review |
| `cp_reject_residue_and_discharge_records` | `harvest_collection_and_landing`; `primary_preparation_drying_and_packout` | damaged sponge, rejected sponge, trimming residue, wash water, wastewater, packaging waste | reject log, residue record, wastewater record, disposal note, waste ticket | date, species or material, count, mass, volume, cause, fate, disposal route, recovery route, receiving environment, lot, handover point, transferred wastewater volume, recipient, density if converted | landing records, handling records, waste tickets, and discharge records. sum by material and fate; reconcile to collected mass, accepted mass, marketable output, and disposal route | kg, L, m3, item, date | each event and monthly reconciliation | full reporting period or season | vessel, landing site, preparation site, discharge route, or waste route | per 1 kg reference flow | reject logs, waste transfer notes, discharge records, and supervisor review |
| `cp_delivery_records` | `delivery_to_declared_gate` | delivered product, transport energy, moisture-protection condition | delivery note, transport invoice, fuel record, route plan, storage or moisture log, meter log | origin, destination, distance, mode, load mass, fuel, electricity, packaging support, moisture protection, return logistics, input ID, native amount and unit, opening and closing meter readings, allocation basis, items included in contracts, contracted legs, payload in tonnes, loaded kilometres, temperature control and bundled supplies, container contract, dispatches, returns and cleaning coverage | carrier documents, vehicle logs, meter records, and dispatch reconciliation. calculate tonne-km and allocate fuel or service by load mass, distance, storage condition, and return logistics where relevant | kg, km, tonne-km, L, kWh, h, use | each delivery route | delivery period in declared scope | delivery route, vehicle, vessel, or carrier | per 1 kg reference flow | carrier invoice, route record, storage log, and dispatch sign-off |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_to_reference_product` | all inventory rows | normalized amount = collected amount / marketable reference product mass, with unit and product-state basis retained | collected amount, marketable product mass, product basis | kg, kWh, L, item, m3, or tonne-km per kg reference product | `mass-balance-identity` |
| `accepted_landing_balance` | harvest and landing | accepted landed sponge = gross collected or received mass - rejected sponge - documented onboard or landing losses | gross collection, received mass, rejects, loss | accepted landed sponge | `mass-balance-identity` |
| `wet_to_dry_or_cleaned_yield` | cleaning, trimming, drying, and packout | marketable product mass = accepted landed mass - rejected mass - trimming - moisture loss according to declared wet, cleaned, or dry basis | accepted mass, rejected mass, trimming, moisture or drying records, packout records | marketable natural sponge mass | `fao-sponge-production` |
| `delivery_tonne_kilometres` | delivered reference product | tonne-km = delivered product mass in tonnes x one-way or contract-declared route distance; allocate storage or protection inputs by load share | delivered mass, distance, route, load factor, moisture-protection condition | tonne-km and delivered product inventory | `mass-balance-identity` |
| `calc_stage_to_reference` | Exchanges measured at process level | For a stage rate, recover the total as rate × actual activity on its original basis, including the recorded yield and losses. Use measured totals directly. Report the attributable total / positive conforming final output in kg for the same lot or period. Apply allocation once. Skip this conversion for values already on the declared basis. | stage rate and corresponding activity or measured total; allocation basis; final output | exchange per 1 kg reference flow |  |
| `calc_tonne_to_kg` | Results per 1,000 kg of the same final product | Divide by 1,000 once for reporting per 1 kg. Keep screening ranges on their source basis. Do not apply this step to stage rates, batch totals or values already reported per kg. | exchange per 1,000 kg of final product | exchange per 1 kg of final product |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_identity` | reference product and harvest lot | Species or commercial grade, CPC category, natural aquatic animal origin, harvest area, method, wet/dry/cleaned basis, and declared gate must be explicit. | reference flow metadata, landing records, product-state logs, packout records, and sales or dispatch records |
| `dq_origin_and_habitat` | harvest or collection | Dataset must retain permit, access right, bed, habitat, protected-area, and regeneration or cutting practice disclosure where applicable. | permits, harvest logs, management records, area maps, and traceability documents |
| `dq_mass_balance` | harvest, landing, cleaning, drying, trimming, and packout | Collected mass, accepted landed mass, rejects, trimming, moisture loss, residues, and marketable product records must reconcile within declared tolerance; unexplained gaps require disclosure. | mass-balance worksheet, scale tickets, landing records, drying records, packout records, and supervisor review |
| `dq_temporal_coverage` | all foreground rows | Data must cover the declared harvest season, trip set, handling lots, drying lots, and dispatch period, or disclose partial-season, partial-lot, or proxy coverage. | reporting calendar, trip logs, handling logs, dispatch records, and coverage statement |
| `dq_boundary_disclosure` | all datasets | The dataset must disclose whether collection, landing, cleaning, drying, packaging, delivery, capital goods, and infrastructure are foreground, linked upstream datasets, or excluded by scope. | dataset boundary statement, supplier records, upstream dataset links, and scope declaration |

## 9. Validation Rules

| rule_id | Rule | Severity | Failure message |
| --- | --- | --- | --- |
| `val_reference_flow_uuid` | Reference product flow UUID equals `972e9d63-d123-4b6e-ad97-5b72d0735453` unless a more specific Tiangong natural sponge product flow is documented. | error | Reference flow must use the natural sponges of aquatic animal origin product identity or document a reviewed replacement. |
| `val_natural_origin` | Product is natural aquatic animal sponge and not synthetic, plastic, shaped manufactured, chemically finished, or composite sponge article. | error | Product identity is outside the natural aquatic animal sponge PCR scope. |
| `val_mass_basis` | Product mass basis is declared as wet, drained, cleaned, dried, or another stated basis. | error | Product mass basis is missing or ambiguous. |
| `val_required_qualifiers` | Required qualifiers are present in metadata or process notes. | warning | Reference flow qualifiers are incomplete. |
| `val_structured_sync` | `structured.yaml` is regenerated from the bilingual Markdown after edits. | error | Structured projection is out of sync with authored PCR Markdown. |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground production dataset for natural sponges of aquatic animal origin |
| downstream_use | `secondary_dataset`; `background_dataset`; foreground reference for process or lifecyclemodel construction when harvest and primary preparation records are retained |
| allowed_use | LCA modelling of declared natural aquatic animal sponge at landing, drying, dispatch, packhouse, or delivered gate |
| excluded_use | synthetic sponges; plastic foam sponges; shaped bath articles; chemically finished or manufactured sponge goods; composite cleaning products; cosmetic or medical finished articles; extracted compounds; damaged sponge biomass, residues, wastewater, or trimmings as separate products; ecosystem-service or regeneration claims without a separate reviewed method |
| required_metadata | canonical PCR id; CPC 3.0 code; species or commercial grade; natural animal origin; harvest or collection area; collection method; permit or access right; wet/dry/cleaned/dried mass basis; product grade; packaging state; declared gate; geography; reporting period; data owner; unresolved UUID substitutions |
| required_quality_disclosure | natural origin evidence, habitat and permit disclosure where relevant, mass balance closure, wet/dry/cleaned basis, temporal coverage, allocation basis, upstream dataset links, missing foreground records, proxy rows, and reasoned-estimate ranges used only for QA screening |
| update_trigger | new Tiangong flow identities for sponge species, collection gear, diver service, compressed air, cleaning chemicals, drying energy, residues, packaging, or delivery services; reviewed quantitative evidence for fuel, yield, moisture loss, trimming, drying, packaging, or habitat ranges; updated FAO, fishery management, or legal requirements; classification mapping change |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| `fao-sponge-production` | official_guidance | FAO, Sponge production chapter, https://www.fao.org/4/ac286e/AC286E02.htm | sponge fishery route, production context, harvest and handling boundary |
| `martinangeli-commercial-sponges-2022` | literature | Martinangeli et al., The global catch of commercial sponges (1950 to 2019), Sea Around Us PDF, https://s3.us-west-2.amazonaws.com/legacy.seaaroundus/researcher/dpauly/PDF/2022/Book%2C%2Bchapters%2C%2Breports/Martinangeli%2C%2BL.%2C%2BM.%2BFourt%2C%2BM.%2BButler%2C%2BA.%2BC.%2BTsikliras%2C%2BN.%2BSmith%2C%2BM.L.D.%2BPalomares%2C%2BB.%2BDerrick%2C%2BE.%2BChu%2Band%2BD.%2BPauly.%2B2022.%2B2022.%2BThe%2Bglobal%2Bcatch%2Bof%2Bcommercial%2Bsponges.pdf | commercial sponge catch context, species and fishery documentation uncertainty |
| `mass-balance-identity` | method_factor | PCR internal mass-balance identity: output equals measured inputs minus rejects, trimming, moisture loss, and losses under declared product basis | normalization, allocation, landing balance, yield, and delivery calculations |
