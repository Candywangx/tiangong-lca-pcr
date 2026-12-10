---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-disposal-services
language: en-US
status: candidate
content_maturity: authored_methodology
sync_with: pcr.zh-CN.md
---

# Permanent disposal service for bound-asbestos construction waste

## 1. Scope and Applicability

Use this PCR to account retrospectively for separately commissioned, paid final disposal of one documented eligible grade of hazardous construction waste containing bound asbestos, already characterized and in closed condition at handoff. The disposal operator assumes documented custody, and the service is delivered at the first documented permanent placement of that same accepted waste portion in an authorized hazardous-waste landfill unit. Record the party retaining or acquiring legal title under the actual contract and distinguish title from physical custody. The service is the product output. The client's existing waste enters as a waste exchange.

The frozen CPC 3.0 Explanatory Notes, page 515, cover hazardous waste disposal at facilities meeting applicable legal standards, including approved containment sites and landfills. This PCR narrows that class to one grade and one permanent-placement route. Exclude upstream hazardous waste treatment (94321), stand-alone preparation, storage or transfer (94311), independent collection and haulage, removal or building remediation (94430), non-hazardous waste disposal (94331 or 94332, as applicable), and other grades or disposal routes. An order, charge, weigh ticket or temporary custody without verified placement establishes no completed output. Record only evidenced activity and environmental exchanges. (`unsd-cpc3-notes-2025`)

Lancashire County Council approved an asbestos-waste acceptance and disposal award on 9 March 2026. Its 23 March contract details identify SUEZ as the single framework supplier and describe procurement of acceptance, weighing and disposal. Whitemoss is a separate regulatory example. The Environment Agency's 2016 variation EPR/DP3639LM/V005 and successor consolidated permit EPR/DP3034YR/V004 list asbestos-containing construction material (17 06 05*) for hazardous landfill disposal in Table S2.1. The agency's public register records EPR/DP3034YR as effective. These records establish separate procurement and regulatory facts. Require actual cohort-level proof of the contracted grade and paid service, eligible disposal unit on the placement date, custody and completed placement. (`lancashire-disposal-decision-2026`, `lancashire-disposal-contract-2026`, `ea-whitemoss-variation-2016`, `ea-whitemoss-consolidation-2019`, `ea-whitemoss-register`, `ea-landfill-waste-acceptance`)

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.hazardous-waste-disposal-services |
| classification_refs | CPC 3.0 94322, narrower scope |
| covered_products | Paid permanent disposal of one previously characterized, already closed grade of hazardous bound-asbestos construction waste in an authorized hazardous-waste landfill unit |
| excluded_products | Removal, building remediation, independent collection and haulage, stand-alone storage and transfer, waste transformation, non-hazardous disposal, other waste grades, and acceptance without proved placement |
| representative_product | Completed permanent disposal service for a reconciled eligible portion of hazardous bound-asbestos construction waste |
| production_route | Accepted custody at the disposal site through first documented permanent placement, with attributable observed environmental activity |
| market_state | Contracted paid service delivered for the matched accepted and permanently placed portion |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed permanent disposal service for one eligible grade of hazardous bound-asbestos construction waste at the declared authorized unit |
| How much | 1 kg of accepted waste by as-received net mass, from the portion with verified first permanent placement |
| How well | Same-portion linkage among characterization, paid order, authorized custody, metrology, and signed permanent placement record |
| How long or cycle | Accepted disposal-site custody through first permanent placement, with the placement reporting window and separate observed closure and aftercare periods disclosed |
| reference_flow_link | `permanent_disposal_service` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Permanent disposal service for bound-asbestos construction waste |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | Contracted service scope and payment evidence; operator, site, jurisdiction and disposal unit; authorization reference and effective dates; previously characterized grade and closed incoming condition; custody and legal title terms; reporting window and observed horizon; signed placement linkage; paired net mass and tare basis; closure and aftercare coverage; residual destination and release coverage |

