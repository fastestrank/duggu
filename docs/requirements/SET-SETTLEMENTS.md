# Duggu — Vendor and Rider Settlement Requirements

## 1. Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This approved catalog makes the accepted MVP weekly settlement calculation, commercial configuration, and manual Admin payout boundary testable. It does not select a payment gateway, banking provider, accounting software, or GST implementation.

## 2. Purpose and Authority

This catalog translates [`docs/workflows/settlements.md`](../workflows/settlements.md), [`docs/workflows/cod-reconciliation.md`](../workflows/cod-reconciliation.md), [`docs/product/vendor/01-VENDOR-SPEC.md`](../product/vendor/01-VENDOR-SPEC.md), [`docs/product/rider/01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md), and [`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md) into stable, traceable MVP requirements for weekly vendor commercial settlements and rider earnings settlements.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the approved requirement catalogs [`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), [`DEL-DELIVERY-LIFECYCLE.md`](DEL-DELIVERY-LIFECYCLE.md), [`PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md), and [`COD-COD-RECONCILIATION.md`](COD-COD-RECONCILIATION.md), and accepted decisions D-015, D-022, D-023, D-030, D-039, D-043, D-045, D-048, D-053, D-054, D-055, D-062, D-066, and D-067 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

Every requirement below cites its controlling decision(s) and an applicable workflow or specification source.

## 3. Scope Boundary

### In scope

- Weekly automated calculation of settlement amounts for each active Vendor based on qualifying fulfilled order totals, applicable commission, and configured charges for the standard weekly cycle (Monday 00:00:00 IST to Sunday 23:59:59 IST) (D-054, D-067).
- Weekly automated calculation of earnings for each active Rider based on completed deliveries during the period, using the approved base rate and store-to-customer route distance formula anchored to confirmed customer-OTP delivery timestamps (D-023, D-055, D-067).
- Approved launch commercial defaults: **1% vendor percentage commission** (with support for fixed per-order, monthly, and onboarding fees) and **₹10 base + ₹2/km route distance** for rider earnings.
- Authorized Admin configuration controls for vendor commercial parameters and rider earnings rates, applying prospectively to subsequent cycles (D-046, D-067).
- Authorized Admin manual payout tracking: reviewing system-calculated settlements, executing payouts off-platform, transitioning status (`Pending` → `Paid`), and recording external payment references (UTR / transaction ID) (D-054, D-055, D-067).
- Read-only self-visibility for Vendors and Riders into their own weekly settlement calculations, contributing orders/deliveries, itemized components, and payout statuses.
- Complete operational and accounting isolation of Rider COD cash liability from Rider weekly earnings calculations, with auditable recovery from eligible earnings during weekly settlement via distinct `COD Recovery from Rider Earnings` ledger entries (D-015, D-053, D-066, D-067).
- Consumption of upstream completed order, delivery, route distance, and refund outcomes from ORD, DEL, and PAY without mutating upstream records.
- Chronological, permanently retained audit trail with actor/system attribution for calculation generation, status updates, payout recordings, and commercial rate adjustments.

### Out of scope

- Automated payment gateway/banking payout execution, payout-rail selection (e.g., IMPS, NEFT, RTGS, UPI auto-payout, RazorpayX, Cashfree), or beneficiary account validation APIs.
- Advanced double-entry accounting ledgers, ERP integrations (e.g., Tally, Zoho, SAP), or multi-entity financial management.
- GST/tax calculation, TDS/TCS deduction under GST laws, tax invoice generation, debit/credit notes, and statutory tax reporting (deferred to dedicated tax/invoicing specification per D-048).
- Automated vendor or rider penalty/fine deductions, food-loss recovery deductions, or automated performance incentive schemes.
- Unilateral or silent offsetting of COD cash liability without separate auditable recovery ledger entries (D-015, D-053, D-066).
- Rider route distance calculation algorithms, map provider selection, GPS tracking implementation, or live dispatch optimization (D-006, D-014, D-023).
- Customer delivery pricing algorithms, surge pricing, or customer checkout fee collection (D-030, D-039).
- Customer-rider direct calling, masked telephony, or customer refund processing (D-020, D-056).

