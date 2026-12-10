---
pcr_id: pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-surface-water
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Mechanical removal of floating petroleum from a freshwater river reach

## 1. Scope and Applicability

This PCR covers a contractor's implementation of an authority-approved remediation stage for pre-existing floating petroleum in one delineated freshwater river reach. The service begins with resources mobilized under that stage and ends when the approved stage endpoint is accepted and the last qualifying recovered-liquid lot reaches its first documented, authorized custody transfer. The contractor performs mechanical surface collection and may provide incidental containment, temporary covered holding, and endpoint verification within the same service.

UNSD CPC 3.0 subclass 94412 covers on-site implementation of approved surface-water remediation plans. This route is narrower because it limits the medium, contaminant, collection method and gate. The Enbridge records document collection of floating oil at freshwater control points, separate work for submerged oil and waste handling, and chemically informed oil accounting. The recovery plan defines reach-specific closeout and signoff conditions for the Kalamazoo River divisions. The studied site's applicable work plan supplies its own endpoint, jurisdiction, verification method and authorized recipient. (`unsd-cpc-3-2025`, `epa-enbridge-plan-2010`, `epa-enbridge-qa`, `epa-enbridge-fosc-2016`)

Stand-alone prevention, containment or monitoring (CPC 94420), plan design, source repair, bank-soil and groundwater remediation (94413), sediment dredging, and separately provided post-handover haulage or treatment sit outside this gate. In-situ burning, chemical dispersion and seawater response also fall outside this route. The service purchaser receives the verified stage outcome. The receiving custodian takes the oily liquid under the applicable custody record and any material title arrangements remain those documented for the incident.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.community-social-and-personal-services.sewage-and-waste-collection-treatment-and-disposal-and-other-environmen-da21c207.site-remediation-and-clean-up-services-surface-water |
| classification_refs | CPC 3.0 94412, narrower. Consult the canonical mapping for the acceptance decision. |
| covered_products | Approved on-site mechanical collection and verified handover of floating petroleum from a delineated freshwater river reach. |
| excluded_products | Design alone, source repair, independent containment or monitoring, bank-soil and groundwater remediation, sediment dredging, chemical or thermal response, seawater recovery, and post-handover transport or treatment. |
| representative_product | One completed and accepted freshwater surface collection stage, quantified by the empirically confirmed petroleum content of its first transferred recovery-liquid lots. |
| production_route | Stage-specific mobilization, mechanical surface collection, segregated temporary liquid holding, site verification and authorized custody handover. |
| market_state | Contractor service delivered to the purchaser at the approved stage gate. The oily liquid crosses the physical gate under a separate custody record. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Implement and complete one defined on-site mechanical floating petroleum removal stage in a freshwater river reach. |
| How much | 1 kg of empirically confirmed petroleum represented in eligible recovery-liquid lots at their first authorized handover. |
| How well | Satisfy the applicable approved reach-specific stage endpoint and verification method, and document acceptance and the authorized receiving custodian. |
| How long or cycle | Complete matched reach-stage cohort from attributable mobilization through the later of endpoint acceptance or its final first authorized liquid handover. |
| reference_flow_link | accepted_removal_service |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Mechanical freshwater surface petroleum removal service |
| Reference flow property | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` |
| Reference unit group | Units of mass `93a60a57-a4c8-11da-a746-0800200c9a66` |
| Reference unit | kg |
| Required qualifiers | incident and reach identifier and mapped limits; documented baseline oil class and surface condition; freshwater flow and water level context; approved plan version and jurisdiction; endpoint and actual verification method; collection and staging configuration; observation and gate dates; acceptance and first transfer identifiers; actual phase and petroleum measurement basis; uncertainty and coverage; responsibility and custody at the handover |

Declare the qualifiers in dataset metadata, process notes, the reference-flow comment or equivalent evidence fields. Use this mass as the quantity of the service meeting the declared endpoint. The reference communicates the measured floating petroleum delivered through the gate. Claims about total original spill mass, cleanup percentage or environmental restoration need independent evidence.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| petroleum_mass | reference_product | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Use each unique accepted lot's measured petroleum mass across its sampled phases at first custody transfer. Keep wet mixture, co-recovered water and any other material on independently declared bases. |
| match_stage | all inventory rows | Declared numerator property | Declared row unit | Match all quantities to the same completed reach-stage cohort and report them per 1 kg reference flow. Retain unique identifiers, original units and unnormalized evidence. |
| align_units | all inventory rows | Measured mass or energy | kg or MJ | Convert litres or other volume records only with a documented density for the corresponding stream, phase and measurement conditions. Convert metered kWh to MJ with 3.6 MJ/kWh. Retain the original reading, conversion and applicable conditions. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Pre-existing floating petroleum of identified origin or defensibly bounded class in a mapped freshwater reach, with baseline condition, relevant flow/water levels, response stage designation, and approved plan and endpoint. |
| starting_condition_role | Pre-existing contamination is a site condition. The foreground is the contractor's remediation activity and actual stage-caused exchanges. |
| product_classification_scope | On-site approved surface-water remediation by mechanical collection of floating petroleum in one freshwater reach. |
| recursive_input_rule | Record evidenced purchased support as its actual input with declared activity and provider coverage. Consolidate work within the same stage by reach, task and asset; pre-existing site conditions and prior independently delivered stages enter through the baseline record. |
| upstream_dataset_requirement | Link supplied fuel, grid electricity, consumables and any purchased support to representative backgrounds with declared technology, geography and inclusion. Check the division of transport, fuel supply and direct operation before chaining datasets. |
| disclosure | State site/staging boundaries, plan version, ownership and first accepted liquid custody transfer, stage window, actual observation conditions, resource attribution, stock carry, unresolved measurements and independently documented subsequent handling. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| b_gate | reach_stage | Begin with attributable mobilization under the approved plan. Include mechanical collection, integral containment, temporary holding, assigned equipment cleaning and actual endpoint checks. Close only with the approved stage endpoint accepted by its designated authority or documented delegate and the last eligible first liquid handover signed by the authorized receiver. | `unsd-cpc-3-2025`, `epa-enbridge-plan-2010`, `epa-enbridge-qa` |
| b_route | reach_stage | Apply to a floating petroleum collection route that retains the recovered liquid for transfer, including natural phase stratification in holding. Exclude reaches whose claimed output depends on bank or sediment removal, submerged oil agitation, chemical or thermal treatment, or routine decanting before custody transfer. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| b_fate | reach_stage | Keep vessel-to-tank and tank-to-tank movements under the same custodian in the internal ledger. Use the first documented handover to the authorized receiving custodian, even when that receiver's next action is temporary storage. Classify actual waste and recipient from custody and characterization evidence. Represent attributable releases crossing to an environmental compartment as separate elementary flows and carry off-site transport and treatment in the recipient's system where studied. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| reach_stage | Stage mobilization, collection, verification and first handover | required | An approved freshwater reach stage with both verified endpoint and first authorized custody transfer | foreground | accepted_removal_service, 1 kg |

### Process: Stage mobilization, collection, verification and first handover (`reach_stage`)

Meter actual support and operating inputs throughout the stage, including local vessel and vehicle activity, required inspection, sampling and attributable demobilization within the stage gate. Use disaggregated asset logs for shared supplies and retain the underlying work records even where exchange identities require confirmation. Add separate chemically or physically specific rows for any other actual purchased service, fuel, consumable, sampled waste, or direct pollutant. An actual quantified release or waste transfer remains reportable whether its native identity has been verified or still needs review.

#### Inputs

##### Product flows

###### Diesel for mobilization (`mobilization_diesel`)

Include fuel for geographically attributable mobilization, demobilization and local support trips in the approved stage.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Meter or reconcile fuel drawn for identified vehicles against the trip and equipment logs. Allocate shared trips once. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Diesel for recovery equipment (`recovery_diesel`)

Include fuel for diesel-powered collection and transfer equipment, including logged idle time within the stage.

- Selected flow: Diesel fuel
- Flow property / unit: Mass / kg
- Amount rule: Use metered or reconciled fuel for the skimmer, pump, workboat or generator that actually consumed it. Keep separate asset records and sum matching diesel grades without adding generator electricity as an external input. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Grid electricity for recovery and staging (`staging_electricity`)

Include grid electricity delivered to recovery pumps, tanks, decontamination or stage-attributable quality checks.

- Selected flow: Purchased grid electricity
- Flow property / unit: Energy / MJ
- Amount rule: Use submetered consumption or validated time-linked metering and record the actual supplying grid and voltage. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Water supplied to equipment cleaning (`cleaning_water`)

Include potable water used for equipment cleaning attributable to this stage where this supply is used.

- Selected flow: Potable water
- Flow property / unit: Mass / kg
- Amount rule: Record actual drawn mass or convert a metered volume using documented water density and conditions. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Polypropylene sorbent pad consumed (`polypropylene_pad`)

Include polypropylene pads where used for collection-adjacent control or equipment handling.

- Selected flow: Polypropylene oil sorbent pad
- Flow property / unit: Mass / kg
- Amount rule: Verify pad material and dry unit mass by stock and use records. Reconcile issued, unused returned and closing quantities. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

#### Outputs

##### Product flows

###### Accepted freshwater surface petroleum removal service (`accepted_removal_service`)

This product exchange quantifies the completed stage service. Only confirmed petroleum in uniquely accepted handover lots supplies the mass basis.

- Selected flow: Mechanical freshwater surface petroleum removal service
- Flow property / unit: Mass / kg
- Amount rule: 1 kg
- Value mode: Fixed reference quantity (`fixed_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `unsd-cpc-3-2025` `epa-enbridge-fosc-2016` `noaa-skimming-mixture`

