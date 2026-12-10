---
schema_version: 1
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.distilled-alcoholic-beverage-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Contract distillation of customer-owned apple cider to first accepted bulk apple spirit

## 1. Scope and Applicability

This method inventories completed commercial jobs in which an authorized distillery at a fixed premises earns a separately evidenced conversion fee. The customer supplies fully fermented apple cider and retains ownership of the cider and resulting spirit through first accepted bulk release. The site takes custody of the cider at documented receipt. The end event is the first signed release and customer acceptance of an identified lot of unmatured, unpackaged bulk apple spirit available to the customer. The lot may stay at the premises after acceptance. Use actual contracts, payment evidence, site records and lot genealogy to establish these conditions.

The UN CPC 3.0 notes for Division 88 and 88181 treat this type of outsourced manufacturing as a fee-based service on another party's inputs and output. ISIC Rev. 4 class 1101 identifies the beverage-distilling activity and distinguishes it from industrial ethyl alcohol, fermented drinks and standalone bottling and labeling. Wharf advertises commercial bespoke cider-spirit production with client-supplied base or wash and bundled pricing. Yahara Bay names an apple brandy collaboration with The Cider Farm that includes later maturation. Cidrerie Mette describes its own cider formerly converted by an outside mobile distiller and distinguishes maturation as a later phase. Cazottes describes service contracts and alternative material acquisition routes. French customs guidance illustrates contemporaneous custody records. Taken together, these sources support the route and the ownership, custody and gate distinctions. The fixed site, separately evidenced fee, title and first bulk acceptance for a qualifying job come from that job's records.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.distilled-alcoholic-beverage-manufacturing-services |
| classification_refs | CPC 3.0 88181, Distilled alcoholic beverage manufacturing services, narrower. UNSD explanatory notes pp. 473 and 475. |
| covered_products | Separately paid fixed-site conversion of customer-owned fully fermented apple cider into customer-owned first accepted bulk apple spirit. |
| excluded_products | Customer- or processor-operated cider making and fermentation, other feedstocks, industrial ethyl alcohol, use of purchased neutral spirit, processor-owned goods sales, equipment hire, standalone flavoring, packaging and labeling, and downstream maturation. |
| representative_product | Commercial distillation service measured at the first accepted bulk apple spirit release. |
| production_route | Documented custody of fully fermented apple cider through evidenced conventional conversion and first signed bulk release at a fixed premises. |
| market_state | Completed service measured against the customer's accepted unmatured, unpackaged bulk liquid. Record actual release identity and strength. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Paid contract conversion of customer-owned fully fermented apple cider. |
| How much | 1 kg net accepted bulk apple spirit at first release. |
| How well | The identified bulk lot meets the agreed acceptance criteria and has a measured alcoholic strength on a stated basis. |
| How long or cycle | From accepted cider receipt to first documented bulk acceptance at the same fixed premises. |
| reference_flow_link | completed_apple_distilling_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract apple cider distillation service at first accepted bulk release |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | fixed site and study interval; commissioning job and receipt-to-release lot IDs; verified customer title to cider and spirit; separate conversion fee evidence; fully fermented apple cider input; first accepted bulk release event and product specification; accepted net mass and measurement basis; measured alcoholic strength with method, unit, and reference temperature when volume-based |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| reference_mass | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use traceable net liquid mass from the first accepted lot, with vessel and tare excluded. If direct net weighing is unavailable, derive mass only from documented liquid volume multiplied by matched lot density at the same measured temperature or verified common reference temperature. Keep all original readings, units, conditions and conversion evidence. |
| strength_qualifier | first acceptance | Alcoholic strength as measured | documented mass fraction or volume fraction | Preserve the lot's reported strength, method and basis. Report the reference temperature for volume-based strength. Use the agreed strength specification to define comparable cohorts. Neither pure-alcohol mass nor a volume standardized to an assumed strength substitutes for accepted liquid mass. |
| matched_release_basis | all inventory rows | Mass of the same accepted bulk release cohort | kg | Use the same boundary, site, release specification, lot population and cutoff in numerator and denominator. Carry opening and closing work in progress explicitly. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Receipt of an identified customer-owned lot of already fully fermented apple cider into custody at the fixed distillery. |
| starting_condition_role | Customer-owned physical input supplied for fee-based conversion. |
| product_classification_scope | Narrow subset of CPC 3.0 88181 for a completed commercial service through first accepted bulk release. |
| recursive_input_rule | Keep in-job liquid moves and rework in the batch genealogy. Preserve burdens for traceable opening work in progress once. Bought-in or previously released spirit cannot replace the covered receipt. |
| upstream_dataset_requirement | Account for cider mass in the custody ledger. Connect energy, water, consumables and residual treatment to their observed supplies or destinations. In a wider product model, connect cider production and inbound freight separately once and disclose gaps. |
| disclosure | Declare site, study interval, original title and fee evidence, covered and excluded work, released specification and strength basis, mass and stock evidence, measured resource use, residual fates and missing links. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| boundary_title_fee | eligible jobs | Require contemporaneous evidence of fixed site, authorized commercial activity, a separately identifiable fee, and the customer's continuing title to the cider and output through first bulk acceptance. Check the executed agreement against work order, payment or invoice, custody and release records. Scope review is required when any evidence is unresolved. | unsd-cpc-3-0-explanatory-notes-2025, wharf-contract-distilling, french-customs-custody-dsa, cazottes-distillation-services |
| boundary_receipt_release | service activities | Include covered receipt, actual distillery conversion, internal movements, first bulk release, and attributable associated utilities, cleaning, rework and management of service residuals within the boundary. Document the first signed acceptance and availability to the customer. Exclude post-gate storage, maturation, packaging, outbound freight, sale and consumer use. | unsd-isic4-1101, cidrerie-mette-outsourced-conversion, yahara-bay-contract-production, ec-jrc-food-drink-milk-bref-2019 |
| boundary_waste_water | waste and releases | Distinguish internal recirculation, separate controlled treatment, sewer transfer, hauled waste and final environmental releases. Link each treatment and transport once where included. Use a technosphere transfer for wastewater sent to treatment. Record discharged constituents as elementary emissions only at the documented environmental outlet. Keep unrelated drains and water supplies outside the route or identify the attributable fraction and uncertainty. | ec-jrc-food-drink-milk-bref-2019 |
| boundary_upstream | linked product studies | Keep apple growing, cider making and freight before receipt in separate linked processes. Record cider and accepted spirit as physical custody flows independent of the service reference. Carry the cider and conversion burdens once each when linking to a product study. | unsd-cpc-3-0-explanatory-notes-2025, ghg-protocol-product-standard-2011 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| toll_apple_distillation | Contract apple cider distillation through first bulk acceptance | required | Verified title, fee and lot-specific fixed-site receipt and first bulk acceptance | One gate-to-gate service process with separately traceable resource, stock and physical custody records | completed_apple_distilling_service |

