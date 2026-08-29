# Duggu — Decision Log

This file records accepted project decisions that should persist across ChatGPT, Codex, and human work sessions.

Use a dedicated ADR under `docs/decisions/` later when a decision needs deeper alternatives, consequences, or migration detail.

## D-001 — Repository is the source of truth
**Status:** Accepted

Important project decisions, requirements, scope boundaries, and progress must be recorded in this repository. Chat history alone is not authoritative.

## D-002 — Four operational surfaces
**Status:** Accepted

The platform is planned around:

- Buyer / Customer app
- Vendor / Store app
- Rider app
- Admin web platform

The backend is a separate core system but is not presented to the client as a fifth app.

## D-003 — One platform for food and grocery
**Status:** Accepted

Restaurant and grocery ordering should share one commerce and delivery platform. Store/product capabilities should control different behavior instead of creating two independent systems.

## D-004 — Enatega as frontend/product foundation
**Status:** Accepted for planning; reuse depth still to be audited

Enatega Multi-Vendor is the preferred current UI/product reference and possible reusable frontend foundation because it already models the major user surfaces.

It must not define Duggu's business rules by default.

## D-005 — Own the backend
**Status:** Accepted

Duggu should build and own its backend, API contracts, data model, and business logic rather than depend on Enatega's proprietary backend as the platform core.

## D-006 — Avoid full quick-commerce operations in V1
**Status:** Accepted

V1 should target marketplace-based restaurant and local store fulfillment. Dark-store warehouse management, picker/packer operations, rider batching, and advanced quick-commerce optimization are future capabilities unless explicitly added to scope.

## D-007 — Plan before implementation
**Status:** Accepted

No production implementation should begin until relevant product behavior, workflows, dependencies, and acceptance criteria are sufficiently specified.

## D-008 — Master Plan is the planning map
**Status:** Accepted

`docs/MASTER-PLAN.md` is the canonical project-wide planning map. New ChatGPT, Codex, and contributor sessions must read it before making project-wide decisions. Detailed domain specifications remain authoritative for their own areas once created.

## D-009 — Enatega snapshot must be pinned, not auto-synced
**Status:** Accepted

Any copied Enatega source inside Duggu must be tied to a known upstream commit. Automatic synchronization or overwrite of the local Enatega area is prohibited. Before product implementation changes are made inside `/enatega`, a formal audit must classify the relevant area as `REUSE`, `MODIFY`, `REPLACE`, or `DISCARD`.

## D-010 — Initial launch market is Hisar
**Status:** Accepted

The first commercial launch is intended for Hisar, Haryana, India, with a deliberately small initial vendor set.

The launch should prioritize operational reliability in one city before geographic expansion.

## D-011 — Initial merchant mix is small and curated
**Status:** Accepted

The first launch will start with a limited number of restaurants and basic grocery suppliers rather than a broad marketplace catalog.

Vendors are existing independent local businesses. Duggu does not need to operate its own stores in MVP.

## D-012 — Single-store cart and checkout
**Status:** Accepted

A cart/order belongs to one store only. If a customer wants items from another store, a separate cart/order is required.

Multi-store checkout is outside MVP.

## D-013 — Duggu rider delivery is the MVP delivery model
**Status:** Accepted

MVP delivery is performed through Duggu riders using a dedicated rider app.

Vendor self-delivery is outside MVP.

## D-014 — Hybrid rider assignment
**Status:** Accepted

The system should automatically attempt rider assignment first, while admin must be able to manually assign, override, or reassign a rider.

Advanced dispatch optimization is outside MVP.

## D-015 — Cash on delivery is required for launch
**Status:** Accepted

MVP must support COD in addition to online payment.

The rider collects COD cash from the customer and remits/deposits it to Duggu. Automated offsetting of COD against rider earnings is not required for MVP.

## D-016 — Scheduled ordering is excluded from MVP
**Status:** Accepted

Customer-selected scheduled restaurant and grocery orders are not required for MVP.

MVP should focus on immediate/on-demand ordering. Scheduling may be added after launch.

## D-017 — Grocery inventory is availability-only in MVP
**Status:** Accepted

MVP grocery inventory should remain simple. Vendors mark products available or unavailable rather than maintaining exact stock quantities.

Warehouse inventory, purchase history, supplier management, replenishment, and exact quantity tracking are outside the initial MVP.

## D-018 — Post-order out-of-stock item is cancelled
**Status:** Accepted

If a grocery item becomes unavailable after order placement, the unavailable item is cancelled, the corresponding prepaid amount is automatically refunded, and the remainder of the order continues.

Substitution workflows are outside MVP.

## D-019 — Vendor acceptance is required
**Status:** Accepted

Each order requires vendor acceptance before progressing into fulfillment.

Auto-accept is not required for MVP.

