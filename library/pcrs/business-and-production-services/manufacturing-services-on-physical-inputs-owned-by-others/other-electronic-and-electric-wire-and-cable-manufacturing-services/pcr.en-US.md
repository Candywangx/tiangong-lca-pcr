---
pcr_id: pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electronic-and-electric-wire-and-cable-manufacturing-services
language: en-US
status: candidate
content_maturity: authored_methodology
translation_status: canonical
sync_with: pcr.zh-CN.md
---

# Toll insulation of customer-owned copper wire

## 1. Scope and Applicability

Use this PCR for separately paid factory conversion of already-drawn bare copper conductor and principal insulation compound owned by the commissioning customer into one declared grade of new, single-conductor insulated low-voltage wire for civilian electrical equipment. The wire is released on a spool without connectors or further assembly. The customer retains title to both principal inputs and the finished wire. The service starts with matched intake and lot assignment at the conversion site and ends at the first documented factory release of conforming wire into the customer's custody or designated pickup stock.

UN CPC Division 88 defines the transaction through input and output ownership and the fee for conversion. The wire subclass refers back to that note. ISIC Rev. 4 class 2732 identifies insulated copper wire manufacture and distinguishes wire drawing and assembled cable sets. New England Wire Technologies documents toll insulation of a customer's bare conductor and discusses customer-supplied insulation or resin as a separate possibility. Its ordinary made-to-order business also uses stocked materials. Neither an example nor a custom order establishes eligibility for a particular lot. Verify the conversion charge and title to the copper, insulation and output from that lot's contract and custody records. The US EPA manufacturing study supports separating the insulation operation, testing and spool handling from integrated cable manufacture. Its broader cable inventories and comparative assumptions supply no default site quantities for this service. See `unsd-cpc3-notes-2025`, `unsd-isic4-insulated-wire`, `new-england-wire-toll`, `new-england-wire-custom-orders` and `us-epa-wire-lci-2008`.

Exclude supplier-owned principal materials or sales of finished wire, copper production and drawing, polymer production or upstream compounding, optical fibre, winding wire, separately jacketed or assembled cable, terminated leads, harnesses and wiring devices, equipment assembly, repair and re-insulation of used wires, and field installation. Keep outbound transport, service life and end of life in separate study stages.

## 2. Product Category Identity

| Field | Value |
| --- | --- |
| canonical_pcr_id | pcr.business-and-production-services.manufacturing-services-on-physical-inputs-owned-by-others.other-electronic-and-electric-wire-and-cable-manufacturing-services |
| classification_refs | The CPC 3.0 reference in the manifest is narrower than the listed manufacturing-services subclass. See the canonical mapping for the acceptance decision. |
| covered_products | Paid insulation conversion of owner-issued pre-drawn bare copper and owner-issued ready-to-use principal insulation into one declared grade of new civil low-voltage wire, released as a single insulated conductor on a spool. |
| excluded_products | Finished wire made for sale on provider-owned principal inputs, upstream conductor and compound production, optical fibre, winding wire, cable or harness assembly, wiring-device or final equipment manufacture, field work and repair. |
| representative_product | Factory-released conversion service measured by the accepted length of a single copper conductor with one declared primary insulation. |
| production_route | Customer-owned lot receipt, inventory transfer to the insulation line, primary insulation application, cooling, documented inspection, spooling and factory release. |
| market_state | Accepted fee-based manufacturing service at the factory gate; the insulated wire is a separate traceable physical handoff of owner property. |

## 3. Reference Flow

| Field | Value |
| --- | --- |
| What | Completed paid primary insulation conversion for one declared grade of customer-owned copper wire. |
| How much | 1 m of uniquely accepted insulated wire at factory spool release. |
| How well | Meets the lot's declared conductor geometry, voltage rating, insulation and dimensional requirements and specified electrical acceptance, supported by release evidence. |
| How long or cycle | One closed production and release cohort, including attributable preparation, retries and internal handling through first accepted release. |
| reference_flow_link | reference_product |