### Product policy versus implementation detail

| Product policy fixed by source | Intentionally not specified here |
|---|---|
| Vendor and Rider settlements are calculated weekly by the system and paid manually by Admin (D-054, D-055). | Job scheduler architecture (e.g., cron jobs, worker queues), batch processing mechanics, or database transaction isolation levels. |
| Launch vendor commission defaults to 1%; other fixed fee components can be configured or set to zero (D-022). | Database schema for commercial profiles, rate-change versioning storage, or currency precision implementation. |
| Launch rider earnings default to ₹10 base + ₹2/km store-to-customer route distance for completed deliveries (D-023). | Maps/routing provider, geocoding engine, routing API implementation, or distance decimal rounding rules. |
| Customer delivery fee is separate from rider earnings and defaults to zero at launch (D-030, D-039). | Pricing engine architecture, fee-display UI components, or promotional discount data structures. |
| Settlement status lifecycle tracks at least `Pending` → `Paid` with a recorded external payment reference (D-054, D-055). | Banking rails, payment gateway SDKs, UTR string validation regex, or payment receipt file upload storage. |
| COD liability is tracked separately and is not automatically offset against rider earnings (D-015, D-053). | Manual cash deposit physical collection workflow or bank reconciliation matching algorithms. |
| Vendors and Riders have read-only visibility into their own calculations without payout controls (D-045, D-054, D-055). | UI component library, mobile screen layouts, caching strategies, or client-side chart libraries. |

## 4. Logical Settlements Model

The settlements logic is partitioned into two independent operational streams: **Vendor Commercial Settlements** and **Rider Earnings Settlements**. Both streams follow a weekly calculation cadence executed by the system, followed by Admin review and manual off-platform payout recording.

```text
===================================================================================
                   VENDOR COMMERCIAL SETTLEMENT STREAM (WEEKLY)
===================================================================================
[Delivered Orders in Period] ──► Calculate Gross Qualifying Order Total
                                       │
                                       ├─► Deduct 1% Commission (or configured rate)
                                       ├─► Deduct Configured Fixed Fees (if active)
                                       │
                                       ▼
                         Generate Vendor Settlement Record
                         - Status: PENDING
                         - Gross Amount, Commission, Deductions, Net Payable
                                       │
                                       ▼
                       Admin Reviews & Executes Payout Off-Platform
                                       │
                                       ▼
                       Admin Updates Status: PENDING ──► PAID
                       - Records External Payment Reference (e.g., UTR)
                       - Records Timestamp & Admin Actor ID (Audit Trail)

===================================================================================
                     RIDER EARNINGS SETTLEMENT STREAM (WEEKLY)
===================================================================================
[Completed Deliveries (OTP)] ──► Aggregate Completed Delivery Count & Route KM
                                       │
                                       ├─► ₹10 Base per Completed Delivery
                                       ├─► ₹2 per KM Store-to-Customer Distance
                                       │
                                       ▼
                         Generate Rider Settlement Record
                         - Status: PENDING
                         - Completed Deliveries, Total KM, Base Pay, KM Pay, Net Payable
                                       │
                                       ▼
                       Admin Reviews & Executes Payout Off-Platform
                                       │
                                       ▼
                       Admin Updates Status: PENDING ──► PAID
                       - Records External Payment Reference (e.g., UTR)
                       - Records Timestamp & Admin Actor ID (Audit Trail)

===================================================================================
                               CRITICAL ISOLATION BOUNDARIES
===================================================================================
1. CUSTOMER DELIVERY FEE ISOLATION:
   Customer Delivery Fee (₹0 at launch) is completely independent from Rider Earnings (D-030, D-039).

2. COD CASH LIABILITY & RECOVERY ISOLATION:
   Rider COD Cash Owed is tracked in a separate balance. Per D-066, recovery from eligible earnings during settlement requires a distinct auditable ledger entry `COD Recovery from Rider Earnings` (D-015, D-053, D-066).

3. UPSTREAM IMMUTABILITY:
   Settlement calculation reads terminal order/delivery states (ORD-017, DEL-015, PAY-016) without modifying upstream records.
```

