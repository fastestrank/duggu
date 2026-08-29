# Duggu — Product and Planning Roadmap

## Status

**Planning status:** Reconciled and approved project roadmap (Stage 5B.3 Architecture Reconciliation).

This is a dependency-led roadmap. Requirements, domain models, database schemas, and API contracts are fully approved. The project is prepared for Phase 6 (Core Implementation & Frontend Adaptation).

---

## 1. Roadmap Goal

Take Duggu from an approved Hisar MVP boundary through verified technical architecture, client-adapter decoupling, and modular backend implementation to a production-ready, one-city launch without inheriting legacy Enatega backend dependencies or bypassing quality gates.

---

## 2. Current Position

| Phase / Sub-stage | Focus Area | Status | Key Artifacts |
|---|---|:---:|---|
| **Phase 1: Product Foundation** | Vision, Scope, Non-Goals, Decision Log | **COMPLETE** | `01-PRODUCT-VISION.md`, `02-SCOPE.md`, `03-NON-GOALS.md`, `DECISION-LOG.md` (D-001..D-057) |
| **Phase 2: Actor Specifications** | Buyer, Vendor, Rider, Admin Specs | **COMPLETE** | `01-BUYER-SPEC.md`, `01-VENDOR-SPEC.md`, `01-RIDER-SPEC.md`, `01-ADMIN-SPEC.md` |
| **Phase 3: Workflows & Requirements** | 11 Requirement Catalogs, 155 P0 IDs | **COMPLETE** | `docs/requirements/` (11 catalogs), `P0-ACTOR-REQUIREMENT-COVERAGE.md`, `CROSS-WORKFLOW-CONSISTENCY-AUDIT.md` |
| **Phase 4: Enatega Audit** | Upstream Pinned Snapshot, Reuse Matrix | **COMPLETE** | `ENATEGA-AUDIT.md`, `ENATEGA-REUSE-MATRIX.md`, `ENATEGA-DEPENDENCY-LICENSE-AUDIT.md` |
| **Phase 5: Technical Architecture** | Domain Model, Relational DB, API Contracts | **COMPLETE** | `01-DOMAIN-MODEL.md` through `05-API-SPECIFICATION.md`, `schema.prisma`, `openapi.yaml`, `ADR-001..013` |
| ↳ *Stage 5A* | Modular Monolith & Domain Model | Complete | `01-DOMAIN-MODEL.md`, `02-BACKEND-ARCHITECTURE.md`, `03-CLIENT-ADAPTER-BOUNDARY.md`, `ADR-001..006` |
| ↳ *Stage 5B.1* | Relational Schema & Prisma Models | Complete | `04-RELATIONAL-DATABASE-SCHEMA.md`, `schema.prisma`, `postgres-constraints.sql`, `ADR-007..010` |
| ↳ *Stage 5B.2* | REST/OpenAPI & WebSocket Contracts | Complete | `05-API-SPECIFICATION.md`, `docs/api/openapi.yaml`, `ADR-011..013` |
| ↳ *Stage 5B.3* | Architecture Reconciliation & Gate | **CURRENT** | Roadmap reconciliation, Webhook idempotency fix, WebSocket room standardization, CI workflow |
| **Phase 6: Implementation & Adaptation** | Client Adapter, NestJS Backend, Apps | **NEXT** | `@duggu/client-adapter`, NestJS Modular Monolith, Enatega Refactored Apps |
| **Phase 7: QA & End-to-End Testing** | Integration Tests, E2E Order-to-Settlement | Upcoming | Playwright / Detox E2E tests, load testing, chaos testing |
| **Phase 8: Launch Readiness (Hisar)** | Deployment, Pilot Onboarding, Operations | Upcoming | AWS/DigitalOcean staging & prod, Hisar merchant onboarding, live pilot |

---

## 3. Detailed Phase Breakdown

### Phase 1: Product Foundation (Complete)
- Established MVP boundary for Hisar, Haryana (`02-SCOPE.md`).
- Defined explicit non-goals (`03-NON-GOALS.md` — no dark stores, no warehouses, no grocery substitution).
- Recorded initial architecture and product decisions in `DECISION-LOG.md`.

