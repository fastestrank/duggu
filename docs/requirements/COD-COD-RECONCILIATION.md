# Duggu — COD Reconciliation Requirements

## 1. Status

**Planning status:** Draft requirement catalog derived from accepted product decisions.

This draft catalog makes the approved MVP Cash on Delivery (COD) collection, liability visibility, and Admin-recorded remittance reconciliation boundary testable. It does not select a payment provider, bank/UPI provider, accounting system, tax treatment, or COD-evidence verification process. It remains explicitly in **Draft** status pending the resolution of identified open policy blockers.

## 2. Purpose and Authority

This catalog translates [`docs/workflows/cod-reconciliation.md`](../workflows/cod-reconciliation.md) into stable, traceable MVP requirements for the handoff from a confirmed delivered COD order to Rider cash-liability visibility and Admin-recorded remittance reconciliation.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the approved order, delivery, and payment requirement catalogs ([`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), [`DEL-DELIVERY-LIFECYCLE.md`](DEL-DELIVERY-LIFECYCLE.md), [`PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md)), the Rider and Admin specifications ([`docs/product/rider/01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md), [`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md)), and accepted decisions D-015, D-040 through D-045, D-048, D-053 through D-056, and D-062 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

Every requirement below cites its controlling decision(s) and workflow/specification source.

## 3. Scope Boundary

### In scope

- **COD Selection as Payment Basis:** Buyer selection of COD at checkout, with cash collection due only upon a confirmed `Delivered` outcome verified by customer OTP.
- **Rider Liability Visibility:** Calculation and display of current COD cash owed to Duggu, itemized list of contributing COD orders, and deposit/remittance history in the Rider interface.
- **Admin Reconciliation Controls:** Operational visibility for authorized Admins (Finance Admin and Super Admin) of fleet-wide COD liability, contributing orders, and deposit history; manual recording and reconciliation of Rider remittances made by cash, UPI, or bank transfer.
- **Strict Separation of Liabilities:** Enforced isolation of COD cash liability from Rider weekly earnings calculations and weekly settlement payouts (no automated offsetting per D-015, D-053).
- **Exception & Non-Delivery Handling:** COD treatment during order cancellations, Vendor rejections, no-rider auto-cancellations, delivery failures (customer unavailable, COD refusal), and post-order item unavailability.
- **Audit & Privacy Compliance:** Chronological, attributable audit trail for all COD lifecycle and reconciliation events; strict protection of Buyer and Rider personal telephone numbers (D-056).

### Out of scope

- **Provider Selection:** Selection of payment gateways, banking partners, UPI aggregators, wallet services, or ERP/accounting platforms.
- **Implementation Design:** Cash-handling mechanics, physical drop-off locations, banking API integrations, database schemas, event architecture, or UI/UX design.
- **Automated Settlement & Offsetting:** Automated payouts to Riders or Vendors, automated deduction of COD cash from Rider earnings, or algorithmic netting across financial balances.
- **Evidence & Verification Policy:** Detailed deposit slips/receipt verification rules, automated bank-feed matching, shortage/overage dispute workflows, or fraud/loss penalties (flagged as open blockers).
- **Tax & Compliance:** GST calculation, invoice generation, tax document numbering, or statutory tax withholding (deferred to dedicated pre-release specification per D-048).
- **Other Lifecycle Domains:** Order checkout validation, cancellation eligibility rules, Rider dispatch algorithms, customer OTP generation, or support-ticket SLA management.

### Product policy versus implementation detail