## D-020 — Online payment is charged at checkout
**Status:** Accepted

For prepaid orders, the customer is charged during checkout rather than waiting for vendor acceptance.

Refunds caused by vendor rejection, item cancellation, or platform cancellation should be processed automatically where technically possible, with admin visibility and fallback.

## D-021 — Cancellation before and after vendor acceptance
**Status:** Accepted

A customer may cancel freely until vendor acceptance and should receive the applicable refund for prepaid payment.

After vendor acceptance, the customer may still cancel, but no refund is due by default.

Vendors may cancel accepted orders. A vendor-triggered cancellation of a prepaid order results in a full automatic refund to the customer. Vendor penalties may be introduced later but are not part of MVP automation.

## D-022 — Vendor commercial model
**Status:** Accepted

The platform should support configurable vendor commercial charges such as:

- percentage commission on orders
- fixed per-order fee
- monthly vendor fee
- onboarding fee

For the initial launch, the percentage commission is **1%**. Other fixed fee components may be configured to zero or fully discounted. One common commission rate is sufficient for MVP.

## D-023 — Rider earnings model
**Status:** Accepted

MVP rider earnings use:

- **₹10 base amount per completed delivery**; plus
- **₹2 per kilometer**.

For MVP, the auditable distance basis is store-to-customer route distance rather than rider-to-store travel or actual GPS path traveled.

The values should remain admin-configurable even though these are the launch defaults.

Rider settlements are weekly.

## D-024 — Customer-facing support is centralized through Duggu
**Status:** Accepted

Customers should contact Duggu support for order, product, food, delivery, payment, or refund problems rather than being required to contact vendors or riders directly.

Duggu support may coordinate internally with the responsible vendor or rider to resolve the issue.

## D-025 — Vendor onboarding is manual for MVP
**Status:** Accepted

Admin will manually create, verify, activate, and manage vendor accounts for the initial Hisar launch.

Self-service vendor registration/onboarding is Optional / Growth.

## D-026 — Rider onboarding is manual for MVP
**Status:** Accepted

Admin will manually create, verify, activate, and manage rider accounts for the initial Hisar launch.

Self-service rider onboarding is Optional / Growth.

## D-027 — Mobile identity is the preferred buyer authentication baseline
**Status:** Accepted at product level

Mobile-based buyer identity with OTP should be the default MVP authentication direction.

Final authentication implementation, provider, session architecture, and optional social login remain technical decisions.

## D-028 — MVP success is a production-ready one-city launch
**Status:** Accepted

The immediate objective is to launch a production-ready product in Hisar with a controlled vendor/rider base, while also being suitable for professional client delivery.

The product should not be treated as a disposable prototype.

## D-029 — Duggu is a client brand, while the platform should remain reusable
**Status:** Accepted

Duggu is the client's brand/product. The underlying system should be documented and architected so the implementation can later be adapted or white-labeled for other clients without compromising Duggu's immediate launch.

This does not automatically require full multi-tenant SaaS architecture in MVP. Reusability should come first through clean branding/configuration boundaries, modular business rules, owned backend contracts, and documented deployment/configuration practices.

## D-030 — Delivery fee and minimum order are admin-configurable
**Status:** Accepted

Delivery pricing rules and minimum-order thresholds should be configurable from the admin platform rather than hard-coded.

For the initial MVP launch, customer delivery fee will be zero, even though the platform should retain configurable delivery-fee capability for later activation.

## D-031 — Hisar serviceability is broad city coverage
**Status:** Accepted at product level

The launch target is the whole practical Hisar service area that Duggu riders can reach rather than a rigid per-store radius model.

Detailed geofencing and out-of-service boundary logic remain to be specified.

## D-032 — Vendor acceptance escalation and timeout
**Status:** Accepted

If a vendor has not accepted or rejected an order within 10 minutes, admin should be alerted for intervention.

If no resolution occurs during the following 10 minutes, the order should auto-cancel. Prepaid orders should then be automatically refunded.

## D-033 — Rider assignment retry policy
**Status:** Accepted

Rider assignment should offer an order to one rider at a time for MVP.

Each rider gets **60 seconds** to accept or reject the offer. The system may attempt up to **3 riders automatically** before escalating to admin/manual assignment.

If no rider is secured by **T+15 minutes after Vendor acceptance**, the order must auto-cancel after notifying Admin, Vendor, and Buyer. The exact terminal cutoff is governed by D-049.

## D-034 — Rider assignment starts five minutes after vendor acceptance
**Status:** Accepted

For MVP, automated rider assignment should begin approximately five minutes after vendor acceptance rather than immediately.

The intent is to reduce premature rider arrival while still allowing time to secure a rider before food/order readiness.

## D-035 — Store availability uses manual open/close control
**Status:** Accepted

