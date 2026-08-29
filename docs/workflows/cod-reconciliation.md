# Duggu — COD Reconciliation Workflow

## Status

**Planning status:** Approved canonical workflow. It operationalizes D-015, D-053, D-065, and D-066.

## 1. Purpose

Support launch-required Cash on Delivery (COD) without conflating customer delivery fees, rider earnings, settlement payouts, or cash reconciliation, while providing clear remittance thresholds, verification states, and auditable recovery mechanisms.

## 2. COD Flow

```text
Buyer selects COD at checkout
→ order records COD basis (no prepaid charge)
→ fulfillment progresses
→ delivery confirmed via customer OTP proof (verifying delivery completion)
→ COD payable amount becomes Rider COD liability (rider collects cash)
→ delivered COD order accumulates in running `COD Cash Owed to Duggu` balance
→ rider visibility (running balance, contributing orders, remittance history)
→ remittance becomes due upon reaching ₹1,000 threshold (or any prior amount)
→ rider remits via UPI (preferred/default in app), Bank Transfer, or Physical Cash (direct deposit to Admin)
→ remittance recorded in `Pending Verification` with UTR/reference/receipt evidence
→ Finance Admin verifies, rejects, corrects, or reconciles remittance
→ verified remittance reduces running COD liability
→ outstanding COD liability may be recovered during weekly settlement with a distinct ledger entry
```

## 3. Remittance Threshold & Evidence

1. **Threshold:** The default COD remittance threshold is **₹1,000** (D-066). When outstanding COD liability reaches ₹1,000, remittance becomes due. A Rider may remit any amount before reaching ₹1,000. Reaching ₹1,000 does not automatically suspend the Rider.
2. **Supported Channels:** Supported remittance methods for MVP are **UPI (preferred/default)** via the Duggu-designated account or QR code displayed directly in the Rider app, **Bank transfer (supported)**, and **Physical cash remittance (supported)** via direct cash deposit/handover to Admin/Hub (D-053, D-066).
3. **Partial Remittance:** Remittance does not need to equal the total liability; partial remittances are permitted. Verified remittances reduce liability by the verified amount, and remaining differences continue as outstanding liability.
4. **Remittance Statuses:**
   - `Pending Verification` — Remittance submitted with transaction/deposit reference (UTR, receipt, timestamp, amount).
   - `Verified` — Finance Admin confirmed receipt; liability balance reduced.
   - `Rejected` — Remittance invalid/unconfirmed; liability unchanged.
   - `Corrected` — Entry corrected by Admin with mandatory reason, timestamp, and audit trail without overwriting history.

## 4. Recovery During Settlement

- Rider earnings and COD liability remain separate accounting concepts.
- Outstanding COD liability may be recovered from eligible Rider earnings/wallet during weekly settlement.
- Any deduction from Rider earnings for COD must generate a separate auditable ledger entry: `COD Recovery from Rider Earnings` (D-066).

## 5. Required Records and Visibility

The Rider and Admin COD workflow must show:
- total running `COD Cash Owed to Duggu` balance;
- every COD order contributing to that balance;
- itemized deposit/remittance history with verification statuses (`Pending Verification`, `Verified`, `Rejected`, `Corrected`); and
- any settlement recovery deductions with linked ledger entries (D-053, D-066).

## 6. Operational Exceptions

- **Non-Delivery:** COD refusal or customer-unavailable delivery follows the failed-delivery route: Rider waits 15 minutes, escalates to Support/Admin, and goods return to Vendor where practical (D-040). Zero cash collection or liability occurs.
- **Cancelled Orders:** An order that rejects, cancels, or fails before confirmed delivery creates zero cash collection obligation.
- **Post-Order Item Unavailability:** A post-order unavailable item reduces the COD amount due on delivery according to the resulting order total; it does not create a separate cash settlement. Zero fulfillable items cancels the whole order with no collection.

## 7. Boundary with Other Workflows

| Concern | Owning workflow |
|---|---|
| Customer selection and order state | `order-lifecycle.md` |
| Collection eligibility/delivery success | `delivery-lifecycle.md` |
| COD order/payment basis | `payment-lifecycle.md` |
| Rider earnings and weekly payout | `settlements.md` |
| Customer support issue | `support-tickets.md` |

## 8. Acceptance Checks

1. A delivered COD order appears in the rider's cash owed and contributing-order records only upon confirmed delivery verified by customer OTP proof (which verifies delivery completion; OTP does not independently verify physical cash amount/denomination or remittance).
2. The running balance accumulates until remitted, with remittance due at ₹1,000 threshold.
3. Rider can submit UPI, bank transfer, or physical cash remittance with transaction/deposit reference; record enters `Pending Verification`.
4. Finance Admin can verify, reject, or correct remittances across all supported channels, updating liability auditably.
5. Corrections retain full audit history without overwriting previous records.
6. Outstanding COD liability can be recovered from earnings during settlement via a distinct `COD Recovery from Rider Earnings` ledger entry.
7. A COD refusal/unavailable case follows escalation and does not appear as successful cash collection.
