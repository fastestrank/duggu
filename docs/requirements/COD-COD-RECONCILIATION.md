# Duggu — Cash on Delivery (COD) Reconciliation Requirements

## 1. Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This approved catalog makes the accepted MVP Cash on Delivery (COD) collection, liability accumulation, threshold remittance, Admin verification, correction auditing, and settlement recovery boundary testable. It does not select a payment gateway, banking provider, accounting software, or GST implementation.

## 2. Purpose and Authority

This catalog translates [`docs/workflows/cod-reconciliation.md`](../workflows/cod-reconciliation.md) into stable, traceable MVP requirements for COD payment basis recording, confirmed delivery collection, running liability management, UPI/bank threshold remittances, Finance Admin verification/correction workflows, and auditable settlement recovery.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the approved order, delivery, payment, and cancellation catalogs ([`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), [`DEL-DELIVERY-LIFECYCLE.md`](DEL-DELIVERY-LIFECYCLE.md), [`PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md), [`CAN-CANCELLATION-REFUND.md`](CAN-CANCELLATION-REFUND.md)), the Rider and Admin specifications ([`docs/product/rider/01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md), [`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md)), and accepted decisions D-015, D-040 through D-045, D-048, D-053 through D-056, D-062, D-065, and D-066 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

Every requirement below cites its controlling decision(s) and workflow/specification source.

## 3. Scope Boundary

### In scope

- **COD Selection as Payment Basis:** Recording COD at checkout with cash collection due only upon confirmed `Delivered` outcome verified by customer OTP proof; customer OTP verifies delivery completion and makes the COD payable amount Rider COD liability without independently verifying physical currency amounts or remittance evidence (D-015, D-041, D-066).
- **Running Liability Accumulation:** Accumulating collected COD cash into a running `COD Cash Owed to Duggu` balance per Rider, without requiring per-order remittance (D-053, D-066).
- **Remittance Threshold & Channels:** Remittance threshold of **₹1,000** making remittance due without automatic rider suspension; support for remittances below ₹1,000; remittance methods include **UPI (preferred/default)** via in-app QR/account, **Bank transfer (supported)**, and **Physical cash remittance (supported)** via direct cash deposit to Admin (D-053, D-066).
- **Partial Remittance:** Allowing remittances that differ from total liability; applying verified remittances to reduce liability, with differences continuing as outstanding liability (D-066).
- **Admin Verification & Correction Workflow:** Operational visibility for Finance Admin and Super Admin; remittance lifecycle statuses (`Pending Verification`, `Verified`, `Rejected`, `Corrected`); non-overwriting financial correction audit trails for UPI, bank transfer, and physical cash deposits (D-045, D-053, D-062, D-066).
- **Recovery from Rider Earnings:** Recovery of outstanding COD liability from eligible Rider earnings/wallet during weekly settlement, generating a distinct auditable ledger entry `COD Recovery from Rider Earnings` while maintaining separate accounting ledgers (D-015, D-053, D-055, D-066).
- **Exception & Non-Delivery Handling:** Zero COD liability on cancellations, rejections, no-rider timeouts, customer unavailability, COD refusal, and post-order item availability adjustments (D-018, D-040, D-049, D-058).
- **Audit & Privacy Compliance:** Chronological, permanently retained audit history; absolute privacy protecting Buyer and Rider personal phone numbers (D-045, D-056, D-062).

### Out of scope

- Selection of banking partners, payment gateways, UPI aggregators, ERP/accounting systems, or automated physical cash management hardware.
- Automated banking payout execution, auto-debit bank integrations, or automated statutory tax withholding (D-048).
- Hard COD exposure limits that restrict new order acceptance (must remain an admin-configurable parameter and is not approved for MVP launch per D-066).
- Direct Customer-Rider personal telephone communications (D-056).

## 4. Logical COD Reconciliation Model