| Field | Value |
| --- | --- |
| Reference amount | 1 |
| Reference product flow | Accepted toll insulation service for customer-owned copper wire |
| Reference flow property | Length `838aaa23-0117-11db-92e3-0800200c9a66` |
| Reference unit group | Units of length `838aaa22-0117-11db-92e3-0800200c9a66` |
| Reference unit | m |
| Required qualifiers | customer title and separate conversion charge by order; owner receipt and conductor and compound lot IDs; one wire grade and applicable acceptance specification; conductor construction and nominal cross-section; insulation compound grade and finished diameter; declared low-voltage rating and unterminated spool configuration; site, line and reporting period; unique accepted spool and segment identities, release date and authority; evidence of gross, tare and net wire mass; utility and residual boundary and data coverage |

## 4. Measurement and Unit Rules

| rule_id | Applies to | Required property | Required unit | Rule |
| --- | --- | --- | --- | --- |
| `accepted_wire_length` | reference_product | Length `838aaa23-0117-11db-92e3-0800200c9a66` | m | Sum the non-overlapping lengths released once for the same grade and cohort. Confirm spool and segment lineage through respooling and rework. Use a calibrated and verified counter record reconciled with the authorized release, with measured exclusions for samples, offcuts and rejected or held length. Preserve the source unit, conversion and measurement uncertainty. |
| `net_wire_mass` | accepted_wire_transfer | Mass | kg | Determine net wire mass from measured gross spool assembly less matched spool and separable packaging tare. Record applicable measurement conditions and scale control. Derive linear mass only from matched accepted net mass and length of the same construction and cohort. Commercial length, nameplate mass and wire diameter alone are insufficient for a conversion. |

## 5. System Boundary

### Boundary Abstraction

| Field | Value |
| --- | --- |
| declared_starting_condition | Accepted intake of already-drawn bare copper conductor and prepared principal insulation compound owned by the commissioning customer, with grade and owner lot identified. |
| starting_condition_role | Physical material inputs to a fee-based conversion. Record quantities and custody separately from the billed service. |
| product_classification_scope | First primary insulation of a new unassembled single-conductor copper wire under a separately paid manufacturing order. |
| recursive_input_rule | Record the already-drawn conductor and prepared compound as incoming material. Preserve traceable intermediate segments, rework and recirculation as internal movements. |
| upstream_dataset_requirement | Identify material production, energy and water providers and treatment pathways relevant to study scope. When the customer model already supplies the burdens for the same copper or compound lot, link the quantities and include the upstream inventory once. |
| disclosure | Declare separation from other operations, ownership at receipt and release, site and period, release status and accepted segments, packaging and utility coverage, and the destination or held status of each residual. |

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `boundary_title_and_gate` | eligibility and release | Match written service terms and the separate charge to owner-issued principal materials and retained output title. End the conversion inventory at the first authorized conforming spool release. Keep the physical wire transfer and service output linked by order, lot and release ID. | `unsd-cpc3-notes-2025`; `new-england-wire-toll`; `new-england-wire-custom-orders` |
| `boundary_conversion` | site operations | Include attributable in-plant handling, preparation and startup, insulation and cooling, ordinary lot inspection and testing, actual in-scope rework, winding, marking and release packaging where used. Separate drawing, compounding, cable assembly or jacketing, and other products on shared equipment. | `unsd-isic4-insulated-wire`; `us-epa-wire-lci-2008` |
| `boundary_residuals` | residuals and releases | Record waste at actual handoff to treatment or recycling, with ownership and evidence of the receiver. Reconcile held stock and internal reuse separately. Classify piped or hauled process wastewater sent to a treatment provider as a technosphere transfer. Record directly discharged substances by individual substance and receiving compartment from applicable site evidence. Record direct air emissions only through evidence for the declared line and period. | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |

## 6. Process Inventory Structure

### Process Map

| process_id | process_name | inclusion | inclusion_condition | role | quantitative_reference |
| --- | --- | --- | --- | --- | --- |
| `toll_wire_insulation` | Toll insulation and factory spool release | required | Closed cohort at one site for one declared wire grade, with evidenced title, service charge and accepted lot release. | Foreground conversion with physical custody and shop utility records. | `reference_product` |

This is one foreground process. Preserve distinct ledgers for receiving, batch activity, inspection, spooling and fate. The PVC compound and plywood spool cards apply where those exact materials are used. For other grades and packaging, use an atomic exchange for the actual material and record each additional input, waste and material release separately. Determine any dated absence from evidence. The published cable study does not supply transferable ranges for this service's material yield, water, energy, emissions or scrap.

### Process: Toll insulation and factory spool release (`toll_wire_insulation`)

#### Inputs

##### Product flows

###### Already-drawn bare copper conductor (`bare_copper`)

Record the gross copper assigned to this cohort from owner receipts or opening owner stock, counted once. Keep unused outward returns, on-site stock and copper actually used distinct.

- Selected flow: Already-drawn bare copper conductor
- Flow property / unit: Mass / kg
- Amount rule: Gross traceable bare copper assigned once to the cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `new-england-wire-toll`; `us-epa-wire-lci-2008`

###### Ready-to-use PVC wire insulation compound (`pvc_insulation`)

Use this card for a declared PVC grade only. Record the gross prepared compound assigned to the cohort from owner receipts or opening owner stock, counted once. Track unused outward returns and internal regrind separately.

- Selected flow: Ready-to-use PVC wire insulation compound
- Flow property / unit: Mass / kg
- Amount rule: Gross traceable prepared PVC compound assigned once to the cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `new-england-wire-toll`; `us-epa-wire-lci-2008`

###### Purchased grid electricity delivered to the wire insulation site (`grid_electricity`)

Account for paid conversion, startup, attributable handling and inspections, and measured shared support. Keep the actual supply and metering basis visible.

- Selected flow: Purchased grid electricity delivered to the wire insulation site
- Flow property / unit: Energy / kWh
- Amount rule: Non-overlapping attributable electricity meter total for the cohort divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

###### Mains water supplied for line cooling (`mains_water`)

Apply when mains water is the actual make-up supply. Count fresh make-up only. Record recirculated quantities separately for water reconciliation.

- Selected flow: Mains water supplied for line cooling
- Flow property / unit: Volume / m3
- Amount rule: Attributable measured line make-up from the mains divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

###### Plywood wire dispatch spool (`plywood_spool`)

Use where this spool type is issued for release. Record actual tare fully. For reusable stock, attribute a supported share of spool supply using documented cycles or replacement records.

- Selected flow: Plywood wire dispatch spool
- Flow property / unit: Mass / kg
- Amount rule: Single-use spool mass or evidenced reusable spool share divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

#### Outputs

##### Product flows

###### Accepted toll insulation service for customer-owned copper wire (`reference_product`)

The paid manufacturing service is recognized for the first authorized release of the eligible length. The measured owner wire transfer below records the linked physical output.

- Selected flow: Accepted toll insulation service for customer-owned copper wire
- Flow property / unit: Length / m
- Amount rule: 1 m
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `new-england-wire-toll`; `us-epa-wire-lci-2008`

###### Accepted single-conductor insulated copper wire returned to its owner (`accepted_wire_transfer`)

Physical output of the same delivered service, in retained owner title. Identify it separately by spool and release ID to link the owner's material inventory. Use it as a physical transfer balance without duplicating the conversion inventory.

- Selected flow: Accepted single-conductor insulated copper wire returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Measured net wire mass for the accepted spool segments divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `us-epa-wire-lci-2008`

###### Unused pre-drawn bare copper conductor returned to its owner (`unused_copper_return`)

