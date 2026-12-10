---
pcr_id: pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.seed-processing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Contract Dry Cleaning and Grading of Certified Common Wheat Seed

## 1. Scope and Applicability

This PCR covers a fee-based or contract service at an independent conditioning site. The customer retains ownership of untreated common wheat (*Triticum aestivum* L., excluding spelt) seed accepted at intake with evidence of certification or eligibility for the declared certification class. The site dry-cleans and grades the segregated lot by mechanical separation, reconciles the lot and returns untreated seed for propagation. Each lot counted as delivered service must meet the contract acceptance requirements and have official certification valid for the conditioned lot at handback. Document either final certification issued for that lot or confirmation under the applicable scheme that its existing certification remains valid after conditioning.

CPC 3.0 distinguishes seed processing to improve propagation quality from preparing harvested crops for primary markets. This PCR covers the stated cleaning and grading route within seed processing services. It excludes customer seed production, seed bought or sold by the conditioner, food or feed grain preparation, routes that only require contract acceptance of the returned seed, other species, blending across lots, wet cleaning, active drying, chemical treatment or coating, and separately sold warehousing or transport. Included incidental holding is limited to what the conditioning and acceptance cycle requires at the site.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.support-and-operation-services-to-agriculture-hunting-forestry-fishing-45efb9f7.seed-processing-services |
| classification_refs | CPC 3.0 86112, Seed processing services, narrower |
| covered_products | Contract dry mechanical cleaning and grading service for traceable, customer-owned common wheat propagation-seed lots certified at handback |
| excluded_products | Production or sale of seed as goods, food or feed crop preparation, active drying, wet cleaning, seed treatment or coating, lot blending and independently sold services |
| representative_product | Delivered on-site conditioning service for accepted untreated certified common wheat seed returned to its owner |
| production_route | Check and segregate incoming lot → mechanically clean and grade → sample, assess, confirm certification and release → hand back accepted lot |
| market_state | Accepted propagation-seed conditioning service at the site handback gate, with recorded lot, valid certification and contract acceptance evidence |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver dry mechanical cleaning and grading of customer-owned common wheat seed and hand back accepted untreated certified propagation seed |
| How much | Service for 1 kg net accepted seed at handback, as weighed at the handback gate at its recorded moisture content |
| How well | Contract acceptance and official certification valid for the returned lot under the applicable scheme, with lot traceability, varietal identity and purity evidence, and representative physical purity and germination test results |
| How long or cycle | One intake-to-handback conditioning cycle, with actual starting and completion times and any incidental holding recorded |
| reference_flow_link | `conditioning_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Contract dry cleaning and grading service for certified common wheat seed |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | conditioning site and country or region; study period; species and variety; original and final lot identifiers; customer ownership and propagation end use; incoming certification or eligibility and governing scheme, class and version; official certification valid for the returned lot and contract acceptance at handback; varietal identity and purity evidence; physical purity and germination results, methods and dates; untreated status; handback point and bulk or packaged state; net accepted handback mass and wet-basis moisture; conditioning route; custody and reject disposition |

Declare these qualifiers in dataset metadata, process notes, the reference flow comment, the product description or an equivalent data package field. The kilogram quantifies service delivered for physical seed mass at the gate. Its reference object is the conditioning service. Count only certified seed both accepted and handed back in the reported service, using gross minus tare and excluding returned rejects, retained samples and unreleased stock.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass | kg | Use the net mass of certified accepted seed actually handed back at measured wet-basis moisture. Use the same accepted net handback mass denominator for all attributable exchanges. |
| `moisture_basis` | custody material streams | Mass | kg | Record net mass and moisture fraction w on a wet basis for each material stream and stock used in the dry-solids balance. Calculate dry solids as measured wet mass multiplied by (1 - w). Use moisture-corrected mass for reconciliation and disclosed comparison only. |
| `quality_basis` | representative lot tests | Physical purity; germination; varietal identity and purity | % mass; % seeds tested; scheme record | Record physical purity as a mass percentage and germination by the applicable test count basis. Record separate scheme evidence of varietal identity and purity. Declare methods, dates, thresholds and governing scheme. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Customer-owned untreated common wheat lot physically received at the conditioner with traceable certification or eligibility for the declared class and accepted into segregated intake |
| starting_condition_role | foreground_start |
| product_classification_scope | Dry mechanical cleaning and grading service for segregated propagation-seed lots certified at handback, including inseparable intake, testing, certification checks, acceptance and handback operations |
| recursive_input_rule | Link a subcontracted stage only with a matching lot, scope and verified inventory, and reconcile overlapping stages once. Customer seed stays a physical custody record. Link its upstream seed production separately only when modelling the wider seed-product chain. |
| upstream_dataset_requirement | Use region- and supply-appropriate datasets for actual electricity, fuels, consumed packaging, outsourced acceptance tests, and actual waste transport and treatment within the declared service study boundary. Document material facility or equipment stages and evidence gaps. |
| disclosure | Declare site and period, contract-included work, lot traceability, certification scheme and evidence at handback, receipt and handback gates, incidental holding, upstream inclusions, exclusions and any shared utilities or equipment. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_custody` | service boundary | Include intake inspection and weighing, lot segregation and line cleanout, mechanical cleaning and grading, attributable on-site handling, representative post-conditioning sampling and acceptance testing, final certification checks, and handback weighing and loading. Include incidental holding and return packaging only when part of the service. Exclude seed growing and outbound distribution past handback. | unsd-cpc3-jun2025; oecd-seed-schemes; cfia-seed-sampling |
| `boundary_linkage` | wider seed-product system | Retain incoming and returned seed in the custody ledger without assigning seed growing or a second saleable seed reference to the service dataset. When a wider model links the service to seed production, reconcile physical yield and ownership and link only the conditioning increments absent from its existing seed-production inventory. | unsd-cpc3-jun2025 |
| `boundary_actual_exchanges` | actual site activity | Record actual product, waste and elementary exchanges by identity and destination or compartment. Document the materiality and treatment of plant, equipment and maintenance. A missing card does not authorize omitting an actual relevant exchange. |  |

