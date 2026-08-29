# Duggu — Backend Architecture, Module Map & Core Technology Decisions

## Status

**Planning status:** Approved canonical technical architecture specification (Stage 5A).

This specification establishes the authoritative backend architecture style, module map, technology stack selections, data consistency model, and asynchronous event/job execution boundaries for the Duggu-owned backend platform.

---

## 1. Purpose and Authority

This document defines the structural architecture of the Duggu backend service plane. It is governed by:
- **`D-005` & `docs/MASTER-PLAN.md`:** Duggu builds and owns its backend, data contracts, and business logic. Enatega's legacy backend and MongoDB/GraphQL schemas are discarded.
- **`01-PRODUCT-VISION.md` & `02-SCOPE.md`:** V1 is a reliable one-city launch in Hisar, prioritizing operational completeness, strong transactional consistency, low operational overhead, and maintainability.
- **`03-NON-GOALS.md`:** Premature microservices, distributed multi-region databases, and complex infrastructure orchestration are explicit non-goals for MVP.
- **`01-DOMAIN-MODEL.md`:** Domain boundaries, aggregate roots, and state machines established in Stage 5A.

---

## 2. Architecture Style Evaluation: Modular Monolith vs Microservices

### 2.1 Comparative Analysis

| Evaluation Criterion | Microservices Architecture | Modular Monolith Architecture | Duggu Context & Evaluation |
|---|---|---|---|
| **Operational & Deployment Complexity** | High — Requires container orchestration (K8s), service mesh, distributed tracing, independent CI/CD pipelines, complex devops. | Low — Single deployable artifact, simplified CI/CD, uniform logging, single environment configuration. | **Modular Monolith Wins:** Duggu MVP is launched in one city (Hisar) by a small agile team. Minimizing devops overhead is vital (`01-PRODUCT-VISION.md` §10). |
| **Transactional Data Consistency** | Low / Complex — Requires distributed sagas, 2-phase commits, or eventual consistency across network boundaries. | High — Native ACID transactions across related domain entities within the same database engine. | **Modular Monolith Wins:** Order checkout, payment attempt linking, line-item cancellations, and dual COD ledgers demand strict ACID guarantees (`ORD-001`, `PAY-005`, `COD-001`). |
| **Development Velocity & AI Tooling** | Moderate — Cognitive load spread across repos/services; high interface contract friction; difficult end-to-end local mocking. | High — Unified codebase, shared TypeScript types, single repository refactoring, exceptional AI-assisted coding ergonomics. | **Modular Monolith Wins:** Shared TypeScript contracts directly integrate with client adapters and automated validation tools. |
| **Domain Boundary Enforcement** | Enforced by physical network boundaries. | Enforced by strict module boundaries, dependency injection, and package encapsulation. | **Modular Monolith Wins:** Clean module interfaces prevent spaghetti code while avoiding network latency and serialization overhead. |
| **Future Scalability & Decomposition** | Native horizontal scaling per service. | Entire monolith scales horizontally behind a load balancer; clean modules can be extracted to independent microservices later if load warrants. | **Modular Monolith Wins:** V1 traffic for Hisar can easily be served on a single modest server/cluster. Extraction path remains open (`docs/MASTER-PLAN.md` §10). |

### 2.2 Architectural Verdict

> **Formal Selection:** Duggu adopts a **Modular Monolith** architecture for its owned backend platform.  
> The codebase is organized into strictly encapsulated domain modules sharing a single PostgreSQL relational database, unified type system, and centralized event bus. Direct cross-module database table access is prohibited.

---

## 3. Core Technology Stack Selections

### 3.1 Backend Runtime & Language: TypeScript on Node.js (NestJS)