## 5. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| **SET-001** | The system shall automatically generate separate weekly settlement calculation records for each active Vendor and Rider for the standard weekly cycle (Monday 00:00:00 IST to Sunday 23:59:59 IST). | D-054, D-055, D-067; `settlements.md` §§1–4; `01-ADMIN-SPEC.md` §3 | At the conclusion of a weekly period, distinct Vendor settlement records and Rider settlement records are generated. The generation process creates separate records per actor and initializes each record in `Pending` status. |
| **SET-002** | The system shall calculate Vendor weekly settlements by aggregating qualifying completed orders during the period, applying the default **1% commission**, and accounting for any configured fixed per-order, monthly, or onboarding fees. | D-022, D-054, D-067; `settlements.md` §§2–3; `01-VENDOR-SPEC.md` §2; ORD-017; PAY-016 | For a given weekly period, a Vendor's settlement calculates gross qualifying sales from delivered orders, computes the 1% platform commission, applies active configured fixed charges (defaulting to zero), and establishes the net payable amount. Cancelled/unfulfilled orders or refunded items are excluded from gross qualifying sales. |
| **SET-003** | The system shall calculate Rider weekly earnings for completed deliveries during the period using the approved formula: **₹10 base per completed delivery + ₹2 per kilometer** of store-to-customer route distance, anchored to confirmed customer-OTP delivery timestamps. | D-023, D-055, D-067; `settlements.md` §§2, 4; `01-RIDER-SPEC.md` §2; DEL-008, DEL-015 | For each delivery with a confirmed customer-OTP `Delivered` outcome within the period, the system calculates earnings as ₹10 plus (₹2 × store-to-customer route km). Total weekly earnings equal the exact sum of individual delivery earnings. Deliveries that are failed, cancelled, or unassigned generate zero rider earnings. |
| **SET-004** | The system shall treat customer delivery fee calculations as completely independent from rider earnings calculations. Customer delivery fee shall default to **₹0 at launch** and changes to customer delivery pricing shall not alter rider earning formulas. | D-030, D-039; `settlements.md` §§2, 5; `01-ADMIN-SPEC.md` §3; ORD-001; DEL-015 | A customer delivery fee of ₹0 (or any configured future fee) does not reduce or alter the Rider's ₹10 + ₹2/km earnings calculation. Rider earnings are funded by the platform regardless of the customer delivery fee collected. |
| **SET-005** | The system shall allow authorized Admins to configure vendor commercial components (percentage commission, fixed per-order fee, monthly fee, onboarding fee) and rider rate parameters (base rate per delivery, rate per kilometer). Rate modifications shall apply prospectively to subsequent calculation cycles. | D-022, D-023, D-030, D-046, D-067; `settlements.md` §2; `01-ADMIN-SPEC.md` §§2–3 | An authorized Admin can update the commission percentage, flat fees, rider base fare, and rider per-km rate through administrative controls. Updated parameters apply prospectively to subsequent calculation cycles without altering past closed/paid records. |
| **SET-006** | The system shall support a manual Admin payout workflow, tracking settlement status (`Pending` → `Paid`), requiring a non-empty external payment reference (e.g., bank UTR / transaction ID) upon payout confirmation, and attributing the responsible Finance Admin actor. | D-043, D-045, D-054, D-055, D-067; `settlements.md` §§3–4; `01-ADMIN-SPEC.md` §§2–3 | An authorized Finance Admin or Super Admin can view `Pending` settlements, mark a settlement as `Paid`, and record a non-empty external payment reference (e.g., bank UTR / transaction ID). The settlement status updates to `Paid`, records the timestamp and Admin ID, and triggers no automated banking transfer. |
| **SET-007** | The system shall provide Vendors and Riders with read-only visibility into their own weekly settlement calculations, itemized order/delivery breakdowns, and payout statuses, without providing payout execution controls. | D-045, D-054, D-055, D-056; `settlements.md` §§3–4; `01-VENDOR-SPEC.md` §§2, 5; `01-RIDER-SPEC.md` §§2, 5 | A Vendor can view their own weekly gross sales, commission deducted, fixed fees, net amount, and `Pending`/`Paid` status. A Rider can view their own completed delivery count, distance breakdown, total earnings, and `Pending`/`Paid` status. Neither Vendor nor Rider can view another actor's records or trigger payout actions. |
| **SET-008** | The system shall maintain Rider COD cash liability as a distinct accounting concept from Rider earnings. Outstanding COD liability may be recovered from eligible Rider earnings during weekly settlement, generating a separate, auditable ledger entry `COD Recovery from Rider Earnings`. If delinquent unremitted COD liability exists, Finance Admin may withhold manual payout with an attributable audit record. | D-015, D-053, D-055, D-066, D-067; `settlements.md` §4; `cod-reconciliation.md` §§2–4; `01-RIDER-SPEC.md` §2; COD-007 | A Rider's COD liability balance and weekly earnings calculation are maintained as distinct ledgers. If COD liability is recovered from Rider earnings during settlement, the deduction is recorded as a distinct, auditable `COD Recovery from Rider Earnings` transaction, reducing the payable earnings and the outstanding COD balance by the corresponding amount while preserving separate accounting histories. Delinquent unremitted COD liability permits Admin to withhold off-platform payout with an attributable reason. |
| **SET-009** | The system shall consume terminal completion, route distance, and refund outcomes from order, delivery, and payment processes without mutating upstream operational records or reopening terminal orders. Qualification for a cycle shall be anchored to the order's confirmed customer-OTP `Delivered` timestamp. | D-045, D-054, D-055, D-067; `settlements.md` §§3–4; ORD-017; DEL-015; PAY-016 | Settlement generation reads upstream data (order total, delivery status, OTP verification timestamp, route distance, item refunds) as immutable inputs. Deliveries completed after the cycle cutoff (Sunday 23:59:59 IST) roll into the subsequent weekly cycle. Generating or updating a settlement record produces zero side effects on order, delivery, or payment lifecycle records. |
| **SET-010** | The system shall maintain a permanent, chronological settlement audit log recording calculation generation, commercial parameter modifications, status transitions (`Pending` → `Paid`), recorded payment references, dispute adjustments, and accountable actor/system attribution. | D-045, D-054, D-055, D-062, D-067; `settlements.md` §§3–4; `01-ADMIN-SPEC.md` §3; ORD-016; DEL-014 | An Admin can inspect the settlement audit log to verify when a weekly calculation was generated, any administrative rate updates, the exact timestamp and Admin ID when a settlement was marked `Paid`, any dispute adjustment records with reasons, and the attached external payment reference. |
| **SET-011** | Authorized Admins (Super Admin, Finance Admin) shall have platform-wide visibility across all Vendor and Rider settlement records, historical periods, calculation breakdowns, and payout statuses. | D-043, D-045, D-054, D-055; `01-ADMIN-SPEC.md` §§2–3 | Finance Admin and Super Admin roles can search, filter, and inspect weekly settlement records across all vendors and riders, view itemized calculations, and verify payout references across all past and current cycles. |
| **SET-012** | Orders that end in non-delivered terminal states (e.g., `Rejected`, `Cancelled`, `Failed`, no-rider auto-cancel) shall **not** generate Rider delivery earnings, and unfulfilled order amounts shall **not** generate Vendor payable credit. | D-018, D-021, D-040, D-049, D-051, D-058; `settlements.md` §§3–4; ORD-007, ORD-010–013; DEL-010–011; PAY-008–014 | An order cancelled before or after acceptance, a no-rider cancellation at T+15, or a delivery failed due to customer unavailability/COD refusal produces ₹0 Rider earnings and ₹0 Vendor payable credit for unfulfilled items. A partial grocery item cancellation excludes that item's value from the Vendor settlement. |