Place the qualifiers in dataset metadata, process notes, the reference-flow description or equivalent foreground evidence. The kilogram quantifies completed service against the whole eligible waste grade on its received moisture basis, independent of asbestos content.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_net_mass` | Reference service and eligible waste portions | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use calibrated paired weights for the same load and equipment configuration or equivalent traceable net records. Deduct vehicle and reusable transport tare and separately evidenced disposable containment mass exactly once. Retain received moisture. Use the documented measured portion for partial acceptance or placement. Preserve source units and convert recorded metric tonnes using 1 t = 1,000 kg. |
| `mass_alignment` | Accepted custody, placement and other fates | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Match acceptance and placement by durable portion identity and retain the accepted mass basis across custody states. Preserve evidence of any prior tare deductions. Where a split, metrology gap or ambiguous tare cannot be resolved by evidence, withhold the affected portion from the service denominator and disclose its unresolved quantity. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | One previously characterized hazardous bound-asbestos construction waste grade arrives already closed with an identifiable disposal order and custody record. |
| starting_condition_role | Include the operator's documented on-site custody for final disposal and attributable on-site acceptance, weighing and placement activity. First permanent placement establishes the service output. Separately commissioned upstream work is outside the boundary. |
| product_classification_scope | Paid final disposal in an authorized hazardous-waste landfill unit for the accepted and permanently placed portion of one eligible waste grade. |
| recursive_input_rule | Preserve the original portion identifier and linked split or correction records across holds, revised entries and internal moves. A repeated event creates no second service. Independent off-site transfer and disposal are separate datasets. |
| upstream_dataset_requirement | Link compatible supply and attributable assets using evidenced quantities. Identify the existing waste origin and state the upstream attribution convention. Link attributable residual transport and receiving treatment once if inside the study boundary. |
| disclosure | State site, unit, grade, authorization dates, custody and title, linked events and periods, quantity basis and exclusions, and observation coverage for controls, fates, closure, aftercare and releases. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `eligible_service_gate` | Completed service | Require the paid disposal order, accepted custody, pre-existing grade and closed condition records, and effective authorization for the actual grade, site and unit. The signed or authenticated first permanent placement establishes the service gate. Site control records describe observations for the model. | `unsd-cpc3-notes-2025`, `lancashire-disposal-contract-2026`, `ea-whitemoss-consolidation-2019`, `ea-landfill-waste-acceptance` |
| `exception_fates` | Held, refused and diverted portions | Track pre-custody refusals separately. Reconcile accepted portions through placed, held, returned and transferred states on the same net mass basis. Record repeat activity once to its event. Assign evidenced repeated work for a later placed portion to that portion and disclose unrelated or unresolved work separately. | `ea-landfill-waste-acceptance`, `eu-pef-2021` |
| `observed_horizon` | Placement, closure and aftercare | Include measured attributable foreground activity across the dated placement cohort. Inventory closure and aftercare by separate observed periods and include their verified attributable exchanges. Disclose incomplete observation, attribution and future burdens outside measured totals. | `ea-landfill-aftercare`, `eu-pef-2021` |
| `residual_and_release` | Retention, residual transfers and releases | Separate recorded retention of placed waste, actual residual transfers to named receivers, internal movements and direct releases. Count linked residual transport or treatment burdens once. Require measured release identity, receiving compartment, time and attributable quantity for an elementary exchange. Authorization, monitoring observations, non-detects and missing records provide no default factor or zero. | `ea-whitemoss-consolidation-2019`, `ea-landfill-aftercare` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `permanent_disposal` | Authorized permanent disposal and observed follow-up | required | One verified unit and one eligible grade with matched paid custody, net mass and permanent placement evidence | foreground | `permanent_disposal_service` |

### Process: Authorized permanent disposal and observed follow-up (`permanent_disposal`)

#### Inputs

##### Product flows

###### Purchased grid electricity (`disposal_grid_electricity`)

Record attributable metered consumption by active, closure and aftercare period. Reconcile submeters to the facility ledger.

- Selected flow: Grid electricity
- Flow property / unit: Energy / kWh
- Amount rule: Attributable metered kWh divided by completed service kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-aftercare`, `eu-pef-2021`

###### Diesel used at the disposal site (`disposal_diesel`)

Use actual issue and reconciliation records for the declared diesel grade. Keep independent haulage fuel outside on-site totals.