- **Selection:** **TypeScript 5.x** running on **Node.js (LTS)** using the **NestJS** enterprise framework.
- **Rationale:**
  1. **Full-Stack Type Alignment:** Shares typed domain models, DTOs, and validation schemas directly with the React Native mobile apps and React web admin portal.
  2. **Architectural Modularity by Design:** NestJS provides native module encapsulation (`@Module`), dependency injection, controller-service separation, and middleware guards.
  3. **Automated OpenAPI / Swagger Generation:** Native `@nestjs/swagger` decorators automatically produce typed OpenAPI 3.0 specifications from code DTOs.
  4. **Validation & Security:** Native integration with `class-validator` and `class-transformer` guarantees fail-closed input validation on all endpoints.
  5. **Real-time & Job Integration:** Built-in WebSocket gateways (`@nestjs/websockets`) and queue decorators (`@nestjs/bullmq`) integrate out of the box.

### 3.2 Primary Database: PostgreSQL 16+ with PostGIS

- **Selection:** **PostgreSQL 16+** with the **PostGIS** geospatial extension.
- **Rationale:**
  1. **ACID Transactions & Dual Ledgers:** Robust multi-table transactional guarantees essential for order placement, payment state transitions, COD cash liabilities, and weekly settlement snapshots.
  2. **Geospatial Capabilities (PostGIS):** Native `ST_Contains`, `ST_DWithin`, and `ST_Distance` functions provide high-performance, accurate polygon geofence evaluation for Hisar service boundaries (`SVC-001`) and store-to-customer route distance calculations (`D-023`).
  3. **JSONB Document Support:** Combines relational rigor with flexible semi-structured JSONB storage for audit snapshots, modifier option snapshots, and immutable timeline logs (`ORD-016`, `D-045`).
  4. **Row-Level Concurrency & Locking:** Native `SELECT ... FOR UPDATE` row-level locking eliminates race conditions during sequential 60s rider offers and concurrent admin/vendor interventions.

### 3.3 ORM & Data Access Layer: Prisma ORM

- **Selection:** **Prisma ORM** (with raw SQL escape hatches for complex PostGIS queries).
- **Rationale:**
  1. **Declarative Schema Modeling:** Centralized `schema.prisma` serves as the single source of truth for all database tables, relations, indexes, and enums.
  2. **End-to-End Type Safety:** Auto-generated TypeScript client eliminates type drift between the database schema and application domain logic.
  3. **Migration Engine:** Automated, repeatable SQL migrations (`prisma migrate`) ensure deterministic database versioning across development, staging, and production environments.
  4. **Nested Writes & Transactions:** Native support for interactive transactions (`prisma.$transaction`) guarantees atomic multi-table mutations.

### 3.4 API Protocol & Communication Style: REST with OpenAPI 3.0 & WebSockets

- **Selection:** **RESTful HTTP APIs** documented via **OpenAPI 3.0 / Swagger**, supplemented by **WebSockets** for real-time dispatch and order event streaming.
- **Rationale:**
  1. **Decoupling from Enatega GraphQL:** Discards Enatega's legacy proprietary Apollo GraphQL backend completely (`D-005`, `ENATEGA-AUDIT.md`).
  2. **Client Adaptability:** REST endpoints provide simple, predictable contracts for mobile (`React Native`) and web (`PrimeReact`) clients via the Duggu Client Adapter Layer.
  3. **Real-Time Order & Dispatch Telemetry:** WebSocket connections provide low-latency push notifications for vendor audio ringing on new orders, 60s rider countdown offers, and live customer milestone progression.

### 3.5 Asynchronous Task Queue & Cache: Redis with BullMQ

- **Selection:** **Redis 7+** with **BullMQ** job processing framework.
- **Rationale:**
  1. **Durable Scheduled Timers:** Distributed, persistent delayed jobs for Vendor 10m/20m response alerts (`ORD-005`), sequential 60s rider offer timeouts (`DEL-003`), T+15 no-rider cutoff (`D-049`), and Support SLA breaches (`SUP-003`).
  2. **High-Performance In-Memory Caching:** Caching active service geofences, store open/closed states, and active rider location telemetry.
  3. **Idempotency Store:** Storing gateway webhook transaction keys to prevent duplicate payment processing (`PAY-005`, `D-060`).