Vendors manually control whether the store is open or closed in the app.

Duggu will communicate a business policy that vendors should stop accepting orders roughly 15 minutes before their actual closing time by setting their in-app close time/status accordingly.

The same basic operating model applies to restaurants and grocery vendors.

## D-036 — Catalog ownership in MVP
**Status:** Accepted

Admin creates the initial vendor catalog/menu.

After onboarding, vendors may maintain approved catalog data such as availability and permitted price changes.

New product/item creation remains admin-only in MVP.

Product images are uploaded/administered by admin in MVP.

## D-037 — Vendor price changes are limited to 10%
**Status:** Accepted

Vendors may change product/menu prices directly within a **±10%** limit from the current approved price.

Changes should be auditable. Larger changes require admin intervention or approval.

## D-038 — Basic order notes and simple modifiers are in MVP
**Status:** Accepted

Buyer order/item notes are supported in MVP for instructions such as spice preference or gate/call notes.

Restaurant add-ons/modifiers should remain basic rather than introducing complex modifier trees.

For grocery, use product variants when the reused frontend/data model handles them cleanly; otherwise separate SKUs/products are acceptable for MVP.

## D-039 — Customer delivery fee is independent from rider earnings
**Status:** Accepted

Customer delivery fee and rider earning calculations are separate configurable concerns.

At launch, customer delivery fee is zero while rider earnings still include base + per-kilometer compensation.

## D-040 — Failed delivery handling
**Status:** Accepted

If the customer is unavailable, the rider should attempt contact and wait **15 minutes**, then escalate to Duggu support/admin rather than directly marking the order failed without oversight.

For COD refusal/unavailable delivery, the order becomes failed and goods should be returned to the vendor where practical.

Food-loss and similar post-pickup exceptions will be handled manually by Duggu support/admin in MVP rather than through automated penalty logic.

## D-041 — Delivery proof is customer OTP
**Status:** Accepted

Customer OTP is the primary proof-of-delivery method in MVP.

Photo/signature proof may be added later if required.

## D-042 — Notifications in MVP
**Status:** Accepted

Push notifications are the core operational notification channel.

SMS may be used where essential, especially for OTP or critical fallback. WhatsApp may be used only where essential and supported by the chosen provider/integration.

Email notifications are also required for relevant account/order/admin events where useful.

## D-043 — Admin account model
**Status:** Accepted

MVP requires:

- one Super Admin account; and
- multiple admin users with these basic roles:
  - Operations Admin
  - Support Admin
  - Catalog Admin
  - Finance Admin

A highly granular enterprise permission engine is not required for launch.

## D-044 — Built-in support tickets are in MVP
**Status:** Accepted

Duggu should include a basic built-in support/ticket capability for customer issues from the beginning.

Initial ticket categories are:

- Order
- Payment / Refund
- Delivery
- Product / Food
- Account
- Other

Ticket priority is intentionally simple:

- Normal
- Urgent

Support Admin and Super Admin can manage support tickets in MVP.

## D-045 — Order audit timeline is mandatory
**Status:** Accepted

Admin must be able to inspect a chronological order timeline including important state changes and the actor/system responsible, such as:

placed → paid/COD selected → vendor accepted/rejected → rider assignment → pickup → out for delivery → delivered/failed/cancelled/refunded.

Order, payment, delivery, and admin-action audit records should be retained permanently unless a later legal/compliance policy requires otherwise.

## D-046 — White-label configuration boundary
**Status:** Accepted

The following should be configuration-driven where practical rather than hard-coded:

- app/company name
- logo
- brand colors
- support phone/email
- currency
- city/service configuration
- fees
- commission
- rider rates
- tax settings

MVP remains one deployment/client at a time. Full multi-tenant SaaS tenancy is not required.

## D-047 — Launch platforms are Android apps plus admin web
**Status:** Accepted

Initial launch targets:

- Buyer app — Android
- Vendor app — Android
- Rider app — Android
- Admin platform — web

Native iOS support is Optional / Growth after launch.

## D-048 — GST/invoice compliance is mandatory but deferred to a dedicated specification
**Status:** Accepted

The platform will need to support proper GST-compliant invoicing and likely separate invoice responsibilities for vendor goods/services versus Duggu platform/delivery charges.

Exact invoice ownership, GST treatment, tax calculation, document numbering, and compliance flows must be resolved in a dedicated later tax/invoicing specification before production release. They must not be guessed during current scope planning.

## D-049 — No-rider failure policy and terminal window
**Status:** Accepted

If automatic rider assignment and admin intervention still cannot secure a rider, the order should not remain active indefinitely.

The terminal cutoff is **T+15 minutes after Vendor acceptance**. The normal operating sequence is:

- Vendor accepts — T+0
- Automatic assignment begins — approximately T+5
- Up to three sequential 60-second Rider offers — approximately T+5 to T+8
- Operations Admin intervention/recovery after automatic offers — approximately T+8 to T+15
- No Rider secured by T+15 — auto-cancel

Operations Admin retains the approved ability to assign, override, or reassign at any appropriate point; the T+8 to T+15 window describes the normal path after automatic offers are exhausted. At T+15, Admin, Vendor, and Buyer must be notified, and a prepaid order must receive the applicable automatic refund outcome. COD has no collection/refund in this route.

## D-050 — Post-acceptance customer cancellation receives no refund
**Status:** Accepted

Once the vendor has accepted the order, a customer-initiated cancellation receives no refund in the default MVP policy.

Support/admin may still intervene operationally where legally or exceptionally required, but there is no automatic customer refund after acceptance.

## D-051 — Vendor cancellation triggers full refund
**Status:** Accepted

If the vendor cancels an accepted prepaid order, the customer receives a full automatic refund.

Vendor cancellation reasons should be recorded. Automated vendor penalties are deferred beyond MVP.

## D-052 — Rider cancellation after pickup is admin-managed
**Status:** Accepted

If a rider cannot continue after pickup, the rider must escalate the case to admin.

Admin manages reassignment/recovery rather than letting the rider independently abandon or fail the delivery.

## D-053 — COD reconciliation visibility
**Status:** Accepted

The rider/admin COD workflow must show:

- total COD cash currently owed to Duggu
- individual COD orders contributing to that balance
- rider deposit/remittance history

COD can be remitted by cash, UPI, or bank transfer in MVP. Admin records and reconciles the deposit.

## D-054 — Weekly vendor settlements are calculated automatically and paid manually
**Status:** Accepted

Vendor settlement amounts should be calculated by the system on a weekly basis.

Actual payout remains an admin-controlled/manual operation for MVP, with settlement status such as Pending → Paid and an auditable payment reference where applicable.

## D-055 — Weekly rider settlements are calculated automatically and paid manually
**Status:** Accepted

Rider earnings should be calculated by the system for the weekly period using the approved base + distance formula.

Actual payout is manual/admin-controlled in MVP and should be recorded with settlement status and payment reference where applicable.

## D-056 — Customer-rider direct calling is excluded from MVP
**Status:** Accepted

Customers and riders should not expose or call each other's personal numbers directly in MVP.

Communication should occur through the app/support workflow. A masked-calling integration may be evaluated later as Optional / Growth.

## D-057 — Product foundation scope is approved
**Status:** Accepted

`docs/02-SCOPE.md` is approved as the MVP boundary after reconciliation with the accepted foundation decisions. The former nine MVP decision gates are resolved by D-012 through D-023 and their subsequent operational refinements. Detailed actor, workflow, compliance, Enatega-audit, and technical specifications may add detail only without silently changing this approved boundary.

## D-058 — Zero fulfillable items cancels the whole order
**Status:** Accepted

If post-order item unavailability leaves an order with zero fulfillable items, the order must transition to `Cancelled`. For a prepaid order, the full applicable prepaid amount must receive an automatic refund outcome. The item-level cancellation and the resulting whole-order cancellation must both be auditable. COD has no collection/refund in this route. This clarifies the terminal case of D-018; it does not introduce substitutions or exact-stock inventory into MVP.

## D-059 — Pickup remains recordable if Vendor readiness is missing
**Status:** Accepted

`Ready for Pickup` records Vendor-declared readiness. `Picked Up` records actual Rider collection and is the authoritative physical handover event. Normally readiness precedes pickup. If Vendor readiness was not previously recorded, actual pickup must remain recordable through an auditable exception path rather than being blocked or silently inferred. This clarification does not make Rider assignment equivalent to readiness or pickup, and it does not make a skipped readiness event the normal workflow.

## D-060 — Prepaid payment attempt safety and recovery
**Status:** Accepted

Each prepaid payment attempt must be linked to one checkout/order context and have the product-level outcome `Pending`, `Succeeded`, or `Failed`. Only one successful prepaid payment may be applied to the amount due for that order; duplicate charges or duplicate operational orders must not result from retry/recovery. A failed attempt may be safely retried. A pending attempt must be reconciled to a terminal payment outcome before another charge attempt can be initiated for the same amount, and neither a pending nor failed attempt makes the order eligible for Vendor response or fulfillment. Exact provider idempotency mechanisms, retry limits, payment-intent architecture, and user-interface recovery are implementation decisions.

## D-061 — Successful prepaid payment without operational order confirmation
**Status:** Accepted