```text
Buyer selects COD at checkout
→ Order records COD basis (no prepaid charge)
→ Fulfillment progresses (Vendor acceptance, preparation, Rider assignment, pickup, out-for-delivery)
→ Confirmed Delivered outcome (verified by customer OTP proof of delivery)
→ COD payable amount becomes Rider COD liability (Rider collects cash)
→ Delivered COD order accumulates in Rider's running `COD Cash Owed to Duggu` balance
→ Rider & Admin visibility (running balance, contributing orders, remittance history)
→ Remittance becomes due upon reaching ₹1,000 threshold (or any prior amount)
→ Rider remits funds via UPI (preferred/default in Rider app), Bank Transfer, or Physical Cash deposit to Admin
→ Remittance recorded in `Pending Verification` with UTR/reference/receipt, amount, and timestamp
→ Finance Admin verifies, rejects, corrects, or reconciles remittance
    ├─► `Verified`: Running COD liability reduced by verified amount; remainder stays owed
    ├─► `Rejected`: Remittance unconfirmed; running liability unchanged
    └─► `Corrected`: Admin amends entry with mandatory reason/timestamp; history preserved
→ During Weekly Settlement:
    └─► Outstanding COD liability may be recovered from eligible Rider earnings
    └─► Generates separate auditable ledger entry: `COD Recovery from Rider Earnings`
```

