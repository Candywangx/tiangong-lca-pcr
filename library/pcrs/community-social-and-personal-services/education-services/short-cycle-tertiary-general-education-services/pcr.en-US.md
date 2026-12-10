---
pcr_id: pcr.community-social-and-personal-services.education-services.short-cycle-tertiary-general-education-services
language: en-US
status: candidate
sync_with: pcr.zh-CN.md
---

# Short-cycle tertiary general education services

## 1. Scope and Applicability

This PCR covers American River College (ARC) delivery of the academic Associate in Arts in Economics for Transfer (AA-T) in California. It models one complete pathway of applicable instruction and assessment supplied to an eligible learner. Apply the catalog edition governing the learner and the actual offerings and substitutions. The 2024–25 catalog identifies the economics major, transferable coursework and the applicable general education requirement. Its requirements include introductory macroeconomics and microeconomics, a statistics option, a calculus option and electives. Follow the learner’s declared general education pathway and check overlaps against the actual course record.

The OECD places US associate degrees at ISCED level 5. The named ARC pathway provides academic lower-division economics and general education for transfer. Scope ends at ARC programme delivery, including attributable support and required academic participation outside the classroom. Occupationally specific short-cycle training, independent professional development or tutoring, separately provided prior education, stand-alone qualification assessment and later bachelor’s-level education sit outside the service boundary.

ARC’s 2022–23 review identifies the named offering and reports that ECON 302 and ECON 304 ran fully online during the two academic years discussed in the review. Confirm the actual sections and modes in the study period. The NCES first-major row for ARC economics associate awards is aggregate outcome evidence. It cannot yield the number of completed deliveries or identify their activities or resource quantities.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | `pcr.community-social-and-personal-services.education-services.short-cycle-tertiary-general-education-services` |
| classification_refs | CPC 3.0 subclass 92511, narrower scope. OECD US associate degree correspondence to ISCED level 5 plus the provider’s academic transfer curriculum establish the level and orientation. |
| covered_products | Complete taught and assessed Economics AA-T under an applicable ARC catalog edition, including actual major and applicable general education provision. |
| excluded_products | Isolated classes, partial pathways, short-cycle vocational education, external prior study, stand-alone testing and later bachelor’s teaching. |
| representative_product | ARC Economics Associate in Arts for Transfer, complete delivered short-cycle academic pathway |
| production_route | ARC course sections with an actual applied transferable curriculum, on-campus or digital instruction and linked assessments. |
| market_state | Delivered short-cycle tertiary academic education |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Provide the applicable ARC economics major, transferable coursework and general education instruction and assessments of a complete academic associate pathway to one learner. |
| How much | One verified complete instructed and assessed ARC Economics AA-T pathway delivered to one learner under the applicable catalog edition. |
| How well | Verify the actual instruction and assessed participation for each applicable component using de-identified learner, course and term records. Record course outcomes separately. Do not require passing, a degree award or admission elsewhere for the completed delivery count. A recognized prior credit confirms recognition only. Count a previously delivered ARC component once when its teaching, assessment and resource episode are documented in scope. Prior externally delivered courses and instruction waived without documented in-scope delivery leave a partial ARC provision, reported separately. |
| How long or cycle | All actual educational terms for the declared learner pathway and attributable preparation, breaks, assessment and close-out. |
| reference_flow_link | `delivered_economics_aat_pathway` |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Delivered ARC Economics AA-T pathway |
| Reference flow property | Number of items `01846770-4cfe-4a25-8ad9-919d8d378345` |
| Reference unit group | Units of items `5beb6eed-33a9-47b8-9ede-1dfe8f679159` |
| Reference unit | item |
| Required qualifiers | provider and campus, catalog edition, cohort and term coverage, approved curriculum and substitutions, actual instruction and assessment modes, status of recognized coursework, learner study and travel boundary, shared source allocation, downstream transfer exclusion |