Apply to material documented as still usable and actually returned outside the foreground process. Internal stock and copper waste have separate ledger positions.

- Selected flow: Unused pre-drawn bare copper conductor returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Matched return weight for usable bare conductor divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `new-england-wire-toll`

###### Unused ready-to-use PVC wire insulation compound returned to its owner (`unused_pvc_return`)

Apply to the returned declared PVC grade where retained usable condition and a material return are documented. Record process purge separately as residue.

- Selected flow: Unused ready-to-use PVC wire insulation compound returned to its owner
- Flow property / unit: Mass / kg
- Amount rule: Matched return weight for usable PVC insulation compound divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `unsd-cpc3-notes-2025`; `new-england-wire-toll`

##### Waste flows

###### Uncoated copper conductor scrap from insulation conversion (`bare_copper_scrap`)

Identify bare copper offcuts from conversion by originating lot and actual disposition. Record crossing of the waste boundary only on documented handoff.

- Selected flow: Uncoated copper conductor scrap from insulation conversion
- Flow property / unit: Mass / kg
- Amount rule: Verified mass of transferred uncoated copper scrap divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

###### PVC insulation compound purge scrap (`pvc_purge_scrap`)

Distinguish compound-only startup or purge scrap from insulated offcuts. Record outward waste when actually transferred. Keep internal reuse and unresolved stock in the disposition ledger.

- Selected flow: PVC insulation compound purge scrap
- Flow property / unit: Mass / kg
- Amount rule: Mass supported by a matched transfer record divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

###### Rejected insulated copper wire scrap (`insulated_wire_scrap`)

Track this mixed waste once at handoff, then separate its copper and polymer fractions as balance evidence. Keep the component amounts out of the exchange total for the same waste.

- Selected flow: Rejected insulated copper wire scrap
- Flow property / unit: Mass / kg
- Amount rule: Measured mass of transferred insulated wire scrap divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

###### Wire line cooling wastewater sent to treatment (`cooling_wastewater`)

Use only where the used cooling water crosses the gate to a treatment provider. Record the receiving route and any measured coverage gap.

- Selected flow: Wire line cooling wastewater sent to treatment
- Flow property / unit: Volume / m3
- Amount rule: Attributable treatment transfer from flow measurement or documented volume records divided by Q.
- Value mode: Calculated (`calculated_value`)
- Specificity: Site-specific (`site_specific`)
- Normalization basis: per 1 m reference flow
- Basis kind: Reference flow (`reference_flow`)
- Evidence kind: Method formula (`method_formula`)
- Sources: `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010`