If a prepaid payment succeeds but the corresponding operational order cannot be created or confirmed, the successful payment must remain linked, recoverable, and auditable. The system must reconcile it to exactly one valid order where safely possible; otherwise it must enter a controlled exception/refund path. The Buyer must not be charged again merely because order confirmation failed. Exact provider reconciliation, idempotency, and recovery mechanics remain implementation decisions.

## D-062 — Cancellation and refund accountability evidence
**Status:** Accepted

Each human-initiated cancellation, rejection, or item-unavailability declaration, and each Admin exceptional intervention, must retain the applicable reason. A system-initiated cancellation must retain its rule-based trigger. The resulting terminal order, payment/COD consequence, notification, and actor/system attribution must be auditable in the order timeline. This does not prescribe a reason taxonomy, user-interface flow, support SLA, payment provider, or refund-execution mechanism.

## D-063 — Permitted Admin action during Vendor non-response window
**Status:** Accepted

During the 10-minute alert to 20-minute auto-cancel window (D-032), Operations Admin investigates the unanswered order (e.g., contacting the merchant off-platform). If the vendor cannot fulfill or remains unreachable, Admin may trigger an immediate manual cancellation of the order, which initiates the full applicable automatic prepaid refund outcome and records the accountable Admin reason. Admin must not accept an order on the vendor's behalf (acceptance is exclusively a Vendor action). If neither Vendor response nor Admin cancellation occurs by the 20-minute cutoff, the system auto-cancels the order with a full automatic prepaid refund.

## D-064 — Buyer cancellation path after Rider pickup
**Status:** Accepted

Once an order reaches `Picked Up` or `Out for delivery` status (actual Rider physical handover completed), the Buyer cannot perform a direct self-service cancellation in the app. The in-app direct cancellation action is disabled/hidden after pickup. If the Buyer requests cancellation post-pickup, the Buyer must contact Duggu Support. A post-pickup cancellation managed by Support receives no automatic refund by default (D-050), and the delivery follows the supervised exception path (return goods to vendor where practical per D-040, or mark delivery failed). Any exceptional refund granted by Admin/Support is an attributable exceptional intervention (D-062).

## D-065 — Formal authorization of COD reconciliation requirement catalog
**Status:** Accepted

`docs/requirements/COD-COD-RECONCILIATION.md` is formally authorized as a lifecycle requirement catalog. It translates the COD workflow into stable MVP requirements (COD-001 through COD-011) and strictly enforces the separation of COD cash liability from Rider earnings and weekly settlements (no automatic offset per D-015 and D-053).

## D-066 — COD threshold remittance, verification, and recovery from rider earnings
**Status:** Accepted

1. Customer OTP verifies successful delivery. Once a COD order reaches confirmed `Delivered` status using the required customer OTP proof, the COD payable amount becomes Rider COD liability. Customer OTP does not independently verify currency denomination, physical cash amount collected, or subsequent remittance evidence.
2. COD cash collected by a Rider accumulates as a running `COD Cash Owed to Duggu` balance; the Rider is not required to remit after every individual order.
3. The default COD remittance threshold is **₹1,000**. When outstanding COD liability reaches ₹1,000, remittance becomes due. A Rider may remit any amount before reaching ₹1,000. Reaching ₹1,000 makes remittance due but does not automatically suspend the Rider. Any future hard COD exposure limit that restricts new COD orders remains admin-configurable and is not approved in this decision.
4. COD remittance methods for MVP are: **UPI (preferred/default)** to the Duggu-designated account/QR exposed in the Rider app; **Bank transfer (supported)**; and **Physical cash remittance (supported)** (direct cash deposit to Admin/Hub, recorded and verified manually by Finance Admin per D-053).
5. A remittance does not need to equal the total liability; partial remittances are permitted. Verified remittances reduce the Rider's COD liability by the verified amount; any remaining difference continues as outstanding COD liability.
6. Outstanding COD liability may be recovered from eligible Rider earnings/wallet during settlement. Rider earnings and COD liability remain separate accounting concepts even when earnings are used to settle COD liability. Any deduction from Rider earnings for COD must generate a separate auditable ledger entry such as `COD Recovery from Rider Earnings`.
7. Each remittance must retain transaction evidence (amount, timestamp, Rider, transaction/UTR reference or deposit receipt, and verification status). Remittance statuses are:
   - `Pending Verification`
   - `Verified`
   - `Rejected`
   - `Corrected`
8. Finance Admin may verify, reject, correct, or reconcile a remittance entry. Corrections must never silently overwrite financial history: original entry, correction, actor, reason, timestamp, and resulting balance must remain permanently auditable.

## D-067 — Settlement cycle, cutoff, dispute governance, and manual payout evidence
**Status:** Accepted