The count unit item corresponds to the native unit label Item(s) in the referenced unit group.

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `count_confirmed_paths` | Complete delivered pathways | Number of items | item | Use one whole pathway count only after reconciling applicable major and general education components and assessed participation. Credits, marks and hours are descriptors, never count conversions. |
| `meter_actual_electricity` | Campus electricity, out-of-campus study electricity and platform electricity | Energy | kWh | Use a scoped meter or matched actual active, idle and charging time with measured state demand. Convert Wh to kWh before pooling identical electricity supplies. Separate regions and prevent meter overlap. |
| `weigh_print_mass` | Printed course and assessment paper, collected discarded paper | Mass | kg | Weigh observed issue and discard separately. Page counts can be converted with verified sheet size, measured paper basis weight and duplex setting. Include printing spoilage and avoid double counting purchased printed matter. |
| `record_water_volume` | Supplied campus water | Volume | m3 | Use meter readings or matched bills for the sites and interval. Allocate multi-use supply by measured or validated water-use drivers. Divide litres by 1000 to obtain cubic metres. |
| `measure_required_passenger_distance` | Documented passenger transport for required ARC teaching and assessment | Passenger transport | pkm | For each actual route leg, multiply its distance in km by the sum of its passengers’ education-purpose shares. Assign 1 to an education-only passenger, 0 to an unrelated passenger, and use a documented share only if the same passenger has mixed purposes on that leg. Record vehicle-km separately. Use observed occupancy when converting on a vehicle basis. Record measured fuel separately only when the direct vehicle inventory replaces the corresponding transport service. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Teaching preparation, course and assessment development, attributable pathway support and procurement of required materials, power and assets. Include the actual substantiated part of shared service resources. |
| starting_condition_role | Delivery of required instruction and assessment, attributable grading and course close-out, and linked treatment of waste. Include upstream supply and relevant capital life cycles. Exclude later transfer, receiving-institution activity and labour market outcomes. |
| product_classification_scope | The named ARC academic transfer programme and its actual required instruction and assessments to the point of delivery. |
| recursive_input_rule | Review what transport, network, device or purchased service datasets include before adding individual inputs. Link upstream utility, paper, learner travel when required to participate in the delivered programme, equipment and waste routes once where attributable and material. |
| upstream_dataset_requirement | Use actual provider, campus or learner electricity supply, validated ranges when appropriate, and matched material, waste treatment and asset identities. For required course trips retain observed mode, route, distance, occupancy and other journey purposes. Associate actual passenger transport records with the affected site and activity. |
| disclosure | Use actual campuses, library and study sites, electricity grids, hosting locations and cohort terms. Cover relevant preparation, make-up, standby and breaks using the declared resource pool and reconciliation method. Exclude separately supplied courses outside the applicable pathway, fee-only transfer applications, private tutoring and subsequent bachelor’s instruction. Record cross-program use of shared instruction or facilities before assigning the AA-T share. |

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `trace_academic_requirement` | Curriculum editions and recognized credits | Map each applicable requirement to one actual delivery occurrence. A course satisfying both major and general education is one physical service occurrence with two curriculum roles. Keep course recognition and documented study separate. Quantify separately attributable advising and prerequisite activity only when actually part of the delivered pathway. | `arc-catalog-2024` |
| `track_delivery_sites` | Teaching, assessment and Canvas or other hosting | Follow actual section, synchronous or asynchronous activity, assessments and study locations. Classroom with simultaneous streaming counts as one teaching occurrence with distinct legitimate resource uses. Capture relevant hosted and endpoint electricity without overlapping measured facility and device data. | `arc-review-2022`, `arc-library` |
| `resolve_learner_boundary` | Learner study, materials and travel | Collect actual attributable study outside class and required course materials. For documented transport to degree-path teaching or assessment include only verified required activities with observed legs, modes and purposes. Distinguish educational-only legs from personal detours and attribute common legs using documented passenger purposes and physical allocation drivers. Remove travel already included in a purchased or bundled service. Treat optional unrelated personal consumption separately. | `arc-catalog-2024`, `arc-library`, `eu-pef-2021` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `academic_delivery` | Degree-path teaching and assessment | required |  | Reconcile economics, transferable coursework and general education actual course occurrences and assessment to the pathway output. | 1 item |
| `campus_resources` | Campus teaching and shared facility operation | conditional | ARC facilities or learning resources are attributable to the observed pathway, including support for remote instruction from campus. | Assign classroom, common area and library resources to actual activities and legitimate shared users. | Per reference flow |
| `digital_delivery` | Digital course delivery and learner devices | conditional | A section, assessment or required coursework uses a digital service or endpoint. | Distinguish hosting, networks, classroom terminals and learner use by physical resource boundaries and avoid counting the same measured load twice. | Per reference flow |
| `required_learner_transport` | Passenger transport for required course activity | conditional | Actual travel to a verified required in-scope class, study activity or assessment is attributable to the pathway. | Assign measured travel by route leg and mode to required education. Reconcile multipurpose travel and select one inventory basis for each leg. | Per reference flow |
| `learning_materials` | Course material supply and waste | conditional | ARC or learners obtain, issue, reuse or discard physical materials attributable to the programme. | Record actual paper, bound materials and waste fate by separate flow and reconcile redistributions. | Per reference flow |
| `capital_services` | Attributable service of durable assets | conditional | Durable facilities or durable equipment materially contribute and fall within the declared goal and scope. | Prorate inventories across full lifetime activity for all users, including other ARC and district activities. | Per reference flow |

