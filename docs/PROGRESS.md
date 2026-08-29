# Duggu — Progress

## Current Stage

**Stage 5B.2 (REST/OpenAPI & WebSocket Contract Architecture)** is complete and approved. The repository contains the canonical API Specification ([`docs/architecture/05-API-SPECIFICATION.md`](architecture/05-API-SPECIFICATION.md)), validated machine-readable OpenAPI 3.0 contract ([`docs/api/openapi.yaml`](../docs/api/openapi.yaml)), 3 new Architecture Decision Records ([`ADR-011`](decisions/architecture/ADR-011-api-error-envelope-standards.md) through [`ADR-013`](decisions/architecture/ADR-013-idempotency-and-concurrency-control.md) for decisions `D-079` through `D-081`), covering 103 REST endpoints across all 13 modules, full DTO definitions in integer minor units (paise), real-time WebSocket protocol (`/ws/v1`), domain error namespaces, and 100% traceability across all 155 P0 requirements.

The repository is now officially ready for **Stage 6: Implementation & Enatega Frontend Adaptation (`@duggu/client-adapter` build & NestJS backend scaffolding)**.

The repository is the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role and contributor routing established in `README.md` and `AGENTS.md`.
- Project mental model and master planning map established.
- Product vision approved in `docs/01-PRODUCT-VISION.md`.
- Foundation interview decisions were completed through D-057, with subsequent focused planning clarifications recorded afterward through D-078.
- MVP scope reconciled and approved in `docs/02-SCOPE.md`.
- Explicit MVP non-goals approved in `docs/03-NON-GOALS.md`.
- Dependency-led roadmap approved in `docs/04-ROADMAP.md`.
- Buyer product-area specification approved in `docs/product/buyer/01-BUYER-SPEC.md` and linked to canonical requirement catalogs.
- Vendor product-area specification approved in `docs/product/vendor/01-VENDOR-SPEC.md` and linked to canonical requirement catalogs (`CAT`, `ORD`, `DEL`, `SET`, `SUP`, `AUTH`, `CART`).
- Rider product-area specification approved in `docs/product/rider/01-RIDER-SPEC.md` and linked to canonical requirement catalogs (`DEL`, `COD`, `SET`, `SUP`, `AUTH`, `SVC`, `ORD`).
- Admin product-area specification approved in `docs/product/admin/01-ADMIN-SPEC.md` and linked to canonical requirement catalogs (`ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`, `CAT`, `SVC`, `AUTH`).
- Completed and approved canonical **P0 Actor Requirements Closure Audit** in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md` confirming 100% full requirement coverage for Buyer, Vendor, Rider, and Admin across all 11 requirement catalogs with zero remaining gaps.
- Master Plan clarified that exact grocery stock quantities and substitution rules/workflows are Future / Scale, not MVP capability; MVP remains availability-only with item cancellation/refund for post-order unavailability.
- Approved order-lifecycle requirement catalog in `docs/requirements/ORD-ORDER-LIFECYCLE.md` with stable IDs ORD-001 through ORD-018, business rules, negative constraints, traceability, testable acceptance criteria, and QA coverage.
- D-058 clarifies the terminal post-order unavailability case: when zero fulfillable items remain, the whole order is cancelled and the full applicable prepaid amount has a refund outcome.
- D-059 clarifies that `Ready for Pickup` is Vendor-declared readiness and `Picked Up` is the authoritative physical handover; a missed readiness event cannot block actual pickup and must use an auditable exception path.
- D-049 now fixes the no-rider terminal route: after Vendor acceptance, automatic assignment begins about T+5, up to three 60-second offers occupy about T+5 to T+8, Operations Admin intervenes through T+15, and an order with no secured Rider auto-cancels at T+15 with the applicable prepaid refund outcome.
- Approved delivery-lifecycle requirement catalog in `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` with stable IDs DEL-001 through DEL-015, business rules, negative constraints, traceability, testable acceptance criteria, and QA coverage.
- D-060 fixes prepaid payment-attempt safety: payment attempts are pending/succeeded/failed, failed attempts may retry safely, pending attempts must reconcile before a further charge, and one order amount cannot receive duplicate successful payment.
- D-061 fixes successful-payment/order-confirmation recovery: a succeeded prepaid payment that cannot create or confirm its operational order remains linked, recoverable, and auditable; it is reconciled to exactly one valid order where safe or enters a controlled exception/refund path, without another Buyer charge.
- Approved payment-lifecycle requirement catalog in `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` with stable IDs PAY-001 through PAY-019, including the explicit 20-minute Vendor non-response full-refund route and successful-payment/order-confirmation failure recovery.
- D-062 establishes cancellation/refund accountability evidence: human-initiated cancellations, rejections, and item-unavailability declarations plus Admin exceptional interventions retain a reason, while system cancellations retain their rule-based trigger.
- D-063 fixes permitted Admin action during Vendor non-response: Admin investigates and may trigger manual cancellation with full refund during T+10 to T+20, but cannot accept on the vendor's behalf.
- D-064 fixes the post-pickup Buyer cancellation route: in-app direct cancellation is disabled after Rider pickup; cancellations require Support contact, receive no refund by default, and follow supervised return-to-Vendor where practical.
- Approved cancellation and refund requirement catalog in `docs/requirements/CAN-CANCELLATION-REFUND.md` with stable IDs CAN-001 through CAN-015, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage.
- D-065 formally authorizes the COD reconciliation requirement catalog.
- D-066 establishes the founder-approved COD threshold remittance, verification, non-overwriting correction audit, and settlement recovery policy: ₹1,000 default threshold, running liability accumulation, customer OTP delivery proof establishing COD liability without OTP verifying physical cash denominations/amounts, supported remittance channels (UPI preferred/default, bank transfer, physical cash deposit to Admin), partial remittance, verification states (`Pending Verification`, `Verified`, `Rejected`, `Corrected`), non-overwriting corrections, and recovery from eligible earnings during weekly settlement via distinct `COD Recovery from Rider Earnings` ledger entries.
- Approved COD reconciliation requirement catalog in `docs/requirements/COD-COD-RECONCILIATION.md` with stable IDs COD-001 through COD-011, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage.
- D-067 establishes the founder-approved settlement cycle boundary (Monday 00:00:00 to Sunday 23:59:59 IST), customer-OTP delivery qualification cutoff, calculation immutability and non-overwriting dispute governance, manual payout reference standards (UTR), prospective rate modifications, and operational COD liability recovery / delinquency withholding.
- Approved settlements requirement catalog in `docs/requirements/SET-SETTLEMENTS.md` with stable IDs SET-001 through SET-012, source traceability, business rules, edge cases, testable acceptance criteria, and QA coverage.
- D-068 establishes the approved Support intake/context, six-state lifecycle, validity-based reopening, Normal/Urgent first-review SLA, role-bounded escalation, exceptional financial-remedy authority, sub-process independence, audit, and notification policy.
- Approved support-ticket requirement catalog in `docs/requirements/SUP-SUPPORT-TICKETS.md` with stable IDs SUP-001 through SUP-014, source traceability across ORD/DEL/PAY/CAN/COD/SET, business rules, edge cases, testable acceptance criteria, and QA coverage.
- Completed and approved canonical Cross-Workflow Consistency Audit in `docs/audits/CROSS-WORKFLOW-CONSISTENCY-AUDIT.md` verifying 100% mutual consistency across all 21 pairwise lifecycle relationships (`ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`), backed by verified Archify visual workflow diagram `docs/diagrams/cross-lifecycle-orchestration.workflow.html`, with zero unresolved P0 contradictions and confirmed readiness for Stage 4 (Formal Enatega Audit).
- Completed and approved canonical Stage 4 Formal Enatega Repository Architecture & Gap Audit in `docs/audits/enatega/ENATEGA-AUDIT.md`, `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`, and `docs/audits/enatega/ENATEGA-DEPENDENCY-LICENSE-AUDIT.md` with companion Archify visual architecture diagram `docs/diagrams/enatega-architecture-audit.architecture.html`: pinned upstream commit `a03c9a9cca21d97c269ca742390b0bea7070a1ca`, verified MIT licensing, classified 48 component/functional areas (REUSE: 11, MODIFY: 21, REPLACE: 9, DISCARD: 7), established strict backend decoupling rules (Enatega proprietary backend/MongoDB/GraphQL completely discarded).
- Approved authentication requirement catalog in `docs/requirements/AUTH-AUTHENTICATION.md` with stable IDs AUTH-001 through AUTH-015, mobile OTP identity, session continuity, account suspension, privacy enforcement, Enatega adaptation (`MODIFY`), testable acceptance criteria, and QA coverage.
- Approved serviceability requirement catalog in `docs/requirements/SVC-SERVICEABILITY.md` with stable IDs SVC-001 through SVC-013, Hisar geofence boundary, address CRUD, store reachability, in-flight address change governance, pre-checkout revalidation, Enatega adaptation (`REUSE`), testable acceptance criteria, and QA coverage.
- Approved catalog and store discovery requirement catalog in `docs/requirements/CAT-CATALOG-DISCOVERY.md` with stable IDs CAT-001 through CAT-015, multi-category discovery, operational open/close presentation, Admin catalog ownership, Vendor availability toggle, ±10% vendor price guard and audit log, availability-only grocery inventory, basic restaurant modifiers, Enatega adaptation, testable acceptance criteria, and QA coverage.
- Approved cart and pre-checkout requirement catalog in `docs/requirements/CART-CART.md` with stable IDs CART-001 through CART-015, strict single-store cart enforcement, cross-store conflict modal dialog, transparent price breakdown, minimum order validation, pre-checkout revalidation gate, clean handoff to ORD/PAY, Enatega adaptation, testable acceptance criteria, and QA coverage.
- Completed and approved **Stage 5A Technical Architecture Foundation**:
  - `docs/architecture/01-DOMAIN-MODEL.md`: 13 core domain boundaries, aggregate roots, command/event contracts, and 8 state machines.
  - `docs/architecture/02-BACKEND-ARCHITECTURE.md`: Modular Monolith architecture, 13 modules, TypeScript/NestJS stack, PostgreSQL 16+ with PostGIS, Prisma ORM, REST/OpenAPI + WebSockets, and BullMQ/Redis durable job queues.
  - `docs/architecture/03-CLIENT-ADAPTER-BOUNDARY.md`: Typed `@duggu/client-adapter` layer mediating all Enatega frontend interactions.
  - Accepted Architecture Decision Records (`ADR-001` through `ADR-006`) and recorded formal decisions `D-069` through `D-074`.
  - Authored, validated, delivered, and visually checked Archify Canonical System Architecture Diagram in `docs/diagrams/system-architecture.architecture.html`.
- Completed and approved **Stage 5B.1 Relational Database Schema & Prisma Data Model**:
  - `docs/architecture/04-RELATIONAL-DATABASE-SCHEMA.md`: Authoritative physical relational schema specifying 48 tables across 13 core modules + cross-cutting idempotency, data ownership matrix, concurrency models, PII security classifications, and 155-requirement traceability matrix.
  - `docs/architecture/database/schema.prisma`: Complete, authoritative Prisma ORM representation defining all 48 models, fields, relations, enums, indexes, and PostGIS spatial extensions.
  - `docs/architecture/database/postgres-constraints.sql`: Reference SQL for PostGIS GiST spatial indexes, partial unique indexes, advanced check constraints (±10% vendor price guardrail, non-negative monetary checks), automated updated_at triggers, and database-level immutability triggers for append-only ledgers.
  - Accepted Architecture Decision Records (`ADR-007` through `ADR-010`) and recorded formal decisions `D-075` through `D-078` (UUIDv7 IDs, Integer Paise Money, PostgreSQL Native ENUMs, Dual Append-Only Ledgers).
  - Authored, validated, delivered, and visually checked 3 Archify visual persistence diagrams in `docs/diagrams/` (`relational-persistence-model.architecture.html`, `orders-fulfillment-persistence.architecture.html`, `financial-ledgers-persistence.architecture.html`).

## Locked MVP Direction

The approved Hisar launch is a production-ready, one-city marketplace with:

- a small curated set of independent restaurants and basic grocery vendors;
- Android Buyer, Vendor, and Rider apps plus an Admin web platform;
- immediate, single-store ordering only;
- COD and online payment, with online payment charged at checkout;
- required vendor acceptance, including 10-minute admin alert and 20-minute unresolved auto-cancel/refund;
- availability-only grocery inventory and item-level out-of-stock cancellation/refund;
- Duggu rider delivery, automated-first assignment, manual admin fallback, one 60-second offer at a time, and at most three automatic offers;
- assignment beginning about five minutes after vendor acceptance, up to three 60-second Rider offers, Admin intervention through a T+15 no-rider auto-cancel cutoff, customer OTP delivery proof, and admin-managed delivery recovery;
- central Duggu support with order/account intake, six ticket states, Normal/Urgent first-review SLA, role-bounded escalation/remedies, and protected customer/rider personal numbers;
- 1% vendor commission, ₹10 + ₹2/km rider earnings, zero launch customer delivery fee, weekly system-calculated/manual vendor and rider settlements, and running COD liability with ₹1,000 threshold, UPI/bank/cash remittance, Admin verification, and settlement recovery ledgers;
- admin-owned initial catalogs/product images, vendor availability controls, and ±10% auditable vendor price changes;
- permanent order audit history, configuration boundaries for later white-label reuse, and no multi-tenant SaaS requirement;
- mandatory future GST/invoice compliance specification before production release;
- no `/enatega` product changes until the formal audit approves the affected area; and
- owned Modular Monolith backend in TypeScript/NestJS, PostgreSQL 16+ PostGIS database with Prisma ORM, REST OpenAPI + WebSockets, and `@duggu/client-adapter` frontend boundary (D-069 through D-078).

## Approved Product-Area Specifications

All four P0 actor product specifications are fully approved, with 100% of their capabilities, boundaries, negative constraints, and exception paths authoritatively mapped to canonical requirement catalogs in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`:

- `docs/product/buyer/01-BUYER-SPEC.md` — Approved (linked to `AUTH`, `SVC`, `CAT`, `CART`, `ORD`, `DEL`, `PAY`, `CAN`, `SUP`).
- `docs/product/vendor/01-VENDOR-SPEC.md` — Approved (linked to `CAT`, `ORD`, `DEL`, `SET`, `SUP`, `AUTH`, `CAN`, `PAY`).
- `docs/product/rider/01-RIDER-SPEC.md` — Approved (linked to `DEL`, `COD`, `SET`, `SUP`, `AUTH`, `SVC`, `ORD`).
- `docs/product/admin/01-ADMIN-SPEC.md` — Approved (linked to `ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`, `CAT`, `SVC`, `AUTH`).

All cross-platform workflows (`docs/workflows/`) are canonical and approved under their respective requirement catalogs.

## Requirement Catalog Status

- `docs/requirements/AUTH-AUTHENTICATION.md` — Approved (AUTH-001 through AUTH-015).
- `docs/requirements/SVC-SERVICEABILITY.md` — Approved (SVC-001 through SVC-013).
- `docs/requirements/CAT-CATALOG-DISCOVERY.md` — Approved (CAT-001 through CAT-015).
- `docs/requirements/CART-CART.md` — Approved (CART-001 through CART-015).
- `docs/requirements/ORD-ORDER-LIFECYCLE.md` — Approved (ORD-001 through ORD-018).
- `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` — Approved (DEL-001 through DEL-015).
- `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` — Approved (PAY-001 through PAY-019).
- `docs/requirements/CAN-CANCELLATION-REFUND.md` — Approved (CAN-001 through CAN-015).
- `docs/requirements/COD-COD-RECONCILIATION.md` — Approved (COD-001 through COD-011).
- `docs/requirements/SET-SETTLEMENTS.md` — Approved (SET-001 through SET-012).
- `docs/requirements/SUP-SUPPORT-TICKETS.md` — Approved (SUP-001 through SUP-014).

