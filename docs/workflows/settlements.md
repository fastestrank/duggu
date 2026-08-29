# Duggu — Vendor and Rider Settlements Workflow

## Status

**Planning status:** Approved canonical workflow. It operationalizes D-022, D-023, D-039, D-054, D-055, D-066, and D-067. Tax/invoice and payment rails remain controlled deferred specifications per D-048.

## 1. Purpose

Define the MVP weekly calculation, commercial configuration, and manual-payment boundary for vendor commercial settlement and rider earnings settlement.

## 2. Commercial Baseline & Cadence

| Area | MVP rule |
|---|---|
| Vendor launch commission | 1% of gross qualifying sales (D-022) |
| Other vendor charges | Percentage, fixed per-order, monthly, and onboarding components can be configured; non-percentage components default to zero/discounted at launch (D-022) |
| Rider launch earnings | ₹10 per completed delivery plus ₹2/km of store-to-customer route distance (D-023) |
| Customer delivery fee | Independent from rider earnings; zero at launch but configurable (D-030, D-039) |
| Settlement cadence | Weekly for vendors and riders (Monday 00:00:00 IST to Sunday 23:59:59 IST) (D-054, D-055, D-067) |
| Qualification anchor | Delivery qualification is anchored strictly to the order's confirmed customer-OTP `Delivered` timestamp (D-067) |

All commission and rider-rate values must remain admin-configurable. This does not create a self-service financial policy engine.

## 3. Vendor Settlement Flow

1. The system automatically calculates the vendor's weekly settlement amount at cycle close using approved commercial rules and delivered order outcomes.
2. Cancelled, rejected, or unfulfilled items are excluded from gross qualifying sales.
3. Finance Admin reviews the calculated settlement record (initialized in `Pending` status).
4. Finance Admin executes the payout off-platform and records settlement status transition (`Pending` → `Paid`) with a mandatory external payment reference (e.g., bank UTR / transaction ID) (D-054, D-067).
5. The amount, status, payout action, Admin ID, timestamp, and payment reference are permanently auditable without overwriting history.

## 4. Rider Settlement Flow

1. The system automatically calculates weekly earnings for completed deliveries during the period using the approved formula: ₹10 base + ₹2/km store-to-customer route distance.
2. Non-delivered, cancelled, or failed deliveries earn zero base and distance compensation in MVP.
3. Finance Admin reviews the calculation (initialized in `Pending` status).
4. COD cash owed to Duggu is tracked in a separate ledger. Per D-066, outstanding COD liability may be recovered from eligible Rider earnings during weekly settlement, generating a distinct auditable ledger entry `COD Recovery from Rider Earnings` while preserving separate earnings and liability accounting concepts (D-015, D-053, D-066, D-067).
5. Finance Admin executes the net payout off-platform and records status transition (`Pending` → `Paid`) with a mandatory external payment reference (UTR) and Admin attribution (D-055, D-067). If delinquent unremitted COD liability exists, Admin may withhold manual payout off-platform with an attributable audit record.

## 5. Boundaries

- The system does not automate banking payouts (manual off-platform execution only).
- It does not decide GST/invoice ownership, tax calculation, or final ledger schema (deferred to tax/invoicing specification per D-048).
- It does not impose automated vendor/rider penalties.
- It does not treat customer delivery fee as the rider earning formula.
- Rate changes apply prospectively to subsequent calculation cycles without altering historical records (D-067).

## 6. Acceptance Checks

1. The system produces separate weekly calculated vendor and rider amounts for the standard weekly cycle (Monday 00:00:00 to Sunday 23:59:59 IST).
2. Vendor commission defaults to 1%; rider earnings default to ₹10 + ₹2/km, and authorized admin configuration can change future values prospectively.
3. Delivered orders qualify based on confirmed customer-OTP delivery timestamp; unfulfilled orders yield zero earnings/sales credit.
4. Admin can transition settlements from `Pending` to `Paid` with a mandatory external payment reference (UTR).
5. COD liability remains separate from rider earnings; recovery during settlement generates an explicit `COD Recovery from Rider Earnings` ledger entry.
6. All calculations, rate updates, status transitions, and payout references maintain an immutable chronological audit trail.
