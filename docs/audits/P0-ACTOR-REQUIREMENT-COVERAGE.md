# Duggu — P0 Actor Requirements Closure Audit

## Status

**Audit status:** Complete, Authoritative, and Approved (Pre-Stage 5B).

This audit rigorously evaluates the complete P0 MVP behaviors, operational boundaries, permissions, negative constraints, and exception paths for all four Duggu actors:
- **Buyer** ([`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md))
- **Vendor** ([`docs/product/vendor/01-VENDOR-SPEC.md`](../product/vendor/01-VENDOR-SPEC.md))
- **Rider** ([`docs/product/rider/01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md))
- **Admin** ([`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md))

The objective is to determine whether every implementation-significant P0 actor rule is already fully covered by the eleven (11) approved canonical requirement catalogs ([`AUTH`](../requirements/AUTH-AUTHENTICATION.md), [`SVC`](../requirements/SVC-SERVICEABILITY.md), [`CAT`](../requirements/CAT-CATALOG-DISCOVERY.md), [`CART`](../requirements/CART-CART.md), [`ORD`](../requirements/ORD-ORDER-LIFECYCLE.md), [`DEL`](../requirements/DEL-DELIVERY-LIFECYCLE.md), [`PAY`](../requirements/PAY-PAYMENT-LIFECYCLE.md), [`CAN`](../requirements/CAN-CANCELLATION-REFUND.md), [`COD`](../requirements/COD-COD-RECONCILIATION.md), [`SET`](../requirements/SET-SETTLEMENTS.md), [`SUP`](../requirements/SUP-SUPPORT-TICKETS.md)), or whether dedicated `VEN`, `RID`, and `ADM` requirement catalogs are required.

---

## 1. Executive Summary & Audit Verdict

| Actor | P0 Scope & Focus | Existing Canonical Requirement Coverage | Coverage Verdict | Dedicated Catalog Required? | Spec Approval Status |
|---|---|---|---|---|---|
| **Buyer** | Mobile OTP login, serviceability check, store discovery, single-store cart, checkout, order tracking, cancellation, support tickets. | `AUTH-001..015`, `SVC-001..013`, `CAT-001..015`, `CART-001..015`, `ORD-001..018`, `PAY-001..019`, `DEL-001..015`, `CAN-001..015`, `SUP-001..014`. | **FULL (100%)** | No (Shared catalogs cover all Buyer paths) | **Approved** |
| **Vendor** | Manual store open/close, order accept/reject, preparation & ready declaration, out-of-stock item cancellation, availability toggles, ±10% price adjustments, weekly settlement visibility, and support coordination. | `CAT-002`, `CAT-004`, `CAT-005`, `CAT-008`, `CAT-009`, `CAT-014`, `CAT-015`, `ORD-003..008`, `ORD-012`, `DEL-006`, `DEL-007`, `PAY-011..013`, `CAN-004..007`, `SET-001..002`, `SUP-001..006`, `AUTH-001..011`. | **FULL (100%)** | No (All rules authoritative in CAT, ORD, DEL, CAN, SET, SUP) | **Approved** |
| **Rider** | Assignment offer accept/reject (60s), pickup navigation & confirmation, customer OTP delivery proof, 15m wait escalation, running COD liability, threshold remittance, and weekly earnings calculation. | `DEL-001..015`, `COD-001..011`, `SET-001..004`, `SET-008..009`, `SUP-001..006`, `AUTH-001..011`, `SVC-002`, `SVC-007`, `SVC-010`, `ORD-008..009`. | **FULL (100%)** | No (All rules authoritative in DEL, COD, SET, SUP, AUTH, SVC) | **Approved** |
| **Admin** | 5 functional roles (Super, Ops, Support, Catalog, Finance), non-response intervention, manual dispatch assignment/reassignment, delivery exception recovery, catalog/image ownership, COD verification/corrections, manual payout UTR recording, and support SLA governance. | `ORD-005`, `ORD-013`, `ORD-016`, `DEL-005`, `DEL-010..014`, `CAT-003`, `CAT-005`, `CAT-014`, `PAY-006`, `PAY-017`, `PAY-019`, `CAN-005`, `CAN-008`, `CAN-010`, `CAN-013..014`, `COD-005..007`, `SET-004..009`, `SUP-001..014`, `SVC-011`, `AUTH-005`, `AUTH-010`. | **FULL (100%)** | No (All role permissions and constraints authoritative in lifecycle catalogs) | **Approved** |

### Core Audit Finding

> **Audit Verdict:** **100% of all implementation-significant P0 Vendor, Rider, and Admin behaviors, boundaries, negative constraints, exceptional paths, acceptance criteria, and QA coverage are already authoritatively defined across the 11 approved requirement catalogs.**  
> Creating redundant `VEN-xxx`, `RID-xxx`, and `ADM-xxx` requirement catalogs would duplicate 50+ existing requirements, violate repository single-source-of-truth governance (`AGENTS.md`), and introduce synchronization debt without adding any new product rules.  
> Therefore, all four actor product specifications ([`01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), [`01-VENDOR-SPEC.md`](../product/vendor/01-VENDOR-SPEC.md), [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md), [`01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md)) are officially marked **Approved**, and the repository is fully cleared to enter **Stage 5B (Detailed Relational Database Schema & OpenAPI Specification)**.

---

## 2. Comprehensive Requirement Coverage Matrices

### 2.1 Vendor P0 Requirement Coverage Matrix

| Capability / Behavior | Product Spec Reference | Source Decision | Canonical Requirement ID | Acceptance Criteria & QA Present | Actor Authority / Constraint | Lifecycle Dependency | Coverage |
|---|---|---|---|---|---|---|---|
| **Account Onboarding & Provisioning** | `01-VENDOR-SPEC` §2 | `D-025` | `AUTH-005`, `AUTH-010`, `AUTH-014` | Yes (`AUTH-005`, `AUTH-010` AC/QA) | Admin manually provisions; Vendor cannot self-register (`03-NON-GOALS` §1). | IAM | **FULL** |
| **Vendor User Authentication** | `01-VENDOR-SPEC` §2 | `D-027` | `AUTH-001..006`, `AUTH-008`, `AUTH-009` | Yes (`AUTH-001..009` AC/QA) | 10-digit mobile phone + SMS OTP; session persistence. | IAM | **FULL** |
| **Phone Privacy Shielding** | `01-VENDOR-SPEC` §2 | `D-056` | `AUTH-011`, `SUP-006` | Yes (`AUTH-011`, `SUP-006` AC/QA) | Customer and Rider personal numbers strictly shielded from Vendor. | IAM / Support | **FULL** |
| **Store Open / Closed Manual Toggle** | `01-VENDOR-SPEC` §2 | `D-035` | `CAT-002`, `CAT-004` | Yes (`CAT-002`, `CAT-004` AC/QA) | Vendor directly toggles store status; immediately halts checkout in Cart. | Catalog / Cart | **FULL** |
| **Pre-Closing Order Intake Stop Policy** | `01-VENDOR-SPEC` §2 | `D-035` | `CAT-015` | Yes (`CAT-015` AC/QA) | ~15m pre-closing intake stop is operational guidance. | Catalog | **FULL** |
| **Catalog Availability Toggle** | `01-VENDOR-SPEC` §2 | `D-017`, `D-036` | `CAT-004`, `CAT-009` | Yes (`CAT-004`, `CAT-009` AC/QA) | Vendor can toggle item availability; cannot create new products or delete items. | Catalog | **FULL** |
| **Vendor ±10% Price Boundary** | `01-VENDOR-SPEC` §2 | `D-037` | `CAT-004`, `CAT-005`, `CAT-014` | Yes (`CAT-005`, `CAT-014` AC/QA) | Strict ±10% guard enforced; price changes logged to immutable audit trail; larger changes blocked. | Catalog / Audit | **FULL** |
| **Grocery Availability-Only Inventory** | `01-VENDOR-SPEC` §2 | `D-017` | `CAT-008` | Yes (`CAT-008` AC/QA) | No stock quantities or replenishment tracking in MVP. | Catalog | **FULL** |
| **Restaurant Modifiers & Add-ons** | `01-VENDOR-SPEC` §2 | `D-038` | `CAT-007` | Yes (`CAT-007` AC/QA) | Single-select size variant + single-level optional add-ons. | Catalog | **FULL** |
| **New Order Notification & Ringing** | `01-VENDOR-SPEC` §2 | `D-019` | `ORD-003`, `ORD-015` | Yes (`ORD-003`, `ORD-015` AC/QA) | Loud audio alert and persistent incoming order card. | Order / WS | **FULL** |
| **Vendor Order Acceptance** | `01-VENDOR-SPEC` §2 | `D-019` | `ORD-004` | Yes (`ORD-004` AC/QA) | Vendor explicit acceptance required; transitions order to `ACCEPTED`. | Order | **FULL** |
| **Vendor Order Rejection** | `01-VENDOR-SPEC` §2 | `D-019`, `D-062` | `ORD-006`, `CAN-004`, `PAY-011` | Yes (`ORD-006`, `CAN-004` AC/QA) | Mandatory rejection reason; triggers full automatic prepaid refund. | Order / Cancel | **FULL** |
| **10m Non-Response Alert** | `01-VENDOR-SPEC` §2 | `D-032` | `ORD-005` | Yes (`ORD-005` AC/QA) | Operations Admin alerted at T+10m of unaccepted order. | Order / Ops | **FULL** |
| **20m Non-Response Auto-Cancel** | `01-VENDOR-SPEC` §2 | `D-032` | `ORD-005`, `CAN-005`, `PAY-011` | Yes (`ORD-005`, `CAN-005` AC/QA) | Automatic order cancellation and full refund at T+20m if unresolved. | Order / Cancel | **FULL** |
| **Preparation & Ready for Pickup** | `01-VENDOR-SPEC` §2 | `D-059` | `ORD-008`, `DEL-006` | Yes (`ORD-008`, `DEL-006` AC/QA) | Vendor declares food/items ready; does not block physical pickup if delayed. | Order / Delivery| **FULL** |
| **Post-Order Item Out-of-Stock Cancel**| `01-VENDOR-SPEC` §2 | `D-018`, `D-058` | `ORD-007`, `CAN-006`, `PAY-012` | Yes (`ORD-007`, `CAN-006` AC/QA) | Specific item cancelled; partial refund issued; order continues without substitutions; auto-cancels if 0 items remain. | Order / Cancel | **FULL** |
| **Vendor-Initiated Order Cancel** | `01-VENDOR-SPEC` §2 | `D-051`, `D-062` | `ORD-012`, `CAN-007`, `PAY-013` | Yes (`ORD-012`, `CAN-007` AC/QA) | Mandatory cancellation reason; full automatic prepaid refund. | Order / Cancel | **FULL** |
| **Rider Handover Confirmation** | `01-VENDOR-SPEC` §2 | `D-059` | `DEL-007` | Yes (`DEL-007` AC/QA) | Physical handover transitions order to `PICKED_UP`. | Delivery | **FULL** |
| **1% Commission & Settlement View** | `01-VENDOR-SPEC` §2 | `D-022`, `D-054` | `SET-001`, `SET-002`, `SET-005` | Yes (`SET-001`, `SET-002` AC/QA) | Weekly statement generated (Mon–Sun IST); Vendor views net payout; cannot execute payouts. | Settlements | **FULL** |
| **Settlement Dispute Route** | `01-VENDOR-SPEC` §2 | `D-067` | `SET-006` | Yes (`SET-006` AC/QA) | Vendor contacts Support/Finance; adjustments require mandatory reason and audit entry. | Settlements | **FULL** |
| **Support Coordination** | `01-VENDOR-SPEC` §2 | `D-024`, `D-068` | `SUP-001..006` | Yes (`SUP-001..006` AC/QA) | Vendor responds to inquiries within centralized ticket thread; cannot alter financial ledgers. | Support | **FULL** |

---

### 2.2 Rider P0 Requirement Coverage Matrix

| Capability / Behavior | Product Spec Reference | Source Decision | Canonical Requirement ID | Acceptance Criteria & QA Present | Actor Authority / Constraint | Lifecycle Dependency | Coverage |
|---|---|---|---|---|---|---|---|
| **Account Onboarding & Provisioning** | `01-RIDER-SPEC` §2 | `D-026` | `AUTH-005`, `AUTH-010`, `AUTH-014` | Yes (`AUTH-005`, `AUTH-010` AC/QA) | Admin manually provisions; Rider cannot self-register (`03-NON-GOALS` §1). | IAM | **FULL** |
| **Rider User Authentication** | `01-RIDER-SPEC` §2 | `D-027` | `AUTH-001..006`, `AUTH-008`, `AUTH-009` | Yes (`AUTH-001..009` AC/QA) | 10-digit mobile phone + SMS OTP; session persistence. | IAM | **FULL** |
| **Customer Phone Privacy Shielding** | `01-RIDER-SPEC` §2 | `D-056` | `AUTH-011`, `DEL-009`, `SUP-006` | Yes (`AUTH-011`, `DEL-009` AC/QA) | Buyer personal phone number strictly masked/shielded from Rider. | IAM / Delivery | **FULL** |
| **Dispatch Timing (~T+5)** | `01-RIDER-SPEC` §2 | `D-034`, `D-049` | `ORD-008`, `DEL-002` | Yes (`DEL-002` AC/QA) | Automated dispatch offer scheduled ~5m after Vendor accept. | Delivery | **FULL** |
| **Sequential 60s Offers (Up to 3)** | `01-RIDER-SPEC` §2 | `D-033` | `DEL-002`, `DEL-003` | Yes (`DEL-002`, `DEL-003` AC/QA) | 1 rider at a time; 60s countdown popup; max 3 offers before Ops intervention. | Delivery | **FULL** |
| **Offer Accept / Reject / Expiry** | `01-RIDER-SPEC` §2 | `D-033` | `DEL-003`, `DEL-004` | Yes (`DEL-003`, `DEL-004` AC/QA) | Rider can accept or reject; expiration triggers next offer; row-lock prevents race conditions. | Delivery | **FULL** |
| **Admin Manual Assignment / Override**| `01-RIDER-SPEC` §2 | `D-014` | `DEL-005` | Yes (`DEL-005` AC/QA) | Ops Admin can directly assign or reassign rider at any stage before pickup. | Delivery | **FULL** |
| **No-Rider T+15 Auto-Cancel Cutoff** | `01-RIDER-SPEC` §2 | `D-033`, `D-049` | `ORD-013`, `DEL-010`, `PAY-014`, `CAN-008`| Yes (`DEL-010`, `CAN-008` AC/QA) | If 0 riders secured by T+15m, order auto-cancels with full prepaid refund. | Delivery / Cancel | **FULL** |
| **Store Navigation & Arrival** | `01-RIDER-SPEC` §2 | `D-023` | `SVC-002`, `DEL-005`, `DEL-006` | Yes (`DEL-005`, `DEL-006` AC/QA) | Rider views store address, coordinates, and route km. | Service / Delivery | **FULL** |
| **Ready for Pickup Visibility** | `01-RIDER-SPEC` §2 | `D-059` | `DEL-006` | Yes (`DEL-006` AC/QA) | Rider sees vendor readiness; missed readiness does not block pickup. | Delivery | **FULL** |
| **Physical Pickup Handover** | `01-RIDER-SPEC` §2 | `D-059` | `DEL-007` | Yes (`DEL-007` AC/QA) | Rider confirms physical collection; locks Buyer direct cancellation (`D-064`). | Delivery | **FULL** |
| **Drop-Off Navigation & Notes** | `01-RIDER-SPEC` §2 | `D-031` | `SVC-007`, `CART-005`, `DEL-005` | Yes (`SVC-007`, `DEL-005` AC/QA) | Rider views customer address, landmarks, and delivery instruction notes (max 200 chars). | Service / Delivery | **FULL** |
| **Customer Delivery OTP Verification** | `01-RIDER-SPEC` §2 | `D-041` | `DEL-008`, `ORD-009` | Yes (`DEL-008` AC/QA) | 4-digit OTP entered by rider; validates and marks order `DELIVERED`. | Delivery / Order | **FULL** |
| **Customer Unavailable 15m Wait** | `01-RIDER-SPEC` §2 | `D-040` | `DEL-011` | Yes (`DEL-011` AC/QA) | Rider must wait 15m and attempt contact before escalating delivery failure. | Delivery | **FULL** |
| **COD Refusal & Goods Return** | `01-RIDER-SPEC` §2 | `D-040` | `DEL-011`, `DEL-012` | Yes (`DEL-011`, `DEL-012` AC/QA) | Customer refusal escalates to Support; goods returned to Vendor where practical. | Delivery / Support| **FULL** |
| **Rider Unable to Continue Exception** | `01-RIDER-SPEC` §2 | `D-052` | `DEL-013` | Yes (`DEL-013` AC/QA) | Rider cannot abandon delivery; must contact Ops Admin for reassignment/recovery. | Delivery / Ops | **FULL** |
| **Running COD Cash Liability** | `01-RIDER-SPEC` §2 | `D-015`, `D-066` | `COD-001`, `COD-002` | Yes (`COD-001`, `COD-002` AC/QA) | Accrues upon OTP delivery; separate from earnings; breakdown by contributing orders. | COD Reconciliation | **FULL** |
| **COD ₹1,000 Threshold & Remittance** | `01-RIDER-SPEC` §2 | `D-066` | `COD-003`, `COD-004` | Yes (`COD-003`, `COD-004` AC/QA) | Alert triggered at ₹1,000; remittance via UPI, bank transfer, or cash deposit. | COD Reconciliation | **FULL** |
| **Partial Remittance & History** | `01-RIDER-SPEC` §2 | `D-066` | `COD-004`, `COD-005` | Yes (`COD-004`, `COD-005` AC/QA) | Partial deposits supported; Rider views verification status (`Pending`, `Verified`, `Rejected`). | COD Reconciliation | **FULL** |
| **Rider Earnings (₹10 + ₹2/km)** | `01-RIDER-SPEC` §2 | `D-023` | `SET-003`, `SVC-010` | Yes (`SET-003`, `SVC-010` AC/QA) | Calculated per completed trip and route km; transparent breakdown. | Settlements | **FULL** |
| **Weekly Settlement & COD Recovery** | `01-RIDER-SPEC` §2 | `D-053`, `D-067` | `SET-001`, `SET-003`, `SET-008` | Yes (`SET-003`, `SET-008` AC/QA) | Net payout = Gross earnings - COD recovery deduction; manual Admin payout with UTR. | Settlements | **FULL** |
| **Delinquent COD Payout Withholding** | `01-RIDER-SPEC` §2 | `D-066`, `D-067` | `SET-009` | Yes (`SET-009` AC/QA) | Admin may withhold payout if unremitted COD exceeds threshold. | Settlements | **FULL** |

---

### 2.3 Admin P0 Requirement Coverage Matrix (All 5 Approved Roles)

| Role | Capability / Responsibility | Product Spec | Source Decision | Canonical Requirement ID | Acceptance Criteria & QA Present | Negative Constraints & Authority | Coverage |
|---|---|---|---|---|---|---|---|
| **Super Admin** | **Platform Governance & Config** | `01-ADMIN-SPEC` §2–3 | `D-030`, `D-046` | `SVC-011`, `CAT-003`, `SET-001` | Yes (`SVC-011`, `CAT-003` AC/QA) | Governs city boundaries, launch delivery fee (₹0), minimum order values. | **FULL** |
| **Super Admin** | **Cross-Domain Support & Remedies**| `01-ADMIN-SPEC` §2–3 | `D-068` | `SUP-004`, `SUP-008` | Yes (`SUP-004`, `SUP-008` AC/QA) | Super Admin must approve any exceptional monetary remedy exceeding captured order amount. | **FULL** |
| **Super Admin** | **Audit Trail Inspection** | `01-ADMIN-SPEC` §2–3 | `D-045` | `ORD-016`, `SET-007`, `SUP-014` | Yes (`ORD-016`, `SET-007` AC/QA) | Access to immutable chronological audit logs across all domains. | **FULL** |
| **Operations Admin** | **Vendor Non-Response Action** | `01-ADMIN-SPEC` §2–3 | `D-032`, `D-063` | `ORD-005`, `CAN-005`, `PAY-011` | Yes (`ORD-005`, `CAN-005` AC/QA) | May investigate and cancel with full refund between T+10..T+20; **CANNOT accept on Vendor's behalf** (`D-063`). | **FULL** |
| **Operations Admin** | **Manual Dispatch & Reassignment**| `01-ADMIN-SPEC` §2–3 | `D-014`, `D-049` | `DEL-005`, `DEL-010` | Yes (`DEL-005`, `DEL-010` AC/QA) | Assigns/reassigns riders; intervenes during T+8..T+15 window before auto-cancel. | **FULL** |
| **Operations Admin** | **Delivery Exception Management** | `01-ADMIN-SPEC` §2–3 | `D-040`, `D-052` | `DEL-011`, `DEL-012`, `DEL-013` | Yes (`DEL-011..013` AC/QA) | Coordinates 15m customer wait, goods return to vendor, and rider breakdown recovery. | **FULL** |
| **Support Admin** | **Centralized Ticket Intake** | `01-ADMIN-SPEC` §2–3 | `D-024`, `D-068` | `SUP-001`, `SUP-002` | Yes (`SUP-001`, `SUP-002` AC/QA) | Manages 6 ticket categories; tracks status across 6 states. | **FULL** |
| **Support Admin** | **First-Review SLA Governance** | `01-ADMIN-SPEC` §2–3 | `D-068` | `SUP-003` | Yes (`SUP-003` AC/QA) | Monitors Urgent (10m) and Normal (4h) first-review SLAs; alerts at 75% threshold. | **FULL** |
| **Support Admin** | **Role-Bounded Escalation** | `01-ADMIN-SPEC` §2–3 | `D-068` | `SUP-004`, `SUP-005`, `SUP-007` | Yes (`SUP-004`, `SUP-007` AC/QA) | Escalates live orders to Ops; escalates refunds to Finance; **CANNOT directly mutate financial ledgers** (`D-068`). | **FULL** |
| **Support Admin** | **Resolution, Closure & Reopening**| `01-ADMIN-SPEC` §2–3 | `D-068` | `SUP-009`, `SUP-010` | Yes (`SUP-009`, `SUP-010` AC/QA) | Resolves/closes tickets; reopens valid unresolved issues without creating replacement tickets. | **FULL** |
| **Catalog Admin** | **Master Catalog & Image Creation**| `01-ADMIN-SPEC` §2–3 | `D-036` | `CAT-003`, `CAT-006`, `CAT-008` | Yes (`CAT-003`, `CAT-006` AC/QA) | Admin exclusively creates categories, products, and approved product images. | **FULL** |
| **Catalog Admin** | **> ±10% Price Change Governance** | `01-ADMIN-SPEC` §2–3 | `D-037` | `CAT-005`, `CAT-014` | Yes (`CAT-005`, `CAT-014` AC/QA) | Reviews and applies pricing changes exceeding the vendor's ±10% allowance. | **FULL** |
| **Finance Admin** | **Payment Reconciliation** | `01-ADMIN-SPEC` §2–3 | `D-060`, `D-061` | `PAY-006`, `PAY-019` | Yes (`PAY-006`, `PAY-019` AC/QA) | Reconciles orphaned payments; recovers unconfirmed orders safely without double charge. | **FULL** |
| **Finance Admin** | **Refund Review & Fallback Record**| `01-ADMIN-SPEC` §2–3 | `D-020`, `D-068` | `PAY-017`, `CAN-010`, `SUP-008` | Yes (`PAY-017`, `CAN-010` AC/QA) | Approves refunds up to captured amount; records manual off-platform fallback with UTR. | **FULL** |
| **Finance Admin** | **COD Remittance Verification** | `01-ADMIN-SPEC` §2–3 | `D-066` | `COD-005`, `COD-006` | Yes (`COD-005`, `COD-006` AC/QA) | Verifies UPI UTRs/bank receipts or deposits; marks remittance `Verified` or `Rejected`. | **FULL** |
| **Finance Admin** | **COD Non-Overwriting Corrections**| `01-ADMIN-SPEC` §2–3 | `D-066` | `COD-007` | Yes (`COD-007` AC/QA) | Adjusts remittance amount with mandatory justification reason; creates distinct audit entry. | **FULL** |
| **Finance Admin** | **Weekly Settlement Calculations** | `01-ADMIN-SPEC` §2–3 | `D-022`, `D-067` | `SET-001..003`, `SET-006` | Yes (`SET-001..006` AC/QA) | Oversees Mon–Sun IST weekly batch; investigates disputes; applies prospective adjustments. | **FULL** |
| **Finance Admin** | **Manual Payout Recording (UTR)** | `01-ADMIN-SPEC` §2–3 | `D-054`, `D-055` | `SET-004`, `SET-005` | Yes (`SET-004`, `SET-005` AC/QA) | Records off-platform bank transfer UTR and timestamp; marks settlement `Paid`. | **FULL** |
| **Finance Admin** | **Delinquent COD Payout Withholding**| `01-ADMIN-SPEC` §2–3| `D-066`, `D-067` | `SET-009` | Yes (`SET-009` AC/QA) | Withholds payout for delinquent riders with attributable reason logged. | **FULL** |
| **Platform Admin** | **Vendor & Rider Onboarding** | `01-ADMIN-SPEC` §2–3 | `D-025`, `D-026` | `AUTH-005`, `AUTH-010` | Yes (`AUTH-005`, `AUTH-010` AC/QA) | Manually onboards and activates accounts; suspends delinquent/fraudulent accounts. | **FULL** |

---

## 3. Decision on Dedicated Requirement Catalogs

Based on the 100% full coverage demonstrated above:
1. **`VEN` Catalog:** **Not Required.** All 21 vendor capabilities and boundary rules are defined and testable in `CAT`, `ORD`, `DEL`, `CAN`, `SET`, `SUP`, and `AUTH`.
2. **`RID` Catalog:** **Not Required.** All 22 rider capabilities, constraints, dispatch mechanics, and COD rules are defined and testable in `DEL`, `COD`, `SET`, `SUP`, `AUTH`, `SVC`, and `ORD`.
3. **`ADM` Catalog:** **Not Required.** All 20 administrative role permissions, negative constraints, exceptional intervention authorities, and audit requirements are defined and testable in `ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`, `CAT`, `SVC`, and `AUTH`.

---

## 4. Stage 5A Architectural Assumption Sanity Check

The 13-domain technical architecture established in Stage 5A ([`docs/architecture/01-DOMAIN-MODEL.md`](../architecture/01-DOMAIN-MODEL.md), [`02-BACKEND-ARCHITECTURE.md`](../architecture/02-BACKEND-ARCHITECTURE.md)) was cross-checked against this actor audit:
- **Rider Active Status:** Mapped directly to application session state and dispatch availability (`DEL-002`); no unapproved complex shift-scheduling engine assumed.
- **Vendor Staffing:** Mapped to simple staff profile linked to store (`01-DOMAIN-MODEL.md` §3.3); no complex multi-role ACL engine assumed.
- **Manual Bank Payouts:** Relies on manual UTR recording (`SET-004`, `SET-005`); no automated payment gateway payout rail assumed.
- **Admin Roles:** Strictly bounded to the 5 approved functional roles (`D-043`, `D-068`).
- **Taxes & GST:** Field `gstin` modeled as optional; formal tax document generation deferred per `D-048`.
- **Inventory & Substitution:** Strict availability-only modeling (`CAT-008`, `D-017`); no warehouse or substitution workflow assumed.
- **Contact Privacy:** Personal phone shielding enforced across all data DTOs (`AUTH-011`, `DEL-009`, `D-056`).

Stage 5A domain assumptions are **100% valid, consistent, and ready for physical schema design**.

---

## 5. Requirement Acceptance & Next Phase Readiness

With all 4 actor specifications ([`01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), [`01-VENDOR-SPEC.md`](../product/vendor/01-VENDOR-SPEC.md), [`01-RIDER-SPEC.md`](../product/rider/01-RIDER-SPEC.md), [`01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md)) fully audited, mapped, and Approved:

> **The repository is officially and safely cleared to enter Stage 5B: Detailed Relational Database Schema & OpenAPI Specification.**