## 5. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| **COD-001** | At checkout, the system shall record COD as the selected payment basis without creating a prepaid charge. Customer OTP shall verify successful delivery completion. Upon confirmed `Delivered` outcome verified by customer OTP proof, the COD payable amount shall become Rider COD liability. Customer OTP shall not independently verify currency denomination, physical cash amount collected, or remittance evidence. | D-015, D-041, D-053, D-066; `payment-lifecycle.md` §§1–2; `cod-reconciliation.md` §2; PAY-001, PAY-003; ORD-002; DEL-008, DEL-015 | An eligible COD order records COD and zero prepaid charge or refund result. Vendor acceptance, Rider assignment, pickup, or out-for-delivery alone does not mark it cash-collected; confirmed delivery with customer OTP proof completes delivery verification and produces the COD collection handoff and liability creation without OTP verifying physical cash amounts. |
| **COD-002** | On confirmed delivery of a COD order, the system shall add the collected cash amount to the assigned Rider's running `COD Cash Owed to Duggu` balance and record the delivered COD order as an itemized contributing order. The Rider shall not be required to remit after every individual order. | D-015, D-053, D-066; `cod-reconciliation.md` §§2–3; `01-RIDER-SPEC.md` §2; PAY-003; DEL-008, DEL-015 | A COD order with confirmed delivered proof appears exactly once in the assigned Rider’s running cash-owed balance and contributing-order records. Successive COD orders accumulate in the running total without forcing immediate per-order remittance. Prepaid delivered orders do not alter COD liability. |
| **COD-003** | The Rider app shall allow the Rider to view the total running COD cash currently owed to Duggu, itemized contributing COD orders, deposit/remittance history across UPI, bank transfer, and physical cash deposits with verification statuses (`Pending Verification`, `Verified`, `Rejected`, `Corrected`), and any settlement recovery deductions. | D-053, D-066; `cod-reconciliation.md` §§3, 5; `01-RIDER-SPEC.md` §§2, 5 | The Rider interface displays the current running cash-owed balance, itemized list of contributing COD orders, remittance history with current verification states, and linked settlement recovery records, maintaining transparent breakdown of balances. |
| **COD-004** | The Admin platform shall allow authorized Admins (Finance Admin and Super Admin) to view fleet-wide Rider COD liability, filter by running balance and threshold status, inspect contributing orders, and audit remittance and recovery histories. | D-043, D-053, D-066; `cod-reconciliation.md` §§3, 5; `01-ADMIN-SPEC.md` §§2–3; ORD-016 | Authorized Finance and Super Admins can search, filter, and inspect Rider COD balances across the fleet, view contributing orders, track threshold breaches, and audit remittance submissions. Unauthorized roles cannot access financial reconciliation controls. |
| **COD-005** | The system shall establish a default COD remittance threshold of **₹1,000**, making remittance due upon reaching or exceeding ₹1,000, while permitting the Rider to remit any amount before reaching ₹1,000. Reaching ₹1,000 shall not trigger automatic Rider suspension. Supported remittance methods shall include **UPI (preferred/default)** to a Duggu-designated account/QR exposed in the Rider app, **Bank transfer (supported)**, and **Physical cash remittance (supported)** directly to Admin. | D-053, D-066; `cod-reconciliation.md` §§2–3; `01-RIDER-SPEC.md` §2 | When a Rider's running COD liability reaches or exceeds ₹1,000, the app flags remittance as due but keeps the Rider active. The Rider can submit a remittance for any amount (full or partial) via UPI (scanning in-app QR / account details), bank transfer, or direct physical cash deposit to Admin, submitting transaction/deposit evidence (amount, timestamp, reference/receipt) which enters `Pending Verification` status. |
| **COD-006** | The system shall allow authorized Finance Admins to verify, reject, or correct submitted remittances across all supported channels (UPI, bank transfer, physical cash). A verified remittance shall reduce the Rider's running COD liability by the verified amount, with any difference continuing as outstanding liability. Corrections shall never silently overwrite history, permanently retaining the original entry, correction, Admin actor, reason, timestamp, and resulting balance. | D-045, D-053, D-062, D-066; `cod-reconciliation.md` §§3–4; `01-ADMIN-SPEC.md` §3 | Finance Admin can transition a remittance from `Pending Verification` to `Verified` (reducing running liability by the exact verified amount) or `Rejected` (leaving balance unchanged). If a correction is made to an amount or reference, the system creates a linked `Corrected` audit entry retaining the previous values, new values, Admin ID, timestamp, and explanation without destroying historical records. |
| **COD-007** | The system shall maintain Rider COD cash liability and Rider weekly earnings as separate accounting concepts. Outstanding COD liability may be recovered from eligible Rider earnings/wallet during weekly settlement, generating a distinct auditable ledger entry `COD Recovery from Rider Earnings` that reduces both the payable earnings and outstanding COD balance by the recovered amount. | D-015, D-053, D-055, D-066; `cod-reconciliation.md` §4; `settlements.md` §4; `01-RIDER-SPEC.md` §§2–3; DEL-015; SET-008 | During weekly settlement, Admin may apply eligible Rider earnings toward outstanding COD liability. The system records a distinct `COD Recovery from Rider Earnings` ledger entry, decrements the outstanding COD balance by the recovered sum, reduces the payable settlement payout accordingly, and preserves separate audit histories for earnings and cash liabilities. |
| **COD-008** | A COD order that is rejected, cancelled, or otherwise not confirmed as delivered shall not create a successful COD collection or Rider cash-liability contribution. For COD refusal or customer-unavailable failure, the supervised delivery-exception route and return-to-Vendor-where-practical outcome shall be recorded with zero cash liability. | D-015, D-040, D-041, D-049; `cod-reconciliation.md` §6; `delivery-lifecycle.md` §5; PAY-003; DEL-010–011, DEL-015; CAN-009 | A cancelled, rejected, or no-rider COD order never appears as cash collected or running liability. A COD refusal or customer-unavailable delivery follows the 15-minute wait and Admin escalation path, and marks the order failed with return-to-Vendor-where-practical without attributing cash liability to the Rider. |
| **COD-009** | If a post-order unavailable grocery item reduces a continuing COD order total, the payable COD collection amount upon delivery shall reflect only the fulfilled order total. If zero fulfillable items remain, the order shall cancel with zero COD collection. | D-017, D-018, D-045, D-058; `cod-reconciliation.md` §6; `payment-lifecycle.md` §3; ORD-007; PAY-012, PAY-013; CAN-006, CAN-007 | When one item is unavailable on a multi-item COD order, the payable COD total upon delivery reflects only the remaining fulfilled items; no prepaid refund is triggered. If all items are unavailable, the whole order cancels and zero COD collection is due. |
| **COD-010** | The system shall maintain a permanent, chronological, and attributable audit trail linking COD selection, confirmed delivery via customer OTP proof, liability accrual, remittance submissions (UPI, bank transfer, cash deposit), verification status transitions (`Pending Verification`, `Verified`, `Rejected`, `Corrected`), Admin corrections, settlement recovery deductions, and operational exceptions. | D-042, D-045, D-053, D-062, D-066; `cod-reconciliation.md` §§5, 8; `payment-lifecycle.md` §§4–5; ORD-016; DEL-014–015 | An Admin can inspect a complete chronological timeline for any COD order and Rider liability ledger showing all milestones, timestamps, responsible actors (Rider, Admin, System), remittance methods, UTR/deposit references, verification actions, and exception reasons. |
| **COD-011** | COD-related visibility and audit records shall be limited to operational and financial data required by the Rider and authorized Admin. The system shall never expose Buyer or Rider personal telephone numbers across COD records, notifications, or interfaces. | D-042, D-043, D-045, D-056; `01-RIDER-SPEC.md` §3; `01-ADMIN-SPEC.md` §§2, 4; DEL-009; SUP-006 | COD views expose the running balance, contributing orders, and remittance context to the correct actor without displaying Buyer/Rider personal phone numbers for direct calling or conflating COD with unrelated payout data. |