## Architecture Specifications (Stage 5A & 5B.1)

- `docs/architecture/01-DOMAIN-MODEL.md` — Approved Canonical Domain Model & Aggregate Boundaries.
- `docs/architecture/02-BACKEND-ARCHITECTURE.md` — Approved Modular Monolith, Module Map & Technology Stack.
- `docs/architecture/03-CLIENT-ADAPTER-BOUNDARY.md` — Approved Frontend Client Adapter Boundary.
- `docs/architecture/04-RELATIONAL-DATABASE-SCHEMA.md` — Approved Physical PostgreSQL Relational Schema Specification.
- `docs/architecture/database/schema.prisma` — Approved Authoritative Prisma Schema (48 models, enums, relations).
- `docs/architecture/database/postgres-constraints.sql` — Approved PostgreSQL/PostGIS Constraints, Indexes & Immutability Triggers.
- `docs/architecture/05-API-SPECIFICATION.md` — Approved Canonical API Specification & WebSocket Event Catalog.
- `docs/api/openapi.yaml` — Approved Machine-Readable OpenAPI 3.0 Contract (103 endpoints, fully validated).
- `docs/decisions/architecture/` — Approved ADR-001 through ADR-013 (D-069 through D-081).
- `docs/diagrams/system-architecture.architecture.html` — Approved Archify Canonical System Architecture Diagram.
- `docs/diagrams/relational-persistence-model.architecture.html` — Approved Archify Overall Relational Persistence Model.
- `docs/diagrams/orders-fulfillment-persistence.architecture.html` — Approved Archify Orders & Fulfillment Persistence Subsystem.
- `docs/diagrams/financial-ledgers-persistence.architecture.html` — Approved Archify Financial Ledgers Persistence Subsystem.

