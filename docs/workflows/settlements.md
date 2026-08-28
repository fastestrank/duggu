# Duggu — Vendor and Rider Settlements Workflow

## Status

**Planning status:** Draft canonical workflow. It operationalizes D-022, D-023, D-039, D-054, and D-055. Tax/invoice and detailed ledger design remain later work.

## 1. Purpose

Define the MVP weekly calculation and manual-payment boundary for vendor commercial settlement and rider earnings settlement.

## 2. Commercial Baseline

| Area | MVP rule |
|---|---|
| Vendor launch commission | 1% (D-022) |
| Other vendor charges | Percentage, fixed per-order, monthly, and onboarding components can be configured; non-percentage components may be zero/discounted at launch (D-022) |
| Rider launch earnings | ₹10 per completed delivery plus ₹2/km of store-to-customer route distance (D-023) |
| Customer delivery fee | Independent from rider earnings; zero at launch but configurable (D-039) |
| Settlement cadence | Weekly for vendors and riders (D-054, D-055) |

All commission and rider-rate values must remain admin-configurable. This does not create a self-service financial policy engine.

## 3. Vendor Settlement Flow

1. The system calculates the vendor's weekly settlement amount using approved commercial rules and applicable order/refund outcomes.
2. Admin reviews the calculated amount.
3. Settlement is tracked at least as Pending → Paid.
4. Admin makes the payout manually and records a payment reference where applicable (D-054).
5. The amount, status, payout action, and reference are auditable.

Exact tax, invoice, payment-rail, adjustment, and dispute details must come from the mandatory tax/invoicing and requirements specifications; they must not be inferred from the commission percentage (D-048).

## 4. Rider Settlement Flow

1. The system calculates weekly earnings for completed deliveries using the approved base + store-to-customer-distance formula.
2. Admin reviews the calculation and tracks settlement status.
3. Admin pays manually and records payment reference where applicable (D-055).
4. The calculation, status, payout action, and reference are auditable.

COD cash owed to Duggu is a separate reconciliation balance. Per D-066, outstanding COD liability may be recovered from eligible Rider earnings during weekly settlement, generating a distinct auditable ledger entry `COD Recovery from Rider Earnings` while preserving separate earnings and liability accounting concepts (D-015, D-053, D-066).

## 5. Boundaries

- The workflow does not automate payout.
- It does not decide GST/invoice ownership, tax calculation, or final ledger schema.
- It does not impose automated vendor/rider penalties.
- It does not treat customer delivery fee as the rider earning formula.

## 6. Acceptance Checks

1. The system produces separate weekly calculated vendor and rider amounts.
2. Vendor commission defaults to 1%; rider earnings default to ₹10 + ₹2/km, and authorized admin configuration can change future values.
3. Admin can record Pending/Paid and a payment reference for each settlement.
4. COD liability is visible separately from rider earnings.
