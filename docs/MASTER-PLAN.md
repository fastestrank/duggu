# Duggu — Master Planning Document

## Purpose

This is the primary planning document for Duggu. It exists so any new agent session, contributor, or reviewer can quickly understand:

- what we are building
- what has been decided
- what is still open
- the planning sequence
- which documents control which parts of the project
- what must happen before implementation starts

This document is not a replacement for detailed specifications. It is the planning map that connects them.

---

## 1. Project Objective

Build a high-quality multi-vendor food, grocery, and hyperlocal delivery platform for Hisar, Haryana with four primary user experiences:

1. Buyer / Customer (Android mobile app)
2. Vendor / Store (Android mobile app)
3. Rider / Delivery Partner (Android mobile app)
4. Admin / Operations (Web dashboard)

The product combines the marketplace experience of restaurant delivery with local grocery/general-commerce ordering while avoiding unnecessary dark-store or enterprise quick-commerce complexity in V1.

The project is designed so that more advanced quick-commerce capabilities can be added later without requiring a backend rewrite.

---

## 2. Source of Truth

The GitHub repository `fastestrank/duggu` is the canonical project source of truth.

Important decisions must never exist only in chat.

Every meaningful planning session should end by updating:

- the relevant canonical specification
- `docs/DECISION-LOG.md` when a decision changes or is accepted
- `docs/PROGRESS.md`
- this file when the overall planning direction changes

If chat history conflicts with the repository, the repository wins.

---

## 3. Current Strategic Direction

### Accepted & Approved Direction

- **Frontend Foundation:** Use Enatega Multi-Vendor as the primary frontend/product reference, decoupled via `@duggu/client-adapter` (`ADR-006`, `D-074`).
- **Backend Architecture:** Build and own the Duggu Modular Monolith backend in TypeScript/NestJS (`ADR-001`, `ADR-002`, `D-069`, `D-070`). Enatega's proprietary GraphQL backend is discarded.
- **Relational Database:** PostgreSQL 16+ with PostGIS spatial extension and Prisma ORM (`ADR-003`, `ADR-004`, `D-071`, `D-072`, `schema.prisma`).
- **Identifier & Monetary Standards:** UUIDv7 primary keys with decoupled business references (`ADR-007`, `D-075`); integer paise minor units (`_paise`, `currency: "INR"`) (`ADR-008`, `D-076`).
- **Financial Ledgers:** Dual append-only ledgers for COD liabilities and weekly delivery earnings (`ADR-010`, `D-078`).
- **API Contracts:** RESTful APIs documented in OpenAPI 3.0.3 (`docs/api/openapi.yaml`) and real-time WebSocket protocol at `/ws/v1` (`ADR-005`, `ADR-011`, `ADR-012`, `ADR-013`).
- **Shared Commerce Model:** Model restaurant and grocery ordering inside one shared commerce platform rather than separate systems.
- **Strict MVP Scope:** Keep full dark-store, warehouse, picker/packer, rider-batching, and enterprise quick-commerce operations outside the initial MVP (`docs/03-NON-GOALS.md`).
- **Actor Specifications:** Fully approved in `docs/product/` (`01-BUYER-SPEC.md`, `01-VENDOR-SPEC.md`, `01-RIDER-SPEC.md`, `01-ADMIN-SPEC.md`).
- **Requirement Catalogs:** Fully approved across 11 catalogs with 155 stable P0 IDs (`docs/requirements/`), 100% verified in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`.

### Remaining Open Operational & Provider Parameters

The former nine MVP decision gates are resolved and recorded in `D-012` through `D-023`, with further operating detail through `D-081`.

The remaining parameters are deliberately deferred to implementation/deployment phases:

- detailed Hisar municipal geofence polygon vertices (`D-031`)
- GST, tax, invoice ownership, and compliance flow (`D-048`)
- primary payment gateway selection (Razorpay primary with Cashfree fallback)
- SMS/OTP gateway selection (MSG91 / Twilio standard interface)
- maps/routing provider (Google Maps Platform / Mapbox)
- production hosting infrastructure (Docker containerized on AWS ECS / DigitalOcean)
- white-label deployment packaging beyond single-client MVP (`D-029`, `D-046`)

---

## 4. Enatega Policy

The `/enatega` directory is a vendored third-party reference snapshot pinned to upstream commit `a03c9a9cca21d97c269ca742390b0bea7070a1ca`.

The formal Enatega audit is **COMPLETE** (`docs/audits/enatega/ENATEGA-AUDIT.md`, `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`, `docs/audits/enatega/ENATEGA-DEPENDENCY-LICENSE-AUDIT.md`).

All 48 component areas are classified under:
- `REUSE` (11 areas)
- `MODIFY` (21 areas)
- `REPLACE` (9 areas)
- `DISCARD` (7 areas, including Apollo GraphQL backend and MongoDB)

Frontend screens must never make unadapted direct API calls; all communication routes strictly through `@duggu/client-adapter`.

---

## 5. Product Model

Duggu uses one shared commerce model:

```text
Vendor
→ Store
  → Store Type (Restaurant, Grocery, Bakery, General)
    → Catalog
      → Product / Menu Item
        → Variants / Add-ons / Availability
          → Cart (Single-store enforced)
            → Order
              → Payment (Prepaid / COD)
                → Delivery (Duggu Rider fleet, 60s offers)
                  → Settlement (Weekly automated batch, manual payout)