## 7. Allocation and Co-product Handling

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `allocation_direct_then_driver` | shared equipment and facility resources | Assign metered, weighed or traced quantities to the conversion cohort directly wherever subdivision is available. For the remaining shared load, use a causal driver supported by concurrent records, such as metered representative line load by operating state and recorded duty. Reconcile individual shares to the same meter interval, including other work and unassigned load. Reject an unsupported share based solely on throughput, floor area or price. | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |
| `allocation_rework` | setup, scrap and rework | Retain attributable start-up, test pieces, failed material and rework in the numerator of the closed cohort while counting only the first release of each accepted segment. For unreleased work carried into a later cohort, debit separately traced material and activity from the sending cohort and carry them forward once. Keep any unseparated shared burden in its original cohort and disclose the limit. A wholly failed run has no service output. Assign its burden to the same documented campaign if attributable or retain it separately with a disclosed reason. | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |
| `allocation_custody_and_recovery` | wire and residual handoffs | Store accepted wire as the physical embodiment of the service. Avoid allocating the same conversion burden between its length and its physical transfer or counting the burden twice in a linked owner model. Keep reusable owner stock and waste returns separate. An external recycler receipt alone does not establish a useful co-product or a substitution credit. For an independently useful documented co-output, identify its function and recipient, test subdivision and disclose any separately justified allocation. | `unsd-cpc3-notes-2025`; `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |

## 8. Foreground Data Collection, Calculation, and Quality Rules

### Data Collection Protocols

| protocol_id | process_id | flow_role | record_type | raw_fields | collection_method | unit | frequency | temporal_coverage | site_scope | aggregation_rule | quality_evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cp_title_release` | toll_wire_insulation | paid order, custody and accepted length | contract, issue ticket, length record, gauge and electrical checks and release authorization | charge and order reference, owner, conductor and compound lots, grade, line, spool ID, segment lineage, counter readings and unit, check outcome, release date, status and approver | Match contract and issue or return records to measured and checked segments and final authorized release. Reconcile rewind, partial release, later void and duplicate records. | m and dated identifiers | each order, lot and spool release | intake through first release and disposition closeout | conversion site, release point and designated stock | sum unique eligible accepted length; separately track unaccepted length and held spools | matched order and custody documents, counter calibration and check, QA and signed release |
| `cp_material_balance` | toll_wire_insulation | material usage and net wire mass | stock, dispensing, scale and lot records | opening and closing stocks by owner, lot and location, receipts, applied compound, returns, spool gross and tare, separable packaging tare, accepted net wire, measured component mass or verified representative measurements, in-process and residual masses | Weigh or use controlled matched scale and dispensing records. Track copper and compound separately and partition mixed scrap or insulated output only from traceable measured composition or matched representative evidence. | kg by material | receipt, issue, shift or lot close, scrap and release | same closed accepted cohort including supported carryovers | stores, line, WIP and release point | reconcile separate material balances, retaining unassigned differences | scale and tare control, quantity and composition provenance, inventory closure and retained title |
| `cp_utilities` | toll_wire_insulation | electricity, water and actual additional utilities | meter, bill and duty logs | site, line meter ID and intervals, unit, imported electricity, delivered water and blowdown, distinct operating states, duty and competing use, any other metered carrier | Match submeter increments to operation and reconcile against supply. Use evidenced physical drivers for shared load and distinguish recirculation, measured make-up, discharge and evaporation or hold-up. | kWh, m3 or verified unit by carrier | meter interval and operating shift | same cohort and any assigned shared meter period | line, testing, release equipment and attributable site support | sum attributed non-overlapping totals by individual utility and report unsupported amounts | meter coverage and calibration, site reconciliation, water balance and shares |
| `cp_residual_release` | toll_wire_insulation | material fates and direct releases | segregation log, scale tickets, transfer manifests and release monitoring | residual lot and quantity, separated material and mixed scrap component split, reuse and held stock, receiver and receipt, destination, classification, monitored substance, receiving compartment, time and quantity | Match tagged residuals to reuse or stock, return or actual receiver. Trace treatment volumes to the handoff and separately identify any direct emission from measured records or a documented calculation. | kg by material or substance, m3 by water transfer | each originating batch, disposition and material release observation | origin within cohort; subsequent fate linked to original date and quantity | line, residual storage and actual site boundary points | classify each fate once and preserve uncertainty and missing coverage | destination receipt, traceable held stock, measurement or calculation provenance |
| `cp_spool_packaging` | toll_wire_insulation | spool and outbound packaging | spool return, purchase, tare and release logs | spool identity and type, material and tare, release and return dates, actual cycles, separate packaging quantities and material | Match the spool to the release, collect actual component tare and packaging consumption, and verify any return or reuse. | kg by material and documented spool cycles | each attributable release and return | same cohort plus evidenced spool life for reusable stock | release station and spool custody record | sum single-use packaging and attributable reusable spool share by material | scales, packaging records, verified reuse or return history |

### Calculation Rules

