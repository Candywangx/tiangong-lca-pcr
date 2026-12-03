---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Fee-based manufacture of customer-owned conventional immediate-release tablets

## 1. Scope and Applicability

Use this PCR for retrospective environmental accounting of an actual paid commercial manufacture order for one declared kind of established, lawful, non-controlled, non-biological, nonsterile, conventional immediate-release finished solid oral tablet. One customer retains title to the principal physical input and the resulting tablets through the first accepted factory release. The manufacturer's consideration is an identifiable manufacturing service fee. Match the order, retained title, first release and measured site records for the same finished lot or reconciled group of lots of that one kind at one site.

Finished-goods sales, development work, biological, sterile, controlled and other dosage-form work, and standalone filling, packing, relabeling, testing or storage of already manufactured goods are outside this method. Customer specifications, physical custody, shipping terms and the presence of a finished-goods invoice alone do not demonstrate retained title, manufacture for a fee or the release gate.

The signed historical exhibit establishes customer title to the principal input and service pricing, and states how the parties handled release documentation and shipping risk. The linked customer filing establishes that the supplier actually manufactured the finished immediate-release kind and distinguishes a separate extended-release finishing arrangement. The provider's later accounting response separately describes a commercial service model in which customers own finished output and completion occurs at factory release. These publications do not establish finished-goods title and an accepted release for a particular order under the historical exhibit. The disclosed purchase/title arrangement in the separate Cadista exhibit also illustrates why a fee or customer-supplied material cannot settle output title. Apply the order-level evidence requirements below to every dataset.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.pharmaceutical-product-manufacturing-services |
| classification_refs | Narrower subset of CPC 3.0 Pharmaceutical product manufacturing services. The UNSD Division 88 note requires another unit’s physical inputs, output outside the provider’s ownership and remuneration for the service. ISIC Rev. 4 class 2100 separately excludes pharmaceutical packaging services from manufacturing. |
| covered_products | Completed fee manufacture of one declared kind of conventional immediate-release finished solid oral tablet with continuing customer title through the documented first factory release. |
| excluded_products | Provider-owned goods sold to the customer, standalone filling or packing of finished goods, separate testing or storage, development and unaccepted lots, and biological, sterile, controlled or other dosage-form work. |
| representative_product | Fee manufacture of a historical released lot of one declared kind of ordinary non-controlled, non-biological, nonsterile conventional immediate-release finished solid oral tablet. |
| production_route | Retrospective accounting for the complete site service as one block. |
| market_state | Finished customer-owned tablets at first accepted factory release before dispatch. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed fee manufacturing service for one declared tablet kind on customer-owned principal physical input. |
| How much | Service corresponding to 1 kg of accepted net finished tablet mass. |
| How well | A traceable first factory release for finished output under the same order, confirmed by the party authorized to accept the lot under that order. |
| How long or cycle | One completed order's released lot or reconciled same-kind lots at a single site, from physical receipt through the first accepted factory release. |
| reference_flow_link | `accepted_service_out` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Fee manufacturing service for accepted conventional immediate-release tablets |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Declared finished tablet kind and scope declaration; single site and period; same-order and lot linkage; continuing principal-input and finished-output title; distinct fee record; authorized first factory release and positive accepted net mass; attributable site utility and residual records; scope and unresolved identity disclosures. |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `reference_mass` | reference product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Normalize to 1 kg of accepted net finished tablets at first factory release. Use positive reconciled net mass from traceable weighing records for the same released cohort. Deduct recorded tare where relevant. Exclude packaging, retained stock, rejects and pending quantities from accepted mass. |

