---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.agrochemical-product-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Toll manufacture of conventional nonbiological lawn herbicide

## 1. Scope and Applicability

This PCR covers retrospective factory environmental accounting for paid physical conversion of customer-owned inputs into one complete, conventional nonbiological finished lawn herbicide already lawfully marketed for ordinary civilian sale in the declared market. Require the order holder to own the principal inputs, work in progress and finished article throughout. Establish the separate conversion charge and the matched custody and acceptance records for the modeled order. The reference gate is the first documented, authorized acceptance of the complete finished article at the factory. [unsd-cpc3-2025; scotts-formulation-agreement]

The historical Formulation Agreement in Scotts' public filing establishes an actual paid service to produce a commercial lawn and garden article for the order holder's account. Sections 2.1, 9.1.6, 9.3.1 and 10.1 support the contracted conversion, separate compensation and customer title to inputs and finished article, subject to the agreement's exceptions. Exclude separately sold articles and orders with a title exception. Grotech's provider account distinguishes customer-owned toll work from manufacturer-sourced contract supply. ECHA describes the general toll arrangement. Each study requires its own evidence of lawful market status at the time, continuous ownership, separate payment and first acceptance. [scotts-formulation-agreement; grotech-agrochemical-toll; echa-toll-manufacturer]

CPC 3.0 subclass 88424 and the Division 88 note support the service classification. ISIC Rev. 4 class 2021 corroborates the manufacturing activity and distinguishes it from fertilizer manufacture. Own-account supply of the herbicide is goods production under CPC 34663. Packing-only work, fertilizer manufacture and agricultural application are outside this PCR. The PCR also excludes biological products, separately commissioned product development, primary chemical manufacture and downstream activities. [unsd-cpc3-2025; unsd-isic4-agrochemical]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.agrochemical-product-manufacturing-services |
| classification_refs | CPC 3.0 88424, narrower coverage of Agrochemical product manufacturing services. See the canonical mapping for acceptance. |
| covered_products | Completed fee-based conversion of customer-owned physical inputs into one declared conventional nonbiological lawn herbicide already lawfully marketed for ordinary civilian sale. |
| excluded_products | Own-account supply, packing-only work, fertilizer manufacture, agricultural application, biological products, separate product development, primary chemical manufacture and post-gate activities. |
| representative_product | One declared already marketed conventional nonbiological lawn herbicide as the complete customer-owned finished article at first factory acceptance. |
| production_route | Retrospective accounting of one separately paid physical conversion service, bounded by recorded factory receipt and first authorized acceptance. |
| market_state | Complete customer-owned finished article at the factory gate, measured as net mass in its actual wet acceptance state with packaging and containers excluded. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver the contracted physical conversion of customer-owned inputs into the declared complete finished lawn herbicide. |
| How much | Service for 1 kg of net wet finished article at its first authorized factory acceptance. |
| How well | The same order and distinct accepted portion meet the documented customer acceptance decision for the already marketed article. Retain the acceptance decision, authorizing role and date. |
| How long or cycle | From recorded receipt for the order to first authorized factory acceptance of the corresponding finished portion. Link later environmental disposition records to their originating cohort. |
| reference_flow_link | lawn_herbicide_toll_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Toll manufacturing service for accepted conventional nonbiological lawn herbicide |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | order and separate conversion charge; continuous customer title; declared market and historical lawful market status; site and reporting period; accepted article designation in controlled records; first acceptance date and authorizing role; unique accepted portion keys and calibrated net wet mass; opening and closing custody stock and accepted-storage account; utility attribution and environmental destinations |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| accepted_net_mass | lawn_herbicide_toll_service; accepted_article_return | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Sum the measured net wet masses of unique first-accepted portions to obtain Q. Use a calibrated net reading or matched measured gross and actual tare for the same portion. Exclude packaging and containers, held and refused portions and repeat authorizations. |
| meter_basis | grid_electricity_lv; tap_water | Exchange's native property | MJ or m3, respectively | Retain original meter units and boundary. Where electricity is recorded in kWh, convert once using 1 kWh = 3.6 MJ. Use metered m3 for tap water. Keep separately recorded utility quantities and mass ledger balances on compatible bases. |
| cohort_basis | all inventory rows | Declared exchange property | row unit | Match each quantity to the same eligible site, article and release cohort, including attributed cross-period records. Divide each cohort total by positive Q once. Invoice units, incoming mass and dry-equivalent mass use different bases. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned physical inputs enter recorded factory custody for a separately charged, legally eligible order for the declared finished article. |
| starting_condition_role | foreground_boundary |
| product_classification_scope | Narrower CPC 3.0 agrochemical manufacturing service on customer-owned inputs, limited to one complete conventional nonbiological lawn herbicide. |
| recursive_input_rule | Retain internal or cross-period movement in the custody ledger, carry previously assigned burdens once and record newly incurred burdens where they occur. Separately supplied products keep their own upstream records. |
| upstream_dataset_requirement | Account for custody quantities separately from the converter's service. The customer product system links upstream inputs and the conversion service once each and links downstream treatment only where treatment is outside the service boundary. |
| disclosure | Retain order and charge, title and custody records, historical market evidence, acceptance and mass basis, the service and after-gate stock accounts, allocation evidence, measured environmental destinations and documented gaps. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_order_and_title | lawn_herbicide_toll_order | Include only same-order physical conversion with separate compensation, continual customer title and historical lawful market evidence for the complete declared article. Retain matched intake and custody records and proof of first acceptance. Exclude merchant sales and title exceptions. | unsd-cpc3-2025; scotts-formulation-agreement; grotech-agrochemical-toll; echa-toll-manufacturer |
| b_gate_and_packaging | lawn_herbicide_toll_order; accepted_article_return | End conversion accounting at the first authorized factory acceptance of the complete article by measured net wet mass. If the accepted portion stays onsite, document its transfer to the separate after-gate custody account with the same portion key and mass on both sides. Keep physical movement separately evidenced. Keep packaging tare and separately incurred packaging burdens distinct. Separate packing-only contracts and post-gate activities. Withhold a conversion-only result where bundled burdens cannot be resolved. | unsd-cpc3-2025; scotts-formulation-agreement; eu-env-footprint-2021 |
| b_environmental_fate | lawn_herbicide_toll_order | Include attributable utilities and onsite environmental management for the cohort. Link later records to the event that incurred the burden. Distinguish internal retention, customer returns, offsite waste or wastewater transfers and documented releases to the environment. Retain each observed destination, its reported basis and uncertainty. A ledger difference remains unresolved until supported by destination evidence. | eu-env-footprint-2021 |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| lawn_herbicide_toll_order | Toll conversion and factory acceptance | required | Same-order, customer-owned physical conversion with distinct fee, historical lawful market evidence, positive measured first accepted net wet mass and attributable environmental records. | foreground | lawn_herbicide_toll_service |