## 6. Process Inventory Structure

Use one process with stage records keyed by lot and run. Assign receipts, cleaning/size or density separation, line cleanout, yield grading, test and release, and handback to that process. Extra passes and rework consume resources without generating additional service output. Include each actual product or treatment exchange separately. Use one record for each physically different reject destination and actual waste treatment. Use separate particulate fractions or emissions only on a documented, non-overlapping basis. The cards state method and evidence requirements. Exchange quantities come from site ledgers, after identity and units are confirmed for the dataset.

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| dry_conditioning | Contract dry cleaning and grading through accepted lot handback | required | Traceable common wheat lots, valid final certification and contract acceptance at handback | foreground_production | per 1 kg reference flow |

### Process: Contract dry cleaning and grading through accepted lot handback (`dry_conditioning`)

#### Inputs

##### Product flows

###### Grid electricity, alternating current (`site_electricity`)

Use metered load for intake and lot handling, line cleanout, screens, aspiration, grading, dust collection and attributable holding and handback. Reconcile shared meters to the same process scope.

- Selected flow: Grid electricity, alternating current
- Flow property / unit: Energy / kWh
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Diesel fuel (`handling_diesel`)

Include only where on-site handling uses diesel. Use traceable issue, refuelling or equipment records and add separate cards for relevant direct combustion emissions.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Woven polypropylene seed sack (`return_bag`)

Include newly consumed sacks only when this material is used for contract-included return packaging. Measure total tare or count identical weighed sacks; record reusable containers separately when used.

- Selected flow: Woven polypropylene seed sack
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Contract seed physical purity test service (`purity_test`)

Include purchased physical purity tests for represented lots where test scope can be identified. Trace reports and vendor activity to the lot; reconcile any bundled dataset before assigning a burden.