---

## 4. Complete Backend Module Map

The Modular Monolith is organized into thirteen (13) core domain modules:

```text
src/
├── app.module.ts
├── modules/
│   ├── auth/              # IAM & Mobile OTP Authentication (AUTH-001..015)
│   ├── serviceability/    # Geofence, Addresses, PostGIS Reachability (SVC-001..013)
│   ├── stores/            # Vendor & Store Management (01-VENDOR-SPEC, D-025, D-035)
│   ├── catalog/           # Menu, Products, Categories, ±10% Price Guard (CAT-001..015)
│   ├── cart/              # Single-Store Cart, Pre-Checkout Validation (CART-001..015)
│   ├── orders/            # Order Lifecycle & Timeline Engine (ORD-001..018, CAN-001..015)
│   ├── delivery/          # Dispatch Queue, 60s Offers, OTP Proof (DEL-001..015)
│   ├── payments/          # Payment Attempts, Gateway Adapter, Refunds (PAY-001..019)
│   ├── cod/               # Running COD Liability, Remittance Verification (COD-001..011)
│   ├── settlements/       # Weekly Batch Calculation, Payout Evidence (SET-001..012)
│   ├── support/           # Support Ticket Lifecycle, SLA Timers (SUP-001..014)
│   ├── notifications/     # Push, SMS, Email Dispatch Engine (D-042, D-056)
│   └── audit/             # Immutable Audit Event Logger (D-045, ORD-016)
└── shared/
    ├── database/          # Prisma Service, PostGIS Utilities
    ├── events/            # In-Process Event Bus & Contracts
    └── adapters/          # External Gateway & Map Interfaces
```

### 4.1 Module Responsibility Matrix