## 6. Business Rules and Negative Constraints

1. **Delivery Milestone and OTP Proof Distinction:** Customer OTP verifies successful delivery completion. COD is recorded as the payment basis at checkout, and once an order reaches confirmed `Delivered` status using the required customer OTP proof, the COD payable amount becomes Rider COD liability. Customer OTP does not independently verify the physical cash denomination, exact cash collected, or subsequent remittance evidence (D-015, D-041, D-066).
2. **Running Liability Accumulation:** COD cash collected by a Rider accumulates as a running `COD Cash Owed to Duggu` balance. The Rider is not required to remit after every individual order (D-066).
3. **Threshold and Remittance Timing:** The default COD remittance threshold is **₹1,000**. When outstanding COD liability reaches ₹1,000, remittance becomes due. A Rider may remit any amount before reaching ₹1,000. Reaching ₹1,000 makes remittance due but does not automatically suspend the Rider (D-066).
4. **Supported Remittance Channels:** Supported remittance methods for MVP are **UPI (preferred/default)** via the Duggu-designated account or QR code displayed in the Rider app, **Bank transfer (supported)**, and **Physical cash remittance (supported)** via direct cash deposit/handover to Admin (D-053, D-066).
5. **Partial Remittance Support:** A remittance does not need to equal the total liability; partial remittances are permitted. Verified remittances reduce the running liability by the verified amount, and remaining differences continue as outstanding liability (D-066).
6. **Remittance Status Lifecycle:** Each remittance must capture amount, timestamp, Rider ID, transaction/UTR reference or deposit receipt, and maintain status: `Pending Verification` → `Verified` | `Rejected` | `Corrected` (D-066).
7. **Non-Overwriting Financial Corrections:** Finance Admin may verify, reject, or correct remittance entries across all supported rails. Corrections must never silently overwrite financial history: original entry, correction, actor ID, reason, timestamp, and resulting balance must remain permanently auditable (D-045, D-062, D-066).
8. **Settlement Recovery Ledgering:** Rider earnings and COD liability remain separate accounting concepts. Outstanding COD liability may be recovered from eligible Rider earnings during weekly settlement. Any deduction from Rider earnings for COD must generate a separate auditable ledger entry: `COD Recovery from Rider Earnings` (D-015, D-053, D-066).
9. **Zero Liability on Non-Delivery:** Unconfirmed, rejected, cancelled, no-rider timeout, customer unavailable, and COD refusal routes generate zero cash collection and zero COD liability. COD refusal/unavailability follows supervised delivery handling and return-to-Vendor-where-practical (D-040, D-049; DEL-010–011).
10. **Post-Order Item Adjustments:** Line-item grocery unavailability reduces the payable COD total on delivery according to the remaining fulfilled items; it does not create a separate cash settlement or prepaid refund (D-018, D-058; ORD-007; PAY-012).
11. **Absolute Privacy Safeguard:** Customer and Rider personal telephone numbers must never be exposed to each other through COD screens, receipts, or notifications (D-056).

