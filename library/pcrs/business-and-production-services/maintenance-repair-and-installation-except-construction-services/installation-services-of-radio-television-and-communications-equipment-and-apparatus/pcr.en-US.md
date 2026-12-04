---
pcr_id: pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-radio-television-and-communications-equipment-and-apparatus
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# On-site installation of a radio studio recording console

## 1. Scope and Applicability

This PCR covers a separately charged physical installation of one previously procured, customer-owned professional audio mixing console in an existing, prepared radio recording studio. The console performs the sound capture function through an onboard recorder or as the mixing apparatus feeding the studio's existing local recorder. Demonstrate that the same identified console can be used to make and play back a local test recording at handoff. A console serving only playback, monitoring, live reinforcement or on-air switching does not meet that function. The service includes placement on a prepared support, device-side attachment, attributable handling and the local readiness check. [Sources: `unsd-cpc3-87340`; `tascam-model12-recording-console`; `cloudland-console-installation`]

CPC 3.0 group 873 includes physical placement and operational testing of machinery and equipment. Subclass 87340 expressly includes installation of sound-recording apparatus and also covers transmitter and telephone installations. This PCR covers a narrower service within the subclass. Record separately any transmitter or telephone work, domestic sound reproduction, stand-alone live sound reinforcement, unrelated electronics, separately installed or replaced recording peripherals, permanent building wiring and acoustic or civil works, technical furniture supply, networking, equipment settings or software work, content production, training, routine operation, repair and subsequent removal. Where the console's recording function needs any excluded work, use this PCR only when that work has its own scope and evidence, and local acceptance of the covered service remains distinguishable. [Source: `unsd-cpc3-87340`]

Cloudland offers quoted recording-console installation as a service distinct from whole-studio design and repair. Noiz states that installation is costed per project and uses terms that tie final payment to satisfactory completion; its terms may also cover equipment procurement. The Tarleton installer reports previously purchased and stored university equipment and completed console installation across several rooms. The MTN contractor documents physical console installation within a delivered turnkey project. The PTNI tender separately lists equipment and a broader installation/integration service lot, includes reinstallation of existing equipment within the package and specifies purchaser acceptance. These records support the distinctions between equipment procurement, installation and acceptance. For this PCR, evidence for the specific job must show a separately charged console installation and pre-existing customer ownership. [Sources: `cloudland-console-installation`; `noiz-installation-costing`; `noiz-installation-terms`; `mcclure-tarleton-radio-2017`; `cd-consult-mtn-studio`; `ptni-studio-audio-tender-2018`]

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.maintenance-repair-and-installation-except-construction-services.installation-services-of-radio-television-and-communications-equipment-and-apparatus |
| classification_refs | CPC 3.0 87340 (narrower) |
| covered_products | Separately charged onsite physical installation and accepted local recording readiness of one previously procured customer-owned professional recording console in a prepared radio studio |
| excluded_products | Equipment supply, domestic playback, sound reinforcement, broadcast transmission and telephone installation, independently installed peripherals, permanent infrastructure or furniture provision, settings or software, network work, content production, training, operation, repair and subsequent removal |
| representative_product | One accepted service placing a customer-owned professional recording console at a prepared radio studio position and demonstrating local sound capture and playback |
| production_route | Documented service dispatch and staged asset → onsite placement and attachment at prepared interfaces → local sound capture and playback acceptance → custody handoff and residual disposition |
| market_state | One invoiced installation scope, with continued customer equipment ownership and a signed local acceptance record |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Deliver one physically installed professional recording console ready for local sound recording at its prepared position in an existing radio studio |
| How much | One accepted installation service for one uniquely identified customer-owned console |
| How well | Customer or designated witness signs the physical placement and attachment result and a pass for capture through the console and playback of the resulting local test recording against agreed site criteria. The test asset and installed asset must match. |
| How long or cycle | One job from its service mobilization and staged-asset handover through signed acceptance of the same console. Record attributable return trips, pre-acceptance corrections and first documented handover of residuals even when their records close after acceptance. |
| reference_flow_link | `accepted_installation` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted on-site installation of a radio studio recording console |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | Site and job identifier; console model, asset identifier and recording function; prepared support and existing local interfaces; dated proof of prior customer ownership and separate installation charge; stage handover and acceptance dates; witnessed placement, local recording and playback pass for the same asset; treatment of shared resources, rework and exclusions; period and matched cohort counts; residual destinations and unresolved data gaps |