##### Waste flows

###### Recovered oily liquid at first authorized handover (`recovered_oily_liquid`)

Record the actual whole liquid handed into the named authorized recipient's custody. Batch petroleum content remains a service measurement attribute while whole-stream mass represents the physical transfer.

- Selected flow: Petroleum-contaminated recovery liquid
- Flow property / unit: Mass / kg
- Amount rule: Use each signed lot's net wet mass, including water, once. Keep tank-to-tank movement internal and link the recorded waste classification and receiving route. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016` `noaa-skimming-mixture`

###### Equipment washwater sent to authorized handling (`equipment_washwater`)

Record the separately collected oily washwater from attributable equipment cleaning when it crosses into authorized handling.

- Selected flow: Petroleum-contaminated equipment washwater
- Flow property / unit: Mass / kg
- Amount rule: Use net measured wet mass at transfer and keep washwater and associated petroleum in the operating-waste ledger. Disclose any remaining stock and establish destination with actual records. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Used polypropylene sorbent pads sent to authorized handling (`waste_polypropylene_pad`)

Record used pads as a separate waste stream when transferred. Uptake on pads is recorded separately from the liquid service basis.

- Selected flow: Petroleum-contaminated polypropylene sorbent pad
- Flow property / unit: Mass / kg
- Amount rule: Use net transferred wet mass after container tare. Reconcile used pad stocks, loading evidence, and documented recipient and routing. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