- Selected flow: Diesel fuel
- Flow property / unit: Volume / L
- Amount rule: Attributable litres of consumed diesel divided by completed service kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-aftercare`, `eu-pef-2021`

##### Waste flows

###### Eligible waste in accepted custody (`accepted_bound_asbestos_waste`)

Record eligible waste entering operator custody in the reconciled boundary. Keep accepted material subsequently held or relinquished traceable by portion. Record separate disposable containment mass and its actual fate outside the net waste mass.

- Selected flow: Hazardous bound-asbestos construction waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable net eligible kg entering the reconciled custody balance divided by completed service kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-waste-acceptance`, `ea-whitemoss-consolidation-2019`

#### Outputs

##### Product flows

###### Completed permanent disposal (`permanent_disposal_service`)

Report the sole service output from accepted portions linked to signed first permanent placement. Keep retained waste in the internal fate ledger.

- Selected flow: Permanent disposal service for bound-asbestos construction waste
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`, `lancashire-disposal-contract-2026`, `ea-landfill-waste-acceptance`

##### Waste flows

###### Eligible waste transferred out before placement (`transferred_bound_asbestos_waste`)

Where an accepted portion leaves custody before placement, report the verified outbound mass and receiving party. Preserve the link to the original portion and exclude it from completed mass.

- Selected flow: Hazardous bound-asbestos construction waste
- Flow property / unit: Mass / kg
- Amount rule: Attributable net kg transferred to the actual receiver divided by completed service kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-landfill-waste-acceptance`

###### Untreated leachate transferred to a receiver (`transferred_untreated_leachate`)

Report a transfer of untreated landfill leachate only where site and receiving records confirm the observed transfer and attribution. Separate this exchange from internal collection, on-site treatment and direct releases.