| Module | Responsibility & Data Ownership | Exposed Capabilities / Public APIs | Internal Module Dependencies | Emitted Domain Events | Forbidden Dependencies |
|---|---|---|---|---|---|
| **`AuthModule`** | Owns `users`, `buyer_profiles`, `staff_profiles`, `rider_profiles`, `auth_sessions`, `otp_requests`, `account_status_logs`. | `validateUser()`, `getBuyerContext()`, `verifySession()` | None (Foundation) | `UserAuthenticatedEvent`, `AccountSuspendedEvent` | Cannot depend on Orders, Cart, or Payments. |
| **`ServiceabilityModule`** | Owns `service_zones`, `delivery_addresses`, `store_delivery_zones`. | `checkLocationServiceability()`, `checkStoreReachability()`, `getRouteDistanceKm()` | `AuthModule` | `ServiceZoneUpdatedEvent` | Cannot depend on Cart, Orders, or Settlements. |
| **`StoresModule`** | Owns `vendors`, `stores`, `store_users`, `store_operational_logs`. | `getStore()`, `isStoreOpen()`, `getStoreCommercials()` | `AuthModule`, `ServiceabilityModule` | `StoreStatusChangedEvent` | Cannot depend on Catalog, Cart, or Orders. |
| **`CatalogModule`** | Owns `catalogs`, `categories`, `products`, `product_variants`, `product_addons`, `price_change_logs`. | `getProduct()`, `getStoreCatalog()`, `verifyItemAvailability()`, `getApprovedPriceSnapshot()` | `StoresModule`, `AuthModule` | `ProductAvailabilityChangedEvent`, `ProductPriceUpdatedEvent` | Cannot depend on Orders, Delivery, or Cart. |
| **`CartModule`** | Owns `carts`, `cart_items`, `cart_item_addons`. | `getCart()`, `validateCartForCheckout()` | `CatalogModule`, `StoresModule`, `ServiceabilityModule`, `AuthModule` | `CartValidatedEvent` | Cannot depend on Orders, Payments, or Delivery. |
| **`OrdersModule`** | Owns `orders`, `order_items`, `order_event_timeline`. | `createOrder()`, `getOrder()`, `transitionOrderStatus()`, `cancelItemOutOfStock()` | `CartModule`, `StoresModule`, `AuthModule`, `AuditModule` | `OrderCreatedEvent`, `OrderAcceptedEvent`, `OrderReadyForPickupEvent`, `OrderDeliveredEvent`, `OrderCancelledEvent` | Cannot depend on Delivery dispatch internals or Payment gateway details. |
| **`DeliveryModule`** | Owns `deliveries`, `rider_offers`, `rider_telemetry`. | `initiateDispatch()`, `submitRiderOfferResponse()`, `verifyDeliveryOtp()`, `assignRiderManual()` | `OrdersModule`, `StoresModule`, `ServiceabilityModule`, `AuthModule` | `RiderAssignedEvent`, `DeliveryPickedUpEvent`, `DeliveryCompletedEvent`, `NoRiderSecuredEvent` | Cannot directly modify Order pricing or Payment records. |
| **`PaymentsModule`** | Owns `payments`, `payment_attempts`, `payment_webhook_events`, `refunds`. | `createPaymentIntent()`, `verifyWebhook()`, `processAutomaticRefund()`, `executeManualRefund()` | `OrdersModule`, `AuthModule`, `AuditModule` | `PaymentSucceededEvent`, `PaymentFailedEvent`, `RefundCompletedEvent` | Cannot alter Order fulfillment status directly. |
| **`CodModule`** | Owns `rider_cod_wallets`, `cod_order_liability_entries`, `cod_remittances`, `cod_remittance_corrections`. | `accrueCodLiability()`, `submitRemittance()`, `verifyRemittance()`, `correctRemittance()` | `DeliveryModule`, `AuthModule`, `AuditModule` | `CodLiabilityAccruedEvent`, `CodRemittanceVerifiedEvent` | Cannot directly modify Rider weekly settlement earnings. |
| **`SettlementsModule`** | Owns `settlement_cycles`, `vendor_settlements`, `rider_settlements`, `settlement_line_items`, `settlement_adjustments`. | `runWeeklySettlementBatch()`, `recordManualPayout()`, `applyAdjustment()` | `OrdersModule`, `DeliveryModule`, `CodModule`, `StoresModule`, `AuthModule` | `SettlementBatchCalculatedEvent`, `PayoutRecordedEvent` | Cannot mutate upstream delivered orders or delivery distances. |
| **`SupportModule`** | Owns `support_tickets`, `ticket_activities`, `exceptional_remedy_records`. | `createTicket()`, `updateTicketStatus()`, `postMessage()`, `recommendRemedy()` | `OrdersModule`, `DeliveryModule`, `PaymentsModule`, `AuthModule` | `TicketCreatedEvent`, `TicketResolvedEvent`, `TicketSlaBreachedEvent` | Cannot directly execute financial mutations or vendor order acceptance. |
| **`NotificationsModule`**| Owns `notification_dispatches`. | `sendPush()`, `sendSmsOtp()`, `sendEmailReceipt()` | `AuthModule` | `NotificationSentEvent` | Cannot expose raw phone numbers between Buyer and Rider (`D-056`). |
| **`AuditModule`** | Owns `audit_log_entries`. | `recordEvent()`, `getAggregateTimeline()` | `AuthModule` | None (Terminal logger) | Append-only; cannot be mutated or purged. |

---

## 5. Data Consistency & Concurrency Philosophy