##### Elementary flows

###### Direct fossil carbon dioxide from diesel combustion (`diesel_carbon_dioxide`)

Account for direct combustion of diesel within the foreground when the linked dataset covers fuel supply alone.

- Selected flow: Carbon dioxide, fossil, to air
- Flow property / unit: Mass / kg
- Amount rule: Use actual site evidence or a declared fuel- and equipment-specific factor on reconciled fuel consumption. Check provider coverage before entering this separate exchange. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Stage-attributable benzene released to air (`benzene_to_air`)

Apply when evidence identifies a benzene release attributable to in-scope collection or staging.

- Selected flow: Benzene to air
- Flow property / unit: Mass / kg
- Amount rule: Use a stage-specific mass measurement or an independently supported estimate separating attributable releases from ambient incident levels. Report any unresolved release explicitly. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

###### Stage-attributable benzene released to freshwater (`benzene_to_freshwater`)

Apply when an evidenced stage-caused freshwater release contains benzene. River contamination before mobilization is a starting condition.

- Selected flow: Benzene to freshwater
- Flow property / unit: Mass / kg
- Amount rule: Pair the actual escaped liquid quantity with representative analytical evidence for the release when available and carry uncertainty. Record the applicable recipient compartment. Divide the matched-stage quantity by Q.
- Value mode: Calculated from actual stage records (`calculated_value`)
- Specificity: site_specific
- Normalization basis: per 1 kg reference flow
- Basis kind: reference_flow
- Evidence kind: Method formula (`method_formula`)
- Collection protocol:
- Sources: `epa-enbridge-fosc-2016`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| a_assign | reach_stage | Assign dedicated trip fuel, collection effort, staging, verification and demobilization directly from traceable logs. Subdivide shared assets or allocate residual shared totals using a documented causal driver such as assigned operating hours or metered duty. Reconcile assigned and other-task shares to the raw total and disclose allocation uncertainty. | `epa-enbridge-fosc-2016` |
| a_attempts | reach_stage | Keep repeated passes, no-recovery shifts and repeat tests needed for this reach-stage in its numerator. If closure is deferred, keep stocks and associated burdens with their original cohort until gate completion. For a cancelled or separate stage without qualified output, disclose its activities and zero qualified mass outside the normalized output of other stages. | `epa-enbridge-plan-2010`, `epa-enbridge-fosc-2016` |
| a_waste | recovered_oily_liquid, equipment_washwater, waste_polypropylene_pad | Attribute the foreground to the removal service. The liquid and other wastes follow their documented custody route. Later recovery value, treatment benefits and avoided spill damages require separate downstream or consequential analysis. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