## 6. Business Rules and Negative Constraints

1. **Manual Payout Execution Only:** The system must not initiate, automate, or execute electronic funds transfers or banking payouts to vendors or riders in MVP. Payouts are executed strictly off-platform by Admin and recorded manually in the system (D-054, D-055, D-067).
2. **Weekly Cycle Cadence and Delivery Qualification:** The standard weekly settlement cycle runs from Monday 00:00:00 IST to Sunday 23:59:59 IST. System calculations execute automatically at cycle close. Order qualification is strictly anchored to the confirmed customer-OTP `Delivered` timestamp; deliveries completed after Sunday 23:59:59 IST roll into the subsequent weekly cycle (D-067).
3. **COD Liability and Recovery Accounting:** Rider earnings and COD cash liability remain separate accounting concepts. Per D-066 and D-067, outstanding COD liability may be recovered from eligible Rider earnings during settlement, requiring a distinct and auditable `COD Recovery from Rider Earnings` ledger entry. If unremitted COD liability is delinquent, Finance Admin may withhold off-platform payout with an attributable audit record. Unilateral, silent deductions without auditable ledger entries are prohibited.
4. **Delivery Fee Independence:** Customer delivery fees (configured to ₹0 at launch) and Rider earnings (₹10 + ₹2/km) are distinct financial concepts. Rider earnings must never be derived from, limited by, or conditioned upon the delivery fee collected from the customer (D-030, D-039).
5. **Delivered Milestone Dependency:** Rider earnings apply strictly to orders with a confirmed customer-OTP `Delivered` outcome. Picked up, in-transit, failed, returned, or cancelled deliveries earn zero base and zero distance compensation in MVP (D-023, D-041; DEL-008).
6. **Vendor Commercial Launch Bounds:** Vendor commission defaults to 1% of gross qualifying completed order value. Fixed per-order, monthly, and onboarding charges must be supported by the data model but default to zero/discounted at launch unless explicitly configured otherwise by Admin (D-022).
7. **Prospective Rate Modifications:** Administrative modifications to vendor commission or rider rates apply prospectively to subsequent calculation cycles and do not alter past closed/paid calculation records (D-045, D-067).
8. **Dispute and Adjustment Governance:** Calculation records are immutable system snapshots consuming completed upstream data. Disputed calculations are investigated by Finance Admin; manual adjustments must capture Admin ID, timestamp, and mandatory reason, and must never overwrite historical calculation records (D-045, D-062, D-067).
9. **No Automated Penalties:** The system must not automatically calculate, deduct, or apply financial penalties to Vendors for cancellations or to Riders for delivery exceptions or food loss in MVP (D-021, D-040, D-051).
10. **Tax and GST Policy Deferred:** The settlement calculations must not embed unverified assumptions regarding GST deduction, TCS (Tax Collected at Source), TDS, or tax invoice formatting. All tax compliance rules remain deferred to the mandatory dedicated tax/invoicing specification (D-048).
11. **Immutable Upstream History:** Settlement calculation jobs must strictly consume read-only outcomes from order, delivery, and payment records. A settlement calculation or payout record must never alter, reopen, or mutate upstream lifecycle states (D-045; ORD-017, DEL-015, PAY-016).
12. **Single-Store and Privacy Boundaries:** Settlements are calculated per individual vendor account and individual rider account. Settlement views and reports must never expose direct customer phone numbers, customer personal details, or cross-vendor commercial data (D-012, D-056).
13. **Idempotent Record Handling:** Marking a settlement as `Paid` is an accountable operational action requiring a non-empty external reference (UTR). The system must reject duplicate payment recording on already `Paid` records without explicit administrative override/reopening audit trails (D-067).