### Process: Contract apple cider distillation through first bulk acceptance (`toll_apple_distillation`)

These cards identify conditional exchanges to check against the actual ledger. Trace all material inputs, fuels, purchased heat, water supplies, cleaning materials, releases and residual destinations. Add each additional observed exchange as a separate, specific row with compatible property and unit. Classify values as measured, derived from documented records, estimated with a disclosed basis, demonstrably absent, or missing. No transferable yield, resource-use, emission, loss or recovery range is available for this route.

#### Inputs

##### Product flows

###### Fully fermented apple cider (`cider_in`)

Record the accepted customer's net liquid mass at receipt. Link the cider identity, completed fermentation declaration, title and receipt record to the same job.

- Selected flow: Fully fermented apple cider
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `cidrerie-mette-outsourced-conversion`

###### Grid electricity (`grid_electricity_in`)

Include grid-metered electricity attributable to the job, including associated transfers, cooling and cleaning where served. Reconcile direct and shared records to the site total.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

###### Pipeline natural gas (`pipeline_natural_gas_in`)

Include only where the records identify pipeline natural gas actually consumed for the covered work. Retain the supplier energy basis and the meter-to-job reconciliation.

- Selected flow: Pipeline natural gas
- Flow property / unit: Energy / MJ
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

###### Municipal potable water (`municipal_potable_water_in`)

Include externally supplied municipal potable water attributable to the covered work where used. Track internal recirculation separately from external withdrawals.

- Selected flow: Municipal potable water
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

#### Outputs

##### Product flows

###### Contract apple cider distillation service at first accepted bulk release (`completed_apple_distilling_service`)

Represent completion of the paid conversion using the net mass of the corresponding accepted bulk liquid as its measure. The separate custody record is a physical material account.