| Product policy fixed by source | Intentionally not specified here (Deferred/Implementation) |
|---|---|
| COD is required alongside online payment; the Rider collects cash upon confirmed delivery and remits/deposits it to Duggu (D-015). | Physical collection protocols, bag security, cash deposit points, or banking integration architecture. |
| COD cash is collectible only after confirmed delivery with customer OTP proof; non-delivered, rejected, or cancelled orders create no cash collection obligation (D-015, D-041, D-053). | Exact database trigger names, event-bus mechanics, or client caching strategies. |
| Rider and authorized Admin see current cash owed, contributing orders, and remittance/deposit history; Admin manually records and reconciles cash, UPI, or bank-transfer remittances (D-053). | Exact balance calculation queries, reconciliation status state machines, UI layout, or OCR receipt scanning. |
| COD liability is strictly separated from Rider earnings and weekly Rider settlements; automatic offsetting is prohibited in MVP (D-015, D-053). | Whether and how a future accounting system or manual adjustment workflow reconciles persistent unremitted cash balances. |

## 4. Logical COD Reconciliation Model

The following is a product-level model, not a prescribed database, ledger, API, or provider design. Implementation may use different persisted/API names only if it preserves the stated business meaning, ownership, and audit trail.

```text
Buyer selects COD at checkout
→ Order records COD basis (no prepaid charge)
→ Fulfillment progresses (Vendor acceptance, preparation, Rider assignment, pickup, out-for-delivery)
→ Confirmed Delivered outcome (verified by customer OTP)
→ Cash collection becomes due; Rider collects COD cash
→ Delivered COD order contributes to Rider's current cash owed to Duggu
→ Rider & Admin visibility (total cash owed, contributing orders, remittance history)
→ Rider remits funds via Cash, UPI, or Bank Transfer
→ Authorized Admin (Finance Admin / Super Admin) records & reconciles the remittance
→ Current liability presentation & remittance history update accordingly
```

### Core Model Principles:
1. **Selection ≠ Collection:** Recording COD at checkout establishes the payment basis; it does not constitute cash collection or liability accrual.
2. **Delivery Gate:** Only a confirmed `Delivered` outcome (backed by customer OTP proof per D-041) triggers the physical cash collection requirement and accrues COD liability to the assigned Rider.
3. **Zero Liability on Non-Delivery:** Any order that terminates prior to confirmed delivery (e.g., Vendor rejection, customer cancellation, no-rider auto-cancel, COD refusal, customer unavailable) creates zero COD cash collection obligation and zero liability contribution.
4. **Independent Financial Tracks:** COD cash liability and Rider weekly earnings exist in distinct operational domains. Recording a COD collection or reconciling a deposit must never mutate Rider earnings or trigger an automated settlement payout.