## 7. Edge Cases

| Scenario / Edge Case | Expected System Behavior | Boundary & Policy Constraint |
|---|---|---|
| **Zero qualifying orders in weekly period** | The system generates a zero-value settlement record (`₹0.00`) or no payable record for that Vendor/Rider for the period. It does not fabricate adjustments or create negative balances. | A zero-value record remains auditable and visible in history to confirm calculation execution. |
| **Partial grocery item cancellation (out-of-stock)** | The system excludes the refunded/cancelled item amount from the gross qualifying order total when calculating the Vendor's weekly commission and net payable amount. | The Vendor is credited only for items actually fulfilled and delivered to the customer (D-018; ORD-007; PAY-012). |
| **Order delivered across weekly cycle boundary** | An order placed in Week 1 but delivered in Week 2 is credited to the Week 2 settlement calculation cycle based on its confirmed customer-OTP `Delivered` timestamp. | Settlement qualification is anchored to the terminal delivery completion event, not the order placement time (D-067). |
| **Delivery failure or customer unavailability after pickup** | The delivery ends in a non-delivered terminal state (`Failed`). The Rider receives ₹0 earnings for this delivery under MVP default rules, and the Vendor receives ₹0 unfulfilled item credit. | Manual food-loss compensation or operational reimbursement is handled off-platform by Support/Admin exception (D-040). |
| **Commercial rate change during an active cycle** | Admin updates the commission rate or rider earnings formula mid-week. The updated rate applies prospectively to subsequent calculation cycles (D-067). | The audit log permanently records the Admin ID, timestamp, prior rate, and new rate (D-045). |
| **Duplicate manual payout recording attempt** | Admin attempts to record a payment reference on a settlement that is already marked `Paid`. The system rejects the duplicate submission to prevent record corruption. | Existing `Paid` records with external references remain immutable unless an authorized administrative adjustment workflow is introduced. |
| **High unremitted Rider COD liability at payout time** | The Rider has ₹5,000 in unremitted COD cash liability and ₹1,500 in weekly earnings. The system generates the earnings settlement for ₹1,500 in `Pending` status. Admin may recover up to ₹1,500 via a distinct `COD Recovery from Rider Earnings` ledger entry, or withhold manual payout off-platform if delinquent, recording the reason in the audit log (D-066, D-067). | Silent automated offsetting without ledger entries is prohibited; auditable recovery or manual payout withholding is permitted. |
| **No-rider auto-cancellation at T+15 minutes** | The order auto-cancels at T+15 after Vendor acceptance because no rider was secured. The system excludes the order from Vendor settlement and Rider settlement. | The customer receives a full prepaid refund via the payment lifecycle (D-049; ORD-013; PAY-014); no commercial settlement occurs. |

