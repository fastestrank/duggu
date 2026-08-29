# Duggu — Master Planning Document

## Purpose

This is the primary planning document for Duggu. It exists so any new ChatGPT session, Codex session, developer, or reviewer can quickly understand:

- what we are building
- what has been decided
- what is still open
- the planning sequence
- which documents control which parts of the project
- what must happen before implementation starts

This document is not a replacement for detailed specifications. It is the planning map that connects them.

---

## 1. Project Objective

Build a high-quality multi-vendor food, grocery, and hyperlocal delivery platform with four primary user experiences:

1. Buyer / Customer
2. Vendor / Store
3. Rider / Delivery Partner
4. Admin / Operations

The product should combine the marketplace experience of restaurant delivery with local grocery/general-commerce ordering while avoiding unnecessary dark-store or enterprise quick-commerce complexity in V1.

The project must be designed so that more advanced quick-commerce capabilities can be added later without requiring a complete rewrite.

---

## 2. Source of Truth

The GitHub repository `fastestrank/duggu` is the canonical project source of truth.

Important decisions must not exist only in chat.

Every meaningful planning session should end by updating:

- the relevant canonical specification
- `docs/DECISION-LOG.md` when a decision changes or is accepted
- `docs/PROGRESS.md`
- this file when the overall planning direction changes

If chat history conflicts with the repository, the repository wins.

---

## 3. Current Strategic Direction

### Accepted direction

- Use Enatega Multi-Vendor as the primary frontend/product reference and potential reusable UI foundation.
- Do not depend on Enatega's proprietary backend/API as Duggu's core backend.
- Build and own the Duggu backend and database contracts.
- Model restaurant and grocery ordering inside one shared commerce platform rather than separate systems.
- Keep full dark-store, warehouse, picker/packer, rider-batching, and enterprise quick-commerce operations outside the initial MVP unless explicitly approved later.
- Use a planning-first workflow before coding.
- Keep scope modular so the future client proposal and interactive configurator can be derived from the same specifications.
- Product vision and V1 operating principles are defined in `docs/01-PRODUCT-VISION.md`.
- Approved MVP / Growth / Future scope classification is defined in `docs/02-SCOPE.md`.
- Explicit approved MVP exclusions are defined in `docs/03-NON-GOALS.md`.
- The dependency-led planning roadmap is defined in `docs/04-ROADMAP.md`.
- Draft product-area and cross-platform workflow specifications now operationalize the accepted foundation decisions without creating new policy; the support-ticket workflow is approved under D-068.

### Still open

The former nine MVP decision gates are resolved and recorded in D-012 through D-023, with further operating detail through D-068. They must not be reopened by a later specification without a recorded decision.

The remaining product parameters are deliberately deferred to their owning focused specifications:

- detailed Hisar service boundary/geofence
- GST, tax, invoice ownership, and compliance flow (D-048)
- exact basic modifier/variant representation after the Enatega audit (D-038)
- white-label deployment/configuration packaging beyond the single-client MVP (D-029, D-046)

Technical decisions remain open until later architecture stages, including:

- final backend technology stack
- final database/ORM choice
- final API style
- payment provider(s)
- maps/geolocation provider(s)
- authentication implementation
- hosting/cloud provider
- exact Enatega reuse/replace decisions

---

## 4. Enatega Policy

The `/enatega` area is a third-party reference area.

Until the Enatega audit is completed, agents and developers must not make product implementation changes inside `/enatega`.

Each major Enatega area must eventually be classified as one of:

- REUSE — suitable with minimal modification
- MODIFY — suitable but requires meaningful adaptation
- REPLACE — concept useful, implementation unsuitable
- DISCARD — not needed for Duggu

Enatega must never define Duggu's backend contract by default.

Any vendored Enatega snapshot should be pinned to an explicit upstream commit and must not automatically overwrite Duggu changes.

---

## 5. Product Model

Duggu should use one shared commerce model.

Conceptually:

Vendor
→ Store
→ Store Type
→ Catalog
→ Product / Menu Item
→ Variants / Add-ons / Inventory capabilities
→ Cart
→ Order
→ Payment
→ Delivery
→ Settlement

Store types may include:

- Restaurant
- Grocery
- Bakery
- General Store
- future supported categories

Restaurant-specific capabilities may include preparation time, add-ons, customization, and availability.

MVP grocery capabilities are limited to SKU/product representation where needed, pack size, MRP/selling price, and vendor-managed availability.

Exact stock quantities and grocery substitution rules/workflows are Future / Scale capabilities, not MVP capabilities. In MVP, a post-order unavailable item is cancelled and the applicable prepaid amount is refunded while eligible remaining items continue.