```

Restaurant capabilities include preparation time, add-ons, customization, and availability.

MVP grocery capabilities are limited to SKU/product representation, pack size, MRP/selling price, and vendor-managed availability (`is_available` boolean). Exact stock quantities and grocery substitution rules/workflows are Future / Scale capabilities (`03-NON-GOALS.md` §11, `D-058`).

---

## 6. V1 Non-Goals Summary

Approved MVP non-goals include:

- dark-store warehouse management
- picker/packer workforce management
- advanced route optimization / rider batching
- AI recommendations
- enterprise ERP integrations
- sophisticated loyalty engine / coupons (unless explicitly approved)
- advanced subscription memberships
- multi-store checkout
- exact grocery stock quantity decrement tracking
- grocery substitution rules/workflows

The formal approved list is in `docs/03-NON-GOALS.md`.

---

## 7. Authoritative Documentation Map

### Foundation
- `AGENTS.md` — Contributor & agent entry point
- `README.md` — Repository overview
- `docs/00-START-HERE.md` — Project mental model
- `docs/MASTER-PLAN.md` — This master planning map
- `docs/PROGRESS.md` — Current project tracking
- `docs/DECISION-LOG.md` — Accepted decisions (`D-001` through `D-081`)

### Product Foundation
- `docs/01-PRODUCT-VISION.md` — Vision & operating model (Approved)
- `docs/02-SCOPE.md` — MVP scope boundary (Approved)
- `docs/03-NON-GOALS.md` — Explicit non-goals (Approved)
- `docs/04-ROADMAP.md` — Unified dependency roadmap (Approved)

### Product Area Specifications
- `docs/product/buyer/01-BUYER-SPEC.md` — Buyer customer journey (Approved)
- `docs/product/vendor/01-VENDOR-SPEC.md` — Vendor merchant operations (Approved)
- `docs/product/rider/01-RIDER-SPEC.md` — Rider delivery operations (Approved)
- `docs/product/admin/01-ADMIN-SPEC.md` — Admin platform control (Approved)

### Canonical Requirement Catalogs (155 P0 IDs)
- `docs/requirements/AUTH-AUTHENTICATION.md` (AUTH-001..015)
- `docs/requirements/SVC-SERVICEABILITY.md` (SVC-001..013)
- `docs/requirements/CAT-CATALOG-DISCOVERY.md` (CAT-001..015)
- `docs/requirements/CART-CART.md` (CART-001..015)
- `docs/requirements/ORD-ORDER-LIFECYCLE.md` (ORD-001..018)
- `docs/requirements/DEL-DELIVERY-LIFECYCLE.md` (DEL-001..015)
- `docs/requirements/PAY-PAYMENT-LIFECYCLE.md` (PAY-001..019)
- `docs/requirements/CAN-CANCELLATION-REFUND.md` (CAN-001..015)
- `docs/requirements/COD-COD-RECONCILIATION.md` (COD-001..011)
- `docs/requirements/SET-SETTLEMENTS.md` (SET-001..012)
- `docs/requirements/SUP-SUPPORT-TICKETS.md` (SUP-001..014)

### Technical Architecture Specifications
- `docs/architecture/01-DOMAIN-MODEL.md` — 13 Domain modules, aggregates, 8 state machines (Approved)
- `docs/architecture/02-BACKEND-ARCHITECTURE.md` — Modular Monolith, NestJS, BullMQ, PostGIS (Approved)
- `docs/architecture/03-CLIENT-ADAPTER-BOUNDARY.md` — `@duggu/client-adapter` layer (Approved)
- `docs/architecture/04-RELATIONAL-DATABASE-SCHEMA.md` — Physical PostgreSQL 48-table schema (Approved)
- `docs/architecture/database/schema.prisma` — Authoritative Prisma ORM models (Approved)
- `docs/architecture/database/postgres-constraints.sql` — Spatial indexes, checks & triggers (Approved)
- `docs/architecture/05-API-SPECIFICATION.md` — 103 REST endpoints & WebSocket event catalog (Approved)
- `docs/api/openapi.yaml` — Machine-readable OpenAPI 3.0.3 contract (Approved)
- `docs/decisions/architecture/` — Approved ADR-001 through ADR-013 (`D-069` through `D-081`)

---

## 8. Unified Project Phases

| Phase | Description | Status |
|---|---|:---:|
| **Phase 1: Product Foundation** | Vision, Scope, Non-Goals, Decision Log | Complete |
| **Phase 2: Actor Specifications** | Buyer, Vendor, Rider, Admin Specifications | Complete |
| **Phase 3: Workflows & Requirements** | 11 Requirement Catalogs, 155 P0 Requirements | Complete |
| **Phase 4: Enatega Audit** | Upstream Pinned Snapshot, Reuse Matrix, Decoupling | Complete |
| **Phase 5: Technical Architecture** | Domain Model, Relational DB, REST/OpenAPI & WebSockets, Reconciliation | Complete |
| ↳ *Stage 5A* | Modular Monolith & Domain Model | Complete |
| ↳ *Stage 5B.1* | Physical Relational Schema & Prisma | Complete |
| ↳ *Stage 5B.2* | REST/OpenAPI & WebSocket Contracts | Complete |
| ↳ *Stage 5B.3* | Architecture Reconciliation & Implementation Gate | Complete |
| **Phase 6: Implementation & Adaptation** | Client Adapter Library, NestJS Monolith, App Refactoring | **NEXT** |
| **Phase 7: Quality Assurance & Integration** | Automated Integration Tests, E2E Order Journey Testing | Upcoming |
| **Phase 8: Deployment & Launch Readiness** | Production Infrastructure, Merchant Onboarding, Live Pilot | Upcoming |

---

## 9. Engineering Philosophy & Architecture Standards

Formally accepted technical architecture decisions:

- **Modular Monolith architecture** (`ADR-001`, `D-069`): 13 encapsulated domain modules communicating via typed interfaces and domain events.
- **Backend Runtime & Framework** (`ADR-002`, `D-070`): TypeScript 5.x on Node.js (LTS) with NestJS.
- **Primary Database** (`ADR-003`, `D-071`): PostgreSQL 16+ with PostGIS geospatial extension and JSONB storage.
- **ORM & Data Layer** (`ADR-004`, `D-072`): Prisma ORM with typed raw SQL for spatial queries.
- **API Protocol & Contracts** (`ADR-005`, `D-073`): RESTful APIs with OpenAPI 3.0.3 (`docs/api/openapi.yaml`) and WebSockets (`/ws/v1`).
- **Frontend Client Adapter** (`ADR-006`, `D-074`): `@duggu/client-adapter` layer mediating all Enatega frontend views.
- **Identifier Strategy** (`ADR-007`, `D-075`): Internal UUIDv7 PKs, external business references (`ORD-...`, `REF-...`, `SUP-...`).
- **Monetary Units** (`ADR-008`, `D-076`): 64-bit integer minor units (paise in INR, `_paise` suffix).
- **State Machine Persistence** (`ADR-009`, `D-077`): Native PostgreSQL ENUM types mapped to Prisma enums.
- **Financial Ledger Integrity** (`ADR-010`, `D-078`): Dual append-only ledgers and database immutability triggers.
- **API Error Envelopes** (`ADR-011`, `D-079`): Standard JSON error envelope and domain error namespaces.
- **Real-Time WebSockets** (`ADR-012`, `D-080`): Socket.IO handshake auth, room partitioning, 25s ping heartbeats.
- **Distributed Idempotency** (`ADR-013`, `D-081`): `Idempotency-Key` headers on client mutations, provider event uniqueness on webhooks, PostgreSQL row-level locks.

---

## 10. Implementation Gate & Non-Negotiable Rules

Before any coding begins in Phase 6:

1. **Decoupling Enforcement:** No frontend component may make direct GraphQL or MongoDB calls. All interactions must route through `@duggu/client-adapter`.
2. **Contract Immutability:** REST endpoints, DTO properties, and WebSocket event names must match `docs/architecture/05-API-SPECIFICATION.md` and `docs/api/openapi.yaml`.
3. **Financial Safety:** Never introduce binary floating-point calculations for monetary amounts; always use integer paise arithmetic.
4. **CI Enforcement:** Automated GitHub Actions workflows must validate OpenAPI contracts, Prisma schemas, and TypeScript builds on all commits.

---

## 11. Current Immediate Task

The technical architecture and contract specifications are complete and reconciled through **Stage 5B.3**.

The exact next canonical task is:
1. **Phase 6.1 (Client Adapter Build):** Implement the `@duggu/client-adapter` TypeScript library implementing all DTOs, REST clients, WebSocket listener rooms, and error handling.
2. **Phase 6.2 (Backend Modular Monolith Scaffolding):** Scaffold the NestJS backend repository structure with Prisma ORM client, BullMQ queues, REST controllers, and WebSocket gateway.
3. **Phase 6.3 (Enatega Frontend Refactoring):** Adapt Enatega screens (Buyer, Vendor, Rider, Admin) according to the classifications in `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`, wiring them strictly through `@duggu/client-adapter`.