### Process: Toll conversion and factory acceptance (`lawn_herbicide_toll_order`)

Record the factory as one foreground process. Keep incoming customer custody, unused returns, packaging tare and opening and closing stock as separately reconciled whole-lot accounting records. The public PCR provides whole-article and utility exchange identities where applicable. Retain unresolved native exchange identities and separately recorded environmental fates in controlled reviewer-accessible records. When an official site record identifies a direct release, preserve the reported receiving compartment and uncertainty separately from transfers to a waste receiver or sewer. Use documented absence, missing quantity and unknown fate as distinct states. Public sources supply commercial scope and accounting methods. No transferable site quantities or ranges are established. [scotts-formulation-agreement; eu-env-footprint-2021]

#### Inputs

##### Product flows

###### Low-voltage grid electricity (`grid_electricity_lv`)

Use this exchange only when site and provider records verify alternating current delivered by the grid at 220 V or 380 V to the final user, with medium-to-low voltage transformer losses and terminal distribution losses included in the supply boundary. Reconcile attributable readings with the supply meter. For another tier or unverified losses, retain the actual observations and leave the binding unresolved until a compatible identity is verified.

Use this UUID only for documented 220 V or 380 V end-use grid AC below 1 kV when the supply includes transmission, distribution and transformer losses. Count those losses once. Select a compatible local flow for any other supply.