A count, nominal unit weight, order quantity, gross package mass or invoice value cannot replace recorded accepted net mass. The linked reference row represents the fee service. The corresponding physical tablet transfer is a separate accountability entry and contributes no second quantity of delivered service.

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One order's principal physical input is received at the declared site into traceable customer-owned custody before the recorded historical service. |
| starting_condition_role | Named physical custody input with documented customer title, separate from the paid service output. |
| product_classification_scope | One established conventional non-controlled, non-biological, nonsterile immediate-release finished solid oral tablet kind under the qualifying ownership and fee arrangement. |
| recursive_input_rule | Keep the incoming stock and returned stock distinct from the service reference. Link any separately documented upstream burdens once when composing a wider study. |
| upstream_dataset_requirement | Site service data do not supply the prior history of customer materials. For wider modelling obtain compatible upstream datasets with separate provenance and reconcile the linkage without double counting. |
| disclosure | Report the receipt and release events, ownership and fee evidence, physical ledgers, attributable site utility coverage, residual fate and any data gaps without disclosing manufacturing details. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `boundary_qualifying_order` | `factory_service` | Admit an order only when continuing customer title to the principal input and resulting output, an identifiable fee for actual completed manufacture and the declared finished tablet kind are evidenced together. Hold an order with disputed or unverified title, ambiguous consideration, absent site provenance or work which consists solely of services on already finished goods. | `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `unsd-isic4-pharmaceutical-manufacture`, `sec-patheon-manufacture-exhibit-2005`, `sec-cornerstone-quarterly-2009`, `sec-patheon-service-accounting-2011`, `sec-cadista-title-exhibit-2011` |
| `boundary_first_release` | `factory_service` | Open the site boundary at documented receipt into customer-owned custody. Close it at the first authorized site release accepted under the same order for the finished lot. Preserve the distinct release event identifier and date even if billing, carrier loading or delivery is later. Hold unmatched orders or lots. | `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011` |
| `boundary_site_ledger` | `factory_service` | Include directly attributable historical site resource records and physical custody or waste entries associated with the cohort. Keep upstream material production and subsequent storage, transport and downstream activities outside this site block. Link attributable residual treatment separately to its verified destination with a single counting boundary. | `ghg-protocol-product-standard` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `factory_service` | Historical factory service | required | Completed eligible order with matched same-site evidence through first accepted factory release. | Single site accounting block | `accepted_service_out` |

### Process: Historical factory service (`factory_service`)

Report each additional evidenced utility or waste stream separately under its exact identity where material to the study. Unresolved physical identities and amounts are gaps in the disclosed inventory, with the available aggregate mass and environmental records retained separately. The reference can be quantified once its net mass is evidenced even when a wider inventory remains incomplete. Account for actual site emissions only when their identity, compartment, quantity and cohort attribution are independently documented. Scan the meter and disposition coverage before recording any supported absence.

#### Inputs

##### Product flows

###### Principal input received into custody (`principal_solid_in`)

Enter this single incoming stock item as customer property received into the declared site boundary.

- Selected flow: Customer-owned principal solid input for the declared tablet kind
- Flow property / unit: Mass / kg
- Amount rule: Use the recorded attributable net receipt of the single principal stock item for the cohort.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

###### Metered grid electricity (`grid_electricity_in`)

Use the electricity supply serving the declared meter perimeter.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use the attributable metered grid electricity from the matched site period when supplied.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

###### Metered mains water (`mains_water_in`)

Use the individually metered mains supply serving the declared site perimeter.

- Selected flow: Mains water
- Flow property / unit: Volume / m3
- Amount rule: Use the attributable metered mains supply volume from the matched site period when supplied.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

#### Outputs

##### Product flows

###### Completed fee manufacture (`accepted_service_out`)

Count completed service against accepted physical net mass for the same order at its first accepted factory release.

- Selected flow: Fee manufacturing service for accepted conventional immediate-release tablets
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

###### Accepted customer-owned tablets (`accepted_tablet_transfer_out`)

Record physical accountability at the release gate for the lot already counted in the service reference.

- Selected flow: Accepted finished conventional immediate-release tablet
- Flow property / unit: Mass / kg
- Amount rule: Record the reconciled accepted net mass of the same finished tablets as physical accountability, with no second service credit.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

###### Unused principal stock returned (`principal_solid_return_out`)

Track unused returned stock independently from the finished output and its fee.

- Selected flow: Unused customer-owned principal solid input returned
- Flow property / unit: Mass / kg
- Amount rule: Record separately any measured amount of that same stock returned unused to the customer, with custody disposition evidence.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

##### Waste flows

###### Discarded intact tablets (`intact_tablet_waste_out`)

Distinguish intact lot rejects actually discarded from material still in custody.

- Selected flow: Discarded intact conventional immediate-release tablet
- Flow property / unit: Mass / kg
- Amount rule: Use the recorded net amount of segregated intact tablets with evidenced discard and destination. Pending or retained tablets remain in the custody ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

###### Wastewater sent to treatment (`wastewater_to_treatment_out`)

Record the evidenced wastewater handoff separately from water purchased and any treatment inventory.

- Selected flow: Wastewater transferred to treatment
- Flow property / unit: Volume / m3
- Amount rule: Use the attributable volume evidenced by a site discharge meter or treatment handoff record for this stream, with verified destination.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-protocol-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_attribution` | `factory_service` | Assign dedicated records directly. For a shared meter use the evidenced physical share for the same meter boundary and period only when the numerator and full denominator are comparable, traceable and reconcile with the total. Record the share, its coverage and the unassigned remainder. Hold material shared burdens that lack a supported link to the cohort. A fee, production target or nominal output is insufficient as an allocation proxy. | `ghg-protocol-product-standard` |
| `allocation_retained_title` | `factory_service` | Keep the paid service, owner-held inputs, accepted physical transfer, unused stock returns and discarded quantities separate in the ledger. Preserve upstream owner-material burdens when expanding the study, with a single linkage. Physical handback and waste transfer confer no second service output or assumed substitution credit. | `unsd-cpc3-division-88`, `ghg-protocol-product-standard` |
| `allocation_unaccepted_lots` | `factory_service` | Count eligible finished mass once at its first accepted release. Retain measured burdens attributable to the completed order's documented repeated or unaccepted work in its numerator, with rejected, pending and returned quantities outside accepted mass. Disclose unmatched work separately, and never move its burdens into a successful cohort merely to close a gap. | `ghg-protocol-product-standard` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_order_release` | `factory_service` | Eligibility and reference denominator | Order, custody, fee, release and weighing extracts | Order and lot identifiers, site, eligible-kind declaration, input and output title evidence, distinct fee reference, receipt date, release authority and event, net mass and tare record | Reconcile controlled extracts for the same order and finished lot, and retain traceable net weighing and first accepted release records. | kg | Each release | Receipt to first accepted factory release | Single declared site | Sum unique eligible net released mass for the matched cohort. | Signed ownership evidence, reconciled fee entry, authorized release record and weighing records |
| `cp_custody` | `factory_service` | Physical mass accountability | Custody ledger and weigh records | Order and lot link, opening and closing stock, aggregate recorded arrivals and movements, accepted mass, return and discard amounts, unresolved differences | Match traceable stock and destination records with the accepted output ledger, preserving each distinct disposition and compatible weighing scope. | kg | Each stock movement and closing reconciliation | Receipt to first accepted factory release | Same site and custody boundary | Reconcile movements across the cohort, and retain unexplained differences separately. | Stock records, tare checks, release references and disposition acknowledgments |
| `cp_site_utility` | `factory_service` | Metered site inputs | Electricity and water meter records kept by distinct utility | Meter ID, utility, unit, period, readings, site coverage, attributed quantities and documented share if relevant | Reconcile the readings to the matched cohort and meter scope. Preserve source units and any reconciliation of shared within-period readings. | kWh for electricity; m3 for mains water | Each matched reading period | Site activity of the matched cohort through first release | Same site and declared meter perimeter | Sum separately by utility and divide attributable quantity by accepted net mass. | Meter readings, calibration or verification evidence and shared-total reconciliation |
| `cp_residual` | `factory_service` | Residual transfer and treatment linkage | Waste weigh record, discharge record and receipt | Lot or attributable period, single stream, measured quantity and unit, disposition, destination, linked quantity and date | Match transfers to documented weighing or discharge records and confirm the receiving site and evidence of disposition. | kg for discarded intact tablets; m3 for wastewater | Each accounted transfer | Cohort-origin waste through documented disposition | Declared factory and receiving destination | Sum each physical stream separately and match treatment evidence once. | Measured transfer record and receiving or treatment acknowledgment |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `normalize_cohort` | all inventory rows | Divide the nonnegative attributable quantity in the recorded exchange unit by the same cohort's positive accepted net tablet mass in kg. For the reference service numerator use that same accepted net mass. | `cp_order_release`, `cp_custody`, `cp_site_utility`, `cp_residual` | Exchange per 1 kg reference flow | `ghg-protocol-product-standard` |
| `reconcile_custody` | `factory_service` | Reconcile opening and incoming physical mass with accepted output, remaining stock and distinct documented returns, discards and other measured dispositions on compatible net boundaries. Distinguish movement IDs from disposition IDs and report each residual discrepancy with the measurement uncertainty. | `cp_order_release`, `cp_custody`, `cp_residual` | Traceable mass reconciliation and unresolved difference | `ghg-protocol-product-standard` |
| `reconcile_shared_meter` | `grid_electricity_in`, `mains_water_in` | Multiply the total metered quantity by the evidenced physical share when direct attribution is unavailable and the matched measurement supports that share. Compare all assigned shares and the unassigned remainder against the same meter total. | `cp_site_utility` | Attributable quantity and documented remainder by utility | `ghg-protocol-product-standard` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `quality_order_match` | `factory_service` | Require one linked order and eligible-kind declaration with continuous customer title, a separately identifiable fee, accepted first factory release and positive net mass. | `cp_order_release` |
| `quality_utility_match` | `factory_service` | Record meter coverage, attribution basis and any uncovered utility or period. Missing material evidence remains unresolved. | `cp_site_utility` |
| `quality_disposition_match` | `factory_service` | Reconcile all separately accounted physical dispositions, and retain measured uncertainty, receiving evidence and gaps. A waste transfer is insufficient to claim a specific treatment outcome. | `cp_custody`, `cp_residual` |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validation_exact_order` | `factory_service` | Fail applicability if the declared product kind or actual paid manufacture falls outside scope. Hold as incomplete when continuing title, distinct manufacturing fee, authorized first accepted factory release or matching site/lot linkage is missing or contradictory. Shipping and invoice dates alone cannot substitute for release. | `unsd-cpc3-pharmaceutical-service`, `unsd-cpc3-division-88`, `sec-patheon-manufacture-exhibit-2005`, `sec-patheon-service-accounting-2011` |
| `validation_positive_mass` | `accepted_service_out` | Fail normalization if the linked service row does not use 1 kg against positive first-release net mass for the cohort. Check tare, rejected, returned and pending entries, and reject duplicate lot or service counting. | `ghg-protocol-product-standard` |
| `validation_reconciled_inventory` | `factory_service` | Require original units, common site and reporting period where applicable, nonnegative exchange amounts, a reconciled physical ledger within documented measurement uncertainty and traceable utility attribution. Report unresolved identities, unsupported treatment destinations, material undocumented differences and missing inputs as incomplete. An unexplained discrepancy, an uncovered meter or an unverified destination cannot be set to zero. | `ghg-protocol-product-standard` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Site-specific gate-to-gate inventory for one qualifying historical paid service. |
| downstream_use | Component of a wider environmental model that separately accounts for customer inputs and other out-of-boundary stages. |
| allowed_use | Environmental accounting for the matched site, period, declared finished kind and evidence-qualified order. |
| excluded_use | Product manufacturing instructions, product-use guidance, a standalone finished-product footprint, or transfer to other product kinds, sites, periods or transaction models without independent representativeness evidence. |
| required_metadata | Opaque order and lot keys, site and period, kind and scope declaration, retained-title evidence, fee reference, first accepted release, net mass, utility attribution and disposition evidence. |
| required_quality_disclosure | Describe the completeness of mass, site utility and treatment coverage, measurement uncertainty, and gaps in identity, evidence and attribution. Historical disclosures supply no transferable numeric range. |
| update_trigger | Change in ownership model, billing basis, covered site or finished kind, release boundary, meter perimeter, disposition or environmental record coverage. Reassess before reuse. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `unsd-cpc3-pharmaceutical-service` | official_guidance | [UNSD CPC 3.0 pharmaceutical product manufacturing services](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88430) | Official leaf scope and link to the controlling division note. |
| `unsd-cpc3-division-88` | official_guidance | [UNSD CPC 3.0 Division 88](https://unstats.un.org/unsd/classifications/Econ/Structure/Detail/EN/2100/88) | Owner inputs, output outside provider title and service fee as the classification basis. |
| `unsd-isic4-pharmaceutical-manufacture` | official_guidance | [UNSD ISIC Rev. 4 class 2100](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2100) | Industry context distinguishing manufacture from standalone packaging. |
| `sec-patheon-manufacture-exhibit-2005` | dataset | [Critical Therapeutics–Patheon signed manufacturing services exhibit (2005), §§3.1–3.2, 4.1 and 5.4–5.6, and Schedule G article 3 and Schedule A](https://www.sec.gov/Archives/edgar/data/1145404/000095013505004696/b55537ctexv10w3.txt) | Historical principal-input title, service fees, release documentation and separate shipping risk. |
| `sec-cornerstone-quarterly-2009` | dataset | [Cornerstone Therapeutics Form 10-Q (2009), p. 16](https://www.sec.gov/Archives/edgar/data/1145404/000095013509003667/b75218cte10vq.htm) | Actual commercial manufacture of the finished immediate-release tablet kind, distinct from the separate finishing arrangement. |
| `sec-patheon-service-accounting-2011` | dataset | [Patheon response to SEC staff (2011), pp. 9–10](https://www.sec.gov/Archives/edgar/data/1400431/000119312511096601/filename7.htm) | Provider-wide fee accounting, customer title to output and factory completion model. |
| `sec-cadista-title-exhibit-2011` | dataset | [Cadista–Jubilant signed toll manufacturing exhibit (2011), §§2.1, 3.2, 5.1 and 6.1(g)](https://www.sec.gov/Archives/edgar/data/1521762/000114420411040250/v228012_ex10-29.htm) | Separate transaction showing that customer materials and fee terms alone do not establish continuing finished-goods title. |
| `ghg-protocol-product-standard` | standard | [GHG Protocol Product Life Cycle Accounting and Reporting Standard, chapters 7–9](https://ghgprotocol.org/sites/default/files/ghgp/standards/Product-Life-Cycle-Accounting-Reporting-Standard_041613.pdf) | Primary-data traceability, boundary documentation and direct attribution before physical allocation. |