## Remaining Open Parameters — Not Foundation Blockers

- Detailed Hisar geofence/service boundary coordinate vertices (D-031).
- Exact GST/tax/invoice ownership and document flows (D-048).
- Payment gateway provider(s) (Razorpay, Cashfree, etc.) — evaluated during payment module specification.
- SMS/OTP gateway provider(s) (Twilio, MSG91, Gupshup, etc.) (D-042).
- Maps/routing provider(s) (Google Maps Platform, Mapbox, Ola Maps).
- Cloud hosting platform (AWS RDS/ECS, Railway, GCP Cloud SQL, etc.).
- White-label deployment/configuration packaging beyond one client/deployment.

## Next Recommended Planning Sequence

1. **Stage 6 — Implementation & Enatega Frontend Adaptation:**
   - **Phase 6.1 (Client Adapter Build):** Implement the `@duggu/client-adapter` TypeScript package implementing the contracts defined in `docs/architecture/05-API-SPECIFICATION.md` and `docs/api/openapi.yaml`.
   - **Phase 6.2 (Backend Modular Monolith Scaffolding):** Scaffold the NestJS backend repository structure with Prisma ORM client, BullMQ queues, REST controllers, and WebSocket gateway.
   - **Phase 6.3 (Enatega Frontend Refactoring):** Adapt Enatega screens (Buyer, Vendor, Rider, Admin) according to the classifications in `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`, wiring them strictly through `@duggu/client-adapter`.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new session should begin with `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, this file, `docs/DECISION-LOG.md`, and the documents relevant to its bounded task.