Duggu enforces a hybrid consistency model optimized for marketplace reliability:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               DATA CONSISTENCY SPECTRUM                                │
├───────────────────────────────────────────┬────────────────────────────────────────────┤
│       STRONG TRANSACTIONAL CONSISTENCY    │             EVENTUAL CONSISTENCY           │
│           (Database ACID Engine)          │            (Event Bus & Queues)            │
├───────────────────────────────────────────┼────────────────────────────────────────────┤
│ • Order Creation & Cart Consumption       │ • Operational Notification Dispatch        │
│ • Succeeded Payment → Order Confirmation  │ • Search Index Updates & Caching           │
│ • Single Grocery Line-Item Cancellation   │ • Telemetry Telemetric Location Streaming  │
│ • 60s Rider Offer Claim (Row Lock)        │ • Support SLA Approaching Breach Alerts    │
│ • COD Liability Accrual on Customer OTP   │ • Weekly Settlement Batch Aggregation      │
│ • Remittance Verification & Ledger Update │ • External Analytics & Audit Timeline View │
└───────────────────────────────────────────┴────────────────────────────────────────────┘
```

### 5.1 Concurrency & Race Condition Safeguards

1. **Rider Offer Concurrency:** When a Rider accepts a 60s offer, the dispatch service opens an interactive transaction with `SELECT ... FOR UPDATE` on the `RiderOffer` record. If the offer already expired or was claimed by an Admin manual assignment, the transaction aborts cleanly without double-assignment (`DEL-003`).
2. **Pre-Checkout Price Integrity:** Cart checkout compares the cached cart price against the current product price inside the order-creation transaction. If the price changed within ±10%, the transaction aborts and prompts the Buyer (`CART-010`).
3. **Payment Webhook Idempotency:** Webhook processing checks for an existing `gateway_payment_id` before processing. If already recorded, the webhook returns `200 OK` immediately without re-executing order confirmation or duplicate charges (`PAY-005`, `D-060`).
4. **Non-Overwriting Financial History:** Any manual Admin adjustment to COD remittances (`D-066`) or Weekly Settlements (`D-067`) writes a distinct, append-only correction/adjustment record with Admin ID, timestamp, and mandatory justification text. Original historical calculations are never mutated in place.

---

## 6. Durable Asynchronous Event & Job Queue Boundaries

All time-sensitive, operational countdowns and background tasks are managed via durable **BullMQ / Redis queues** to ensure resilience against server restarts:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              DURABLE ASYNCHRONOUS JOB QUEUES                           │
├────────────────────────────┬─────────────────────────────┬─────────────────────────────┤
│ Queue Name                 │ Job Trigger / Purpose       │ Execution SLA / Timing      │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `order-sla.queue`          │ 1. Vendor 10m Alert Timer   │ T+10m after order placement │
│                            │ 2. Vendor 20m Auto-Cancel   │ T+20m after order placement │
│                            │ 3. Dispatch Start Delay     │ ~T+5m after Vendor accept   │
│                            │ 4. No-Rider T+15 Auto-Cancel│ T+15m after Vendor accept   │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `dispatch-offer.queue`     │ 1. 60s Rider Offer Expiry   │ 60s after offer generated   │
│                            │ 2. Next Offer Scheduler     │ Immediate on reject/expiry  │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `delivery-exception.queue` │ 1. Customer Wait 15m Timer  │ 15m after Rider arrival     │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `payment-recovery.queue`   │ 1. Payment Orphan Reconcile │ Periodic (every 2 minutes)  │
│                            │ 2. Asynchronous Refund Retry│ Exponential backoff retry   │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `support-sla.queue`        │ 1. Urgent 7.5m Warning / 10m│ 7.5m & 10m elapsed timers   │
│                            │ 2. Normal 3h Warning / 4h   │ 3h & 4h business hours timer│
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `settlement-batch.queue`   │ 1. Weekly Batch Aggregation │ Sunday 23:59:59 IST         │
├────────────────────────────┼─────────────────────────────┼─────────────────────────────┤
│ `notifications.queue`      │ 1. Push / SMS / Email Queue │ Immediate with retry (3x)   │
└────────────────────────────┴─────────────────────────────┴─────────────────────────────┘
```

---

## 7. Requirement Acceptance Gate

This backend architecture specification is **Complete, Authoritative, and Approved** for Stage 5 Technical Architecture. It establishes the Modular Monolith structure, 13 core domain modules, TypeScript/NestJS stack, PostgreSQL/PostGIS database selection, Prisma ORM data layer, REST/OpenAPI contracts, and durable BullMQ asynchronous job execution.