## 8. Audit and Visibility Expectations

| Audience / Surface | Must be able to see | Must NOT be exposed or inferred |
|---|---|---|
| **Vendor** (`01-VENDOR-SPEC.md`) | - Own weekly settlement history and cycle dates.<br>- Itemized gross qualifying sales from delivered orders.<br>- Commission deducted (1% launch default).<br>- Active fixed fee deductions (if any).<br>- Net payable amount and settlement status (`Pending` / `Paid`).<br>- Attached external payment reference once marked `Paid`. | - Payout trigger / banking execution controls.<br>- Other vendors' sales, commissions, or bank details.<br>- Customer personal phone numbers or payment instruments.<br>- Rider earnings or delivery fee mechanics. |
| **Rider** (`01-RIDER-SPEC.md`) | - Own weekly earnings history and cycle dates.<br>- Itemized completed delivery count.<br>- Individual delivery distance (km) and base + distance breakdown.<br>- Total weekly earnings and settlement status (`Pending` / `Paid`).<br>- Attached external payment reference once marked `Paid`.<br>- **Separate view:** Total COD cash owed, remittance history, and any settlement recovery entries. | - Payout trigger / banking execution controls.<br>- Silent or unaudited netting of COD against earnings.<br>- Customer delivery fees charged to buyers.<br>- Vendor commission rates or food prices.<br>- Customer personal phone numbers for direct calling. |
| **Authorized Admin** (`01-ADMIN-SPEC.md`) | - Platform-wide settlement dashboard for all Vendors and Riders.<br>- Itemized calculation breakdowns for any selected record.<br>- Payout management interface: mark `Paid`, attach external payment reference (UTR), view timestamps.<br>- Commercial configuration controls: commission %, flat fees, rider base rate, rider per-km rate.<br>- Historical audit log of all settlement actions and rate modifications. | - Automated banking execution (manual off-platform execution only).<br>- Silent modification of closed/paid settlement records.<br>- Presumed GST/tax liability calculations without approved tax spec. |
| **Order & Settlement Audit Log** | - Settlement record creation timestamp and calculation version.<br>- Inputs consumed: order IDs, delivery completion timestamps, route distances, item refund deductions.<br>- Status transition history (`Pending` → `Paid`) with timestamp and Admin ID.<br>- Exact string of external payment reference recorded.<br>- Commercial rate change history (actor, old value, new value, timestamp). | - Silent deletion or overwriting of historical settlement entries.<br>- Reopening of completed upstream order/delivery lifecycles. |