Collect numerator observations and signed gate records using one reach-stage identifier, distinct activity and lot identifiers, and the full service calendar. Use auditable calibrated measurement records. If a job crosses a reporting cut, retain physical inventory and attributable burden carryovers by cohort. A sample taken from one phase, or one convenience sample from a heterogeneous lot, establishes the sampled phase or portion only. Require a representative whole-lot sample where defensible or sample and quantify each oil-rich, aqueous and emulsion phase separately. Use method targets and analyte coverage compatible with the petroleum present, including the treatment of matrix interference, non-petroleum hydrocarbons, blanks and quantification limits. Preserve uncertainty or withhold normalization when verified petroleum mass cannot be established. The cited case reports support the distinction among petroleum, oily water and other streams. Use actual site evidence for the endpoint, fraction, resource use, direct emissions and subsequent handling; a transferable case-specific quantitative range is unavailable.

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cp_stage_gate | reach_stage | Reach, endpoint and eligible completion | Approved plan, inspection and acceptance register | reach ID and mapped limits; initial floating petroleum and water conditions; applicable plan/version and approved endpoint; observations and method; authority/delegate and signature; timing; deviations; lot and receiver IDs | Verify the plan approval and permit conditions when relevant; match time- and location-stamped observations, testing where specified, and actual authorized endpoint signoff to the reach and custody register | stage, dated event | Baseline, each required verification and each gate event | First attributable mobilization through acceptance and final first liquid handover | Declared freshwater reach and its designated staging and handover points | One qualified cohort with the complete set of unique first handover lots | Approved plan, inspection and deviation records, signed acceptance and first receiver records |
| cp_liquid_mass | reach_stage | Bulk liquid, phase composition and accepted petroleum | Transfer, tank and analytical records | unique lot, tank and phase IDs; time; gross and tare or volume and density at measured conditions; phase mass or shares; measured petroleum and water mass fractions; solids or other documented constituents; method, uncertainty and custody | Pair calibrated weight or volume and density with traceable representative samples and documented phase coverage. Match signed manifests and actual first transfers to tank movements and sample chain of custody | kg, kg/kg, m3, kg/m3 | Each capture lot, tank stock boundary, relevant phase sample and first handover | Earliest capture through final first transfer, including stock carryover at reporting cuts | Reach-linked recovery tanks and receiving handover points | Sum eligible phase petroleum mass once per accepted first transfer, keeping whole wet mass and water separate | Calibration and field logs, laboratory report with detection limits and uncertainty, signed net mass, manifest and sample custody records |
| cp_resources | reach_stage | Inputs, support and assigned equipment use | Asset, meter, stock and trip records | task, shift and asset IDs; actual activity and idle hours; fuel grade and readings; trip scope; purchased kWh and grid; cleaning-water quantity; dry pad stock and returns; bought support scope; allocation driver | Meter use when possible; reconcile inventory changes and utilization logs to deliveries and invoices; verify provider and direct coverage before normalizing | kg, kWh, MJ, h | Each trip and shift, with stock reconciliation at every reporting cut | Attributable mobilization and support through completion, including assigned demobilization and repeated attempts | Declared reach, local staging and identified service-related travel | Sum attributable unnormalized quantities by exchange and cohort before dividing by qualified petroleum mass | Meter or stock records, matched dispatch logs, invoices, asset duties and allocation reconciliation |
| cp_fates | reach_stage | Residual stocks, waste custody and direct releases | Waste, balance and incident register | stream/lot IDs; opening and closing wet mass and composition; unique movements; washwater, pads and samples; recipient and treatment status; spills or losses; release substance, compartment, quantity and method | Reconcile gross/tare or calibrated volume-based measurements and sampled composition against the stock and transfer ledgers. Link actual destination and retain measured or method-supported direct emissions independently of the balance gap | kg, dated event | Each material custody change, stock boundary and documented release | From first capture through first handover and the matched activity window | Foreground staging tanks, handling, points of authorized transfer and actual release points | Reconcile stock movements and transfers by stream and preserve distinct environmental releases and unresolved variances | Transfer tickets, stock ledger, authorized custody, incident reports and method evidence |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| calc_lot_petroleum | accepted_removal_service, recovered_oily_liquid | For lot j, correct measured wet mass for tare. Use m_jk for the measured wet mass of each phase k and f_jk for its measured petroleum mass fraction. Determine P_j = sum over k of (m_jk × f_jk). Use one phase encompassing the lot only when whole-lot representativeness is supported. Verify phase mass totals against independently measured whole wet mass and use separately measured water fractions to check water and other constituents. Apply uncertainty at the actual measurement basis. | cp_liquid_mass; cp_fates | Accepted-lot petroleum in kg, whole wet kg, water kg and uncertainty | `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_stock_reconcile | reach_stage | Reconcile wet mass and petroleum and water separately: opening stock + measured captures + evidenced stage additions = signed first handovers + other documented dispositions + closing stock + separately quantified losses, within justified measurement uncertainty. Cancel paired internal movements when aggregating. Keep oil in separately discarded pads and washwater outside the signed recovery-liquid denominator and distinguish recorded movements into these streams from environmental loss. Investigate unreconciled differences and preserve them with stated uncertainty. | cp_liquid_mass; cp_fates | Reconciled stocks, transfers and measured losses by compartment and constituent | `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_service_basis | all inventory rows | Q is the sum of P_j across unique eligible first handover lots for the complete accepted reach-stage. Count only contents traced to this stage; segregate pre-existing or other-reach contents in shared equipment, and withhold unresolvable lots. Use attributable opening carry plus current observed numerator less closing carry and other-task shares, with those adjustments identified once each. For each exchange report its reconciled assigned numerator divided once by Q, where Q is positive and empirically supported. Verify receiver corrections or returned/rejected loads by restating the original lot outcome before any subsequent eligible handover is counted. | cp_stage_gate; cp_liquid_mass; cp_resources; cp_fates | Exchange quantity per 1 kg reference flow | `epa-enbridge-plan-2010` `epa-enbridge-fosc-2016` `noaa-skimming-mixture` |
| calc_direct_emissions | diesel_carbon_dioxide, benzene_to_air, benzene_to_freshwater | Use a stage- and substance-specific measurement or a traceable appropriate model/factor using the matching physical activity or released material basis. Match sampling intervals and receiving medium. For diesel combustion, check the provider's operation boundary before booking direct emissions. Treat unexplained losses as uncertainty that requires follow-up. | cp_resources; cp_fates | Attributed pollutant mass by substance and receiving compartment, provider coverage and disclosed gaps | `epa-enbridge-fosc-2016` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| q_gate | accepted_removal_service | The authority-approved endpoint applies to this reach and this stage, with the outcome and actual duties signed by a designated entity. Every included liquid lot is linked to unique first authorized receipt and an accountable custodian. | Approved plan and geography, time-linked inspection or tests, gate signoff and signed transfer register |
| q_sampling | accepted_removal_service, recovered_oily_liquid | Demonstrate representative coverage of free oil, water and emulsion where present, an analysis compatible with the actual petroleum, unit/density traceability and uncertainty sufficient to support positive qualified petroleum mass. | Independent weight and phase evidence, sample plan and chain of custody, analytical results, reporting limits and balance |
| q_coverage | all inventory rows | Reconcile the numerator and denominator to the same complete cohort, including repeated work, stock carryovers, residue disposition and actual direct or purchased support. Every material missing or unresolved exchange remains identifiable and materiality is documented before use. | Cohort task and meter logs, baseline and closing inventory, provider boundary review, custody and uncertainty records |
| q_comparability | accepted_removal_service | Comparison needs equivalent reach and starting condition classes, petroleum, hydrology, endpoint performance, evidence quality and downstream boundary coverage. Declare route variation that changes any of these dimensions. | Mapped reach, baseline observations, stage acceptance, laboratory scope and destination records |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| v_gate | accepted_removal_service | Require approved plan, dated and location-matched verification, authorized stage acceptance and traceable signed first liquid handovers. Hold results when either gate condition is pending or an allocated cohort remains open. | `unsd-cpc-3-2025`, `epa-enbridge-plan-2010`, `epa-enbridge-qa` |
| v_denominator | accepted_removal_service, recovered_oily_liquid | Reproduce Q from unique reach-attributed lots on a consistent petroleum basis. Check the phase coverage, fractions, net weights, analytical limits, uncertainty, independently checked water and petroleum balances, and duplicate or reversed transactions. Reject whole oily liquid mass, reported original spill volume and assumed removal percentages as bases. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| v_inventory | all inventory rows | Verify numerator assignment and provider coverage and retain actual directly caused emissions in the correct compartment. Keep first custody transfers separate from environmental releases and later treatment. Document measurement gaps and why any remaining variance is acceptable under the declared uncertainty, or withhold the affected result. | `epa-enbridge-fosc-2016`, `noaa-skimming-mixture` |
| v_identity | accepted_removal_service | Verify the native service flow and the actual property and unit-group link before using a database-linked exchange. Verify the site requirements and applicability separately. | `unsd-cpc-3-2025` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | foreground_dataset |
| downstream_use | Link the stage-specific service inventory to a remediation assessment with separately documented downstream handling. |
| allowed_use | One qualified freshwater reach-stage through verified endpoint acceptance and first liquid custody transfer, on measured petroleum mass with traceable composition. |
| excluded_use | Spill-wide oil budget, percentage removed, ecological restoration, submerged or soil remediation, generic oil-collection production, cross-route comparison without matched endpoints, or authorization for treatment. |
| required_metadata | Reach, petroleum and water context, scope and jurisdiction, approved endpoint and verification results, dates, equipment and staging, signed custody, petroleum and water measurement basis, and inventory attribution. |
| required_quality_disclosure | Phase representativeness and uncertainty, accepted lot coverage, reversible transfers and stock carryovers, actual stream fate, missing data, linked-flow compatibility and downstream exclusions. |
| update_trigger | Changed plan, stage endpoint, reach or petroleum, collection or custody route, phase sampling or mass measurement basis, or allocation of shared support. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc-3-2025 | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes, 30 June 2025, p. 516](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=516) | Approved on-site surface-water remediation boundary and neighboring soil/groundwater, containment and monitoring scopes. |
| epa-enbridge-plan-2010 | official_guidance | [U.S. EPA Enbridge Administrative Record, Oil Recovery and Containment Plan, AR-0008, §§5 and 6.3–6.5](https://archive.epa.gov/region5/enbridgespill/ar/web/pdf/enbridge-ar-0008.pdf), and [final approved August 2010 work plans](https://www.epa.gov/enbridge-spill-michigan/final-approved-enbridge-work-plans-august-2010) | Reach-specific endpoint and signoff conditions, documented operations and recovery in a freshwater response, with a separate plan for waste transport and treatment. |
| epa-enbridge-qa | official_guidance | [U.S. EPA Enbridge response questions and answers, river system and containment](https://archive.epa.gov/region5/enbridgespill/web/html/qanda.html) | Floating oil collection at river control points and its distinction from protective or submerged-oil containment. |
| epa-enbridge-fosc-2016 | official_guidance | [U.S. EPA Federal On-Scene Coordinator Desk Report for the Enbridge Line 6B Oil Spill, 2016, §§5.1.4–5.1.5 and 5.10.1–5.10.3](https://www.epa.gov/sites/default/files/2016-04/documents/enbridge-fosc-report-20160407-241pp.pdf) | Actual freshwater mechanical recovery, holding and waste streams, and use of analytical evidence paired with measured waste quantity to estimate recovered oil. |
| noaa-skimming-mixture | official_guidance | [NOAA Office of Response and Restoration, What Does It Take to Clean up the Cleanup From an Oil Spill?](https://response.restoration.noaa.gov/node/1312) | Mechanical surface skimming collects water together with oil. Supports separate petroleum and mixture accounting, with site-specific quantities and freshwater eligibility determined independently. |