### Process: Degree-path teaching and assessment (`academic_delivery`)

#### Outputs

##### Product flows

###### Delivered ARC Economics AA-T pathway (`delivered_economics_aat_pathway`)

Reference product delivered through the reconciled learner-specific course and assessment record.

- Selected flow: Delivered ARC Economics AA-T pathway
- Flow property / unit: Number of items / item
- Amount rule: 1 item
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Calculated from collection (`calculated_from_collection`)
- Collection protocol: `pathway_record`
- Sources: `arc-catalog-2024`, `arc-review-2022`

### Process: Campus teaching and shared facility operation (`campus_resources`)

#### Inputs

##### Product flows

###### Grid electricity supplied to ARC teaching space (`campus_supplied_electricity`)

Record applicable campus teaching and common area electricity, including the assigned part of lighting, conditioning and equipment. Exclude every downstream device amount already covered by the meter or report it as a reconciled partition.

- Selected flow: Grid electricity supplied to ARC teaching space
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `campus_meters`
- Sources: `arc-library`, `eu-pef-2021`

###### Potable water supplied to ARC teaching facilities (`campus_supplied_water`)

Use actual service connection and use at the observed sites. Confirm the ordinary collection and treatment route as a separate activity where relevant.

- Selected flow: Potable water supplied to ARC teaching facilities
- Flow property / unit: Volume / m3
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `campus_meters`
- Sources: `arc-library`, `eu-pef-2021`

### Process: Digital course delivery and learner devices (`digital_delivery`)

#### Inputs

##### Product flows

###### Electricity supplied to off-campus learner device (`learner_endpoint_electricity`)

Capture attributable actual charging or active use for required coursework and assessment. Allocate shared use over all device activity using measured charging or state-specific demand. Account by actual supply geography.

- Selected flow: Electricity supplied to off-campus learner device
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `digital_measure`
- Sources: `arc-review-2022`, `arc-library`

###### Electricity supplied to course hosting (`course_hosting_electricity`)

Use provider physical data for the actual course hosting and assigned share of compute, storage and transmission when served by the same declared load. Record separately measured network segments when material and avoid adding a hosting inventory and overlapping service-meter estimate.