## 9. Traceability and Dependencies

| Requirement Group | Depends on / Hands off to | Explicitly Out of Scope Here |
|---|---|---|
| **SET-001–003** (Calculations) | - `ORD-ORDER-LIFECYCLE.md` (ORD-017: Delivered completion event)<br>- `DEL-DELIVERY-LIFECYCLE.md` (DEL-008: OTP delivery proof; DEL-015: Delivery handoff)<br>- `PAY-PAYMENT-LIFECYCLE.md` (PAY-016: Refund outcome tracking)<br>- `docs/workflows/settlements.md` §§1–4 | Routing algorithms, map provider SDKs, live GPS tracking, exact database batching architecture. |
| **SET-004** (Delivery Fee Independence) | - `docs/02-SCOPE.md` §8.3 (D-030, D-039)<br>- `ORD-ORDER-LIFECYCLE.md` (ORD-001: Pricing/fee checks) | Customer fee collection gateways, surge pricing algorithms, discount coupon engines. |
| **SET-005** (Rate Configuration) | - `docs/product/admin/01-ADMIN-SPEC.md` §3<br>- `docs/DECISION-LOG.md` (D-022, D-023, D-046, D-067) | Enterprise multi-tier rate rules, merchant custom contract engines. |
| **SET-006, SET-011** (Admin Payout & Visibility) | - `docs/product/admin/01-ADMIN-SPEC.md` §§2–3 (D-043, D-054, D-055, D-067)<br>- `docs/workflows/settlements.md` §§3–4 | Banking APIs (IMPS/NEFT/RTGS), payment gateway automated payouts, ERP ledger integrations. |
| **SET-007** (Self-Visibility) | - `docs/product/vendor/01-VENDOR-SPEC.md` §§2, 5<br>- `docs/product/rider/01-RIDER-SPEC.md` §§2, 5<br>- `docs/DECISION-LOG.md` (D-056: Privacy) | Mobile UI layout design, push notification infrastructure, analytics tracking. |
| **SET-008** (COD Separation) | - `docs/requirements/COD-COD-RECONCILIATION.md` (COD-007)<br>- `docs/workflows/cod-reconciliation.md` (D-015, D-053, D-066, D-067) | Physical cash collection logistics, bank cash deposit slips, automated ledger offset rules. |
| **SET-009, SET-012** (Immutability & Terminality) | - `ORD-ORDER-LIFECYCLE.md` (ORD-007, ORD-010–013, ORD-018)<br>- `DEL-DELIVERY-LIFECYCLE.md` (DEL-010–011, DEL-015)<br>- `PAY-PAYMENT-LIFECYCLE.md` (PAY-008–014, PAY-016) | Dispute adjudication workflows, automated penalty engines, court/legal settlement compliance. |
| **SET-010** (Audit Trail) | - `docs/DECISION-LOG.md` (D-045, D-062, D-067)<br>- `docs/workflows/settlements.md` §3–4 | Long-term data cold storage architecture, SIEM observability tools. |
| **All SET Requirements** | - Dedicated Tax and Invoicing Specification (D-048)<br>- Future Backend Architecture & Database Specification | GST calculation, HSN/SAC codes, tax invoice generation, database table schemas, REST/GraphQL endpoints. |

## 10. QA Coverage Baseline

QA coverage for this catalog must verify the following settlements scenarios. Linked upstream workflows are observed only through their documented handoff outcomes; this does not start their own requirement validations.