| rule_id | Applies to | Formula or rule | Inputs | Output | source_ids |
| --- | --- | --- | --- | --- | --- |
| `calc_unique_length` | reference_product | Let Q be the sum in metres of the non-overlapping released segments from the declared cohort, counted once after conversion of recorded units. Require Q greater than zero. Exclude held and rejected segments, cut samples, rewind duplication and releases voided before handoff. | cp_title_release, traceable segment ledger and acceptance status | positive accepted length Q in m | `us-epa-wire-lci-2008` |
| `calc_wire_and_stock` | copper and compound balance and accepted wire | Net wire mass is gross spool assembly mass less measured spool and separable packaging tare. Derive measured linear mass as net wire mass divided by the matched accepted length. For copper and compound separately, subtract closing stock, unused outward returns, accepted embodied mass and classified outward rejects, samples and losses from opening stock plus receipts. Include and label usable, held and work-in-process quantities in opening or closing stock. Internal reuse cancels in the boundary balance. Count each material movement once and retain unassigned differences as balance gaps. | cp_material_balance, cp_title_release, cp_residual_release and matched composition evidence | net wire mass, linear mass, independent component balances and residual differences in kg | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |
| `calc_utility_and_fate` | site resources and residuals | Sum attributable purchased electricity and make-up water from reconciled meter intervals plus evidenced shared shares. Reconcile distinct water destinations to supply, stock changes and documented losses. Derive waste by actual transferred quantity and follow a separate ledger for retained, reused or returned material. Classify substance releases at the receiving compartment using applicable inventory evidence. | cp_utilities, cp_residual_release, verified supplies and outlets | electricity in kWh, make-up and treatment water in m3, waste mass and any actual substance releases | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |
| `calc_normalized_inventory` | all foreground inventory rows | Divide each attributed non-reference exchange total by Q once. Use each exchange's own numerator unit and retain utility and residual splits. Include the closed cohort's attributable setup, unsuccessful attempts, testing and rework and its net documented carryover under the allocation rule. | Q greater than zero; reconciled cohort activities, materials, residuals and packaging | each exchange per 1 m reference flow | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |

### Data Quality Requirements

| requirement_id | Applies to | Requirement | Evidence |
| --- | --- | --- | --- |
| `dq_scope_acceptance` | contract, grade and denominator | Retain an auditable link between the conversion fee, both owner-issued principal inputs and retained output title. Use the same specification and cohort for the denominator and numerator. Retain checks for conductor identity, finished dimensions, electrical acceptance and authorized release. | service order and itemized fee, owner custody ledger, specification ID, counter calibration, check results and release IDs |
| `dq_balances_and_fates` | material, utility and residual completeness | Reconcile copper and compound separately and distinguish material loss from scale or inventory uncertainty. Trace rejects, return, held and work-in-process materials and separately capture actual waste destination, water transfer and substance release coverage. Quantities with unresolved material discrepancies stay under review. | calibrated weight and tare, meter verification, stock reconciliation, returned material records, treatment receipts and gap log |
| `dq_native_and_transfer` | inventory and downstream use | Verify a native service flow compatible with Length and verify every reported atomic exchange and required provider or receiving compartment before interoperable release. Label unsupported field coverage and make the physical transfer link visible to prevent duplicate load. | native row and support chain, recipient or provider evidence, cohort records and coverage matrix |

## 9. Validation Rules

| rule_id | Applies to | Rule | source_ids |
| --- | --- | --- | --- |
| `validate_transaction` | in-scope conversion | Verify a separate manufacturing fee, retained customer ownership of conductor, principal insulation and output, and evidence for one new unassembled civilian wire grade. Hold scope when title, grade or the boundary of separately classified work is unresolved. | `unsd-cpc3-notes-2025`; `unsd-isic4-insulated-wire`; `new-england-wire-toll` |
| `validate_length_and_tare` | normalization | Reproduce positive Q from unique spool and segment release evidence. Compare counter and release records, and reconcile rework lineage and sample, reject and hold exclusions. Reproduce accepted kg and any linear mass from the matched gross, tare and accepted length. Reject unverified standard spool length or theoretical mass as substitutes. | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |
| `validate_activity_and_fates` | numerator coverage | Verify matched reporting periods, non-overlapping shared shares, separate copper and resin balances, packaging and distinct waste fates. Review unexplained differences against documented measurement uncertainty. Treat missing material coverage as unresolved and identify evidenced zeros and omitted flows separately. | `us-epa-wire-lci-2008`; `eu-ilcd-general-lca-2010` |
| `validate_dataset_release` | interoperable inventory | Require matched native exchange identities, applicability, quality and provider evidence. Verify the linkage of owner material provision and finished wire receipt to the service so the same manufacturing or upstream inventory is included once. Hold release for unresolved material inputs, outputs, waste fate or release coverage. | `unsd-cpc3-notes-2025`; `eu-ilcd-general-lca-2010` |