- Selected flow: Electricity supplied to course hosting
- Flow property / unit: Energy / kWh
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `digital_measure`
- Sources: `arc-review-2022`, `eu-pef-2021`

### Process: Passenger transport for required course activity (`required_learner_transport`)

#### Inputs

##### Product flows

###### Bus passenger transport for required course activity (`required_class_bus_passenger_service`)

Include actual bus legs only, with observed route and attributable travellers. Match the service basis to the operator and region. Exclude modelled fuel or service already supplied for the same leg.

- Selected flow: Bus passenger transport for required course activity
- Flow property / unit: Passenger transport / pkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `learner_travel_legs`
- Sources: `arc-catalog-2024`, `eu-pef-2021`

###### Passenger car transport service for required course activity (`required_class_car_passenger_service`)

Use for an observed car leg when the matching passenger service inventory covers the vehicle operation. Use actual occupancy for conversion. Do not also model the same vehicle fuel or charging, vehicle operation or included provision.

- Selected flow: Passenger car transport service for required course activity
- Flow property / unit: Passenger transport / pkm
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `learner_travel_legs`
- Sources: `arc-catalog-2024`, `eu-pef-2021`

###### Gasoline for directly modelled learner car travel (`required_class_private_car_gasoline`)

Use only for confirmed gasoline vehicle travel where a direct vehicle inventory with evidenced fuel, combustion and relevant vehicle life-cycle coverage replaces the complete passenger transport service. Match fuel to observed vehicle kilometres, the shared ride and actual route use. No default vehicle or fuel technology applies.

- Selected flow: Gasoline for directly modelled learner car travel
- Flow property / unit: Volume / L
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `learner_travel_legs`
- Sources: `arc-catalog-2024`, `eu-pef-2021`

### Process: Course material supply and waste (`learning_materials`)

#### Inputs

##### Product flows

###### Paper for course printing (`course_printing_paper`)

Collect the actual mass or validated sheet-to-mass conversion for course handouts and paper assessments with actual paper grade and duplex data. Collect separately documented externally purchased material where used.

- Selected flow: Paper for course printing
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `material_trace`
- Sources: `arc-library`, `arc-catalog-2024`

#### Outputs

##### Waste flows

###### Discarded course paper (`education_paper_waste`)

Record the collected mass by verified fate. Paper still in students’ possession, retained assessment scripts and reusable books cannot be counted as discarded paper.

- Selected flow: Discarded course paper
- Flow property / unit: Mass / kg
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `material_trace`
- Sources: `arc-library`, `eu-pef-2021`

### Process: Attributable service of durable assets (`capital_services`)

#### Inputs

##### Product flows

###### Chromebook used for the academic pathway (`capital_chromebook`)

Include device share only with actual use and compatible lifespan and inventory evidence. A loan or listed stock item alone does not identify which actual equipment was used or its required amount.