- Selected flow: Untreated hazardous-landfill leachate
- Flow property / unit: Volume / m3
- Amount rule: Attributable receiver-confirmed m3 divided by completed service kg
- Value mode: Calculated value (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 kg reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `ea-whitemoss-consolidation-2019`, `ea-landfill-aftercare`

Add actual attributable exchanges individually by identity, direction, unit and documented fate, including measured closure and aftercare inputs. Preserve observation periods, evidence quality and inventory coverage for measured releases. These sources supply no transferable activity or release ranges for this grade and cohort. Distinguish observed absence, non-detection and missing evidence.

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `subdivide_first` | Foreground activity and shared burdens | Assign quantities directly using portion, work order, unit and period evidence. Subdivide metered or independently logged activities first. A remaining shared amount requires a measured causal physical driver for the particular exchange, the matched total driver across all users and reconciliation to the recorded total. Report unresolved shares. | `eu-pef-2021`, `ea-landfill-aftercare` |
| `no_inferred_credit` | Customer waste, retained material and attributed services | Use the charge as commercial evidence. Waste mass, gate prices, rated capacity and facility tonnage supply no automatic split. Placed material remains a retained waste stock. Report actual outward waste and any separately proved useful output distinctly. Review any useful output and its burden attribution before applying this PCR to that system. Assign no avoided disposal or substitution credit by default. | `unsd-cpc3-notes-2025`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_eligibility` | `permanent_disposal` | Commercial and site evidence | Contract, authorization and acceptance ledger | Order and invoice, parties, title and custody terms, grade and characterization, closed incoming condition, permit version, authorized unit, validity interval, gate outcome | Join order and charge to authorization in force and to the actual lot acceptance record | Record | Each order, lot and permit change | Acceptance and placement dates of the cohort | One declared site and unit | Carry linked evidence to each portion and preserve exclusions | Contract, charge evidence, retained authorization and signed custody |
| `cp_cohort_mass` | `permanent_disposal` | Accepted and placed portions | Weight, custody and placement ledger | Lot and portion IDs, parent ID, gross, tare and excluded ancillary masses, source units, scale and verification IDs, acceptance event, dated signed placement and unit, holds, reversals, splits, returns, transfers and stock | Join calibrated paired tickets and custody to signed placement or other fate by portion ID. Preserve gross-to-net and correction records. Join a carried-in placed portion to its original intake and count the original input once | kg | Each portion and event | First applicable custody to cohort cut-off, including carry-in and carry-out | Declared unit and linked custody records | Reconcile opening stock, receipts and fates before summing each unique eligible placed portion once | Tickets, calibration evidence, reconciled stock and placement signatures |
| `cp_site_activity` | `permanent_disposal` | Observed activity and attribution | Meter, issue and activity ledger | Meter and equipment IDs, time, unit, quantity, phase, unit location, work orders, physical driver and contributing populations, adjustments | Reconcile metering and stock issues with site totals and identify the attributable active, closure and aftercare quantities by dated work and unit evidence | kWh for electricity, L for diesel, native unit for each other input | Each recorded activity interval and receipt | Matched active operation and separately dated observed closure and aftercare | Actual unit and contributing shared systems | Assign each quantity once and retain the phase subtotal and unassigned balance | Meter records, issue records, work records and driver reconciliation |
| `cp_fate` | `permanent_disposal` | Retention, residual transfers and releases | Fate ledger and environmental monitoring records | Portion, waste identity, measured quantity and unit, receiver and receipt, phase, monitored identity, compartment, method, reporting limit, period, observed release and attribution status | Trace retention and outbound quantities separately, confirm receiving fates and preserve release measurements and coverage | kg for waste, m3 for leachate, native unit for each other observation | Each fate event and observation interval | Placement and associated observed follow-up | Actual unit, receiver and monitored compartment | Separate retained, internal, exported and elementary amounts. Preserve non-detects and missing observations | Signed records, receiving documents, time series and attribution evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `net_portion_mass` | Accepted waste and reference service basis | Subtract recorded tare and separately evidenced containment mass if still included in gross or tare-based net. Use measured split values and retain received moisture. | `cp_cohort_mass` | Auditable positive net kg for each accepted eligible portion | `ea-landfill-waste-acceptance` |
| `completed_cohort_mass` | `permanent_disposal_service` | Reconcile opening accepted stock plus accepted entries to first placed mass, accepted waste exiting without placement and closing accepted stock. Flag unresolved differences. Denominator D sums positive eligible net kg with first documented permanent placement in the declared period, once per portion after correcting revisions and split records. | `cp_eligibility`, `cp_cohort_mass` | D in kg with exclusions and duplicate checks recorded | `unsd-cpc3-notes-2025`, `ea-landfill-waste-acceptance` |
| `normalize_observed_exchanges` | Observed exchanges other than the reference output | Divide each attributable exchange quantity from the same unit, cohort and associated observed periods by D after establishing that D is positive. Keep phase subtotals, source units, unassigned quantities and incomplete periods separately. | `cp_cohort_mass`, `cp_site_activity`, `cp_fate` | Exchange quantities per 1 kg reference flow and declared observation and attribution coverage | `eu-pef-2021`, `ea-landfill-aftercare` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `grade_and_route_provenance` | Paid order and unit eligibility | Demonstrate one characterized grade authorized in the actual unit and reconcile the paid order, contract roles and custody to its placement window. | Contract, invoice, effective authorization and signed custody and placement records |
| `closed_custody_balance` | Admission, holdings and service | Match portion IDs, date order, site, unit and measured net masses. Reconcile split children to their parent and support differences with documented metrology uncertainty or resolved corrections. Preserve superseded entries, withheld portions, carry-in and carry-out. | Calibrated scale records, linked custody and placement, stock and disposition reconciliation |
| `coverage_and_attribution` | Environmental observations | Establish exchange identity, quantity, time, actual fate and physical attribution, with separate active, closure and aftercare inventories. Distinguish unknowns and non-detects and account for shared balances. | Receiving records, observations, meter and work-order evidence, period and uncertainty records |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_service_gate` | Applicability | Reject if grade and authorized unit evidence conflict or if paid disposal, operator custody or permanent placement evidence is missing. Public awards and permits contextualize actual site records. | `unsd-cpc3-notes-2025`, `lancashire-disposal-contract-2026`, `ea-landfill-waste-acceptance` |
| `validate_reference_mass` | Reference flow and denominator | Require one service product output of 1 kg on the declared net basis and a positive D. Reconstruct dated portion joins and reject duplicate counts, unverified tare or unresolved mass differences in counted portions. Check that unplaced, transferred and refused portions add no service mass. | `unsd-cpc3-notes-2025`, `ea-landfill-waste-acceptance` |
| `validate_inventory_scope` | Allocation, residuals, releases and aftercare | Verify non-overlap among active operation, closure and aftercare records and reconcile shared attribution. Trace exports to actual receivers and separate them from direct measured releases. A material missing phase, fate or unattributed burden makes coverage incomplete. Confirm native atomic flow identity and unit before machine-linked use. | `ea-landfill-aftercare`, `ea-whitemoss-consolidation-2019`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Site- and period-specific end-of-life disposal service for one characterized eligible hazardous bound-asbestos construction waste grade |
| allowed_use | Link compatible study waste kg to the eligible paid service using the documented custody, authorization, placement and inventory scope |
| excluded_use | Compliance or occupational assessment, other grades or routes, national averages, full future burdens, default releases, upstream collection or remediation, or proof of a specific consignment from the public examples |
| required_metadata | Actual grade, site, operator, unit, jurisdiction, dated authorization, custody and legal title, order and payment, placement evidence, metrology, matched denominator and any changed or expired permissions |
| required_quality_disclosure | Observed period by phase, unassigned quantities and excluded portions, tare and uncertainty, actual residual fates, release coverage, omitted future burdens and unresolved exchange identities |
| update_trigger | Change in grade, authorization, disposal unit, custody scope, metrology, attribution, receiving route or phase coverage, or newly evidenced closure, aftercare or exchanges |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UNSD, Central Product Classification 3.0 Explanatory Notes, 30 June 2025, pp. 514–517](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=515) | Classification boundary for authorized hazardous disposal and adjacent service distinctions |
| lancashire-disposal-decision-2026 | dataset | [Lancashire County Council, decision 29582, 9 March 2026](https://council.lancashire.gov.uk/ieDecisionDetails.aspx?ID=29582) | Approved award of asbestos-waste acceptance and disposal service |
| lancashire-disposal-contract-2026 | dataset | [Lancashire County Council, Find a Tender contract release 026051-2026, 23 March 2026](https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages/026051-2026) | Named supplier and separately commissioned paid acceptance, weighing and disposal service |
| ea-whitemoss-variation-2016 | standard | [Environment Agency, Whitemoss permit variation EPR/DP3639LM/V005, Table S2.1](https://assets.publishing.service.gov.uk/media/5a80f3dded915d74e33fd54c/Variation_Notice.pdf) | Historical hazardous landfill grade authorization example |
| ea-whitemoss-consolidation-2019 | standard | [Environment Agency, consolidated Whitemoss permit EPR/DP3034YR/V004, status log and Table S2.1](https://docs.planning.org.uk/20210108/27/QL0KCABC0CT00/y8n4kdudbulr31d3.pdf) | Successor permit lineage, eligible waste grade and site activity and residual distinctions |
| ea-whitemoss-register | dataset | [Environment Agency public register, Whitemoss EPR/DP3034YR](https://environment.data.gov.uk/public-register/industrial-installations/registration/EPR-DP3034YR) | Effective permit status, registered holder and site |
| ea-landfill-waste-acceptance | official_guidance | [Environment Agency, Landfill operators: accept the right waste](https://www.gov.uk/guidance/landfill-operators-environmental-permits/accept-the-right-waste) | Actual grade authorization, acceptance and recorded placement location as modelling evidence |
| ea-landfill-aftercare | official_guidance | [Environment Agency, Landfill and deposit for recovery: aftercare and permit surrender](https://www.gov.uk/government/publications/landfill-epr-502-and-other-permanent-deposits-of-waste-how-to-surrender-your-environmental-permit/landfill-and-deposit-for-recovery-aftercare-and-permit-surrender) | Observed closure and aftercare boundary, monitoring evidence and period disclosure |
| eu-pef-2021 | official_guidance | [European Commission Recommendation 2021/2279, Annex I, section 4.5](https://eur-lex.europa.eu/eli/reco/2021/2279/oj/eng) | Subdivision and measured physical relationships for shared quantities |
