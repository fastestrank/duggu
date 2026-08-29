# Duggu — Cross-Workflow Consistency Audit

## Status

**Audit Status:** Complete & Approved (Pass across all 21 Lifecycle Pairs)  
**Date:** 2026-08-29  
**Audit Scope:** Complete cross-workflow verification across `ORD → DEL → PAY → CAN → COD → SET → SUP`  
**Governing Authority:** `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/02-SCOPE.md`, `docs/03-NON-GOALS.md`, and Accepted Decisions D-001 through D-068 in `docs/DECISION-LOG.md`.

---

## 1. Executive Summary & Audit Verdict

This canonical audit provides an exhaustive, multi-dimensional verification of all seven approved lifecycle requirement catalogs and workflows for the Duggu hyperlocal marketplace platform:

1. **Order Lifecycle (`ORD`):** [`docs/workflows/order-lifecycle.md`](../workflows/order-lifecycle.md) & [`docs/requirements/ORD-ORDER-LIFECYCLE.md`](../requirements/ORD-ORDER-LIFECYCLE.md) (ORD-001 through ORD-018)
2. **Delivery Lifecycle (`DEL`):** [`docs/workflows/delivery-lifecycle.md`](../workflows/delivery-lifecycle.md) & [`docs/requirements/DEL-DELIVERY-LIFECYCLE.md`](../requirements/DEL-DELIVERY-LIFECYCLE.md) (DEL-001 through DEL-015)
3. **Payment & Refund Lifecycle (`PAY`):** [`docs/workflows/payment-lifecycle.md`](../workflows/payment-lifecycle.md) & [`docs/requirements/PAY-PAYMENT-LIFECYCLE.md`](../requirements/PAY-PAYMENT-LIFECYCLE.md) (PAY-001 through PAY-019)
4. **Cancellation & Refund (`CAN`):** [`docs/workflows/cancellation-refund.md`](../workflows/cancellation-refund.md) & [`docs/requirements/CAN-CANCELLATION-REFUND.md`](../requirements/CAN-CANCELLATION-REFUND.md) (CAN-001 through CAN-015)
5. **Cash on Delivery Reconciliation (`COD`):** [`docs/workflows/cod-reconciliation.md`](../workflows/cod-reconciliation.md) & [`docs/requirements/COD-COD-RECONCILIATION.md`](../requirements/COD-COD-RECONCILIATION.md) (COD-001 through COD-011)
6. **Vendor & Rider Settlements (`SET`):** [`docs/workflows/settlements.md`](../workflows/settlements.md) & [`docs/requirements/SET-SETTLEMENTS.md`](../requirements/SET-SETTLEMENTS.md) (SET-001 through SET-012)
7. **Support Tickets (`SUP`):** [`docs/workflows/support-tickets.md`](../workflows/support-tickets.md) & [`docs/requirements/SUP-SUPPORT-TICKETS.md`](../requirements/SUP-SUPPORT-TICKETS.md) (SUP-001 through SUP-014)

### Audit Verdict: PASS (100% Coherent)

All 21 pairwise lifecycle intersections have been systematically inspected, validated, and verified. Minor timing and citation synchronizations (notably aligning `ORD-011` with the post-pickup cancellation routing established in D-064) have been executed without altering requirement IDs or approved product policies. 

**Conclusion:** The seven lifecycle catalogs function as one coherent, deterministic operational system. The repository is officially **READY for Stage 4 (Formal Enatega Audit)**.

---

## 2. Documents Reviewed & Hierarchy of Authority