1. **Weekly Cycle Cadence:** The standard weekly settlement cycle for both Vendors and Riders is Monday 00:00:00 IST to Sunday 23:59:59 IST. System calculations run automatically after cycle close.
2. **Delivery Qualification Anchor:** Qualification for a cycle is strictly anchored to the confirmed customer-OTP `Delivered` timestamp. Deliveries completed after Sunday 23:59:59 IST roll into the subsequent weekly cycle.
3. **Calculation Immutability & Disputes:** Settlement calculation records consume immutable upstream delivery and order records. Calculations are auditable snapshots; disputes are investigated by Finance Admin, and any exceptional adjustments must record mandatory reason, timestamp, and Admin ID without silently mutating historical records.
4. **Manual Payout Evidence:** Marking a settlement `Paid` requires a valid non-empty external payment reference (e.g., bank UTR / transaction ID), timestamp, and Finance Admin attribution (D-054, D-055). No automated electronic fund transfer is initiated by the system.
5. **Rate Changes:** Changes to vendor commission or rider compensation rates apply prospectively to subsequent calculation cycles without altering past closed/paid records (D-045).
6. **COD Recovery & Delinquency Withholding:** In accordance with D-066, outstanding COD liability may be recovered from eligible earnings during weekly settlement via distinct `COD Recovery from Rider Earnings` ledger entries. If unremitted COD liability exceeds threshold or remains delinquent, Finance Admin may withhold manual off-platform payout with an attributable reason recorded in the settlement audit log.

## D-068 — Support ticket lifecycle, SLA, escalation, and exceptional-remedy authority
**Status:** Accepted

This decision adds the detailed Support operating model and refines the generic `Support/Admin` exceptional-intervention wording in D-050 and D-064 without changing their no-refund-by-default cancellation policy.

1. **Intake and context:** Buyers may create tickets from a specific order or from the account/help area. An order-linked ticket automatically carries the known order ID, Buyer, Vendor, assigned Rider if any, payment context, delivery status, and applicable cancellation/refund status; the Buyer does not re-enter known system data.
2. **Lifecycle and reopening:** MVP ticket states are `Open`, `In Progress`, `Waiting on Buyer`, `Waiting on Vendor/Rider`, `Resolved`, and `Closed`. A valid unresolved Buyer response or Support/Admin determination may reopen a `Resolved` or `Closed` ticket to `In Progress`. Reopening retains the original history and records actor, reason, and timestamp; the same unresolved issue should not require a replacement ticket.
3. **Priority and first-review SLA:** Priority remains Normal or Urgent. Urgent first review is due within **10 elapsed minutes**; active live-order escalation begins immediately after review. Normal first review is due within **4 business hours** on the configured Support operating calendar. SLA is `Within target`, `Approaching breach` after 75% of the target elapses, and `Breached` at the target when no attributable Support assessment/action has occurred. These are operational first-review targets, not resolution or compensation guarantees.
4. **Role authority:** Support Admin owns tickets, communicates with Buyers, coordinates internally, changes ticket status, recommends remedies, escalates to Operations/Finance, and resolves/closes normal cases. Operations Admin performs already-authorized order, Vendor-response, Rider assignment/reassignment, delivery-recovery/failure, and operational-cancellation actions, but cannot accept an order for a Vendor. Finance Admin owns payment reconciliation, refund review/execution, COD/settlement corrections, and financial evidence. Super Admin may intervene across categories and approve exceptional cross-domain action.
5. **Exceptional financial remedies:** Support may recommend/escalate but does not silently modify financial records. Finance Admin may approve and execute an exceptional refund against the recorded payment up to the captured amount for the affected order. Any additional monetary remedy requires Super Admin approval and legal or operational justification. Every exception retains reason, amount when financial, actor, timestamp, linked order/ticket, and resulting lifecycle/financial state. No SLA breach or Support action automatically creates credit, coupon, wallet balance, or compensation.
6. **Closure and sub-process independence:** A ticket becomes `Resolved` when Support reaches and communicates its outcome. It becomes `Closed` when acknowledged or operationally complete, or when remaining work is clearly handed off to an independently tracked process. Ticket, order, delivery, payment/refund, COD, and settlement states remain separate: for example, a ticket may be `Resolved` while a refund is `Pending`, and the Buyer-facing history must show both accurately. Ticket closure/reopening never reactivates a terminal order or delivery or changes a financial state by implication.
7. **Audit and notifications:** The permanent ticket chronology retains creation, category, priority/SLA, status/assignment, Buyer responses, Vendor/Rider coordination, internal escalation, exceptional actions, resolution, closure, and reopening. Meaningful Buyer notifications include creation, public Support response, request for Buyer information, resolution, and relevant closure/reopening under D-042/D-056. Provider, UI, backend, attachment, and telephony implementation choices are not decided here.

## D-069 — Backend Architecture Style: Modular Monolith
**Status:** Accepted (ADR-001)

