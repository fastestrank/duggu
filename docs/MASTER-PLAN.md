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
- Draft MVP / Growth / Future scope classification is defined in `docs/02-SCOPE.md`.

### Still open

The scope document now isolates the highest-priority open product choices as formal decision gates:

- single-store vs multi-store cart/checkout
- grocery inventory depth
- rider assignment strategy
- scheduled delivery requirement
- vendor self-delivery requirement
- cash-on-delivery requirement
- cancellation/refund policy structure
- vendor commission/settlement baseline
- rider earning/settlement baseline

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

Grocery-specific capabilities may include SKU, pack size, quantity, MRP, selling price, stock, and substitution rules.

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

Likely non-goals for V1 include:

- dark-store warehouse management
- picker/packer workforce management
- advanced route optimization
- rider batching
- AI recommendations
- enterprise ERP integrations
- sophisticated loyalty engine
- advanced subscription memberships
- complex multi-vendor checkout unless explicitly selected

The formal non-goals document will be finalized after the MVP scope decision gates are approved.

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
- `docs/02-SCOPE.md` — draft baseline created; decision gates pending acceptance
- `docs/03-NON-GOALS.md` — next after scope approval
- `docs/04-ROADMAP.md`

### Product Areas

- `docs/product/buyer/`
- `docs/product/vendor/`
- `docs/product/rider/`
- `docs/product/admin/`

### Cross-Platform Workflows

- `docs/workflows/order-lifecycle.md`
- `docs/workflows/delivery-lifecycle.md`
- `docs/workflows/payment-lifecycle.md`
- `docs/workflows/cancellation-refund.md`
- `docs/workflows/settlements.md`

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
- DEL-xxx
- RID-xxx
- VEN-xxx
- ADM-xxx

Requirement IDs should later connect specification, GitHub issues, commits, QA cases, and acceptance criteria.

---

## 8. Planning Sequence

Work should proceed in this order unless a recorded decision changes it.

### Stage 1 — Product Foundation

1. Product vision — completed
2. User/actor model — high-level foundation completed in product vision
3. Operating model — high-level foundation completed in product vision
4. MVP definition — draft completed; nine decision gates pending formal acceptance
5. Explicit non-goals — next after scope approval
6. Product roadmap

### Stage 2 — Platform Scope

7. Buyer scope
8. Vendor scope
9. Rider scope
10. Admin scope
11. Shared module inventory

`docs/02-SCOPE.md` already establishes foundation-level boundaries across all four actors and shared modules. Stage 2 will deepen those into authoritative product-area specifications rather than repeat the same lists.

### Stage 3 — Core Workflows

12. Order lifecycle
13. Vendor fulfillment lifecycle
14. Rider delivery lifecycle
15. Payment lifecycle
16. Cancellation/refund lifecycle
17. Commission/settlement lifecycle

### Stage 4 — Enatega Audit

18. Repository architecture audit
19. Buyer app gap analysis
20. Vendor app gap analysis
21. Rider app gap analysis
22. Admin gap analysis
23. Reuse/modify/replace/discard classification
24. License and dependency audit

### Stage 5 — Technical Architecture

25. Domain model
26. Backend architecture
27. Database design
28. API contract strategy
29. real-time architecture
30. authentication/RBAC
31. maps/location
32. payments
33. notifications
34. storage/jobs/cache
35. security/observability
36. deployment/backup

### Stage 6 — Requirements and Acceptance

37. Stable requirement IDs
38. business rules
39. edge cases
40. acceptance criteria
41. QA strategy

### Stage 7 — Estimation and Commercial Packaging

42. engineering effort
43. dependencies
44. implementation phases
45. MVP / Growth / Scale packages
46. pricing model
47. interactive feature configurator
48. client scope document
49. presentation
50. final SOW/contract scope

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

Current preferred direction, subject to formal architecture review:

- modular architecture
- strong domain boundaries
- one owned backend
- relational-first data modeling where appropriate
- real-time capability where operationally required
- avoid premature microservices
- avoid architecture driven by third-party frontend assumptions
- design for maintainability by human developers and AI coding agents

A modular monolith is currently preferred over microservices for the initial backend, but this is not yet a frozen technical decision.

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

The current immediate task is to resolve and formally accept or change the nine MVP decision gates defined in `docs/02-SCOPE.md`:

1. single-store cart/checkout
2. basic store-level grocery stock/availability
3. simple rider assignment with manual/admin fallback
4. scheduled delivery excluded from core MVP
5. vendor self-delivery as Optional / Growth
6. COD only if justified by launch-market requirements
7. stage-based cancellation/refund model
8. basic configurable percentage vendor commission plus settlement ledger
9. basic per-delivery rider earning plus settlement ledger

Once resolved:

- record accepted decisions in `docs/DECISION-LOG.md`
- mark `docs/02-SCOPE.md` Approved
- create `docs/03-NON-GOALS.md`
- create `docs/04-ROADMAP.md`

Do not begin screen-level implementation or technical architecture merely because a capability appears in the scope document.

---

## 13. New Session Handover

A new ChatGPT or Codex session should be able to continue with this instruction:

> Read `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, `docs/DECISION-LOG.md`, `docs/01-PRODUCT-VISION.md`, and `docs/02-SCOPE.md` in `fastestrank/duggu`. Treat them as authoritative. Then work only on the requested planning area and update the relevant canonical docs before ending the session.

This process is mandatory for continuity.