- Selected flow: Electricity, alternating current, low voltage `61076dd1-4ccb-5298-89df-6a5d318f1eeb`
- Flow property / unit: Net calorific value `93a60a56-a3c8-11da-a746-0800200c9a66` / MJ
- Amount rule: Attributable metered electricity for the cohort divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_electricity`
- Sources: eu-env-footprint-2021

###### Tap water (`tap_water`)

Use this exchange only for metered municipal piped supply treated to drinking-water standards when the actual provider, location and delivery boundary are compatible with the dataset used. Model the metered m3 with the native additional Volume property in slot 1. The native reference property in slot 0 is Mass. Keep external meter readings separate from internal recirculation and wastewater. For other supply or unverified compatibility, retain the actual observations and leave the binding unresolved until a compatible identity is verified.

- Selected flow: Tap water `d1e0e36c-07f0-4a75-bdcb-efb5d9e2ac36`
- Flow property / unit: Volume / m3
- Amount rule: Attributable metered tap water for the cohort divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `cp_tap_water`
- Sources: eu-env-footprint-2021

#### Outputs

##### Product flows

###### Toll manufacturing service for accepted conventional nonbiological lawn herbicide (`lawn_herbicide_toll_service`)

Book the separately charged conversion service as the sole quantitative reference in kg of accepted output equivalent. Exclude this service entry from the physical mass ledger.

- Selected flow: Toll manufacturing service for accepted conventional nonbiological lawn herbicide
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; scotts-formulation-agreement

###### Accepted conventional nonbiological lawn herbicide (`accepted_article_return`)

Record the whole accepted article as customer-owned stock leaving the conversion boundary. Match its first authorization, portion key and measured net wet mass to the physical custody handover or the corresponding entry in a separate after-gate account for accepted stock that stays at the factory. Record any physical movement from its own custody evidence. Exclude the transferred mass from service closing stock and keep the paired service reference outside mass reconciliation.

- Selected flow: Accepted conventional nonbiological lawn herbicide
- Flow property / unit: Mass / kg
- Amount rule: Measured accepted net wet mass Q divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: unsd-cpc3-2025; scotts-formulation-agreement

##### Waste flows

###### Rejected finished lawn herbicide consigned to treatment (`rejected_article_to_treatment`)

Use for a rejected whole finished-article lot documented as transferred to an authorized waste receiver. Record net waste mass and observed fate. Book retained stock or a customer custody return in the custody ledger until its actual destination is known.

- Selected flow: Rejected finished lawn herbicide consigned to treatment
- Flow property / unit: Mass / kg
- Amount rule: Attributable documented net waste mass for the cohort divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-env-footprint-2021

###### Wastewater transferred to external treatment (`offsite_wastewater`)

Use for a single separately documented wastewater outlet to an external treatment receiver. Preserve the measured transfer volume, destination and receipt. A direct release to the environment has a separate record.

- Selected flow: Wastewater transferred to external treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable documented external wastewater transfer for the cohort divided by Q
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Method formula (`method_formula`)
- Sources: eu-env-footprint-2021

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_shared_site_loads | Site utilities and environmental management | Assign directly observed loads to their responsible order. For a shared load, subdivide by recorded meter or custody boundary first. Allocate the remaining common burden by a substantiated causal measure, reconcile all shares including idle or ineligible users to the recorded total and disclose uncertainty. Withhold a comparable result when a significant common burden lacks attribution evidence. | eu-env-footprint-2021 |
| a_stock_and_rework | Held portions, rework and unsuccessful orders | Retain stock and its burdens with the originating or receiving order as documented. Internal movements cancel in the external balance. Count each incurred burden once and each first accepted portion once. Keep unsuccessful order burdens with their documented cause. A cohort with zero accepted mass has no per-kg result. | eu-env-footprint-2021 |
| a_service_and_article | Conversion service, physical article and residuals | Assign order-attributable conversion burdens to the service. Keep the accepted article and other returns as physical custody transfers, with no second allocation to the same output or credit for transferring existing customer stock. Document separate beneficial outputs if present and resolve their boundary before comparing datasets. Enter waste treatment by actual destination and count its burden once. | unsd-cpc3-2025; scotts-formulation-agreement; eu-env-footprint-2021 |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_order_custody | lawn_herbicide_toll_order | Eligibility and stock custody | Executed terms, charge records, market evidence and custody ledger | Order key, distinct charge, title clauses, declared market and lawful status record, site, receipt and return references, dated service stock, after-gate accepted stock, recorded transfers into accepted stock and separately documented whole-lot movements | Match order and lawful status evidence to the same article and period. Trace continuous title using contractual records and lot custody totals. Match each accepted stock transfer by unique portion, net wet mass and date against the first acceptance and the receiving account. | order, kg | Each matched order and dated stock close | Receipt through acceptance, with linked cross-period stock | Named factory and custody perimeter | Reconcile title and dated stock by order, lot and account. Exclude portions booked to after-gate accepted custody from service closing stock. Normalize attributable physical exchanges per 1 kg reference flow after confirming Q. | Executed agreement, invoice or settlement record, official market evidence and matched ledger |
| cp_first_acceptance | lawn_herbicide_toll_order | First accepted net mass | Authorized acceptance and weighing records | Order, unique portion key, event date, accepted status, authorization, measured net mass or paired measured gross and actual tare, scale record | Match authenticated acceptance and weight records for the same portion and configuration. Exclude superseded status entries, repeat authorizations and portions that remain held or rejected. | kg | Each accepted portion | First acceptances in the matched cohort, linked back to receipt | Factory acceptance gate | Sum unique first-accepted net wet mass as Q and report per 1 kg reference flow. | Signed acceptance, linked scale readings and calibration |
| cp_electricity | lawn_herbicide_toll_order | Grid electricity | Utility meter and attribution ledger | Meter and tariff boundary, provider and site, delivered voltage, transformer and terminal distribution loss boundary, interval, readings, original units, order links and attribution records | Verify the matching end-use supply and included losses against provider and site records. Reconcile actual metered supply to the attributable order records and preserve the boundary, exclusions and original units. Sum attributable electricity, reconcile all shares to the observed supply total and convert kWh to MJ once when required. | kWh or MJ | Each recorded interval and reconciliation | Intervals supporting the matched order cohort and traceable later attributable loads | Declared end-use electrical supply boundary | per 1 kg reference flow | Provider and site supply records, meter readings, allocation reconciliation and unit records |
| cp_tap_water | lawn_herbicide_toll_order | Tap water | Utility meter and attribution ledger | Provider, location, treated municipal piped supply evidence, delivery boundary, meter, interval, volume, order links and attribution records | Verify compatibility with the actual provider, location and supply boundary. Reconcile actual metered external intake to attributable records and preserve source and boundary. Sum attributable metered intake and reconcile all shares to the external meter. | m3 | Each recorded interval and reconciliation | Intervals supporting the matched order cohort and traceable later attributable loads | Declared municipal piped delivery boundary | per 1 kg reference flow | Provider and delivery records, meter readings and attribution reconciliation |
| cp_environmental_fate | lawn_herbicide_toll_order | Residual fate and reporting coverage | Stock disposition, transfer, treatment and official environmental records | Linked order or cohort, record date, disposition category, reported amount and basis, receiving entity or environmental compartment, receipt or official report and uncertainty | Match each recorded fate to the originating cohort and measured or officially reported amount. Verify the receiving record, separate external treatment from direct release and preserve gaps. | kg or m3 as recorded | Each attributable event and closing reconciliation | Cohort period with later destinations linked back to their origin | Factory environmental perimeter and first recorded receiving destination | Sum compatible quantities by distinct fate and normalize attributable amounts per 1 kg reference flow. Preserve missing amounts and unknown fates separately. | Linked records, measured amount, receiver documentation and uncertainty assessment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_first_acceptance | lawn_herbicide_toll_service; accepted_article_return | Q is the sum of measured net wet masses in kg of eligible, unique first-accepted portions. Confirm continuous title and a separate charge for that cohort and require positive Q before normalization. | cp_order_custody; cp_first_acceptance | Accepted net wet mass Q | unsd-cpc3-2025; scotts-formulation-agreement |
| calc_custody_reconcile | Physical custody ledger and environmental destinations | Using compatible mass and state, reconcile service opening stock and external arrivals against accepted transfers, other documented outgoing mass and service closing stock. Match each accepted transfer to a physical custody handover or a separate after-gate accepted-stock entry. Match the portion key and net wet mass and exclude that amount from service closing stock. In the whole-site physical ledger, record internal account transfers separately from actual movements and retain any accepted stock still onsite. Avoid duplicating waste transfers or reported direct releases. Resolve timing and uncertainty before assigning a discrepancy to a fate. | cp_order_custody; cp_first_acceptance; cp_environmental_fate | Reconciled physical stock totals and explicit unresolved difference | eu-env-footprint-2021 |
| calc_attribution_normalize | all inventory rows | Divide each attributable cohort exchange quantity by the same positive Q. Retain each numerator's measured property and unit. The accepted whole article is Q divided by Q and the paired service is 1 kg. Only the article is entered in the physical balance. | cp_order_custody; cp_first_acceptance; cp_electricity; cp_tap_water; cp_environmental_fate | Each exchange per 1 kg reference flow | unsd-cpc3-2025; eu-env-footprint-2021 |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_eligible_order | Order, lawful status and title | Demonstrate actual paid conversion, historical lawful market status and continuous customer title for the same modeled order and complete finished article. | Executed terms, fee settlement, market status record and matched custody ledger |
| dq_first_mass | Acceptance and denominator | Verify first authorization and unique accepted portions, corresponding calibrated net wet mass and actual tare or direct net record. Match the release cohort to its inbound custody, accepted transfer and attributed records. | Acceptance record, scale data, calibration and reconciliation |
| dq_environmental_coverage | Meter, stock and environmental records | Report actual meter, stock and destination coverage. Reconcile shared quantities, preserve measured uncertainty and treat unexplained losses, missing quantities and unknown fates as open findings. | Meter ledger, stock and destination reconciliation, evidence of actual fate and uncertainty record |
| dq_native_identity | Reference, custody and environmental exchanges | Verify a distinct service product-flow identity with compatible native mass property and unit before claiming a usable native dataset. Verify each applicable physical or environmental exchange's native identity and keep unresolved exchanges and site evidence explicit. | Native records and access-controlled site support |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_order_eligibility | Order, fee and title | Require matched proof of distinct paid conversion, continual customer ownership and a complete lawfully marketed nonbiological finished article in the historical order. Reject merchant sale, title exceptions, packing-only records and ineligible article classes or services. | unsd-cpc3-2025; unsd-isic4-agrochemical; scotts-formulation-agreement; grotech-agrochemical-toll |
| v_measured_reference | lawn_herbicide_toll_service; accepted_article_return | Require exactly one reference service of 1 kg, based on first authorized unique portions with observed net wet mass. Flag gross or packaged weights, duplicate acceptances, absent authorization and incomplete cohort matching. Withhold normalization for a nonpositive denominator. | scotts-formulation-agreement; eu-env-footprint-2021 |
| v_boundary_reconcile | Custody, utilities, waste and direct release | Verify reconciliation of opening and closing stock, documented interperiod burdens and attributable shared loads. Check that each accepted portion entering the after-gate account has paired ledger entries and is absent from service closing stock. Require separate custody evidence for any physical movement. Keep external treatment, direct release and unresolved difference distinct. Prevent double counting of the service, physical custody and offsite treatment. | unsd-cpc3-2025; eu-env-footprint-2021 |
| v_native_and_coverage | Exchange identities and published profile | Verify the documented electricity delivery voltage and loss boundary and the municipal tap water provider, location and delivery boundary before applying the two native utility bindings. Flag incompatible or missing native bindings, missing transfer or release evidence and incomplete observation coverage. Report the coverage separately from verified absence. Withhold a usable native foreground dataset claim until identities, amounts and required documentation are verified. | eu-env-footprint-2021 |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Gate-to-gate retrospective foreground service inventory per 1 kg of accepted net wet finished lawn herbicide. |
| downstream_use | Use as a `secondary_dataset` after site and native identity verification. Link the service once to the matching customer's product model, alongside separately recorded physical custody, upstream inputs and observed external treatment. |
| allowed_use | Historical environmental accounting for the documented same article, legal market, ownership and fee model, site, gate and cohort. |
| excluded_use | Site operation, own-account goods supply, packing-only, other article or market states, agricultural services and substitution of this foreground result for a generic or unverified site. |
| required_metadata | Order and charge, title, historical lawful market status, site, period, unique first acceptance, measured mass basis, custody reconciliation, attributable utility records, residual destinations and native exchange bindings. |
| required_quality_disclosure | Measurement and shared attribution uncertainty, observed and unknown fates, coverage gaps, unresolved native identities and confidentiality limitations. Public route evidence supplies no site amounts or transferable ranges. |
| update_trigger | Change to title or fee terms, historical eligibility evidence, reference gate or weighing basis, cohort attribution, utility scope, environmental destinations or native bindings. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-2025 | official_guidance | [UN Statistics Division, CPC 3.0 Explanatory Notes, 30 June 2025, pp. 473 and 478](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Subclass 88424 and Division 88 service fee, customer input and output ownership boundary. |
| unsd-isic4-agrochemical | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2021](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2021) | Corroborating agrochemical manufacturing activity and distinction from fertilizer manufacture. |
| scotts-formulation-agreement | literature | [Scotts investor filing, signed historical Formulation Agreement, §§2.1, 9.1.6, 9.3.1 and 10.1](https://investor.scotts.com/static-files/6eaa9976-9f21-488a-a72c-2a5a31a4d332#page=194) | Actual commercial lawn and garden conversion arrangement, fee, customer title and exceptions. |
| grotech-agrochemical-toll | literature | [Grotech Production, Contract vs Toll Manufacturing for Agrochemicals](https://www.grotechproduction.co.uk/general-chemicals/contract-vs-toll-manufacturing-for-agrochemicals/) | Provider distinction between customer-owned tolling and manufacturer-sourced contract supply. |
| echa-toll-manufacturer | official_guidance | [European Chemicals Agency, Toll manufacturer under the REACH Regulation](https://echa.europa.eu/documents/10162/17226/factsheet_toll_manufacturer_en.pdf) | General context for customer ownership and the distinct toll manufacturing relationship. |
| eu-env-footprint-2021 | method_factor | [European Commission Recommendation (EU) 2021/2279, Annex I, sections 4.5–4.6](https://eur-lex.europa.eu/eli/reco/2021/2279/2021-12-30/eng) | Multifunctionality, physical attribution, inventory evidence and data quality principles. |
