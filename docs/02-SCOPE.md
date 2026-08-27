# Duggu — MVP Scope

## Status

**Planning status:** Approved on 2026-08-28.

This is the authoritative product-scope boundary for the initial Hisar launch. It is reconciled with the accepted decisions in `docs/DECISION-LOG.md`, especially D-010 through D-056. A later workflow or product-area specification may add implementation detail only when it does not change this boundary or an accepted decision.

## 1. Scope Purpose

Duggu MVP is a reliable, production-ready, one-city marketplace for a small curated group of existing restaurants and basic grocery vendors in Hisar, Haryana. It supports immediate, single-store orders from discovery through vendor fulfillment, rider delivery, customer support, and auditable settlement.

The MVP is deliberately operationally complete, not feature-complete. It must not become a dark-store, warehouse, or multi-tenant SaaS product by implication.

## 2. Scope Layers

| Layer | Meaning |
|---|---|
| **MVP** | Required for the controlled Hisar launch. |
| **Optional / Growth** | A commercially useful enhancement that is not required to launch. It needs later approval before implementation. |
| **Future / Scale** | A capability that may influence design boundaries but is not part of the launch product. |

`docs/03-NON-GOALS.md` is the canonical exclusion list. It distinguishes an MVP exclusion from a permanent product rejection.

## 3. MVP Launch Boundary

### 3.1 Market and operating model

- One initial launch city: Hisar, Haryana (D-010).
- A limited, curated set of independent restaurants and basic grocery vendors; Duggu does not operate its own stores (D-011).
- Broad practical city serviceability through the Duggu rider fleet, with detailed geofence rules specified later (D-031).
- One branded deployment for Duggu. Branding, fees, rates, tax settings, and city/service configuration should be configurable so the platform can be reused later, without requiring multi-tenant SaaS capability (D-029, D-046).

### 3.2 Launch surfaces

| Surface | MVP target | Scope basis |
|---|---|---|
| Buyer | Android app | D-002, D-047 |
| Vendor | Android app | D-002, D-047 |
| Rider | Android app | D-002, D-047 |
| Admin | Web platform | D-002, D-047 |

iOS is Optional / Growth, not an MVP acceptance condition (D-047).

## 4. MVP Buyer Scope

The buyer can:

- establish mobile-based identity through the product-level OTP direction; provider and session implementation remain architecture work (D-027);
- provide a serviceable delivery address and discover eligible nearby stores within the practical Hisar service area;
- browse restaurant menus and basic grocery catalogs, view price and availability, and create a cart for exactly one store;
- add permitted item notes and use simple restaurant modifiers/add-ons. Grocery variants may use the audited frontend/data representation or separate products/SKUs; complex modifier trees are not required (D-038);
- review transparent pricing, configurable delivery fee, and configurable minimum-order conditions. Customer delivery fee is zero at launch but remains configurable (D-030, D-039);
- choose COD or online payment. Online payment is charged at checkout (D-015, D-020);
- place an immediate/on-demand order, receive relevant notifications, view its state, and complete delivery using customer OTP proof (D-016, D-041, D-042);
- cancel freely before vendor acceptance, subject to the prepaid refund rule; request cancellation after acceptance knowing that no refund is due by default (D-021, D-050);
- raise a Duggu support ticket for order, payment/refund, delivery, product/food, account, or other issues (D-024, D-044).

The buyer does not receive a multi-store checkout, customer-selected scheduled ordering, direct personal-number calling with riders, or customer self-directed substitution selection in MVP (D-012, D-016, D-018, D-056).

## 5. MVP Vendor Scope

The vendor is an existing local business onboarded and activated by admin; self-service vendor registration is not required (D-025).

The vendor can:

- use the Android vendor app to set the store open/closed manually and should stop accepting orders around 15 minutes before its real closing time (D-035);
- maintain permitted approved-catalog fields, including availability and price changes within ±10% of the approved price. Larger changes require admin intervention and changes are auditable (D-036, D-037);
- receive each new order, accept or reject it, and progress accepted orders through fulfillment readiness. Vendor acceptance is mandatory; auto-accept is not required (D-019);
- communicate an unavailable grocery item after order placement so that item is cancelled/refunded while the remaining order continues (D-018);
- receive operational notifications and coordinate with Duggu support/admin for exceptions.

Admin creates the initial catalog/menu, new product/item records, and product images (D-036). Vendor self-delivery is out of MVP: deliveries use Duggu riders (D-013).

If the vendor has not accepted or rejected an order after 10 minutes, admin is alerted. If no resolution follows in another 10 minutes, the order auto-cancels and a prepaid order is refunded (D-032).

## 6. MVP Rider Scope

Riders are created, verified, activated, and managed by admin; self-service rider onboarding is Optional / Growth (D-026).

The rider can:

- receive one delivery offer at a time after automated assignment begins about five minutes after vendor acceptance (D-033, D-034);
- accept or reject within 60 seconds; the system may make up to three automatic offers before admin/manual assignment (D-033);
- receive admin assignment, override, reassignment, and operational support where needed (D-014);
- collect the order, update delivery progress, contact the customer through approved app/support channels, and capture the customer OTP as proof of delivery (D-041, D-056);
- collect COD where selected and view the cash owed, contributing orders, and remittance/deposit history (D-015, D-053);
- view earnings based on the configured launch formula and weekly settlement status (D-023, D-055).

For a customer-unavailable case, the rider attempts contact, waits 15 minutes, then escalates to support/admin. A COD refusal or unavailability failure returns goods to the vendor where practical. A rider who cannot continue after pickup must escalate; admin manages recovery/reassignment (D-040, D-052).

## 7. MVP Admin Scope