The audit reviewed the entire repository specification corpus against the source of truth rules defined in [`AGENTS.md`](file:///Users/jatinbhutani/GitHub/duggu/AGENTS.md) and [`docs/MASTER-PLAN.md`](file:///Users/jatinbhutani/GitHub/duggu/docs/MASTER-PLAN.md):

```text
                                 ┌───────────────────────────┐
                                 │       AGENTS.md           │
                                 │ (Source of Truth Router)  │
                                 └─────────────┬─────────────┘
                                               │
                                 ┌─────────────▼─────────────┐
                                 │   docs/DECISION-LOG.md    │
                                 │     (D-001 to D-068)      │
                                 └─────────────┬─────────────┘
                                               │
                 ┌─────────────────────────────┼─────────────────────────────┐
                 │                             │                             │
   ┌─────────────▼─────────────┐ ┌─────────────▼─────────────┐ ┌─────────────▼─────────────┐
   │    docs/02-SCOPE.md       │ │   docs/03-NON-GOALS.md    │ │    docs/04-ROADMAP.md     │
   │   (Approved Boundary)     │ │   (Explicit Exclusions)   │ │  (Dependency Sequence)    │
   └─────────────┬─────────────┘ └───────────────────────────┘ └───────────────────────────┘
                 │
                 ├───────────────────────────────────────────┐
                 │                                           │
   ┌─────────────▼─────────────┐               ┌─────────────▼─────────────┐
   │  Product Specifications   │               │   Lifecycle Workflows     │
   │  - 01-BUYER-SPEC.md       │               │  - order-lifecycle.md     │
   │  - 01-VENDOR-SPEC.md      │               │  - delivery-lifecycle.md  │
   │  - 01-RIDER-SPEC.md       │               │  - payment-lifecycle.md   │
   │  - 01-ADMIN-SPEC.md       │               │  - cancellation-refund.md │
   └─────────────┬─────────────┘               │  - cod-reconciliation.md  │
                 │                             │  - settlements.md         │
                 │                             │  - support-tickets.md     │
                 │                             └─────────────┬─────────────┘
                 │                                           │
                 └─────────────────────┬─────────────────────┘
                                       │
                         ┌─────────────▼─────────────┐
                         │   Requirement Catalogs    │
                         │  - ORD (ORD-001 to 018)   │
                         │  - DEL (DEL-001 to 015)   │
                         │  - PAY (PAY-001 to 019)   │
                         │  - CAN (CAN-001 to 015)   │
                         │  - COD (COD-001 to 011)   │
                         │  - SET (SET-001 to 012)   │
                         │  - SUP (SUP-001 to 014)   │
                         └───────────────────────────┘
```

---

## 3. Workflow Dependency & Orchestration Map

The seven lifecycles interact through explicit state handoffs, decoupled sub-processes, and immutable audit logs.

### Visual Architecture
The cross-lifecycle orchestration model is formally rendered and verified in the companion Archify diagram:
- **Interactive Visual Artifact:** [`docs/diagrams/cross-lifecycle-orchestration.workflow.html`](file:///Users/jatinbhutani/GitHub/duggu/docs/diagrams/cross-lifecycle-orchestration.workflow.html)
- **Authoritative JSON Specification:** [`docs/diagrams/cross-lifecycle-orchestration.workflow.json`](file:///Users/jatinbhutani/GitHub/duggu/docs/diagrams/cross-lifecycle-orchestration.workflow.json)

### End-to-End Orchestration Trace

```text
[BUYER / CART]
   │
   ▼
[PAY-001 / PAY-002] ──► Charge Online (Checkout) OR Record COD Basis
   │
   ├─ (Payment Pending/Failed) ──► Retries safely; blocks Vendor fulfillment (PAY-004, PAY-006)
   │
   ▼ (Payment Succeeded / COD Selected)
[ORD-003 / ORD-004] ──► Create Order awaiting Vendor response (T+0)
   │
   ├─► [Vendor Timeout Path] ──► T+10 Admin Alert ──► T+20 Auto-Cancel & Full Refund (ORD-005, D-032, D-063)
   ├─► [Vendor Rejection] ──► Terminate as Rejected ──► Full Prepaid Refund (ORD-004, PAY-008, CAN-003)
   │
   ▼ (Vendor Accepts)
[ORD-006 / DEL-001] ──► Vendor Preparation & Dispatch Entry
   │
   ├─► ~T+5 min: Auto Rider Assignment begins (DEL-002, D-034)
   ├─► ~T+5 to T+8 min: 3 sequential 60s offers (DEL-003, D-033)
   ├─► ~T+8 to T+15 min: Operations Admin manual intervention / recovery (DEL-005, D-049)
   │     └─► No Rider secured by T+15 ──► Auto-Cancel & Full Refund (ORD-013, DEL-010, PAY-014, CAN-008)
   │
   ▼ (Rider Secured & Vendor Declares Ready)
[DEL-006 / DEL-007] ──► Physical Pickup Handover (Missed readiness exception supported per D-059)
   │
   ▼
[DEL-007 / DEL-008] ──► Out for Delivery (Transit)
   │
   ├─► [Delivery Exception / Customer Unavailable] ──► 15m wait + Support Escalation ──► Return to Vendor (DEL-011, D-040)
   │
   ▼
[DEL-008 / ORD-009] ──► Customer OTP Delivery Proof Verification (Delivered)
   │
   ├──────────────────────────────────────────────────┐
   ▼                                                  ▼
[COD-001 / COD-002] (If COD)                       [SET-001 / SET-003] (Weekly Cycle)
- Add to Rider Running COD Liability               - Anchored to OTP Delivered Timestamp
- ₹1,000 Threshold alerts remittance due (COD-005) - Vendor: 1% commission on gross delivered sales (SET-002)
- Rider remits via UPI/Bank/Cash (COD-005)         - Rider: ₹10 base + ₹2/km route distance (SET-003)
- Finance Admin verifies/corrects (COD-006)        - Admin reviews & executes payout off-platform (SET-006)
   │                                                  │
   └───────────────► [SET-008 / COD-007] ◄────────────┘
                     - Optional COD recovery from Rider earnings
                     - Recorded as distinct auditable ledger entry
                     - Payout marked Paid with non-empty UTR

[CENTRALIZED SUPPORT (SUP-001 to SUP-014)]
   - Overarches all stages: Buyer intake from order/account
   - 6 categories, Normal (4h) & Urgent (10m) first-review SLA
   - Sub-process independence: Ticket status decoupled from Order terminality
   - Role-bounded escalation: Support recommends; Ops acts; Finance executes refunds <= captured amount
```

---

## 4. Comprehensive Findings Across the 10 Audit Areas

### Area 1: State Consistency & Lifecycle Decoupling
- **Order States:** `Placed` → `Accepted` → `Vendor preparation` → `Ready for Pickup` → `Picked Up` → `Out for delivery` → `Delivered`. Terminal outcomes: `Rejected`, `Cancelled`, `Failed`, `Delivered`.
- **Delivery States:** `Eligible` → `Offer pending` → `Rider assigned` → `Picked Up` → `Out for delivery` → `Delivered`.
- **Payment States:** `Pending` → `Succeeded` | `Failed`.
- **Refund States:** `Pending` → `Succeeded` | `Failed` / `Admin-fallback-required`.
- **COD Remittance States:** `Pending Verification` → `Verified` | `Rejected` | `Corrected`.
- **Settlement States:** `Pending` → `Paid` (with external UTR).
- **Support Ticket States:** `Open` → `In Progress` ↔ `Waiting on Buyer` / `Waiting on Vendor/Rider` → `Resolved` → `Closed` (with valid reopening to `In Progress`).
- **Independence Guarantee:** Fulfillment terminality is decoupled from downstream financial and support sub-processes (`ORD-018`, `DEL-015`, `PAY-016`, `CAN-015`, `SUP-008`). A delivered or cancelled order never reopens merely because a refund is pending or a ticket is open.

### Area 2: Timeline Consistency
- **Vendor Non-Response:** T+0 placed → T+10 Admin alert → T+10 to T+20 Admin investigation/manual cancel (`D-063`) → T+20 automatic terminal cancellation with full refund (`D-032`).
- **Rider Assignment:** T+0 Vendor accepted → ~T+5 dispatch begins (`D-034`) → ~T+5 to T+8 up to three sequential 60s offers (`D-033`) → ~T+8 to T+15 Operations Admin intervention → T+15 no-rider terminal cancellation with full refund (`D-049`).
- **Customer Unavailability:** Rider waits 15 minutes and attempts contact before escalating to Support/Admin (`D-040`).
- **Support SLA:** Urgent first review within 10 elapsed minutes (approaching at 7m30s); Normal first review within 4 configured business hours (approaching at 3h) (`D-068`, `SUP-003`).
- **Settlement Cycle:** Standard weekly period runs Monday 00:00:00 IST to Sunday 23:59:59 IST (`D-067`, `SET-001`).

### Area 3: Cancellation and Refund Matrix Consistency
All 10 cancellation routes across the platform are consistent and mutually traceable:

| # | Cancellation Route | Initiator | Order Terminal State | Prepaid Refund Outcome | COD Consequence | Authority / Reference |
|---|---|---|---|---|---|---|
| 1 | Pre-Acceptance Cancellation | Buyer | `Cancelled` | Full Automatic Refund | No collection | `CAN-001`, `ORD-010`, `PAY-009` |
| 2 | Vendor Rejection | Vendor | `Rejected` | Full Automatic Refund | No collection | `CAN-003`, `ORD-004`, `PAY-008` |
| 3 | Vendor 20m Non-Response Timeout | System / Admin | `Cancelled` | Full Automatic Refund | No collection | `CAN-004`, `ORD-005`, `PAY-018`, `D-063` |
| 4 | Post-Acceptance (Pre-Pickup) Cancel | Buyer | `Cancelled` | No Refund by Default | No collection | `CAN-002`, `ORD-011`, `PAY-010` |
| 5 | Post-Pickup Cancellation Request | Buyer via Support | `Failed` / Supervised | No Refund by Default | No collection; Return to Vendor | `CAN-002`, `ORD-011`, `D-040`, `D-064` |
| 6 | Vendor Accepted-Order Cancel | Vendor | `Cancelled` (with reason) | Full Automatic Refund | No collection | `CAN-005`, `ORD-012`, `PAY-011` |
| 7 | Single Item Out-of-Stock (Grocery) | Vendor / System | Item `Cancelled`; Order continues | Partial Refund (item amount) | Reduce amount due on delivery | `CAN-006`, `ORD-007`, `PAY-012`, `COD-009` |
| 8 | Zero Fulfillable Items Remaining | Vendor / System | `Cancelled` | Full Automatic Refund | No collection | `CAN-007`, `ORD-007`, `PAY-013`, `D-058` |
| 9 | No Rider Secured at T+15 Cutoff | System | `Cancelled` | Full Automatic Refund | No collection | `CAN-008`, `ORD-013`, `DEL-010`, `PAY-014` |
| 10 | Delivery Failure (Refusal/Unavailable) | Rider / Support Admin | `Failed` | No Automatic Refund | No collection; Return to Vendor | `CAN-009`, `DEL-011`, `PAY-010`, `D-040` |

### Area 4: Payment & Checkout Consistency
- **Charge Timing:** Prepaid orders are charged at checkout (`PAY-002`, `D-020`). Only a succeeded payment enables Vendor response (`PAY-004`).
- **Duplicate Protection:** Only one successful payment can apply to an order amount; retries cannot duplicate charges or operational orders (`PAY-005`, `D-060`).
- **Failed Order Confirmation Recovery:** If payment succeeds but order confirmation fails, the system recovers and links the payment to one valid order or initiates a controlled refund without recharging the Buyer (`PAY-019`, `D-061`).
- **Admin Fallback:** Failed automatic refunds trigger an accountable `Admin-fallback-required` status for Finance Admin manual execution (`PAY-017`).

### Area 5: COD Reconciliation Consistency
- **Delivery Proof vs Cash Verification:** Customer OTP confirms successful delivery. Delivery confirmation makes the COD payable amount Rider COD liability without OTP verifying physical cash denominations or remittance evidence (`COD-001`, `D-066`).
- **Running Liability:** Cash accumulates in a running balance; per-order immediate remittance is not required (`COD-002`).
- **Threshold & Remittance Channels:** Default ₹1,000 threshold flags remittance as due without automatic suspension (`COD-005`). Supported channels: UPI (in-app QR/account default), Bank transfer, Physical cash deposit to Hub (`COD-005`, `D-066`).
- **Non-Overwriting Corrections:** Finance Admin verification, rejection, or correction creates linked audit records without destroying historical claims (`COD-006`).
- **Dual-Ledger Separation:** COD liability and Rider earnings are separate ledgers; settlement recovery generates an explicit `COD Recovery from Rider Earnings` ledger entry (`COD-007`, `SET-008`).

### Area 6: Settlement & Commercial Consistency
- **Cycle Cadence:** Weekly calculations run for Monday 00:00:00 IST to Sunday 23:59:59 IST (`SET-001`, `D-067`).
- **Qualification Anchor:** Qualification is strictly anchored to the customer-OTP `Delivered` timestamp (`SET-003`, `SET-009`).
- **Commercial Formulas:** Vendor commission defaults to 1% of gross delivered sales (`SET-002`, `D-022`). Rider earnings default to ₹10 base + ₹2/km route distance (`SET-003`, `D-023`). Customer delivery fee (₹0 launch) is independent (`SET-004`, `D-039`).
- **Manual Payout Workflow:** System calculates; Finance Admin executes off-platform and records status `Pending` → `Paid` with a mandatory non-empty external UTR reference (`SET-006`, `D-067`).
- **Prospective Rates:** Commercial rate changes apply only to future calculation cycles (`SET-005`).

### Area 7: Support Ticket Lifecycle & Role Authority Consistency
- **Intake & Context:** Centralized intake from order or account pre-populates all known context without duplicate Buyer entry (`SUP-001`, `SUP-005`).
- **6 Categories & 2 Priorities:** Order, Payment / Refund, Delivery, Product / Food, Account, Other; Normal & Urgent priorities (`SUP-002`, `SUP-003`).
- **6-State Lifecycle:** `Open` → `In Progress` ↔ `Waiting on Buyer` / `Waiting on Vendor/Rider` → `Resolved` → `Closed` (`SUP-010`).
- **Reopening:** Validity-based reopening from Resolved/Closed returns to `In Progress` preserving full audit history (`SUP-010`, `D-068`).
- **Exceptional Remedies Bound:** Support recommends/escalates; Operations performs operational actions; Finance executes refunds against payment up to captured amount; Super Admin approves extra monetary remedies (`SUP-004`, `SUP-007`, `D-068`).

### Area 8: Actor Authority & RBAC Boundaries
- **Buyer:** Can place orders, select payment, cancel pre-acceptance (refunded), cancel post-acceptance pre-pickup (no refund), request post-pickup cancellation via Support, provide delivery OTP, open tickets. Cannot accept orders, assign riders, access internal ledgers, or call rider personal numbers.
- **Vendor:** Can set store open/close, accept/reject orders, declare readiness, report unavailable items, cancel accepted orders (with reason), adjust prices ±10%. Cannot self-onboard, self-deliver, modify catalog items/images, access other vendors' data, or trigger payouts.
- **Rider:** Can accept/reject offers within 60s, confirm pickup, transit, collect OTP, collect COD, view COD liability & earnings, submit remittances, escalate exceptions. Cannot bypass OTP, directly call buyer numbers, unilaterally abandon orders, or alter ledgers.
- **Support Admin:** Owns tickets, communicates with Buyer, coordinates investigation, recommends remedies, resolves normal cases. Cannot accept orders for vendors, execute operational overrides directly, or mutate financial ledgers directly.
- **Operations Admin:** Manages rider assignments/reassignments, handles vendor non-response investigations, executes manual cancellations during alert window (`D-063`), coordinates delivery recovery/failures. Cannot accept orders for vendors or execute financial payouts.
- **Finance Admin:** Reconciles payments, approves/executes refunds up to captured amount, verifies/corrects COD remittances, reviews weekly settlements, records manual payouts with UTR references.
- **Catalog Admin:** Creates initial vendor catalogs, items, and product images; manages price changes exceeding ±10%.
- **Super Admin:** Global system authority, cross-category Support intervention, approval of monetary remedies exceeding captured order payment, exceptional cross-domain governance.

### Area 9: Auditability & Immutability
- All 7 catalogs enforce permanent, chronological audit logs with actor/system attribution, timestamps, and reasons (`ORD-016`, `DEL-014`, `PAY-007`, `CAN-013`, `COD-010`, `SET-010`, `SUP-014`, `D-045`, `D-062`).
- Human actions mandate recorded reasons; system actions record rule triggers.
- Financial corrections never overwrite historical records; previous values, new values, Admin ID, reason, and timestamp are preserved (`COD-006`, `SET-010`).

### Area 10: Notification & Privacy Integrity
- Notifications delivered via Push (primary), SMS (OTP/fallback), essential WhatsApp, and Email (`D-042`).
- Buyer and Rider personal telephone numbers are strictly protected and never exposed across apps, tickets, receipts, or notifications (`D-056`, `DEL-009`, `SUP-006`, `COD-011`).

---

## 5. Contradictions & Ambiguities Found and Resolved

During the audit, three minor synchronization items were identified and resolved:

### 1. Buyer Post-Acceptance Cancellation Wording in `ORD-011`
- **Issue:** `ORD-011` in [`ORD-ORDER-LIFECYCLE.md`](../requirements/ORD-ORDER-LIFECYCLE.md) was drafted before decision `D-064` was finalized. It stated that a Buyer could directly cancel post-acceptance with no refund by default, without distinguishing pre-pickup from post-pickup.
- **Authoritative Rule:** `D-064` and `CAN-002` established that post-acceptance direct in-app cancellation is available only *before* Rider pickup. Once marked `Picked Up` or `Out for delivery`, direct cancellation is locked and must be routed via Support with supervised return to vendor where practical (`D-040`).
- **Correction Applied:** Updated `ORD-011`, the Business Rules, and QA scenarios in [`ORD-ORDER-LIFECYCLE.md`](../requirements/ORD-ORDER-LIFECYCLE.md) and [`order-lifecycle.md`](../workflows/order-lifecycle.md) to explicitly reflect `D-064`. Stable ID `ORD-011` was strictly preserved.

### 2. Cancellation Workflow Matrix & Citations
- **Issue:** [`docs/workflows/cancellation-refund.md`](../workflows/cancellation-refund.md) lacked citations for subsequent decisions `D-058`, `D-062`, `D-063`, `D-064`, and `D-068`, and did not split post-pickup cancellation into a dedicated row.
- **Correction Applied:** Synchronized the matrix and rules in `cancellation-refund.md` to include all 10 approved cancellation routes and full decision log citations.

### 3. Buyer Specification Cancellation Summary
- **Issue:** [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md) §2 mentioned post-acceptance cancellation requests without explicitly stating the in-app lock post-pickup per `D-064`.
- **Correction Applied:** Synchronized `01-BUYER-SPEC.md` §2 to explicitly describe pre-pickup in-app direct cancellation versus post-pickup Support-mediated cancellation.

---

## 6. Canonical Rule Ownership Matrix

To prevent future duplicate or conflicting rules across specifications, canonical ownership is fixed as follows:

| Functional Domain / Rule | Canonical Owning Specification | Subordinate / Consuming Specifications |
|---|---|---|
| Order states, vendor response, line-item vs whole-order progression | `docs/requirements/ORD-ORDER-LIFECYCLE.md` | `DEL`, `PAY`, `CAN`, `01-BUYER-SPEC.md`, `01-VENDOR-SPEC.md` |
| Dispatch timing, 60s offers, pickup handover, OTP proof of delivery | `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` | `ORD`, `COD`, `SET`, `01-RIDER-SPEC.md`, `01-ADMIN-SPEC.md` |
| Payment authorization, attempt states, charge timing, gateway recovery | `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` | `ORD`, `CAN`, `SET`, `01-BUYER-SPEC.md` |
| Cancellation triggers, refund eligibility, reason & trigger auditability | `docs/requirements/CAN-CANCELLATION-REFUND.md` | `ORD`, `PAY`, `SUP`, `01-ADMIN-SPEC.md` |
| COD liability accrual, threshold remittance, verification & corrections | `docs/requirements/COD-COD-RECONCILIATION.md` | `PAY`, `DEL`, `SET`, `01-RIDER-SPEC.md` |
| Weekly settlement cadence, commission/earnings formulas, UTR payouts | `docs/requirements/SET-SETTLEMENTS.md` | `ORD`, `DEL`, `COD`, `01-VENDOR-SPEC.md`, `01-RIDER-SPEC.md` |
| Support intake, 6 categories, 2 priorities, SLA, ticket lifecycle | `docs/requirements/SUP-SUPPORT-TICKETS.md` | `ORD`, `DEL`, `PAY`, `CAN`, `01-BUYER-SPEC.md` |
| Exceptional financial remedies & cross-domain escalation authority | `docs/DECISION-LOG.md` (D-068) & `SUP` | `PAY`, `CAN`, `01-ADMIN-SPEC.md` |
| Statutory tax, GST, TCS/TDS, and tax invoicing | Deferred to Dedicated Tax Specification (D-048) | `PAY`, `SET` |

---

## 7. Pairwise Lifecycle Consistency Matrix (All 21 Intersections)

Every combination of the seven lifecycle modules has been evaluated for state compatibility, timing synchronization, actor authority, and data integrity:

| # | Lifecycle Pair | Status | Audit Findings & Verification Basis |
|---|---|---|---|
| 1 | **ORD ↔ DEL** | **PASS** | Accepted order triggers dispatch handoff at ~T+5 (`ORD-008`, `DEL-002`). Delivery milestones (`Ready for Pickup`, `Rider assigned`, `Picked Up`, `Delivered`) map cleanly. Missed readiness exception supported (`D-059`). T+15 no-rider auto-cancels order (`ORD-013`, `DEL-010`). Customer OTP required for Delivered completion (`ORD-009`, `DEL-008`). |
| 2 | **ORD ↔ PAY** | **PASS** | Prepaid charged at checkout; only succeeded payment enables Vendor response (`ORD-002`, `PAY-002`). All terminal order outcomes (rejection, timeout, cancellation, zero items, no rider) trigger approved refund handoffs (`ORD-004–007`, `PAY-008–014`). Independent terminality verified (`ORD-018`, `PAY-016`). |
| 3 | **ORD ↔ CAN** | **PASS** | All 10 cancellation routes align. Pre-acceptance is refunded; post-acceptance pre-pickup is zero refund by default; post-pickup direct cancel is locked and routes to Support (`ORD-010–011`, `CAN-001–002`, `D-064`). Human reasons and system triggers recorded (`ORD-016`, `CAN-011`). |
| 4 | **ORD ↔ COD** | **PASS** | COD recorded at checkout without prepaid charge (`ORD-002`, `COD-001`). Confirmed delivery via customer OTP makes payable total Rider COD liability (`ORD-017`, `COD-001`). Unconfirmed/cancelled orders create zero cash liability (`COD-008`). |
| 5 | **ORD ↔ SET** | **PASS** | Settlement consumes immutable completed order completion events (`ORD-017`, `SET-001`). Unfulfilled/refunded items excluded from gross qualifying sales (`SET-002`). Cancelled/rejected orders yield ₹0 vendor credit and ₹0 rider earnings (`SET-012`). |
| 6 | **ORD ↔ SUP** | **PASS** | Order tickets automatically carry order context (`ORD-015`, `SUP-005`). Urgent live-order escalation starts immediately after 10m first review (`SUP-003`, `SUP-012`). Support cannot accept orders for vendors (`SUP-004`). Independent terminality verified (`ORD-018`, `SUP-008`). |
| 7 | **DEL ↔ PAY** | **PASS** | No-rider at T+15 publishes handoff to payment lifecycle for full prepaid refund (`DEL-010`, `PAY-014`). Supervised delivery failure creates no automatic refund (`DEL-011`, `PAY-010`). COD delivered order hands off collection without prepaid refund (`DEL-008`, `PAY-003`). |
| 8 | **DEL ↔ CAN** | **PASS** | Delivery exceptions (customer unavailable 15m wait, COD refusal, post-pickup inability, food loss) require Rider escalation and Admin oversight; no automated penalties (`DEL-011–013`, `CAN-009`). Supervised return to vendor where practical (`D-040`). |
| 9 | **DEL ↔ COD** | **PASS** | Customer OTP proof verifies delivery completion and triggers COD liability accrual (`DEL-008`, `COD-001`). Non-delivered deliveries create zero cash collection and zero COD liability (`DEL-011`, `COD-008`). Privacy strictly enforced (`DEL-009`, `COD-011`). |
| 10 | **DEL ↔ SET** | **PASS** | Confirmed customer-OTP `Delivered` timestamp anchors weekly qualification cycle (`DEL-008`, `SET-003`, `SET-009`). Rider earnings calculated using store-to-customer route km (`SET-003`). Non-delivered orders yield ₹0 rider earnings (`SET-012`). |
| 11 | **DEL ↔ SUP** | **PASS** | Delivery blockage, customer unavailable escalation, rider post-pickup inability route to Support queue as Urgent (`DEL-011–012`, `SUP-012`). Direct customer-rider personal calling prohibited across both (`DEL-009`, `SUP-006`). |
| 12 | **PAY ↔ CAN** | **PASS** | Full vs partial refund outcomes align across all cancellation triggers (`PAY-008–014`, `CAN-001–009`). Automatic refund execution fallback to Admin manual workflow (`PAY-017`, `CAN-014`). Exceptional refund authority capped at captured amount (`CAN-014`, `D-068`). |
| 13 | **PAY ↔ COD** | **PASS** | Strict separation of prepaid charge rail from COD cash rail (`PAY-001`, `COD-001`). Partial item unavailability triggers partial prepaid refund or COD amount reduction upon delivery (`PAY-012`, `COD-009`). Succeeded payment recovery isolated from COD (`PAY-019`). |
| 14 | **PAY ↔ SET** | **PASS** | Settlements read customer payment refund deductions to calculate net gross sales (`PAY-016`, `SET-002`). Customer gateway payments and Admin off-platform settlement payouts remain completely separate accounting flows (`SET-006`). |
| 15 | **PAY ↔ SUP** | **PASS** | Payment / Refund is an approved ticket category (`SUP-002`). Payment context pre-populated (`SUP-005`). Ticket can be Resolved while refund is Pending (`PAY-016`, `SUP-008`). Finance Admin executes refunds up to captured amount (`SUP-007`). |
| 16 | **CAN ↔ COD** | **PASS** | Cancelled/rejected/failed orders create zero cash collection and zero COD liability (`CAN-001–009`, `COD-008`). Partial item unavailability reduces amount due on delivery (`CAN-006`, `COD-009`). COD refusal records return to vendor (`CAN-009`, `COD-008`). |
| 17 | **CAN ↔ SET** | **PASS** | Cancelled, rejected, and failed orders contribute ₹0 to Vendor sales and ₹0 to Rider earnings (`CAN-001–009`, `SET-012`). Partial item cancellations are deducted from gross sales (`CAN-006`, `SET-002`). Upstream records remain immutable (`SET-009`). |
| 18 | **CAN ↔ SUP** | **PASS** | Post-acceptance and post-pickup cancellations route to Support (`CAN-002`, `SUP-001`). Support recommends exceptional remedy; Finance/Super Admin approves and executes with full attribution (`CAN-014`, `SUP-007`, `D-068`). Independent terminality verified (`CAN-015`, `SUP-008`). |
| 19 | **COD ↔ SET** | **PASS** | Complete dual-ledger accounting separation (`COD-007`, `SET-008`). Optional COD recovery from weekly earnings creates distinct `COD Recovery from Rider Earnings` ledger entry (`D-066`, `SET-008`). Delinquent COD permits Admin payout withholding (`D-067`). |
| 20 | **COD ↔ SUP** | **PASS** | COD balance and reconciliation ledgers strictly hidden from Buyer support tickets (`COD-011`, `SUP-013`). COD delivery exceptions escalated by Rider to Support/Admin (`COD-008`, `SUP-012`). Personal phone numbers protected (`COD-011`, `SUP-006`). |
| 21 | **SET ↔ SUP** | **PASS** | Commercial terms (1% commission, ₹10+₹2/km pay, internal profit margins) strictly confidential from Buyer tickets (`SET-007`, `SUP-013`). Vendor/Rider settlement disputes handled by Finance Admin with non-overwriting audit adjustments (`SET-010`, `SUP-004`). |

---

## 8. Controlled Deferred Parameters (Non-Blockers)

The audit verified that no open parameter represents a foundation blocker or conflicts with approved product policy:

1. **GST and Statutory Invoicing (`D-048`):** Tax breakdown, TCS/TDS deductions, and invoice formatting remain intentionally deferred to the dedicated tax/invoicing specification prior to release.
2. **Hisar Service Boundary Geofence (`D-031`):** Specific coordinate geofences remain deferred to the serviceability specification.
3. **Basic Catalog Modifiers / Variants (`D-038`):** Exact data representation remains deferred to the catalog specification following the Enatega audit.
4. **Technical Architecture Choices:** Database schema, ORM, REST vs GraphQL, payment gateway provider, map provider, SMS/Push provider, and hosting infrastructure remain deferred to Stage 5 (Technical Architecture).

---

## 9. Readiness for Enatega Audit (Stage 4)

### Gate Evaluation
- [x] All seven lifecycle workflows defined and approved.
- [x] All seven lifecycle requirement catalogs approved with stable requirement IDs (`ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`).
- [x] Cross-workflow consistency audit completed and approved with 100% pairwise pass rate.
- [x] Visual cross-lifecycle orchestration model created and verified via Archify showcase tooling.
- [x] All foundation decisions (`D-001` through `D-068`) reconciled and enforced across all documents.
- [x] Zero unresolved P0 policy contradictions.

### Formal Declaration
The Duggu planning baseline is **officially ready for Stage 4 — Formal Enatega Audit**.

**Recommended Exact Next Task:**  
Perform the **Formal Enatega Repository Architecture & Gap Audit (Stage 4)** to classify all Enatega frontend modules as `REUSE`, `MODIFY`, `REPLACE`, or `DISCARD`, pin the vendored snapshot to a known upstream commit, and establish the technical gap baseline before Stage 5 (Owned Backend Technical Architecture).