## 10. Published Dataset Profile

| Field | Value |
| --- | --- |
| dataset_role | secondary_dataset |
| downstream_use | Service conversion inventory per accepted metre of one specified civilian copper wire grade, linked to the separately tracked owner material transfer. |
| allowed_use | A representative gate-to-gate inventory when site, grade, owner supply, route, acceptance, boundary, metering and fate evidence fit the receiving study. |
| excluded_use | Traded finished wire inventory, combined cable or harness manufacturing, conductor or compound production, repair, installation, product certification and service-life claims. |
| required_metadata | Order and payment scope, input and output title, lot and site, grade and geometry, release trace, accepted length and net mass, testing criteria, allocation and background provider links. |
| required_quality_disclosure | Coverage and uncertainty of length, tare, component balances and utilities; other work and unassigned amounts; held stock, outlet and direct release evidence; unresolved native flow identities and limits on representativeness. |
| update_trigger | Change in title or service agreement, wire grade or acceptance method, production or metering scope, spool policy, provider, residual fate or documented environmental coverage. |

## 11. Data Sources

| source_id | type | reference | used_for |
| --- | --- | --- | --- |
| unsd-cpc3-notes-2025 | official_guidance | [UN Statistics Division, CPC Version 3.0 Explanatory Notes, 30 June 2025, PDF pp. 473 and 482](https://unstats.un.org/unsd/classifications/Econ/Download/In%20Text/CPC_Ver_3.0_Exp_Notes_30Jun2025.pdf) | Division 88 ownership, contract fee and subclass boundaries. |
| unsd-isic4-insulated-wire | official_guidance | [UN Statistics Division, ISIC Rev. 4 class 2732](https://unstats.un.org/unsd/classifications/Econ/Detail/EN/27/2732) | Distinction between insulated copper wire manufacture, drawing and cable assemblies. |
| new-england-wire-toll | literature | [New England Wire Technologies, Customer Supplied Materials and Toll Orders](https://newenglandwire.com/products/customer-supplied-materials-and-toll-orders/) | First-party evidence of insulating a customer's bare conductor under toll manufacturing and discussion of the customer-supplied insulation option. |
| new-england-wire-custom-orders | literature | [New England Wire Technologies, FAQs, General Questions](https://newenglandwire.com/faqs/) | Ordinary custom orders and the provider's raw-material inventory, requiring independent lot title evidence. |
| us-epa-wire-lci-2008 | literature | [US EPA Design for the Environment, Wire and Cable Insulation and Jacketing, EPA 744-R-08-001, 2008, sections 1.3.2 and 2.2](https://www.epa.gov/sites/default/files/2014-01/documents/wire_lca_full.pdf) | Inventory structure for insulation application, utilities, spool inspection and scrap fates. Its integrated cable results and omitted copper upstream stages are not this service boundary or a transferable quantity range. |
| eu-ilcd-general-lca-2010 | official_guidance | [European Commission JRC, ILCD Handbook, General guide for LCA, JRC48157, 2010](https://publications.jrc.ec.europa.eu/repository/handle/JRC48157) | General foreground collection, boundary and subdivision and allocation principles. |