| Coverage Area | Required Test Scenarios |
|---|---|
| **Vendor Settlement Calculation** | 1. Verify that a weekly cycle with multiple delivered orders calculates gross sales as the sum of delivered items.<br>2. Verify that 1% platform commission is correctly deducted from gross sales.<br>3. Verify that configured fixed fees (per-order, monthly, onboarding) default to ₹0 and apply correctly when configured.<br>4. Verify that unfulfilled orders (cancelled pre/post acceptance, rejected, no-rider auto-cancelled) contribute ₹0 to Vendor settlement.<br>5. Verify that a post-order unavailable grocery item reduces the gross qualifying total by the refunded item amount. |
| **Rider Earnings Calculation** | 1. Verify that each OTP-confirmed `Delivered` order calculates earnings as exactly ₹10 + (₹2 × store-to-customer route km).<br>2. Verify that weekly total earnings equal the sum of all individual completed delivery earnings.<br>3. Verify that non-delivered orders (picked up but failed, customer unavailable, COD refused, cancelled) yield ₹0 rider earnings.<br>4. Verify that customer delivery fee configuration (₹0 or positive value) has zero impact on rider earnings calculations. |
| **Admin Commercial Configuration** | 1. Verify that authorized Admin can modify commission %, flat fees, rider base fare, and rider per-km rate.<br>2. Verify that modified rates are applied prospectively to subsequent calculation cycles.<br>3. Verify that all commercial configuration changes create permanent audit entries with Admin ID, old rate, new rate, and timestamp. |
| **Manual Admin Payout Flow** | 1. Verify that newly generated settlement records initialize in `Pending` status.<br>2. Verify that an authorized Admin can transition a settlement from `Pending` to `Paid` by supplying an external payment reference.<br>3. Verify that the submission rejects empty or whitespace-only payment references.<br>4. Verify that marking a record `Paid` records the exact Admin ID and timestamp.<br>5. Verify that attempting to mark an already `Paid` record as `Paid` again is rejected.<br>6. Verify that no automated banking transfer or API call is triggered. |
| **Actor Self-Visibility & Privacy** | 1. Verify that a Vendor can view only their own settlement history, breakdowns, and status.<br>2. Verify that a Rider can view only their own earnings history, distance breakdowns, and status.<br>3. Verify that neither Vendor nor Rider has UI controls to trigger payout actions.<br>4. Verify that Vendor and Rider settlement views do not expose customer telephone numbers or cross-party financial data. |
| **COD Liability Isolation & Recovery** | 1. Verify that a Rider with an active COD liability balance has their earnings settlement generated for the full un-deducted amount.<br>2. Verify that applying COD recovery during settlement creates a distinct `COD Recovery from Rider Earnings` ledger entry, decrements COD liability, and adjusts net payable payout accordingly.<br>3. Verify that reconciling a COD remittance leaves the Rider earnings settlement balance unchanged. |
| **Audit Log Integrity** | 1. Verify that calculation generation, rate edits, dispute adjustments, and manual payout recordings generate chronological, immutable audit records.<br>2. Verify that settlement operations produce zero mutations on upstream order, delivery, or payment records. |

## 11. Controlled Deferred Parameters

The following parameters remain deliberately deferred to their owning technical or compliance specifications. They do not alter the settlements operating rules established in this approved catalog:

1. **GST and Statutory Tax Compliance (D-048):** Tax treatment of vendor commissions, TCS under Section 52 of the CGST Act, TDS under Section 194-O, and tax invoice generation belong to the dedicated tax/invoicing specification.
2. **Banking and Payout Rails:** Specific banking integration APIs, automated IMPS/NEFT rails, and payout gateway SDKs belong to technical architecture.
3. **Accounting Ledger Systems:** Integration with third-party ERP/accounting ledgers belongs to technical architecture.

## 12. Requirement-Catalog Acceptance Gate

This catalog satisfies its acceptance gate: every requirement (**SET-001 through SET-012**) has confirmed source traceability to accepted decisions and workflows (including D-015, D-022, D-023, D-030, D-039, D-043, D-045, D-048, D-053, D-054, D-055, D-062, D-066, and D-067), completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage. All material operational blockers have been resolved by founder decisions D-066 and D-067. This catalog is formally marked **Approved**.