- Selected flow: Contract seed physical purity test service
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cfia-seed-sampling`

###### Contract seed germination test service (`germination_test`)

Include purchased germination tests for represented lots where test scope can be identified. Include applicable repeated tests in activity while retaining each test’s link to its accepted or failed lot.

- Selected flow: Contract seed germination test service
- Flow property / unit: Number of items / item
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `cfia-seed-sampling`

#### Outputs

##### Product flows

###### Contract dry cleaning and grading service for certified common wheat seed (`conditioning_service`)

Use net certified and accepted seed handed back to the customer to quantify delivered service. Report the normalized quantitative reference as one unit of service per 1 kg reference flow, based on accepted handback mass.

- Selected flow: Contract dry cleaning and grading service for certified common wheat seed
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: `fixed_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`
- Sources: `unsd-cpc3-jun2025`

###### Common wheat seed screenings returned to the owner (`returned_screenings`)

Record actual segregated screening mass returned to the owner where this is a material exchange. Identify the custody transfer and fate without claiming an accepted seed output or default avoided burden.

- Selected flow: Common wheat seed screenings returned to the owner
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

##### Waste flows

###### Discarded common wheat seed screenings (`waste_screenings`)

Weigh screening material sent to documented disposal where it is a separate stream. Exclude returned material and avoid counting the same waste again in other residue cards.

- Selected flow: Discarded common wheat seed screenings
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Discarded wheat chaff from seed cleaning (`waste_chaff`)

Weigh separately collected wheat chaff sent to waste treatment. Use the actual combined material identity where streams are collected together and quantify that mixture once.

- Selected flow: Discarded wheat chaff from seed cleaning
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

###### Wheat seed cleaning dust sent to treatment (`captured_dust`)

Use weighed dust from the collection equipment sent as a distinct waste. Link the actual receiving treatment and keep captured mass separate from any direct airborne release.

- Selected flow: Wheat seed cleaning dust sent to treatment
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

##### Elementary flows

###### Particulate matter, PM10, to air (`pm10_air`)

Include where direct particulate release is measured or estimated by a defensible site method for the applicable air compartment. Retain size cut, capture controls, emission points and uncertainty. Use a non-overlapping basis with any other particle-size exchange.

- Selected flow: Particulate matter, PM10, to air
- Flow property / unit: Mass / kg
- Amount rule: Actual attributable exchange amount divided by accepted net handback mass.
- Value mode: `calculated_value`
- Specificity: `site_specific`
- Normalization basis: per 1 kg reference flow
- Basis kind: `reference_flow`
- Evidence kind: `source_rule`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocate_service` | shared and failed activity | Assign measured activity directly to the lot or run where possible. Split shared loads using a documented physical driver such as metered run demand and operating time, with site-total reconciliation. Assign normal setup, idle support, rejects, reruns and failed-lot activity to the represented service stratum, retaining the failed activity for review and excluding failed mass from the denominator. Where a stratum has no accepted handback, report unnormalized activity separately. |  |
| `screening_disposition` | removed material | Distinguish material returned under customer ownership from waste sent to evidenced treatment. Do not award a default credit for screenings or classify screening mass as accepted seed. Where the provider earns a separately documented co-product revenue, subdivide where practicable and justify and disclose the study allocation or substitution method, with separate inspection of sensitivity and evidence of a receiving use. |  |
| `prevent_overlap` | integrated study | Allocate service resources once. Keep customer seed cost and upstream cultivation outside service allocation and reconcile vendor testing, disposal and returned/recovered streams with the upstream and downstream datasets that actually include them. |  |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_custody | dry_conditioning | Lot custody and handback | Scale and stock ledger | Input and output lot identifiers; intake and handback times; gross and tare; stream fates; opening and closing stock; moisture measurements; sample mass; rework records | Use calibrated scales and traceable stream moisture readings or laboratory results; distinguish internal transfers from site crossings | kg; wet mass fraction | Each weighing or lot event; stock at period boundaries | Full reporting window and traceable carryover | Intake, line and bins through handback | Reconcile by original and final lot, then sum comparable lot results without counting reruns | Scale verification, signed custody/handback record, moisture method and stock ledger |
| cp_acceptance | dry_conditioning | Lot release evidence | Scheme and laboratory records | Species; variety; incoming certification or eligibility; final lot number; class and scheme version; varietal identity and purity evidence; sample chain; purity and germination methods, dates, results and cutoffs; valid final certification record and release signoff | Match representative post-conditioning sample and recognized test results to returned lot; confirm certification validity at handback and recheck any retest, recertification and relabelling requirements after rework | % mass; % seeds tested; certification and release status | Each lot release and relevant rework | Complete qualified release records for reported handbacks | Conditioner and contracted testing laboratory as applicable | Include mass in accepted total only after evidence of valid certification and documented contract acceptance | Official certification evidence applicable to the final lot, contract acceptance, sampling record, laboratory report and traceable rework history |

### Site Evidence Ledgers

Use the custody and release records above to establish output. Retain these source ledgers with the same site, reporting period and represented lot strata to quantify actual exchanges when site data are available.