## 7. Edge Cases

1. **Unconfirmed Deliveries:** A COD order that is accepted, assigned, picked up, or out for delivery but never confirmed delivered must not appear as cash collected or current Rider COD liability.
2. **Crossing ₹1,000 Threshold:** When a delivery pushes a Rider's balance from ₹800 to ₹1,200, the app flags remittance as due. The Rider remains eligible for ongoing orders in MVP unless an Admin-configured hard exposure limit is active.
3. **Partial Remittance with Continuing Balance:** A Rider owes ₹1,500 and remits ₹1,000 via UPI (or bank transfer / physical cash) with reference evidence. Upon Finance Admin verification, the verified amount is credited, reducing the running balance to ₹500, which continues as outstanding liability.
4. **Remittance Rejection:** A Rider submits an invalid reference for ₹500. Finance Admin marks the submission `Rejected` with a mandatory explanation reason. The Rider's outstanding COD liability remains unchanged.
5. **Remittance Correction Audit:** A Rider submits ₹1,000 claim but the actual verified credit received is ₹900. Finance Admin corrects the entry to ₹900 with reason "Deposit statement showed ₹900 credit". The system preserves the original ₹1,000 claim, the ₹900 verified credit, the Admin ID, timestamp, and explanation, adjusting the running balance by ₹900.
6. **Settlement Recovery Exceeding Earnings:** A Rider owes ₹1,200 in COD cash and has ₹800 in weekly earnings. During settlement, Admin may recover up to ₹800 against earnings (generating a `COD Recovery from Rider Earnings` entry of ₹800), reducing payable earnings to ₹0 and leaving an outstanding COD balance of ₹400.
7. **Customer Refusal / Unavailability:** A customer refuses a COD order upon arrival. The Rider waits 15 minutes, escalates to Support/Admin, and returns goods to Vendor where practical (D-040). The order terminates as `Failed` with zero cash collection and zero Rider liability.
8. **Prepaid Order Isolation:** A delivered prepaid order must never contribute to a Rider's COD liability or remittance history.

## 8. Audit, Visibility, and Verification Expectations

| Audience | Must be able to see | Must not be exposed / inferred |
|---|---|---|
| **Rider** | Total running COD cash owed, itemized contributing orders, remittance history across UPI, bank transfer, and cash deposits with verification statuses (`Pending Verification`, `Verified`, `Rejected`, `Corrected`), and settlement recovery ledger entries. | Buyer personal phone number, other Riders' balances, or internal platform profit margins. |
| **Finance Admin / Super Admin** | Fleet-wide Rider COD liability balances, threshold flags, itemized contributing orders, remittance submissions with UTR/receipt evidence, verification controls, correction tools with mandatory reason capture, and settlement recovery ledgers. | Unaudited or silent balance overrides without permanent historical logs. |
| **Order Audit Timeline** | COD selection, confirmed-delivery collection eligibility, collection/liability contribution, remittance/deposit record, reconciliation action, settlement recovery entry, and operational exceptions. | Silent overwriting of prior historical events. |