- Selected flow: Chromebook used for the academic pathway
- Flow property / unit: Number of items / item
- Amount rule: Attributable physical quantity per reference flow.
- Value mode: Foreground record (`foreground_record`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Collected record (`collected_record`)
- Collection protocol: `asset_service`
- Sources: `arc-library`, `eu-pef-2021`

### Applying the inventory

Activate inventory exchanges only where actual activity and resource use are evidenced. Add verified distinct material flows for service-specific electricity, heat, water and waste treatment boundaries at the actual campus, learner and platform sites. Document actual endpoint supply location. Use the required learner transport process for actual attributable journeys. Add separate exchanges for other evidenced passenger transport modes, non-paper materials and other material resources. Public pages and historical sources provide no default foreground quantities.

## 7. Allocation and Co-product Handling

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `share_sections_by_delivery` | Multi-programme academic sections | Separate direct-only course prep and assessment first. Allocate shared delivery by actual learner participation time where time drives capacity or staffing. Use separately recorded assessment instances or workload to assign assessment-specific overhead. Include all actual users of the section in the driver denominator. Identify AA-T cohort students, non-AA-T students and unknown affiliations without attributing shared activity wholly to degree recipients. | `arc-catalog-2024`, `arc-review-2022`, `eu-pef-2021` |
| `reconcile_mode_and_pool` | Campus, learner and hosting loads | Directly assign dedicated measured loads. Subdivide sites, periods and load types before applying a causal physical share, such as serviced area-time for conditioned space, device state time for charging and a validated workload driver for hosting. Include the full matched pool, including idle and break loads. Reconcile allocations across recipients and account for material unassigned quantities. Charges, logins and headcounts alone do not certify electricity use. | `arc-review-2022`, `arc-library`, `eu-pef-2021` |
| `allocate_complete_lifetime` | Facility, endpoint and other material capital | First check capital relevance under the study method. For an included asset multiply life-cycle asset inventory by pathway-served activity divided by total activity over its full life, using the same driver and complete user population. Handle building, device and component replacements separately where lives differ. Base use, idle and retirement treatment on observed or declared dated lifetime evidence. Do not use the study cohort or a single term as lifetime denominator. | `arc-library`, `eu-pef-2021` |
| `separate_external_outputs` | Learning, educational outcomes and external services | Treat academic exercises, course records and degree or transfer outcomes as part of the education or its results. If study records show independently supplied external instruction, certification or commercial goods, separate its independently tracked inputs and outputs. Investigate causal physical allocation for genuinely inseparable shared production before proposing a result. Count neither a course mark nor an award as a co-product. | `arc-catalog-2024`, `eu-pef-2021` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `pathway_record` | `academic_delivery` | Course and assessment delivery | De-identified degree audit, enrolment and actual section records | Learner key, catalog edition, requirement links, section and term, mode and site, participation, actual assessment, attempt, recognition source and closure status | Join advising or degree audit to verified course roster, instructor record and assessment evidence. Deduplicate courses and track transfer credit, repeats, late entry and withdrawal separately. | item, learner-session hours where measured | Each section and assessment occurrence with each term close | All applicable delivery terms and allocated preparation and close-out | ARC and documented in-scope remote activities | per reference flow | Distinct traced delivery events and completed-path reconciliation with withdrawal records |
| `campus_meters` | `campus_resources` | Facility operation | Meter, utility billing, room schedules, utilisation and building records | Meter boundary, reading and timestamp, room or account, observed loads and area-time, schedules, shared users, vacancy and baseline | Match physical meter series and submeter scope with actual room use. Resolve overlapping meters and split off other operations before assignment. Reconcile with water intake and recorded sewer or other fate where relevant. | kWh, m3, room hours, floor area multiplied by hours | Meter interval and billed interval, checked each participating term | Occupied and idle intervals, preparation, breaks and close-out for the same accounts | Campus, library or other actual ARC instructional locations | per reference flow | Reconciled meter totals, room links and support for each selected driver |
| `digital_measure` | `digital_delivery` | Digital service and device use | Platform provider disclosure, course activity logs, device tests and study records | Hosting location, metered supply, load and workload share, activity session, concurrent time, device state, measured watts, charging site, and actual required study or assessment | Link actual workload and class sessions to organisation, site and date. Sample representative learner devices with verified power and durations. Separate active, idle and charging boundaries so wall charging does not duplicate battery consumption. Match provider electricity and included networking before adding separate data. | kWh, W, hours and provider load driver in a validated physical unit | Per actual delivery mode and device stratum, across observed events | Study terms and linked hosted content preparation and retention periods | Actual hosting, network and learner device electricity supply regions | per reference flow | Reconciled metering boundaries, method of measuring use, provider coverage and sampling limits |
| `learner_travel_legs` | `required_learner_transport` | Required passenger transport and any substantiated direct vehicle inputs | Verified required activity, mode and journey record, route observation, vehicle log or scoped carrier inventory | Unique journey and leg key, linked required course or assessment, date, origin destination, mode, measured route kilometres, vehicle occupancy and attributable travellers, education purpose and any independent purpose for each passenger on the leg, observed fuel and carrier coverage if applicable | Cross-check actual course participation against anonymized journey logs or a representative documented sample, and obtain route distance and actual vehicle occupancy where relevant. Identify personal detours and record the purposes of individual passengers sharing a leg. Deduplicate shared vehicle trips, check operator or bundled service coverage, and select a transport service or direct vehicle inputs for each leg only once. Record the basis for any education-purpose share assigned to a passenger with mixed purposes. | km route distance, pkm passenger transport, vehicle-km vehicle distance, L actual gasoline where applicable | For observed necessary legs, with coverage checked for each relevant term or representative stratum | Applicable actual teaching, study and assessed participation dates | Actual origins, destinations, operators and vehicle use sites | per reference flow | Observed route and attribution, transport method and provider boundary, actual occupancy or fuel evidence and non-duplication check |
| `material_trace` | `learning_materials` | Material issue, retention and disposal | Purchasing, printing, inventory, weighing and waste recipient records | Paper grade, sheet dimensions, print sheets and spoilage, issue and inventory destinations, retention, reuse, discard mass, collection and treatment | Trace distinct lots or weigh reconciled streams. Tie course print jobs to actual instruction and assessment. Compare issues plus inventory change with retained, reused and discarded stock and correct ownership overlaps. | kg, sheet counts retained as source quantities | Each issue and waste recording interval | Relevant delivery terms and waste disposition window | ARC or actual supplier, learner and treatment locations | per reference flow | Mass balance with grade, sheet basis and destination evidence |
| `asset_service` | `capital_services` | Facility and equipment lifetime share | Asset register, maintenance, room bookings, use records and retirement documents | Asset identity, installation and retirement, physical inventory, upkeep and replacements, user activities, idle status and service-life denominator | Collect full life use across all users and relevant stages. Match observed cohort use with the same registered asset and physical driver. Record revisions to expected life or utilization and sensitivity for those assumptions. | Asset count, hours or another validated lifetime activity unit | For each material asset inventory and actual period of use | Installation, use, maintenance, replacements and end of life | Provider, learner or external service sites and all documented user groups | per reference flow | Lifetime and usage documentation matched to asset inventory and reported uncertainty |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `pathway_denominator` | Verified cohort pathway delivery | D equals the integer count of distinct learners with one documented complete in-scope delivery under the applicable curriculum. Reconcile learner-level paths and units of delivery before normalization. Awards, registrations, catalog contact hours and accumulated credits cannot determine D. | De-identified course and assessment evidence, governing catalog, actual participation and recognized-credit source | Integer D, complete delivered pathways | `arc-catalog-2024`, `arc-review-2022`, `nces-ipeds-2024` |
| `normalize_reconciled_amount` | All measurable material flows | For each materially distinct flow, sum the matched attributable collection quantities and divide by D. Include attributable failed attempts, canceled session overhead, makeup and withdrawals once, using the declared cohort and observation window. Separately reported partial delivery excludes both its quantity and its outputs from a fully delivered result only when the separated supply and pool are substantiated. Keep D positive and the complete pooled resource reconciliation auditable. | Actual material quantities, validated physical shares, cohort and D | Attributable amount in inventory unit per one completed delivery | `arc-catalog-2024`, `arc-review-2022`, `eu-pef-2021` |
| `check_grid_use` | Electricity by location and use | For an unmetered endpoint use the sum of measured watts times observed hours for included states, divided by 1000. Use observed wall charging in place of a battery-only estimate when available. Match separate hosting or building measurements to their own boundaries. Assign the resulting electricity by supply location and actual use share before normalization. | Registered meter readings or measured wattage and hours, charging site, host match | kWh per reference flow, distinct by documented physical supply | `arc-review-2022`, `arc-library`, `eu-pef-2021` |
| `calculate_required_person_distance` | Applicable observed passenger transport and direct vehicle model | For each distinct leg, multiply actual route km by the sum of passenger-specific education-purpose shares. Set the share to 1 for a passenger travelling exclusively for education and 0 for an unrelated passenger. Use a documented fractional share only for that same passenger’s mixed purposes on that leg. Exclude personal detours. For example, a 10 km leg with one education-only passenger and one unrelated passenger contributes 10 education pkm. Sum by mode and divide by D. For a direct vehicle model, record each vehicle leg once and allocate measured or matched vehicle exchanges using a documented physical driver. If using education passenger-km as that driver, divide the calculated education pkm by total actual pkm for the vehicle leg and apply that fraction once to the vehicle exchanges. Use either the passenger transport service or the direct vehicle inventory for a leg. | Actual route, unique leg and trip mode, observed passengers and each passenger’s education-purpose share, applicable measured vehicle data and positive D | pkm per mode and reference flow, or compatible direct vehicle physical amounts when used instead | `arc-catalog-2024`, `eu-pef-2021` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `pathway_audit` | Reference quantity | Verify actual title and approved requirements by the governing catalog. Review actual section and assessment records in each required term. Report completion, grading, award and transfer indicators on separate bases. | De-identified path audit, participation and assessment extracts, observed dates, catalog id, matches and discrepancies. |
| `physical_provenance` | Combined on-campus and remote services | Report measured and estimated electricity by physical, temporal and site scopes, how shared loads and overlaps were handled, travel treatment, and residual uncertainty. No modality share or student device or host load can be inferred from the historical review or public services pages. | Meter and scope reconciliation, episode matches, endpoint sample coverage, host boundaries and missing-use assessment. |
| `qualify_comparability` | Comparison with other studies | Report calendar coverage, applied pathway including accepted prior learning, modality and participation mix, geography, upstream and capital scope, and comparable separated excluded stages. Quantify material missing or uncertain shares through justified estimates or ranges and sensitivity. Withhold a complete comparison where material gaps remain unbounded. | Cohort and site disclosures, amount method and uncertainty documentation with sensitivity results. |

## 9. Validation Rules

| rule_id | applies_to | rule | source_ids |
| --- | --- | --- | --- |
| `validate_scope` | CPC and actual programme | Select this PCR only for the documented ARC academic Economics AA-T route. Verify the program edition. Reject stand-alone economics modules, vocational short-cycle training and later bachelor’s teaching as substitute products. | `un-cpc-3-2025`, `oecd-us-isced`, `arc-catalog-2024` |
| `validate_denominator` | Normalization and quantity | Fail a complete-delivery result when D is zero, missing, negative, nonfinite or fractional, when actual applicable teaching and assessed participation cannot be reconciled, or when teaching or assessment episodes are double counted. Do not substitute awards, grades, seat counts, nominal units or learning hours. | `arc-catalog-2024`, `arc-review-2022`, `nces-ipeds-2024` |
| `validate_shares` | Shared allocation and capital | Reject unscoped meters, duplicate activity, materially unexplained residual burden, unavailable causal denominators or shares outside zero to one. Shared shares across users plus evidenced residual must reconcile to the original pool. For included capital reject a lifetime denominator truncated to one study term or programme. | `arc-library`, `eu-pef-2021` |
| `validate_material` | Physical quantities and gaps | Require compatible property units, actual mode, site, record and time for material flows and verified destinations for attributed waste. Distinguish observed zero, irrelevant, excluded and unknown. If material off-campus, external hosted or campus loads are missing and cannot be bounded credibly, withhold a complete per-pathway inventory. | `arc-review-2022`, `arc-library`, `eu-pef-2021` |
| `validate_required_trip_inventory` | Passenger transport coverage and duplicate boundary | Reject required travel results with missing material travel, unverified modality assumptions or undocumented distance, occupancy or educational attribution. Do not estimate a commute for online participation without evidence of required travel. Verify that route legs and any bundled travel are counted once and that modelled public or private transport services do not overlap direct fuel, electricity or vehicle inventory of the same movement. Verify that passenger composition is applied once and distinguish it from a documented mixed-purpose share for the same passenger. | `arc-review-2022`, `eu-pef-2021` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | Foreground unit process or lifecycle model for one delivered ARC Economics AA-T academic pathway. |
| downstream_use | Use the per-pathway profile in an educational service study with the same applicable pathway completeness and stated conditions. |
| allowed_use | Model actual full ARC instruction and linked assessment, documented modes and locations, attributable study burden and matched resource shares. |
| excluded_use | No substitution for partial paths, occupational credentials, stand-alone assessment, transfer admission or subsequent bachelor’s teaching. Aggregate student aid or institutional statistics cannot replace measured delivery. |
| required_metadata | Provider and actual sites, catalog and cohort terms, applicable curriculum and recognized credits, teaching and assessment modes, learner study and required travel, actual supplies, shared use, capital and coverage gaps. |
| required_quality_disclosure | State which material flows are measured or estimated, the matched sites and time, original and allocated totals, supporting records, observed uncertainty and limitations for comparisons. |
| update_trigger | Reassess for catalog requirements, major or general education changes, new delivery modes, materially changed ICT or campus supply, allocation changes or a new study population. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| `un-cpc-3-2025` | official_guidance | [UNSD CPC Version 3.0 Explanatory Notes](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf), PDF p. 503, subclasses 92511 and 92512 and heading 92520 | Frozen classification boundaries and neighbours. |
| `oecd-us-isced` | official_guidance | [OECD Labour Market Relevance and Outcomes of Higher Education in Four US States](https://www.oecd.org/content/dam/oecd/en/publications/reports/2020/07/labour-market-relevance-and-outcomes-of-higher-education-in-four-us-states_faea8537/38361454-en.pdf), PDF p. 15, Table 1 US and international educational levels | American associate degree correspondence to ISCED level 5. Programme orientation comes from ARC’s curriculum. |
| `arc-catalog-2024` | official_guidance | [American River College Official Catalog 2024–2025](https://arc.losrios.edu/arc/main/doc/ARC03-Academics/ARC-Programs-and-Majors/catalog-archive/2024-25-catalog-20250101.pdf), PDF pp. 100 and 346, printed Economics p. 344 | Named Economics AA-T, customary major, statistics and calculus options, general education and transfer requirements for the catalog edition. |
| `arc-review-2022` | official_guidance | [ARC Economics 2022–23 Programme Review](https://ipp.arc.losrios.edu/ProgramReview/Details?UnitId=221&Year=2022), Goals and work accomplishments, named offering and reported ECON 302 and 304 instruction | Institutional offering and historical actual online teaching of the two core economics courses. No foreground quantity or default contemporary split. |
| `nces-ipeds-2024` | official_guidance | [NCES IPEDS 2024 Completions](https://nces.ed.gov/ipeds/datacenter/data/C2024_A.zip), C2024_a.csv, UNITID 109208, CIPCODE 45.0601, AWLEVEL 3, MAJORNUM 1 | Administrative institution and field-level attainment evidence only. Count of awards cannot normalize the delivered service. |
| `arc-library` | official_guidance | [ARC Library Computers, Printing, Scanning, and WiFi](https://arc.losrios.edu/student-resources/library/about-the-library/computers-printing-scanning-and-wifi), Computer Use, Chromebook and Calculator Checkout, Printing | Actual institutional service availability. Verify which students, assets and resources the studied pathway used. |
| `eu-pef-2021` | official_guidance | [European Commission Recommendation 2021/2279 PEF method](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:02021H2279-20211230), Annex I, PDF pp. 54, 59 and 87 | General transport parameters, capital relevance and subdivision and physical allocation principles. No ARC environmental quantity. |