The admin web platform is the operational control layer. It includes one Super Admin and basic Operations, Support, Catalog, and Finance roles; a granular enterprise permission engine is not required (D-043).

Admin must be able to:

- create, verify, activate, suspend, and manage vendor and rider accounts;
- create initial vendor catalogs, products, and images; manage exceptions and larger catalog-price changes;
- view, intervene in, assign, override, or reassign orders and riders;
- manage customer support tickets with the approved categories and Normal/Urgent priority;
- configure permitted launch parameters, including delivery fee, minimum order, commission/rider-rate defaults, and brand/service configuration;
- view payments, refunds, COD liability and deposits, weekly vendor settlements, and weekly rider settlements;
- record manual settlement payouts with status and payment reference;
- inspect a permanent chronological order audit timeline that attributes important actions to the relevant actor or system (D-045).

Finance scope is deliberately limited to system calculation plus admin-controlled manual payout/reconciliation in MVP (D-053 through D-055). Exact GST/invoice responsibilities are a mandatory pre-release compliance specification, not an assumption in this document (D-048).

## 8. MVP Shared Commerce and Operations Scope

### 8.1 Order and fulfillment

- One shared commerce platform for restaurant and grocery ordering. Store/product capabilities control relevant behavior; Duggu does not maintain two independent systems (D-003).
- A cart and resulting order belong to one store only (D-012).
- Vendor acceptance precedes fulfillment. Each material order, payment, delivery, admin, and refund event is auditable (D-019, D-045).
- Grocery is availability-only: vendors can mark an item available/unavailable; exact stock counts, supplier/replenishment, and warehouse inventory are not MVP (D-017).
- A post-order unavailable grocery item is cancelled with automatic refund of the applicable prepaid amount where technically possible; remaining items continue. Substitution workflows are excluded (D-018).

### 8.2 Delivery and proof

- Duggu rider delivery only; automated-first dispatch with manual admin control (D-013, D-014).
- Advanced route optimization, batching, and fleet optimization are excluded (D-006, D-014).
- Delivery proof is customer OTP. Photo/signature proof is not required for launch (D-041).

### 8.3 Payments, refunds, and commercial rules

- COD and online payment are both required (D-015). Prepaid payment is charged at checkout (D-020).
- Pre-acceptance customer cancellation is refundable; default post-acceptance customer cancellation is not refundable; accepted-order vendor cancellation triggers full automatic prepaid refund (D-021, D-050, D-051).
- Refund automation is required where technically possible, with admin visibility and a fallback process (D-020).
- The launch vendor commission is 1%. The platform retains configurable percentage, fixed-per-order, monthly, and onboarding charge capabilities; non-percentage fees may be zero/discounted at launch (D-022).
- Rider launch earnings are ₹10 per completed delivery plus ₹2/km using store-to-customer route distance. Rates remain configurable (D-023).
- Vendor and rider settlement amounts are calculated weekly and paid/recorded manually by admin (D-054, D-055).
- Customer delivery fee is independent of rider earnings and is zero at launch (D-039).

### 8.4 Notifications, support, and audit

- Push notifications are core. SMS for OTP/critical fallback, essential WhatsApp where supported, and relevant email notifications are included (D-042).
- Customer-facing support is centralized through Duggu. Built-in tickets are MVP, with Order, Payment/Refund, Delivery, Product/Food, Account, and Other categories (D-024, D-044).
- Customer and rider personal phone numbers are not exposed for direct calling (D-056).

## 9. Deferred Parameters and Controls

The following are intentionally open, but none reopens the approved scope boundary:

| Parameter | Decision location | Owning later specification |
|---|---|---|
| Exact no-rider auto-cancel timeout | D-033, D-049 | Delivery lifecycle |
| Detailed Hisar geofence/out-of-service boundary | D-031 | Serviceability/location specification |
| COD remittance evidence/verification | D-053 | COD reconciliation workflow |
| Invoice ownership, GST treatment, and tax documents | D-048 | Tax and invoicing specification before release |
| Basic modifier and grocery-variant data representation | D-038, D-056 | Enatega audit plus catalog specification |
| Support SLA/escalation rules | D-056 | Support-ticket workflow |
| Payment, maps/routing, auth, hosting, and backend implementation choices | D-056 | Technical architecture |
| Exact Enatega reuse/modify/replace/discard classifications | D-004, D-009 | Formal Enatega audit |

## 10. Resolved Foundation Gates

The previous draft used DG-001 through DG-009 as recommendations awaiting acceptance. They are no longer open gates:

| Former gate | Accepted resolution |
|---|---|
| DG-001 — cart/checkout | Single-store cart and checkout (D-012) |
| DG-002 — grocery inventory | Availability-only, not exact stock/warehouse inventory (D-017) |
| DG-003 — rider assignment | Automated-first, admin override, no advanced optimization (D-014, D-033, D-034) |
| DG-004 — scheduled ordering | Excluded from MVP (D-016) |
| DG-005 — vendor self-delivery | Excluded from MVP; Duggu riders deliver (D-013) |
| DG-006 — COD | Required for launch (D-015) |
| DG-007 — cancellation/refund | Accepted staged policy (D-021, D-050, D-051) |
| DG-008 — commission/settlement | 1% launch commission; weekly calculated/manual vendor settlement (D-022, D-054) |
| DG-009 — rider earnings/settlement | ₹10 + ₹2/km; weekly calculated/manual rider settlement (D-023, D-055) |

## 11. Implementation Guardrail

Scope approval is not permission to code every item at once. Before implementation, confirm the feature is in the approved release layer; its workflow, dependencies, and acceptance criteria are defined; any open parameter is resolved in its owning specification; and an Enatega audit permits any change inside `/enatega`.