## 5. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| COD-001 | At checkout, the system shall record COD as the selected payment basis without creating a prepaid charge. COD cash collection shall become due only after a confirmed `Delivered` outcome verified by customer OTP. | D-015, D-041, D-053; [`payment-lifecycle.md`](../workflows/payment-lifecycle.md) §§1–2; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §2; [`PAY-001`](PAY-PAYMENT-LIFECYCLE.md#L66), [`PAY-003`](PAY-PAYMENT-LIFECYCLE.md#L68); [`ORD-002`](ORD-ORDER-LIFECYCLE.md#L59); [`DEL-008`](DEL-DELIVERY-LIFECYCLE.md#L64), [`DEL-015`](DEL-DELIVERY-LIFECYCLE.md#L71) | An eligible COD order records COD and zero prepaid charge or refund result. Vendor acceptance, Rider assignment, pickup, or out-for-delivery alone does not mark it cash-collected; confirmed delivery with OTP proof produces the COD collection handoff and liability creation. |
| COD-002 | On confirmed delivery of a COD order, the system shall make the assigned Rider’s COD cash liability visible as current cash owed to Duggu and identify the delivered COD order as a contributing order. | D-015, D-053; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §§2–3; [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md) §2; [`PAY-003`](PAY-PAYMENT-LIFECYCLE.md#L68); [`DEL-008`](DEL-DELIVERY-LIFECYCLE.md#L64), [`DEL-015`](DEL-DELIVERY-LIFECYCLE.md#L71) | A COD order with the required delivered proof appears exactly once in the assigned Rider’s current-cash-owed view and contributing-order records. A prepaid delivered order does not appear as COD liability. |
| COD-003 | The Rider app shall allow the Rider to view the total COD cash currently owed to Duggu, the individual COD orders contributing to that balance, and that Rider’s deposit/remittance history. | D-053; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §3; [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md) §§2, 5 | The Rider view presents a current cash-owed total, itemized contributing COD orders, and remittance/deposit history without presenting Rider earnings or weekly settlement as an automatic deduction or offset. |
| COD-004 | The Admin platform shall allow authorized Admins (Finance Admin and Super Admin) to view Rider COD liability, contributing COD orders, and Rider remittance/deposit history across all riders. | D-043, D-053; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §3; [`01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md) §§2–3; [`ORD-016`](ORD-ORDER-LIFECYCLE.md#L73) | An authorized Admin can inspect, filter, and review Rider COD liability, contributing-order lists, and remittance-history context across the fleet. Unauthorized roles cannot access financial reconciliation controls. |
| COD-005 | The system shall allow an authorized Admin to record and reconcile a Rider remittance made by cash, UPI, or bank transfer, retaining the remittance method, amount, and accountable Admin action in the COD history. | D-045, D-053; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §§2–3; [`01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md) §3 | An authorized Admin can record and reconcile a remittance using Cash, UPI, or Bank Transfer. The resulting history identifies the method, amount, responsible Admin ID, and timestamp, preserving full audit history without deleting or overwriting contributing order records. |
| COD-006 | After an Admin-recorded reconciliation action, the system shall update the Rider’s current-cash-owed presentation and remittance/deposit history to reflect that recorded reconciliation without prescribing internal calculation mechanics or state names. | D-045, D-053; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §§2–3; [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md) §2 | Following reconciliation, the updated liability is reflected in both Rider and Admin interfaces, and the remittance appears in the remittance history. The requirement does not mandate automatic bank verification or specific ledger schemas. |
| COD-007 | The system shall maintain COD cash liability strictly separate from Rider earnings and weekly Rider settlements. It shall not automatically offset COD cash owed against Rider earnings or create a Rider settlement payout from a COD reconciliation action. | D-015, D-053, D-055; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §2; [`settlements.md`](../workflows/settlements.md) §4; [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md) §§2–3; [`DEL-015`](DEL-DELIVERY-LIFECYCLE.md#L71); [`SET-008`](SET-SETTLEMENTS.md) | A Rider's COD liability balance and weekly earnings/settlement records remain completely distinct. Recording a COD collection or reconciling a remittance does not alter weekly earnings, generate a settlement payout, or apply an automated offset against payable earnings. |
| COD-008 | A COD order that is rejected, cancelled, or otherwise not confirmed as delivered shall not create a successful COD collection or Rider cash-liability contribution. For COD refusal or customer-unavailable failure, the supervised delivery-exception route and return-to-Vendor-where-practical outcome shall remain visible to the owning delivery process. | D-015, D-040, D-041, D-049; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §4; [`delivery-lifecycle.md`](../workflows/delivery-lifecycle.md) §5; [`PAY-003`](PAY-PAYMENT-LIFECYCLE.md#L68); [`DEL-010`](DEL-DELIVERY-LIFECYCLE.md#L66)–[`DEL-011`](DEL-DELIVERY-LIFECYCLE.md#L67), [`DEL-015`](DEL-DELIVERY-LIFECYCLE.md#L71) | A rejected, cancelled, or no-rider COD order never appears as cash collected or current Rider liability. A COD refusal or customer-unavailable delivery follows the 15-minute wait and Admin escalation path, and marks the order failed with return-to-Vendor-where-practical without attributing cash liability to the Rider. |
| COD-009 | If a post-order unavailable item changes a continuing COD order, the COD amount due shall reflect the resulting order total. The item cancellation shall not create a separate COD settlement or an unsupported refund process. If zero fulfillable items remain, the entire order cancels with no COD collection. | D-017, D-018, D-045, D-058; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §4; [`payment-lifecycle.md`](../workflows/payment-lifecycle.md) §3; [`ORD-007`](ORD-ORDER-LIFECYCLE.md#L64); [`PAY-012`](PAY-PAYMENT-LIFECYCLE.md#L79), [`PAY-013`](PAY-PAYMENT-LIFECYCLE.md#L80) | When one item is unavailable on a multi-item COD order, the payable COD total upon delivery reflects only the remaining fulfilled items; no prepaid refund is triggered. If all items are unavailable, the whole order cancels and zero COD collection is due. |
| COD-010 | The system shall retain a permanent, chronological, and attributable audit trail linking COD selection, confirmed-delivery collection eligibility, contributing order details, remittance/deposit records, Admin reconciliation actions, and operational exceptions (retaining reasons for human actions and rule triggers for system events). | D-042, D-045, D-053, D-062; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §§2–4; [`payment-lifecycle.md`](../workflows/payment-lifecycle.md) §§4–5; [`ORD-016`](ORD-ORDER-LIFECYCLE.md#L73); [`DEL-014`](DEL-DELIVERY-LIFECYCLE.md#L70)–[`DEL-015`](DEL-DELIVERY-LIFECYCLE.md#L71) | An Admin can inspect a complete chronological timeline for any COD order and Rider liability ledger showing all milestones, timestamps, responsible actors (Rider, Admin, System), remittance methods, and exception reasons. |
| COD-011 | COD-related visibility and audit records shall be limited to the operational/finance information required by the Rider and authorized Admin. The catalog shall not require disclosure of Buyer/Rider personal phone numbers or unrelated payment/settlement detail. | D-042, D-043, D-045, D-056; [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md) §3; [`01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md) §§2, 4; [`DEL-009`](DEL-DELIVERY-LIFECYCLE.md#L65) | COD views expose the approved balance, contributing-order, and remittance context to the correct actor without displaying Buyer/Rider personal phone numbers for direct calling or conflating COD with unrelated payout data. |

## 6. Business Rules and Negative Constraints

1. **Payment Basis vs Cash Collection:** COD is a selected payment basis at checkout, not a prepaid charge and not evidence of cash collection. The Rider collects cash only after the confirmed delivery outcome (D-015, D-041; [`PAY-003`](PAY-PAYMENT-LIFECYCLE.md#L68)).
2. **Liability Accrual:** A delivered COD order contributes to the responsible Rider’s current cash owed to Duggu. Rider/Admin visibility must include the total owed, contributing orders, and remittance/deposit history (D-053).
3. **Permitted Remittance Methods:** Cash, UPI, and bank transfer are the permitted MVP remittance methods. Admin records and reconciles the remittance; this requirement does not select any provider or define payment-rail implementation (D-053).
4. **Strict Isolation from Settlement:** COD liability is not Rider earnings or Rider settlement and must not automatically offset against either. Weekly Rider settlement remains system-calculated and manually paid/recorded by Admin under its owning workflow (D-015, D-053, D-055).
5. **Non-Delivery Handling:** Rejected, cancelled, failed, no-rider, COD-refusal, and customer-unavailable COD routes do not create a successful cash-collection result. Customer-unavailable/COD-refusal handling remains a supervised delivery exception with return to Vendor where practical (D-040, D-049; [`DEL-010`](DEL-DELIVERY-LIFECYCLE.md#L66)–[`DEL-011`](DEL-DELIVERY-LIFECYCLE.md#L67)).
6. **Post-Order Item Adjustments:** Post-order item unavailability reduces the amount due for a continuing COD order according to the resulting order total. It does not create a separate cash settlement, substitution flow, or prepaid refund (D-018; [`ORD-007`](ORD-ORDER-LIFECYCLE.md#L64); [`PAY-012`](PAY-PAYMENT-LIFECYCLE.md#L79)).
7. **Permanent Audit Trail:** Material COD events must be chronologically auditable with actor/system attribution. The permanent order timeline is the cross-platform record; this catalog does not require an accounting-ledger design (D-045, D-062).
8. **Deferred Policy Guardrail:** Deposit evidence, verification/approval, remittance due time, partial or mismatched remittance, dispute/loss/fraud, tax/GST, financial controls, penalties, provider selection, and detailed data/UI design remain deliberately unapproved and must not be inferred (D-048, D-053, D-056).

## 7. Edge Cases

1. **Unconfirmed Deliveries:** A COD order that is accepted, assigned, picked up, or out for delivery but never confirmed delivered must not appear as cash collected or current Rider COD liability.
2. **Terminal No-Rider Cutoff:** A no-rider cancellation at T+15 minutes after Vendor acceptance must produce no COD collection/refund result and must not leave a COD liability contribution (D-049; [`DEL-010`](DEL-DELIVERY-LIFECYCLE.md#L66); [`PAY-014`](PAY-PAYMENT-LIFECYCLE.md#L81)).
3. **Customer Refusal / Unavailability:** A COD refusal or customer-unavailable failure must remain an escalated/supervised delivery outcome, not a Rider-created collection or reconciliation record. The documented return-to-Vendor-where-practical outcome remains distinct from COD cash handling (D-040; [`DEL-011`](DEL-DELIVERY-LIFECYCLE.md#L67)).
4. **Partial vs Total Grocery Unavailability:** One post-order unavailable item with eligible items remaining must reduce the COD amount due according to the resulting order total without turning the order into a separate cash settlement. If no fulfillable items remain, the whole order is cancelled with no COD collection (D-018, D-058; [`ORD-007`](ORD-ORDER-LIFECYCLE.md#L64); [`PAY-013`](PAY-PAYMENT-LIFECYCLE.md#L80)).
5. **Prepaid Order Isolation:** A prepaid order, even if delivered, must not enter a Rider’s COD liability or remittance history merely because delivery and settlement records also exist.

## 8. Audit and Visibility Expectations

| Audience | Must be able to see | Must not be inferred or exposed by this catalog |
|---|---|---|
| **Rider** | Current COD cash owed to Duggu, itemized contributing COD orders, and that Rider’s remittance/deposit history. | Earnings offset, settlement payout, evidence-verification result, Buyer personal phone number, or another Rider’s financial detail. |
| **Authorized Admin (Finance / Super Admin)** | Fleet-wide Rider COD liability, contributing orders, remittance/deposit history, and attributable recording/reconciliation actions. | A final permission matrix, provider/bank data, tax/accounting treatment, automatic recovery, or an unapproved enforcement action. |
| **Order Audit Timeline** | COD selection, confirmed-delivery collection eligibility, collection/liability contribution, remittance/deposit record, reconciliation action, and operational exceptions/handoffs. | A provider-specific ledger, financial-compliance record, or silent overwriting of prior events. |

## 9. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| `COD-001`–`COD-002` | Checkout/payment basis, confirmed delivery proof, order lifecycle | Payment provider, checkout implementation, OTP implementation |
| `COD-003`–`COD-006` | Rider/Admin operations, COD workflow, audit timeline | Evidence, verification, timing, balance formula, state model, UI/API/data design |
| `COD-007` | Rider settlements workflow ([`SET-SETTLEMENTS.md`](SET-SETTLEMENTS.md)) | Earnings calculation, payout, offset policy, tax/accounting treatment |
| `COD-008`–`COD-009` | Delivery exceptions, order cancellation/item availability, payment lifecycle | Delivery recovery, refund execution, substitution, tax/fee allocation |
| `COD-010`–`COD-011` | Notifications, audit/observability, Admin/Rider role boundaries | Notification provider, retention implementation, permission matrix, personal-contact mechanism |
| All `COD` requirements | Dedicated tax/invoicing and later architecture work | GST/compliance, financial providers, ledger/accounting integrations, backend/database/API/hosting choices |

## 10. QA Coverage Baseline

QA coverage for this catalog must verify the following COD-level scenarios. Linked processes are observed only through their documented handoff outcome; this does not start settlement, support, tax, or architecture requirements.

| Coverage area | Required scenarios |
|---|---|
| **COD Basis & Delivery Gate** | Eligible COD checkout records COD with no prepaid charge; acceptance, assignment, pickup, and out-for-delivery do not collect cash; confirmed OTP-backed delivery produces the COD-liability handoff. |
| **Rider & Admin Visibility** | Delivered COD contributes once to current cash owed; Rider and authorized Admin see total owed, contributing orders, and remittance/deposit history; prepaid delivery does not appear in COD liability. |
| **Admin-Recorded Remittance** | Authorized Admin records and reconciles cash, UPI, and bank-transfer remittances; history preserves method, accountable Admin, and prior context; current-liability presentation reflects the recorded reconciliation without assuming an evidence/approval model. |
| **Separation from Settlement** | COD liability remains separate from Rider earnings and weekly settlement; reconciliation neither changes earnings nor creates automatic offset/payout. |
| **Non-Collection Routes** | Vendor rejection, Buyer/Vendor/system cancellation, no-rider cancellation, COD refusal, and customer-unavailable failure do not produce successful collection or Rider COD liability; COD refusal/unavailability follows supervised delivery handling and return-to-Vendor-where-practical. |
| **Item Unavailability** | One unavailable item with a continuing COD order reduces the resulting amount due without a separate cash settlement; zero fulfillable items cancels the order with no COD collection. |
| **Audit and Privacy** | Chronological Rider/Admin/system attribution exists for material COD events; Rider/Admin views do not expose direct personal phone numbers or unrelated settlement details. |

## 11. Open Policy Blockers

The following must be resolved in a focused later decision/specification before implementation can claim a complete COD control process. They are intentionally not resolved by this Draft:

1. **Remittance Evidence & Verification (D-053; [`cod-reconciliation.md`](../workflows/cod-reconciliation.md) §3; [`docs/02-SCOPE.md`](../02-SCOPE.md) §9):** Detailed proof-of-deposit requirements (e.g., physical cash deposit slips, bank UTR numbers, screenshot uploads, automated bank statement matching), approval SLAs, and dispute workflows for remittance mismatches.
2. **Cash Control & Enforcement Policy:** Rules governing deposit frequency, maximum unremitted cash holding thresholds before Rider assignment suspension, handling of cash shortages/overages, theft/loss liability, and disciplinary actions.
3. **GST, Tax, and Invoicing Compliance (D-048):** Statutory treatment of COD receipts, tax deduction at source (TDS/TCS) if applicable, invoice issuance ownership, and reconciliation with platform commission billing.
4. **Technical & Financial Infrastructure:** Selection of bank/UPI rails, financial data encryption standards, ledger schema design, and integration with accounting sub-systems.
5. **Support Escalation & Role Permissions (D-043; [`DECISION-LOG.md` Open Decisions](../DECISION-LOG.md)):** Detailed granular permissions matrix distinguishing Finance Admin vs Operations Admin capabilities, and support ticket escalation paths for cash-related discrepancies.

## 12. Requirement-Catalog Acceptance Gate

This catalog remains **Draft**. It is ready for integrator review only if each COD requirement retains the listed decision and workflow/spec source traceability, the approved COD/settlement boundary remains intact, every acceptance criterion and QA scenario is testable, and every unresolved policy item above remains explicitly blocked rather than silently implemented. Integrator review does not approve this catalog, any other catalog, or implementation before all applicable [`AGENTS.md`](../../AGENTS.md) preconditions are met.