The shared model must support different capabilities without building separate food and grocery backends.

---

## 6. V1 Philosophy

V1 should be commercially useful and operationally complete, not artificially feature-heavy.

V1 should prioritize:

- reliable ordering
- clear vendor operations
- clear rider operations
- admin control
- payments
- order status
- notifications
- basic delivery management
- basic catalog/menu management
- enough grocery support for local vendor inventory/availability

V1 should avoid building complex systems before they are needed.

Approved MVP non-goals include:

- dark-store warehouse management
- picker/packer workforce management
- advanced route optimization
- rider batching
- AI recommendations
- enterprise ERP integrations
- sophisticated loyalty engine
- advanced subscription memberships
- multi-store checkout
- exact grocery stock quantity tracking
- grocery substitution rules/workflows

The formal approved list is in `docs/03-NON-GOALS.md`.

---

## 7. Planned Documentation Tree

### Foundation

- `AGENTS.md`
- `README.md`
- `docs/00-START-HERE.md`
- `docs/MASTER-PLAN.md`
- `docs/PROGRESS.md`
- `docs/DECISION-LOG.md`

### Product Foundation

- `docs/01-PRODUCT-VISION.md` — completed
- `docs/02-SCOPE.md` — approved MVP boundary
- `docs/03-NON-GOALS.md` — approved
- `docs/04-ROADMAP.md` — approved

### Product Areas

- `docs/product/buyer/01-BUYER-SPEC.md` — draft
- `docs/product/vendor/01-VENDOR-SPEC.md` — draft
- `docs/product/rider/01-RIDER-SPEC.md` — draft
- `docs/product/admin/01-ADMIN-SPEC.md` — draft

### Cross-Platform Workflows

- `docs/workflows/order-lifecycle.md`
- `docs/workflows/delivery-lifecycle.md`
- `docs/workflows/payment-lifecycle.md`
- `docs/workflows/cancellation-refund.md`
- `docs/workflows/cod-reconciliation.md`
- `docs/workflows/settlements.md`
- `docs/workflows/support-tickets.md`

### Shared Modules

- authentication
- users
- vendors
- stores
- catalog
- inventory
- search
- cart
- checkout
- orders
- payments
- delivery
- riders
- promotions
- notifications
- ratings/reviews
- settlements
- reporting

### Architecture

Planned under `docs/architecture/`:

- system overview
- frontend
- backend
- database
- API contracts
- real-time
- auth/RBAC
- integrations
- infrastructure
- security
- observability
- backup/recovery

### Requirements

Requirement catalogs will use stable IDs such as:

- AUTH-xxx
- CAT-xxx
- CART-xxx
- ORD-xxx
- PAY-xxx
- CAN-xxx
- DEL-xxx
- RID-xxx
- VEN-xxx
- ADM-xxx

Requirement IDs connect specifications, architecture, testable acceptance criteria, and QA cases.

`docs/requirements/AUTH-AUTHENTICATION.md` (AUTH-001 through AUTH-015), `docs/requirements/SVC-SERVICEABILITY.md` (SVC-001 through SVC-013), `docs/requirements/CAT-CATALOG-DISCOVERY.md` (CAT-001 through CAT-015), `docs/requirements/CART-CART.md` (CART-001 through CART-015), `docs/requirements/ORD-ORDER-LIFECYCLE.md` (ORD-001 through ORD-018), `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` (DEL-001 through DEL-015), `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` (PAY-001 through PAY-019), `docs/requirements/CAN-CANCELLATION-REFUND.md` (CAN-001 through CAN-015), `docs/requirements/COD-COD-RECONCILIATION.md` (COD-001 through COD-011), `docs/requirements/SET-SETTLEMENTS.md` (SET-001 through SET-012), and `docs/requirements/SUP-SUPPORT-TICKETS.md` (SUP-001 through SUP-014) are approved.

The canonical P0 Actor Requirements Closure Audit (`docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`) confirmed that these 11 approved requirement catalogs provide 100% full, testable coverage for all Buyer, Vendor, Rider, and Admin behaviors, boundaries, negative constraints, and exception paths. Dedicated `VEN`, `RID`, and `ADM` catalogs are not required, preventing redundant requirement duplication.

---

## 8. Planning Sequence

Work should proceed in this order unless a recorded decision changes it.

### Stage 1 — Product Foundation

1. Product vision — completed
2. User/actor model — high-level foundation completed in product vision
3. Operating model — high-level foundation completed in product vision
4. MVP definition — completed and approved
5. Explicit non-goals — completed and approved
6. Product roadmap — completed and approved