The Duggu owned backend is architected as a Modular Monolith. The codebase is organized into thirteen (13) encapsulated domain modules sharing a single PostgreSQL relational database, unified TypeScript type system, and in-process event bus. Direct cross-module database table access is prohibited; modules communicate via typed interfaces and domain events. Distributed microservices are rejected as premature for MVP (`03-NON-GOALS.md` §7).

## D-070 — Backend Runtime and Framework: TypeScript on Node.js (NestJS)
**Status:** Accepted (ADR-002)

The backend runtime is TypeScript 5.x on Node.js (LTS) using the NestJS enterprise framework. NestJS provides native module encapsulation (`@Module`), dependency injection, declarative validation (`class-validator`), automated OpenAPI 3.0 generation (`@nestjs/swagger`), WebSocket gateways (`@nestjs/websockets`), and Redis job queue processing (`@nestjs/bullmq`).

## D-071 — Primary Database: PostgreSQL 16+ with PostGIS
**Status:** Accepted (ADR-003)

The primary database is PostgreSQL 16+ with the PostGIS geospatial extension. PostgreSQL provides ACID transactional guarantees for multi-table order placement and dual financial ledgers (COD liability vs weekly earnings), native spatial indexing (`ST_Contains`, `ST_DWithin`, `ST_Distance`) for Hisar geofence and store-to-customer route distance evaluation (`D-023`, `SVC-001`), GIN-indexed JSONB for audit snapshots, and `SELECT ... FOR UPDATE` row locks for concurrency. Enatega's legacy MongoDB database is discarded.

## D-072 — ORM and Data Access: Prisma ORM with PostGIS Extensions
**Status:** Accepted (ADR-004)

Prisma ORM is selected as the primary data access and migration layer (`schema.prisma`, `prisma migrate`), supplemented with typed raw SQL queries (`$queryRaw`) for complex PostGIS spatial evaluations.

## D-073 — API Protocol: RESTful APIs with OpenAPI 3.0 & WebSockets
**Status:** Accepted (ADR-005)

Duggu exposes resource-oriented RESTful HTTP APIs documented via live OpenAPI 3.0 / Swagger specifications (`/api/v1/*`), supplemented by dedicated WebSockets (`/ws/v1`) for real-time operational event streaming (Vendor new-order audio alerts, Rider 60s countdown offer popups, Buyer milestone progression). Enatega's legacy Apollo GraphQL API is completely discarded.

## D-074 — Frontend Client Adapter Boundary
**Status:** Accepted (ADR-006)

The `@duggu/client-adapter` typed TypeScript client package is the mandatory architectural boundary between Enatega-derived frontend views and Duggu-owned backend REST/WebSocket contracts. It encapsulates HTTP/WebSocket network transport, transforms relational REST DTOs to view-models, maps Duggu 7-step order milestones (`D-059`, `ORD-009`), normalizes domain error codes into actionable UI events, and manages auth session tokens. Frontend screens never make direct unadapted API calls.

## D-075 — Database Identifier Strategy: UUIDv7 Primary Keys with Decoupled Business References
**Status:** Accepted (ADR-007)

All relational database tables use **UUIDv7** (RFC 9562) as their internal Primary Key (`id UUID PRIMARY KEY`) to prevent sequential enumeration attacks, eliminate public scrapers, and optimize PostgreSQL B-tree index insertion locality. Public-facing actors interact strictly with decoupled, unique, prefixed business reference strings (e.g. `order_reference VARCHAR(32) UNIQUE` format `ORD-YYYYMMDD-XXXXX`, `refund_reference`, `ticket_reference`, `remittance_reference`, `settlement_reference`). Foreign key relations always reference internal `id UUID` columns.

## D-076 — Monetary Representation: Integer Minor Units (Paise) with ISO-4217 Currency Tagging
**Status:** Accepted (ADR-008)

All monetary amounts across the database schema are strictly stored as **`BIGINT` in minor currency units (paise for INR)** with an explicit `_paise` column suffix (e.g. `items_subtotal_paise`, `delivery_fee_paise`, `total_payable_paise`, `amount_paise`, `running_cod_liability_paise`, `net_payout_paise`). Binary floating-point types (`FLOAT`, `DOUBLE PRECISION`) are prohibited. All financial tables include `currency VARCHAR(3) NOT NULL DEFAULT 'INR'` for future white-label extensibility. Commission and price delta percentages are stored as `NUMERIC(5, 2)` or basis points (`INT`).

## D-077 — State & Enum Persistence Strategy: Native PostgreSQL ENUM Types Mapped via Prisma
**Status:** Accepted (ADR-009)

All fixed domain state machines and categorical attributes are persisted as native PostgreSQL `ENUM` types mapped 1:1 to Prisma `enum` declarations in `schema.prisma`. This guarantees database-level integrity against invalid states, compact 4-byte indexing, and end-to-end compile-time TypeScript type safety across NestJS modules and the Client Adapter Layer.