### Phase 2: Actor Specifications & Phase 3: Workflows & Requirements (Complete)
- Authored four actor specifications (`docs/product/`): Buyer, Vendor, Rider, Admin.
- Authored 11 canonical lifecycle requirement catalogs (`docs/requirements/`): `AUTH`, `SVC`, `CAT`, `CART`, `ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`.
- Formally verified 100% requirement coverage in `P0-ACTOR-REQUIREMENT-COVERAGE.md` and 21 pairwise lifecycle consistency rules in `CROSS-WORKFLOW-CONSISTENCY-AUDIT.md`.

### Phase 4: Enatega Architecture & Gap Audit (Complete)
- Pinned Enatega upstream snapshot (`commit a03c9a9cca21d97c269ca742390b0bea7070a1ca`).
- Verified MIT licensing and audited 48 functional component areas (`ENATEGA-REUSE-MATRIX.md`).
- Decoupled Enatega proprietary backend/MongoDB/GraphQL in favor of `@duggu/client-adapter`.

### Phase 5: Technical Architecture Foundation & API Contracts (Complete)
- **Stage 5A:** Modular Monolith architecture in TypeScript/NestJS, 13 core domain modules, PostGIS geospatial engine (`ADR-001`..`ADR-006`, `D-069`..`D-074`).
- **Stage 5B.1:** Physical PostgreSQL relational schema (48 tables), authoritative Prisma ORM models (`schema.prisma`), database constraints/triggers (`postgres-constraints.sql`), UUIDv7 PKs, minor unit paise storage (`ADR-007`..`ADR-010`, `D-075`..`D-078`).
- **Stage 5B.2:** Canonical API specification (`05-API-SPECIFICATION.md`), 103 REST endpoints, OpenAPI 3.0.3 contract (`docs/api/openapi.yaml`), WebSocket event catalog (`/ws/v1`), domain error namespaces, distributed idempotency (`ADR-011`..`ADR-013`, `D-079`..`D-081`).
- **Stage 5B.3 (Reconciliation & Implementation Gate):** Unified roadmap numbering, webhook idempotency correction, room hierarchy standardization, handshake-only WebSocket auth, Stage 5A table reconciliation, and CI contract validation.

### Phase 6: Core Implementation & Frontend Adaptation (Next)
- **Phase 6.1 (Client Adapter Library):** Build the typed `@duggu/client-adapter` TypeScript library implementing HTTP REST clients, Socket.IO real-time event listeners, view-model transformations, milestone steppers, and error normalization.
- **Phase 6.2 (Backend Modular Monolith Scaffolding):** Initialize NestJS backend monorepo with Prisma client, PostgreSQL migrations, Redis BullMQ queues, REST controllers, and WebSocket gateways for all 13 modules.
- **Phase 6.3 (Enatega Frontend Refactoring):** Adapt Enatega React Native apps (Buyer, Vendor, Rider) and Admin Web portal per the approved classifications (`REUSE`, `MODIFY`, `REPLACE`), wiring every data dependency strictly through `@duggu/client-adapter`.

### Phase 7: Quality Assurance & Integration Testing
- Comprehensive unit test coverage for domain services and financial calculation engines.
- Automated API integration tests verifying all 103 REST endpoints and WebSocket event dispatches.
- End-to-end user journeys (Customer order placement → Vendor acceptance → Rider 60s offer claim → Customer OTP delivery proof → COD remittance → Weekly settlement calculation → Manual payout).

### Phase 8: Deployment & Launch Readiness (Hisar MVP)
- Production infrastructure provisioning (Docker, PostgreSQL 16 PostGIS RDS, Redis, Node.js NestJS runtime).
- Payment gateway (Razorpay/Cashfree) and SMS gateway (MSG91/Twilio) live credential verification.
- Hisar pilot vendor onboarding, catalog verification, and rider training.

---

## 4. Non-Negotiable Gates Before Coding

1. The feature must be in scope and mapped to an approved requirement ID.
2. Its workflow, state transitions, and business rules must be defined.
3. Database schema and API contracts must be respected without ad-hoc deviation.
4. If touching `/enatega`, the audit classification (`REUSE`, `MODIFY`, `REPLACE`, `DISCARD`) must be strictly followed, and all calls must route through `@duggu/client-adapter`.
5. Automated CI checks (OpenAPI validation, Prisma validation, TypeScript typechecks) must pass.