### Stage 2 — Platform Scope

7. Buyer scope — approved in `docs/product/buyer/01-BUYER-SPEC.md`
8. Vendor scope — approved in `docs/product/vendor/01-VENDOR-SPEC.md`
9. Rider scope — approved in `docs/product/rider/01-RIDER-SPEC.md`
10. Admin scope — approved in `docs/product/admin/01-ADMIN-SPEC.md`
11. Shared module inventory — completed and audited in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`

All four actor product-area specifications are fully approved and mapped to canonical requirement catalogs.

### Stage 3 — Core Workflows

12. Order lifecycle — approved in `docs/requirements/ORD-ORDER-LIFECYCLE.md`
13. Vendor fulfillment lifecycle — approved in `docs/requirements/ORD-ORDER-LIFECYCLE.md` & `docs/requirements/DEL-DELIVERY-LIFECYCLE.md`
14. Rider delivery lifecycle — approved in `docs/requirements/DEL-DELIVERY-LIFECYCLE.md`
15. Payment lifecycle — approved in `docs/requirements/PAY-PAYMENT-LIFECYCLE.md`
16. Cancellation & refund — approved in `docs/requirements/CAN-CANCELLATION-REFUND.md`
17. COD reconciliation — approved in `docs/requirements/COD-COD-RECONCILIATION.md`
18. Vendor/rider settlements — approved in `docs/requirements/SET-SETTLEMENTS.md`
19. Support tickets & escalation — approved in `docs/requirements/SUP-SUPPORT-TICKETS.md`

All core cross-platform workflows are canonical and approved under their respective requirement catalogs.

### Stage 4 — Enatega Audit

20. Repository architecture audit
21. Buyer app gap analysis
22. Vendor app gap analysis
23. Rider app gap analysis
24. Admin gap analysis
25. Reuse/modify/replace/discard classification
26. License and dependency audit

### Stage 5 — Technical Architecture

27. Domain model — approved in `docs/architecture/01-DOMAIN-MODEL.md` (13 core domains, aggregates, 8 state machines)
28. Backend architecture — approved in `docs/architecture/02-BACKEND-ARCHITECTURE.md` (Modular Monolith, 13 modules, TypeScript/NestJS, BullMQ/Redis jobs)
29. Database design — PostgreSQL 16+ with PostGIS approved in `ADR-003` (D-071) & Prisma ORM in `ADR-004` (D-072); full relational schema design in Stage 5B
30. API contract strategy — RESTful HTTP with OpenAPI 3.0 / Swagger and WebSockets approved in `ADR-005` (D-073); client adapter boundary approved in `docs/architecture/03-CLIENT-ADAPTER-BOUNDARY.md` (ADR-006, D-074)
31. real-time architecture — WebSocket gateways specified for order alerts, 60s rider offers, and milestone tracking
32. authentication/RBAC — Mobile OTP + NestJS guards specified in `01-DOMAIN-MODEL.md` & `02-BACKEND-ARCHITECTURE.md`
33. maps/location — PostGIS geofence evaluation and route-distance basis specified
34. payments — payment attempts, reconciliation recovery, dual payment rails, and refund architecture specified; provider evaluated in payment module
35. notifications — durable BullMQ notification queues specified
36. storage/jobs/cache — Redis 7+ and BullMQ durable delayed queues specified for 60s/T+15 SLAs
37. security/observability — immutable audit event store and role-bounded access control specified
38. deployment/backup — single modular monolith deployable artifact with PITR database backups

### Stage 6 — Requirements and Acceptance

39. Stable requirement IDs — Buyer journey approved (`AUTH-001` through `AUTH-015`, `SVC-001` through `SVC-013`, `CAT-001` through `CAT-015`, `CART-001` through `CART-015`); order lifecycle approved (`ORD-001` through `ORD-018`); delivery lifecycle approved (`DEL-001` through `DEL-015`); payment lifecycle approved (`PAY-001` through `PAY-019`); cancellation/refund approved (`CAN-001` through `CAN-015`); COD reconciliation approved (`COD-001` through `COD-011`); settlements approved (`SET-001` through `SET-012`); support tickets approved (`SUP-001` through `SUP-014`)
40. business rules — AUTH, SVC, CAT, CART, ORD, DEL, PAY, CAN, COD, SET, and SUP catalogs approved
41. edge cases — AUTH, SVC, CAT, CART, ORD, DEL, PAY, CAN, COD, SET, and SUP edge coverage approved
42. acceptance criteria — AUTH, SVC, CAT, CART, ORD, DEL, PAY, CAN, COD, SET, and SUP testable criteria approved
43. QA strategy — catalog-level QA coverage approved for AUTH, SVC, CAT, CART, ORD, DEL, PAY, CAN, COD, SET, and SUP; broader cross-platform QA strategy not yet started

### Stage 7 — Estimation and Commercial Packaging

44. engineering effort
45. dependencies
46. implementation phases
47. MVP / Growth / Scale packages
48. pricing model
49. interactive feature configurator
50. client scope document
51. presentation
52. final SOW/contract scope

### Stage 8 — Implementation

Implementation begins only after the relevant specifications and acceptance criteria are approved.

---

## 9. Planning Standards

For important features, capture at least:

- actor
- trigger
- preconditions
- main flow
- business rules
- success state
- failure/edge states
- permissions
- admin impact
- payment impact where applicable
- notification impact
- audit/logging requirement
- dependency
- acceptance criteria

Avoid premature implementation details until the product rule is clear.

---

## 10. Engineering Philosophy

Formally accepted technical architecture decisions:

- **Modular Monolith architecture** (`ADR-001`, `D-069`): 13 encapsulated domain modules communicating via typed interfaces and domain events.
- **Backend Runtime & Framework** (`ADR-002`, `D-070`): TypeScript 5.x on Node.js (LTS) with NestJS.
- **Primary Database** (`ADR-003`, `D-071`): PostgreSQL 16+ with PostGIS geospatial extension and JSONB semi-structured storage.
- **ORM & Data Layer** (`ADR-004`, `D-072`): Prisma ORM with typed raw SQL for PostGIS queries.
- **API Protocol & Contracts** (`ADR-005`, `D-073`): RESTful APIs with OpenAPI 3.0 / Swagger and WebSockets.
- **Frontend Client Adapter** (`ADR-006`, `D-074`): `@duggu/client-adapter` layer mediating all Enatega frontend views.

---

## 11. Client Deliverables — Later, Not Now

The current task is internal project planning.

Client-facing materials should be derived later from the approved master specifications.

Expected future outputs:

- client proposal
- scope of work
- feature configurator website
- project timeline
- pricing packages
- presentation
- SOW / acceptance criteria

Do not distort the technical/product plan merely to make the client presentation simpler.

---

## 12. Current Immediate Task

**Stage 5A (Domain Model & Core Technical Architecture Foundation)** is complete and approved in `docs/architecture/01-DOMAIN-MODEL.md`, `docs/architecture/02-BACKEND-ARCHITECTURE.md`, `docs/architecture/03-CLIENT-ADAPTER-BOUNDARY.md`, and `docs/decisions/architecture/ADR-001..006`.

**Stage 5B.1 (Physical PostgreSQL Relational Schema & Prisma Data Model)** is complete and approved in `docs/architecture/04-RELATIONAL-DATABASE-SCHEMA.md`, `docs/architecture/database/schema.prisma`, `docs/architecture/database/postgres-constraints.sql`, `docs/decisions/architecture/ADR-007..010` (D-075 through D-078), and 3 Archify visual persistence diagrams in `docs/diagrams/`.

**Stage 5B.2 (REST/OpenAPI & WebSocket Contract Architecture)** is complete and approved in `docs/architecture/05-API-SPECIFICATION.md`, machine-readable `docs/api/openapi.yaml` (103 endpoints, fully validated with `@redocly/cli`), and `docs/decisions/architecture/ADR-011..013` (D-079 through D-081).

The exact next canonical task is:
1. **Stage 6 — Implementation & Enatega Frontend Adaptation:**
   - **Phase 6.1 (Client Adapter Build):** Implement the `@duggu/client-adapter` TypeScript library implementing all DTOs, REST clients, WebSocket listener rooms, and error handling.
   - **Phase 6.2 (Backend Modular Monolith Scaffolding):** Scaffold the NestJS backend repository structure with Prisma ORM client, BullMQ queues, REST controllers, and WebSocket gateway.
   - **Phase 6.3 (Enatega Frontend Refactoring):** Adapt Enatega screens (Buyer, Vendor, Rider, Admin) according to the classifications in `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`, wiring them strictly through `@duggu/client-adapter`.

Do not make unadapted changes inside `/enatega` without wiring them through `@duggu/client-adapter`.

---

## 13. New Session Handover

A new ChatGPT or Codex session should be able to continue with this instruction:

> Read `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, `docs/DECISION-LOG.md`, `docs/01-PRODUCT-VISION.md`, and `docs/02-SCOPE.md` in `fastestrank/duggu`. Treat them as authoritative. Then work only on the requested planning area and update the relevant canonical docs before ending the session.

This process is mandatory for continuity.
