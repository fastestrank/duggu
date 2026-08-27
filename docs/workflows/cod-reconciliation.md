# Duggu — COD Reconciliation Workflow

## Status

**Planning status:** Draft canonical workflow. It operationalizes D-015 and D-053; exact deposit-verification evidence remains deliberately open.

## 1. Purpose

Support launch-required COD without conflating customer delivery fees, rider earnings, settlement payouts, or cash reconciliation.

## 2. COD Flow

```text
Buyer selects COD at checkout
→ order records COD basis
→ rider collects cash on successful delivery
→ rider COD liability is visible
→ rider remits by cash, UPI, or bank transfer
→ admin records and reconciles remittance
→ liability/history updates
```

COD collection is performed by the Rider. The system must not automatically offset COD cash against rider earnings in MVP (D-015).

## 3. Required Records and Visibility

The Rider/Admin COD workflow must show:

- total COD cash currently owed to Duggu;
- every COD order contributing to that balance; and
- rider deposit/remittance history (D-053).

Admin records and reconciles deposits/remittances made by cash, UPI, or bank transfer. Exact evidence requirements, approval rules, and dispute handling remain a focused later decision (D-053, D-056).

## 4. Operational Exceptions

- COD refusal or customer-unavailable delivery follows the failed-delivery route: Rider waits/escalates, and goods return to Vendor where practical (D-040).
- An order that auto-cancels before successful COD collection creates no cash collection obligation.
- A post-order unavailable item must reduce the COD amount due according to the resulting order total; it does not create a separate cash settlement.

## 5. Boundary with Other Workflows

| Concern | Owning workflow |
|---|---|
| Customer selection and order state | `order-lifecycle.md` |
| Collection eligibility/delivery success | `delivery-lifecycle.md` |
| COD order/payment basis | `payment-lifecycle.md` |
| Rider earnings and weekly payout | `settlements.md` |
| Customer support issue | `support-tickets.md` |

## 6. Acceptance Checks

1. A delivered COD order appears in the rider's cash owed and contributing-order records.
2. Admin can record a cash, UPI, or bank-transfer remittance and the history changes audibly/auditably.
3. COD liability remains separate from rider earnings/weekly settlement.
4. A COD refusal/unavailable case follows escalation and does not appear as successful cash collection.