## D-078 — Financial Ledger Integrity: Dual Append-Only Ledgers & Database Immutability
**Status:** Accepted (ADR-010)

Rider COD cash liability is strictly segregated from weekly delivery earnings into independent append-only ledgers (`cod_order_liability_entries`, `cod_remittances`, `settlement_line_items`). Cached balances on `rider_cod_wallets` are derived summary projections, verifiable against append-only entries. Database triggers (`postgres-constraints.sql`) actively prevent `UPDATE` and `DELETE` queries against finalized historical ledger and audit tables (`order_event_timeline`, `payment_webhook_events`, `cod_order_liability_entries`, `cod_remittance_corrections`, `settlement_line_items`, `settlement_adjustments`, `exceptional_remedy_records`, `price_change_logs`, `audit_log_entries`).

## D-079 — API Error Envelope & Validation Standards
**Status:** Accepted (ADR-011)

All Duggu REST APIs adhere to a single canonical JSON error envelope schema (`statusCode`, `errorCode`, `message`, `timestamp`, `path`, `requestId`, `details`, `validationErrors`). Error codes are strictly namespaced by domain module (`AUTH_*`, `SVC_*`, `STORE_*`, `CAT_*`, `CART_*`, `ORD_*`, `DEL_*`, `PAY_*`, `COD_*`, `SET_*`, `SUP_*`, `NOTIF_*`, `SYS_*`). Collection endpoints adhere to a standardized pagination envelope (`data`, `pagination: { page, limit, totalItems, totalPages, hasNextPage, hasPrevPage }`). Field-level input validation failures return `422 Unprocessable Entity` with an array of typed violation descriptors.

## D-080 — Real-Time WebSocket Protocol & Event Catalog
**Status:** Accepted (ADR-012)

Real-time bidirectional event streaming is provided via Socket.io / Native WebSockets at `/ws/v1`. Authentication is performed exclusively during connection handshake via Socket.IO `auth: { token: "<JWT>" }` or WebSocket Handshake `Authorization: Bearer <JWT>` header (JWTs in query parameters are strictly prohibited to prevent URL token leakage). All WebSocket messages use a standardized typed envelope (`event`, `timestamp`, `correlationId`, `data`). Subscriptions are partitioned into strict authorized room channels (`buyer:user:{userId}`, `buyer:order:{orderReference}`, `vendor:store:{storeId}`, `rider:{riderUserId}`, `admin:ops`, `admin:finance`, `admin:support`). Heartbeat ping/pong intervals are fixed at 25s ping with a 60s timeout cutoff. Reconnection relies on WebSocket room re-join with client-side state reconciliation via REST.

## D-081 — Distributed Idempotency & Concurrency Control
**Status:** Accepted (ADR-013)

All client-initiated state-mutating command endpoints (`POST /orders`, `POST /payments/intent`, `POST /payments/verify`, `POST /rider/cod/remit`, `POST /admin/settlements/calculate`, etc.) require an `Idempotency-Key: <UUID>` header. Idempotency records are cached in Redis / PostgreSQL for 24 hours across lifecycle states (`PROCESSING`, `COMPLETED`, `FAILED`). Concurrent requests on the same key return `409 IDEMPOTENCY_CONCURRENT_REQUEST`. Payment gateway webhook ingestion endpoints (`POST /webhooks/payments/{provider}`) do not require client idempotency headers; they enforce idempotency via gateway HMAC SHA-256 signature verification and a database `UNIQUE (provider, provider_event_id)` constraint on the append-only `payment_webhook_events` table. Competitive state transitions (such as Rider 60s offer claims) enforce PostgreSQL pessimistic row-level locking (`SELECT ... FOR UPDATE`) inside ACID transactions to strictly prevent double assignment and race conditions.

## Open Decisions

The following remain deliberately open for later focused specifications:

- Payment gateway provider(s) (e.g. Razorpay, Cashfree, PhonePe) — evaluated in Stage 5B / Payment specification
- SMS/OTP gateway provider(s) (e.g. Twilio, MSG91, Gupshup, AWS SNS) (D-042)
- Maps/geolocation/routing provider(s) (Google Maps Platform, Mapbox, OpenStreetMap, Ola Maps)
- Hosting/cloud infrastructure platform (e.g. AWS, GCP, DigitalOcean, Railway)
- Exact GST/tax/invoice ownership and compliance implementation (D-048)
- Detailed Hisar geofence coordinate vertices (D-031)
- White-label deployment/config packaging beyond the single-client MVP (D-029, D-046)

These should be resolved in the appropriate workflow, compliance, or detailed architecture sub-stage rather than through speculative feature expansion.