- Selected flow: Contract apple cider distillation service at first accepted bulk release
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed (`fixed_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`

###### First accepted bulk apple spirit (`accepted_apple_spirit_out`)

Record the customer-owned material at gate as a custody output. Link the same measured release event used for the service reference and map it once in any linked model.

- Selected flow: First accepted bulk apple spirit
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc-3-0-explanatory-notes-2025`, `french-customs-custody-dsa`

###### Returned off-specification bulk apple spirit (`returned_apple_spirit_out`)

Use only for a separately recorded non-waste return to the owner that never met this acceptance gate. Keep it outside the denominator.

- Selected flow: Returned off-specification bulk apple spirit
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `cazottes-distillation-services`, `ghg-protocol-product-standard-2011`

###### Accepted liquid apple stillage (`recovered_apple_stillage_out`)

Use only for a separate lot demonstrably received as a useful material meeting the receiver's specification. Retain its actual quantity, status, recipient and use.

- Selected flow: Accepted liquid apple stillage
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`, `ghg-protocol-product-standard-2011`

##### Waste flows

###### Discarded liquid apple stillage (`discarded_apple_stillage_out`)

Use for separately collected stillage sent to evidenced waste management. If it instead enters the measured wastewater stream, identify it in the ledger and count it only at the final technosphere transfer.

- Selected flow: Discarded liquid apple stillage
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

###### Discarded off-specification bulk apple spirit (`discarded_apple_spirit_out`)

Use for separately managed rejected spirit classified as waste at the observed site. If part of another measured outgoing waste stream, use the combined transfer only and retain the original fate record.

- Selected flow: Discarded off-specification bulk apple spirit
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

###### Apple distillery process wastewater to treatment (`process_wastewater_out`)

Record the actual wastewater transfer to separately represented treatment. Preserve the source streams, measured volume, treatment destination and contributing loads where available.

- Selected flow: Apple distillery process wastewater to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

##### Elementary flows

###### Ethanol to air (`ethanol_air`)

Include only released ethanol attributable to activity within the gate, based on evidenced constituent-specific mass and outlet. Aggregate volatile measurements and an unexplained balance difference do not establish ethanol mass.

- Selected flow: Ethanol to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`

###### Fossil carbon dioxide to air (`fossil_co2_air`)

Include evidenced on-site fossil combustion carbon dioxide within the boundary. Keep upstream utility emissions in the linked supply inventory and retain the combustion measurement or applicable reported factor and basis.

- Selected flow: Fossil carbon dioxide to air
- Flow property / unit: Mass / kg
- Amount rule: Attributable measured amount or amount derived from records for the matched cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ec-jrc-food-drink-milk-bref-2019`, `ghg-protocol-product-standard-2011`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| allocation_custody_service | service and custody records | The reference service and the customer's accepted liquid describe the same conversion. Retain both in the ledger without creating a second functional output for allocation. A service fee demonstrates a transaction and cannot serve as the value of the customer's spirit. | unsd-cpc-3-0-explanatory-notes-2025, ghg-protocol-product-standard-2011 |
| allocation_shared_resources | shared equipment and site services | Subdivide and assign measured resources to jobs first. For residual shared loads use a demonstrable physical driver matched to the load, such as attributable metered energy for common heat. Reconcile shares to the same source total and evidence window. Document limitations and sensitivity. Where a material share cannot be attributed, retain an unresolved share for review. | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |
| allocation_rework_and_waste | rejects, internal recovery and waste | Charge in-scope rework, rejected work, net losses and the associated treatment burden once to the related job or documented comparable cohort. Track internally recovered material only as stock or an internal transfer. Keep rejected, returned, unreleased and discarded mass outside accepted mass. Waste treatment is a burden. | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |
| allocation_coproduct | documented useful residual | Require a separate receiver acceptance record, specification, actual quantity and evidenced use before recognizing a useful co-product. Apply subdivision first and justify any remaining allocation using a relevant physical relationship. If none is defensible, document a justified alternative, its data and sensitivity before using it. Maintain the customer's liquid and any other useful output as distinguishable flows. An unresolved or waste fate supports no recovery credit. | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_job_title_gate | toll_apple_distillation | Eligibility and release events | Commercial and custody ledger | Job, provider, site, authorization evidence, cider origin and state, title terms, conversion fee, lot links, specification, signatures, timestamps | Reconcile executed contract and invoice or payment with receipt, signed release and customer acceptance records | Record IDs and timestamps | Each job, receipt and release | Accepted receipt through first bulk acceptance | Named fixed premises and linked custody parties | Match each released lot to eligible receipts by genealogy and de-duplicate release events | Title clauses, segregated fee evidence, job order, status records and signed gate acceptance |
| cp_bulk_mass | toll_apple_distillation | Reference liquid and custody quantities | Weighing, stock and release records | Receipt and release IDs, liquid mass or gross and tare, instrument and calibration, density and volume with temperatures if used, strength result and method, stock and movements | Read calibrated weighing records or verify matched volume and density conversion. Link original readings and retain strength report for same lot. | kg with original measurement and strength units | Every receipt, release and inventory cutoff | All covered lots, plus traceable opening and closing stock | Receipt and bulk release points within named premises | Sum net kg of unique first accepted bulk lots in the cohort only | Tare or validated conversion, calibration record, dated strength test and lot genealogy |
| cp_resources | toll_apple_distillation | Utilities and materials | Meter, supplier and stock records | Job, resource identity, time, meter values and units, supplier basis, quantity, physical driver for shared totals, observed emissions and evidentiary basis | Reconcile readings, supply and actual consumption records against work periods and site totals. Document each material or emission separately. | kWh, MJ, m3 or kg as recorded | Per job or bounded meter interval with recorded reconciliation | Work tied to matched releases, including relevant work in progress and rework | Covered areas and shared meters serving the named premises | Assign direct and shared use to matched jobs, sum by atomic exchange, divide by accepted kg | Source records, timestamps, calibration and shared resource reconciliation |
| cp_residual_fates | toll_apple_distillation | Rework, residuals and wastewater | Lot movement, effluent and destination records | Parent lot, net quantity, state, transfer ID, destination, treatment, receiver acceptance, environmental compartment and constituent measurement where available | Reconcile the batch and waste ledgers with stock records, transfer tickets, recipient evidence and actual outlet monitoring | kg or m3 with constituent data where available | Each movement and discharge or documented measurement interval | Cohort-specific stock and attributable fates including delayed treatment records | Named premises and identified treatment or recovery destination | Count final outgoing exchanges once. Carry internal transfers in genealogy and assign only their incremental service resources. | Recipient tickets, acceptance or treatment proof, destination and discharge measurements |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| net_release_mass | completed_apple_distilling_service | Sum the measured net liquid masses for unique lots with first signed acceptance at the documented gate. Verify density-volume derivation against the stated lot and temperature basis wherever used. | cp_job_title_gate; cp_bulk_mass | Positive accepted liquid mass in kg for the declared cohort | unsd-cpc-3-0-explanatory-notes-2025 |
| inventory_per_kg | All inventory rows | Divide each exchange's total attributable quantity in its reported unit by the same cohort's total accepted liquid kg. Assign rework burdens through genealogy once. Leave a zero-acceptance cohort unnormalized and document the period's retained work or losses. | cp_bulk_mass; cp_resources; cp_residual_fates | Each attributable input or output per 1 kg reference flow | ghg-protocol-product-standard-2011 |
| custody_reconciliation | Lot and residual accounts | Reconcile opening stock, receipts and documented additions against released, returned, discarded and recovered materials, measured emissions where relevant, and closing stock using comparable mass bases and evidenced losses. Cancel internal moves. Report the remaining difference and compare it with the declared measurement uncertainty. | cp_job_title_gate; cp_bulk_mass; cp_residual_fates | Matched lot ledger, mass reconciliation and unexplained difference with uncertainty | ec-jrc-food-drink-milk-bref-2019 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_title_gate | Every candidate lot | The eligibility record identifies customer title on both sides of the transaction, fixed premises, the fee and unique first accepted bulk release. Resolve discrepancies before including the lot. | Contract and invoice, lot and custody records, signed acceptance |
| dq_mass_strength | Release and normalization | Record net accepted liquid mass, uncertainty, method and actual alcoholic strength per lot. Disclose the representativeness of the cohort and any traced quantity or quality gap. | Calibrated readings or matched density and volume, lot-specific strength report and released specification |
| dq_exchange_coverage | Utilities, residuals and emissions | Distinguish observed zero, estimated and unavailable values. Reconcile shared meter totals and treatment assignments. Identify all exclusions, data sources, time periods and significance of unresolved data. | Meter and allocation records, site total, endpoint and treatment records, quality disclosure |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| validate_scope | service applicability | Require documented fixed-site eligibility, fee and customer title to feed and spirit. Compare job, incoming cider, conversion and first acceptance records. Hold an ambiguous lot out of the qualifying cohort. | unsd-cpc-3-0-explanatory-notes-2025, unsd-isic4-1101 |
| validate_cohort_and_units | reference and normalization | Check for positive net accepted kg with valid tare or compatible volume-density evidence. Verify alcoholic strength basis and specification. Require the same included lots and window for attributed inventory and denominator, with reconciled opening and closing stock. Reject duplicate releases and rejects in the denominator. Report unexplained differences beyond documented measurement uncertainty for review. | ghg-protocol-product-standard-2011 |
| validate_fates_and_links | inventory and integration | Require an evidenced exclusive fate for each residual, with shared quantities and treatment reconciled once. Confirm distinction between waste transfer and environmental outlet and between custody flows and reference service. Required missing evidence or unresolved identities remain disclosed and review-required. | ec-jrc-food-drink-milk-bref-2019, ghg-protocol-product-standard-2011 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset for the same gate-to-gate conversion service, subject to independent review of the site dataset |
| downstream_use | Link to compatible customer cider and onward apple spirit models with a documented transfer of custody and a single assignment of each burden. |
| allowed_use | Match the fixed-site route, fully fermented apple cider input, first accepted bulk gate, measured strength and net mass basis, and residual routes. |
| excluded_use | Own-account goods, whole-life beverage claims, comparisons with different alcohol strengths or gates without demonstrated equivalence, industrial alcohol, maturation, retail and packaging. |
| required_metadata | Site and time coverage, lot and title evidence, first acceptance and scope, net kg and strength method, upstream and downstream links, allocation, and treatment destinations. |
| required_quality_disclosure | Source and uncertainty by exchange, missing UUIDs or quantity evidence, representativeness, exclusions, residual fates and unallocated shares. |
| update_trigger | Changes to the ownership or fee arrangement, feedstock, release gate or strength specification, metering, energy supply or treatment and recovery routes. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-0-explanatory-notes-2025 | official_guidance | [UNSD, CPC 3.0 Explanatory Notes, pp. 473 and 475](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Classification, fee, and title of outsourced conversion. |
| unsd-isic4-1101 | official_guidance | [UNSD, ISIC Rev. 4, class 1101](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/1101) | Beverage distillation activity and excluded adjacent activities. |
| wharf-contract-distilling | extension_guidance | [Wharf Distillery, Contract Distilling](https://wharfdistillery.co.uk/pages/contract-distilling) | Commercial cider-spirit service offer including customer-supplied base and bundled pricing, with other services offered separately or in combination. |
| yahara-bay-contract-production | extension_guidance | [Yahara Bay Distillers, Contract Production](https://yaharabay.com/pages/contract-distilling) | Identified apple brandy collaboration that also includes maturation. |
| cidrerie-mette-outsourced-conversion | extension_guidance | [Cidrerie Mette, Fabrication du Calvados](https://cidre-calvados.fr/calvados/) | First-party historical outsourced cider conversion by a mobile provider, distinct from later maturation. |
| french-customs-custody-dsa | official_guidance | [French customs, Distiller ou livrer des alcools sous couvert de DSA](https://www.douane.gouv.fr/demarche/distiller-ou-livrer-des-alcools-sous-couvert-de-document-simplifie-daccompagnement-dsa) | Illustrates records for distilling on behalf of another party and custody transfer. |
| cazottes-distillation-services | extension_guidance | [Domaine Cazottes, Bouilleurs de cru](https://www.distillerie-domaine-cazottes.com/page-100083-Bouilleur-de-Cru.html) | Identifies separate service and input-acquisition routes for commercial work. |
| ec-jrc-food-drink-milk-bref-2019 | official_guidance | [EC Joint Research Centre, Food, Drink and Milk BREF, §§2.1.5, 2.3.5 and 16.4](https://bureau-industrial-transformation.jrc.ec.europa.eu/sites/default/files/2020-01/JRC118627_FDM_Bref_2019_published.pdf) | Environmental inventory screen for energy, water, residues and emissions. Distillery illustrations have a different feedstock or scale. Use actual site observations in this PCR. |
| ghg-protocol-product-standard-2011 | standard | [WRI and WBCSD, Product Life Cycle Accounting and Reporting Standard, chapters 8 and 9](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Foreground evidence quality, subdivision and allocation hierarchy as methodological support. |