## 9. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| `COD-001`–`COD-002` | Checkout, Order Lifecycle ([`ORD-002`](ORD-ORDER-LIFECYCLE.md#L59)), Delivery Proof ([`DEL-008`](DEL-DELIVERY-LIFECYCLE.md#L64)), Payment Lifecycle ([`PAY-003`](PAY-PAYMENT-LIFECYCLE.md#L68)) | Payment gateway SDKs, OTP algorithm implementation |
| `COD-003`–`COD-006` | Rider App UI, Admin Platform, Banking/UPI/Cash Evidence, Audit Timeline | Banking API integration, OCR receipt scanning, automated statement scrapers |
| `COD-007` | Rider Settlements Workflow ([`SET-SETTLEMENTS.md`](SET-SETTLEMENTS.md#L127-L128)) | Banking payout rails, automated wallet withdrawal APIs |
| `COD-008`–`COD-009` | Delivery Exceptions ([`DEL-010`](DEL-DELIVERY-LIFECYCLE.md#L66)–[`DEL-011`](DEL-DELIVERY-LIFECYCLE.md#L67)), Cancellation Requirements ([`CAN-006`](CAN-CANCELLATION-REFUND.md#L67)–[`CAN-009`](CAN-CANCELLATION-REFUND.md#L70)) | Physical return logistics, food-loss disposal protocols |
| `COD-010`–`COD-011` | Audit/Observability, Notification System, Privacy Controls ([`DEL-009`](DEL-DELIVERY-LIFECYCLE.md#L65), [`SUP-006`](SUP-SUPPORT-TICKETS.md#L98)) | Telephony masking provider, long-term cold storage archive schemas |

## 10. QA Coverage Baseline

| Coverage area | Required scenarios |
|---|---|
| **COD Selection & Delivery Gate** | Checkout with COD records COD basis with zero prepaid charge; acceptance, assignment, pickup, and transit do not collect cash; customer OTP verification on delivery completes delivery proof, transitions order to Delivered, and triggers cash collection handoff and liability accrual without OTP verifying physical cash. |
| **Running Balance Accumulation** | Sequential COD deliveries accumulate in the running `COD Cash Owed to Duggu` total without forcing immediate per-order remittance; prepaid deliveries produce zero COD liability. |
| **Threshold & Partial Remittance** | Crossing ₹1,000 flags remittance as due without suspending the Rider; Rider submits UPI, bank transfer, or physical cash remittance with reference evidence for partial amount; submission enters `Pending Verification`. |
| **Admin Verification & Corrections** | Finance Admin verifies remittance across any supported method, reducing running balance by verified amount; Finance Admin rejects invalid submission with reason; Finance Admin corrects amount/reference with permanent non-overwriting audit log. |
| **Settlement Recovery Ledgering** | Weekly settlement recovers outstanding COD liability from eligible earnings; system creates distinct `COD Recovery from Rider Earnings` ledger entry, decrements COD balance, and adjusts net payout correctly. |
| **Non-Delivery & Item Unavailability** | Vendor rejection, Buyer cancellation, T+15 no-rider auto-cancel, customer unavailable, and COD refusal produce zero COD liability and record return-to-Vendor where practical; single unavailable item reduces payable total on delivery. |
| **Audit & Privacy Protection** | Complete chronological audit log queryable for all COD events, UTR/receipt references, Admin IDs, and reasons; zero exposure of personal telephone numbers between Buyer and Rider. |

## 11. Controlled Deferred Parameters

The following parameters remain deliberately deferred to their owning technical or compliance specifications. They do not alter the COD operating rules established in this approved catalog:

1. **GST and Statutory Tax Compliance (D-048):** Tax treatment of COD collections, tax invoices, and TDS/TCS reporting belong to the dedicated tax/invoicing specification.
2. **Banking and UPI Provider Rails:** Specific bank account configurations, dynamic QR generation APIs, and banking partner selection belong to technical architecture.
3. **Future Configurable Hard Exposure Limits:** Any future hard exposure cap restricting order dispatch belongs to Admin configuration settings and is not activated for MVP launch (D-066).

## 12. Requirement-Catalog Acceptance Gate

This catalog satisfies its acceptance gate: every COD requirement has confirmed source traceability to accepted decisions and workflows (including D-015, D-053, D-065, and D-066), completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage. All material operational blockers have been resolved by founder decision D-066. This catalog is formally marked **Approved**.