Declare the qualifiers in the dataset or a traceable evidence register. The reference counts accepted service events. Console mass, worker hours, invoices, visits and test media describe the event but do not set its reference quantity.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `service_count` | reference product | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` | item | Count one service for the unique accepted job and console pair. Consolidate visits, attempts and retests. An unfinished or rejected job contributes no accepted service. |
| `measured_electricity` | site_electricity | Energy `93a60a56-a3c8-11da-a746-0800200c9a66` | kWh | Meter the attributable work and test window or integrate measured input power over actual operation. Keep original readings and the applicable electricity supply. Use 1 kWh = 3.6 MJ when required by the provider unit. |
| `net_mass` | steel_mounting_screw, shielded_audio_lead, corrugated_cardboard_residual, steel_screw_residual, insulated_audio_lead_residual | Mass `93a60a56-a3c8-11da-a746-0800200b9a66` | kg | Record tared masses by physical stream. Where pieces are counted, convert using traceable measured net mass per piece of the same component or residual condition. |
| `vehicle_distance` | diesel_service_van | Vehicle distance | vehicle-km | Record each actual outward, intermediate and attributable return leg once. Convert a directly recorded total to the selected provider basis only with the required route or load evidence. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | A previously procured console is staged and identified by the customer. The existing radio recording studio has a prepared support position and usable local power and sound-recording interfaces. Covered service transport starts at attributable dispatch to perform this job. |
| starting_condition_role | foreground_start |
| product_classification_scope | Physical placement and accepted local recording readiness of one previously procured, customer-owned professional console at prepared interfaces under a distinguishable paid installation scope |
| recursive_input_rule | Apply `provider_exclusivity` to outsourced covered steps. Stop recursive service linking when it would import the same installation, trip or resource again. |
| upstream_dataset_requirement | Link attributable service transport, incremental fixtures and device-side leads, measured electricity and the evidenced residual route. Record the staged customer's asset and original kit as custody facts. A broader model can link their production and delivery separately. |
| disclosure | Declare ownership, fee and boundary evidence, prepared interfaces, recording mode and witnessed gate, attributable visits and utilities, fixture use, residual handovers, provider boundaries, closure period and gaps. Public records may use anonymized IDs and summarized test results. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `paid_installation_gate` | console_installation | Require a work order and invoice or equivalent documents proving a separately chargeable paid installation scope along with evidence of the customer's earlier procurement. Cross-reference that scope to the staged console and signed handoff. An equipment-sale bundle without a separable eligible service line or equivalent commercial record is outside the route. | cloudland-console-installation; noiz-installation-terms; mcclure-tarleton-radio-2017; ptni-studio-audio-tender-2018 |
| `staged_asset_custody` | console_installation | Record console and original kit custody at handover and acceptance by the same asset identity. Keep customer ownership throughout. Include incremental fixtures and device-side leads physically attributable to the job regardless of payer, including documented losses. Existing console production, equipment freight to staging, original kit manufacture, reusable tools and prepared supports stay outside this service. | mcclure-tarleton-radio-2017; ghg-product-standard |
| `physical_work_and_acceptance` | console_installation | Include job-specific handling, any opening of the staged package, site movement, physical placement, device-side physical attachment at prepared interfaces, the witnessed local capture and playback check, pre-acceptance corrections on that console and cleanup. Record the test outcome and date as evidence. Separate routine use and all adjacent activities excluded in section 1. | unsd-cpc3-87340; tascam-model12-recording-console; cd-consult-mtn-studio; ptni-studio-audio-tender-2018 |
| `travel_and_power` | console_installation | Include job-attributable mobilization, revisit and return travel, and the direct or measured shared portion of onsite electricity used during handling, physical installation and the acceptance check. Keep general commuting, existing studio baseline operation and freight that brought the console to staging outside. Distinguish electricity paid by the customer from electricity already attributed in a provider record. | noiz-installation-terms; ghg-product-standard |
| `residual_gate` | console_installation | Record only actual materials released by the service and their first documented transfer by stream. Record retained or returned items in custody, with no waste exchange. Link verified onward transport and actual treatment once, using transfer receipts and provider boundaries. Keep discarded original packaging waste from onsite opening distinguishable from manufacture of the original package. | ghg-product-standard |
| `provider_exclusivity` | console_installation | For a subcontracted stage, choose the direct activity inventory or one compatible provider dataset for the same boundary. For each trip similarly choose the activity-backed transport dataset or an explicit carrier inventory. Remove duplicate fuel, distance, utilities and treatment coverage, regardless of which party pays. | ghg-product-standard |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| console_installation | Physical installation and local recording acceptance | required | Separate paid installation scope, staged owner asset, prepared radio recording studio and signed same-console acceptance | foreground_production | per reference flow |

### Process: Physical installation and local recording acceptance (`console_installation`)

The following exchanges provide a concrete pattern. Identify and document every other actual material, energy, transport or residual stream separately before using the dataset. Unknown quantities or unsupported providers remain explicit gaps. The staged asset and as-installed asset are matched in the custody ledger.

#### Inputs

##### Product flows

###### Site electricity (`site_electricity`)

Record electricity attributable to the installer and local check, including electricity supplied by the customer.

- Selected flow: Low-voltage electricity
- Flow property / unit: Energy / kWh
- Amount rule: Use the measured attributable energy for the covered activity window.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Incremental mounting screw (`steel_mounting_screw`)

Record steel mounting screws acquired for this job and installed or lost to the job. Record returned unused stock separately.

- Selected flow: Steel mounting screw
- Flow property / unit: Mass / kg
- Amount rule: Measure net issued mass less undamaged returns and transfers to other jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Incremental console-side lead (`shielded_audio_lead`)

Include a new shielded copper audio lead when physically attributable at the console and supplied incrementally for the job.

- Selected flow: Shielded copper audio lead
- Flow property / unit: Mass / kg
- Amount rule: Measure net issued lead mass less undamaged returns and transfers to other jobs.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Diesel service van travel (`diesel_service_van`)

Apply this exchange when the installer used a diesel light van for a service trip. Use separate evidenced exchanges for different vehicle modes.

- Selected flow: Diesel light van road transport
- Flow property / unit: Vehicle distance / vehicle-km
- Amount rule: Use documented trip distance and the eligible share, with outward, intermediate and return legs assessed once.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

#### Outputs

##### Product flows

###### Accepted installation service (`accepted_installation`)

An accepted installation on the same customer console delivers one service and leaves the physical asset in the customer's ownership.

- Selected flow: Accepted on-site installation of a radio studio recording console
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `unsd-cpc3-87340`; `cloudland-console-installation`; `ptni-studio-audio-tender-2018`

##### Waste flows

###### Discarded corrugated packaging (`corrugated_cardboard_residual`)

Include only corrugated cardboard discarded during this installation. Reusable packaging returned to its owner remains in the custody record.

- Selected flow: Waste corrugated cardboard
- Flow property / unit: Mass / kg
- Amount rule: Record tared net mass for the evidenced receiving route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Discarded steel screws (`steel_screw_residual`)

Include only screws lost from useful stock and physically transferred as waste after covered work or rework.

- Selected flow: Waste steel mounting screw
- Flow property / unit: Mass / kg
- Amount rule: Measure net discarded screw mass and reconcile it to the fixture ledger.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

###### Discarded insulated lead (`insulated_audio_lead_residual`)

Include only insulated copper audio lead discarded as a consequence of covered work or rework. Keep it as a composite stream where the receiving party accepts it intact.

- Selected flow: Waste insulated copper audio lead
- Flow property / unit: Mass / kg
- Amount rule: Measure tared net mass and reconcile the documented receiving route.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Process output (`process_output`)
- Evidence kind: Source rule (`source_rule`)
- Sources: `ghg-product-standard`

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `one_service_output` | console_installation | The accepted installation is the only service output. Continued customer ownership and return or handoff of the physical console and its kit are custody facts. Do not allocate by console price, mass, number of channels or contract amount. Account for waste treatment under the named route and disclose the recycling convention. Do not add a default avoided-production credit. | mcclure-tarleton-radio-2017; ghg-product-standard |
| `trace_shared_activity` | console_installation | Use direct measurement or subdivide jobs first. For unavoidable shared electricity use measured equipment energy or logged operation intervals with measured comparable power; preserve the baseline and reconcile the driver across all users of the meter. For shared travel attribute dedicated legs directly and allocate an indivisible common leg by documented job-caused travel, or by onsite job hours where jobs jointly caused the leg and no distance distinction is supportable. Include excluded jobs in the shared driver population. Omit a shared-resource estimate from a completed dataset when the causality or denominator cannot be verified, and carry that resource as an incomplete item. | ghg-product-standard |
| `cohort_and_rework` | console_installation | Assign failed attempts before acceptance, replaced fixtures and repeat visits to the original eligible job when that job ultimately passes. Keep open jobs and standalone later work outside the closed cohort. In a representative service dataset, include the attributable burdens of comparable terminally unsuccessful jobs within the same closed cohort and give them zero accepted output; disclose their counts and run a sensitivity with those burdens shown separately. A single-job dataset must account for the accepted job's full history and keeps unmatched failures outside its claim. | ghg-product-standard |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

The following protocols establish site evidence ledgers even while exchange identity bindings are unresolved.

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_job_gate` | console_installation | Paid scope, custody and accepted output count | Work order, invoice, asset register and signed acceptance | Job and asset IDs, prior purchase date, paid line and scope, support/interface state, recording function, placement and capture/playback pass, handoff date and status | Reconcile commercial, custody and witness records for the same console. Record dates and result without retaining recordings or technical settings in the dataset. | item | Every job and attempt | Service dispatch to final accepted or terminal disposition date | Defined provider and eligible studio sites | Count each unique accepted job and console once. Keep outcomes for other closed jobs separately. | Linked order, prior purchase or ownership evidence and witness sign-off |
| `cp_visits` | console_installation | Service transport activity | Dispatch and trip register | Job, visit, date, vehicle class, leg ID, distance, stop attribution, work hours and provider coverage | Cross-check route log or odometer and visit record for each installer trip. Record measurable activity even where transport is outsourced. | vehicle-km | Each leg | Attributable dispatch through attributable returns | Routes servicing the covered sites | Subdivide direct legs and apply the supported common-leg share to each leg once. | Trip or provider record and complete attribution ledger |
| `cp_site_energy` | console_installation | Job and test electricity | Meter and activity interval ledger | Job and meter IDs, supply and payer, start/end readings, attributable runtime, measured power, shared allocation driver and standby baseline | Match meter readings or integrate measured input power over logged installation and test intervals. Separate unrelated metered loads. | kWh | Each covered work or test interval | Physical work and local check including attributable rework | Included workstation and shared meters | Sum attributable intervals over the matched jobs and reconcile all shares to the measured total less excluded baseline. | Calibrated or verified meter and time record |
| `cp_fittings` | console_installation | Consumed device-side materials | Issue, return and actual mass ledger | Job and material IDs, supply origin, issue count and mass, installed mass, discarded mass, returns, transfers and measured net mass per piece | Weigh net streams or match counted pieces to measured net unit mass of the same component. Reconcile job-issued material to actual dispositions. | kg | Each issue, replacement or return | Job issue to custody closure | Covered job stock and prepared console position | Total net affected material by actual physical stream after excluding returns and unrelated transfers. | Quantity worksheets, issue slips, tared mass and handback records |
| `cp_residuals` | console_installation | Actual residual and treatment evidence | Waste transfer and custody ledger | Job, stream, tared mass, initial custodian and transfer date, onward transport, receiving destination, treatment and provider overlap | Match onsite weighing and custody entries to receipts and treatment evidence. Distinguish reused or returned material. | kg | Every transfer | Job generation through verified first handover and linked downstream fate | Site, hauler and receiving facility | Sum net residual by stream and matched job, with one receiving route per mass fraction. | Net weigh record, receiving receipt and fate document |
| `cp_cohort` | console_installation | Matched population and rework completeness | Site job register and closure reconciliation | Site and period, eligibility, job and asset IDs, status, attempt IDs, allocation totals and closure dates | Link every included amount to a closed eligible job or documented shared ledger. Reconcile unfinished jobs and terminal failures separately. | item | Once per dataset and after corrections | Declared closure period and full linked job history | Defined comparable console class, work scope, provider and site domain | Match accepted counts and attributed resource totals to the same closed population. | Dated population extract and reconciliation sign-off |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `count_accepted` | accepted_installation | N is the distinct count of accepted job and console pairs supported by the recorded paid and physical gates. One successful job has N = 1. A closed unsuccessful job contributes zero outputs. | cp_job_gate, cp_cohort | N accepted items | unsd-cpc3-87340; ptni-studio-audio-tender-2018 |
| `share_resources` | site_electricity, diesel_service_van | Directly measured attributable amounts are assigned once. For a truly shared remainder, multiply the compatible total by the job driver divided by the measured sum over all participating jobs. Keep missing or zero driver totals unresolved and disclose the cause. | cp_visits, cp_site_energy, cp_cohort | Attributed energy and travel by job and stream | ghg-product-standard |
| `reconcile_fittings` | steel_mounting_screw, shielded_audio_lead, steel_screw_residual, insulated_audio_lead_residual | For each incremental fitting stream, issued mass equals retained installed mass plus recoverable returns or transfers plus discarded mass and any explained discrepancy. Subtract undamaged returns and unrelated transfers from issued mass to obtain job-attributable material use. Track original kit dispositions separately. | cp_fittings, cp_residuals | Net material input, discarded mass and documented discrepancy | ghg-product-standard |
| `normalize_service` | all inventory rows | For each compatible stream, sum all attributable amounts over the declared closed cohort including linked rework and eligible terminal failures. Divide the stream total by N for one accepted reference flow. For a single accepted job N = 1 and the stream total covers the full history of that job. A missing or zero N leaves a data gap and produces no normalized dataset. | cp_cohort, cp_job_gate, cp_visits, cp_site_energy, cp_fittings, cp_residuals, N | Amount per reference flow | ghg-product-standard |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_job_identity` | accepted_installation | Match earlier customer ownership, separable paid scope, the asset handed over and the physically installed console accepted after a local recording and playback check. | Linked asset register, order and invoice, dated acceptance record and matched IDs |
| `dq_matched_population` | console_installation | Match numerators and accepted denominator by the declared eligibility, site, period and closure status. Reconcile rework to its original job, even where activity occurred outside the closure period. | Job register, issue and visit IDs, accepted and terminally unsuccessful counts |
| `dq_activity_and_fate` | console_installation | Use primary job data for materials, energy, trips and residues. Cite meter checks, method, mass and first receipt. Mark provider fallback or missing fate, disclose sensitivity to shared-resource allocation and avoid duplicate linked coverage. | Meter, route and mass records, transfer receipts and provider coverage reconciliation |
| `dq_positive_claim` | console_installation | Keep demonstrated absence, unmeasured activity and quantified use distinct. Declare site and time representativeness and any missing quantities, identities or provider links. These sources supply no transferable foreground quantity ranges. | Stream completeness matrix, sampling documentation and gap register |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_eligible_gate` | accepted_installation | Reject the reference claim when evidence does not establish the same pre-owned console, distinct charged scope, prepared studio, witnessed physical placement and local capture/playback acceptance. A supply invoice, powered-on check, playback-only check or whole-studio commissioning certificate without a matched local gate is insufficient. | unsd-cpc3-87340; mcclure-tarleton-radio-2017; noiz-installation-terms; ptni-studio-audio-tender-2018 |
| `validate_denominator` | console_installation | Reproduce N from unique accepted pairs and reconcile each numerator, all repeat visits, the shared-driver population and closure record. Reject duplication of jobs or tests in N and normalization by invoice count, device mass or worker hours. For zero accepted jobs withhold a reference-based dataset. | ghg-product-standard |
| `validate_exchanges` | console_installation | Reconcile net issued, returned, installed and discarded fitting amounts with custody records. Trace each electricity interval, trip and residual leg or treatment to one direct or linked inventory. Record unmeasured material or missing provider/UUID identity as incomplete, and substantiate actual absence before using zero. | ghg-product-standard |
| `validate_use` | console_installation | Verify site and time coverage, matched local gate, paid scope, transport, electricity, rework, and known residual destinations before downstream comparison. Flag unresolved material gaps or differences in scope and representativeness for review and withhold a comparable result until resolved. | ghg-product-standard |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Installation-service input in a broader professional studio equipment or facility study |
| allowed_use | Represent one comparable separately paid, accepted physical installation of a previously procured, customer-owned professional recording console at an already prepared radio studio using the same recording and handoff boundary |
| excluded_use | Complete console manufacture and use, original equipment delivery, whole-studio refurbishment, broadcasting transmission, content production, software or networking, repair and installation routes that cannot separate the local console scope |
| required_metadata | Site or representative studio class and region, reporting period, recording-function basis, prepared interfaces, ownership and charge evidence, handoff criteria and status, included visits, units, provider boundaries, cohort and reference-flow status |
| required_quality_disclosure | Primary or proxy coverage, accepted and failed population, rework, meter method and shared driver, travel modes and attribution, material reconciliation, residual routes, unresolved exchanges and comparative limitations |
| update_trigger | Changed device recording role, installation or acceptance scope, asset ownership terms, usual travel or utility model, material/residual route, or stronger site evidence |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-87340 | official_guidance | [UNSD CPC 3.0 Explanatory Notes, pp. 470–472](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf#page=472) | Distinguishes physical non-construction installation and defines the sound-recording apparatus inclusion. |
| tascam-model12-recording-console | handbook | [TASCAM Model 12 Multitrack Recording Console, product specification](https://cf.tascam.com/wp-content/uploads/downloads/products/tascam/model_12/model-12_e-spec_om_vd.pdf) | Manufacturer example of a console with actual local recording and playback functions, not a fixture or utility quantity source. |
| cloudland-console-installation | literature | [Cloudland Music and Audio, Technical Services](https://www.cloudlandrecordingstudio.com/technicalservices) | Direct offered and quoted recording-console installation, distinguished from wider studio integration and console repair. |
| noiz-installation-costing | literature | [Noiz Electronics, Project Planning, Installation and Refurbishment](https://www.noiz-electronics.com/installation.html) | Provider describes project-specific installation costing and recording studio work. |
| noiz-installation-terms | literature | [Noiz Electronics, Terms and Conditions, Installations and Procurement](https://www.noiz-electronics.com/terms.html) | Commercial terms link installation charges, satisfactory completion and handover evidence, with charges also possible for equipment supplied. |
| mcclure-tarleton-radio-2017 | literature | [Justin McClure, Logitek Launches University Into Digital Age, Radio World, July 5, 2017, p. 22](https://www.worldradiohistory.com/Archive-All-BC-Engineering/Radio-World-Modern/2017/Radio-World-2017-07-05.pdf) | Installer firsthand account of completed radio console installation on separately pre-purchased university equipment within a larger project. |
| cd-consult-mtn-studio | literature | [CD Consult Africa, MTN Yellow Studio project](https://www.cdconsultafrica.com/case-studies/mtn-yellow-studio) | Contractor identifies physical console installation as a completed activity in a wider turnkey studio delivery. |
| ptni-studio-audio-tender-2018 | official_guidance | [People's Television Network, ITB 2018-0044, Mindanao Hub studio Part A and Part C, schedule items 63–64](https://ptni.gov.ph/wp-content/uploads/2018/11/BID-DOCUMENT-ITB-NO.-2018-0044-TWO-STUDIO-AUDIO-SYSTEM.pdf) | Public tender distinguishes equipment and wider installation/integration and commissioning lots, includes reuse of an existing system, and specifies purchaser test and acceptance. Its bundled scope gives no paid fee for a qualifying single-console job. |
| ghg-product-standard | standard | [WRI/WBCSD GHG Protocol Product Life Cycle Accounting and Reporting Standard, 2011, chapters 6, 8, 9 and 13](https://ghgprotocol.org/product-standard) | Service boundary discipline, primary activity data, allocation, data quality and transparent reporting. |