| Ledger | Record and evidence | Reconciliation |
| --- | --- | --- |
| Operation and utilities | Stage, lot/run identifier, line cleanout, equipment mode, elapsed time, calibrated metering or attributable fuel records, energy unit, supply geography, and meter or invoice coverage | Reconcile site total to measured lot/run amounts and documented shared-load assignment; retain records for failed batches |
| Packaging and contracted tests | Packaging material and actual tare or purchase/use balance, laboratory order/report and actual sample transport if included | Reconcile usage and test scope by returned lot and identify any upstream dataset overlap |
| Removed material and direct releases | Weighed or traceably measured screenings, chaff and captured dust, treatment or handback documents, and site release measurements or applicable approved estimation methods | Record mass, moisture, status and fate separately; separate captured solids from direct air releases and disclose the measurement coverage and uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `accepted_mass` | reference flow | M_acc = sum of net accepted handback mass after subtracting tare from each accepted handback weighing. Include only lots with valid official certification that are accepted and handed back in the represented stratum. | cp_custody and cp_acceptance, joined by lot | kg accepted seed at recorded handback moisture |  |
| `normalize_service` | each inventory numerator | q_ref = q / M_acc. Use the attributable activity numerator q and positive accepted handback mass M_acc of the same site, period and stratum. Keep the numerator's physical unit. | Site ledgers; accepted_mass | exchange amount per 1 kg reference flow |  |
| `reconcile_material` | custody streams | Residual = opening stock + receipts - closing stock - accepted handbacks - nonaccepted handbacks - removed streams - samples consumed or transferred - separately quantified other physical losses. Count mutually exclusive terms and remove internal rework/transfers. Reconcile measured wet masses and repeat on dry-solids basis when moisture differs. Use actual stream moisture, including stock, and explain the remaining residual without closing it with an invented loss. | cp_custody; removed-material ledger; lot and period boundaries | wet and dry-solids balances with residual and stated tolerance rationale |  |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| dq_identity | lot traceability | Maintain original-to-output lot identifiers, split history, segregation and cleanout. Link any new lot label and samples to its original lot and preserve evidence of varietal identity and purity under the declared scheme. | Intake and line log, original certificate or eligibility evidence, current certification evidence, revised label when applicable, release records |
| dq_acceptance | comparable release | Use lots with valid certification and contract acceptance for propagation. Compare services only when species, certification class and criteria, untreated state, acceptance criteria, moisture basis, contract stages and gate are aligned or differences are transparently reconciled. Single-jurisdiction cutoffs are specific to that scheme. | Applicable scheme and dated tests, threshold and gate crosswalk, comparison rationale |
| dq_balance | activity and mass | Retain the data interval, metering and site coverage, stock carryover, residuals, chosen tolerance with its measurement-uncertainty rationale and data gaps. Resolve unexplained material discrepancy before claiming representativeness. | Site activity totals, stream mass records, dry-solids checks and signed site reconciliation |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_applicability` | contract and custody | Verify customer ownership, propagation end use, in-scope species, untreated state, dry mechanical route and actual gate. Flag stages split across sites or duplicated in a wider product model. | unsd-cpc3-jun2025 |
| `validate_quality` | reference lot | Link original and final lot tags, incoming certification or eligibility, certification and contract acceptance valid at handback, varietal evidence, physical purity and germination records to the returned lot. Flag missing or invalid final certification, failed or undocumented contract release, incompatible scheme thresholds, undisclosed mixing and missing applicable retesting or relabelling. | oecd-seed-schemes; cfia-seed-sampling |
| `validate_mass` | denominator and custody | Require positive accepted net handback mass on the stated wet basis. Verify identical denominator coverage for inventory, compare stock and reject fates with physical ledgers, and flag unexplained material-balance residuals or a credit without evidenced receiving use. |  |
| `validate_inventory` | service exchanges | Check that each relevant exchange has an applicable identity, unit, amount and evidence, with no duplication of direct releases, captured dust, disposal or subcontracted stages. Flag missing site evidence for review and confirm all identities before database-linked use. |  |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Site representative unit-process service data with a compatible certification and acceptance gate and distinct upstream and downstream custody links |
| allowed_use | Model documented contract dry cleaning and grading of customer-owned common wheat propagation seed per net kg of certified, accepted seed at handback, including eligible return operations |
| excluded_use | Standalone wheat-seed production, commodity food or feed cleaning, agricultural cultivation, seed sale, coating or drying services, unconditional proxies for other seed species or regulatory schemes |
| required_metadata | Site, geography, reporting period and gate; lot, certification valid at handback and accepted grade or quality evidence; reference basis; return state; route; inventory coverage, upstream links and provider split |
| required_quality_disclosure | Moisture basis and mass reconciliation, failed or reworked activity, test and material evidence, omitted or estimated exchanges, allocation driver and custody waste fate |
| update_trigger | Change of species, certification class, acceptance or test criteria, contract boundary, technology, utilities, product receiving state or reject disposition, or change in underlying data representativeness |

## 11. Data Sources

| Source id | Type | Reference | Used for |
| --- | --- | --- | --- |
| unsd-cpc3-jun2025 | official_guidance | [UNSD, Central Product Classification Version 3.0 Explanatory Notes, 30 June 2025, p. 462](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Distinguishes propagation-seed processing from preparation for primary markets and identifies cleaning and grading within the broader service. |
| oecd-seed-schemes | standard | [OECD Seed Schemes Rules and Regulations, Common Rules 7–11 and Cereal Seed Scheme](https://www.oecd.org/content/dam/oecd/en/topics/policy-sub-issues/seeds/rules-and-regulation-eng.pdf) | Supports variety and lot identity, certification status, linked identification and controls on processing, sampling, grading and release in the scheme. |
| cfia-seed-sampling | official_guidance | [Canadian Food Inspection Agency, Sampling and testing requirements for seed imported into or sold in Canada](https://inspection.canada.ca/en/plant-health/seeds/seed-testing-and-grading/sampling-and-testing) | A jurisdiction-specific example of seed lot grading based on purity and germination and evidence from recognized sampling and testing. |
