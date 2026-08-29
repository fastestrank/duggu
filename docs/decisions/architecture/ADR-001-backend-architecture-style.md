# ADR-001 — Backend Architecture Style: Modular Monolith

## Status

**Accepted** (Formal Decision: `D-069`)

## Context

Duggu requires a production-ready, highly reliable multi-vendor local commerce backend for its initial launch in Hisar, Haryana. The system encompasses 13 core domain modules (Authentication, Serviceability, Stores, Catalog, Cart, Orders, Delivery, Payments, COD Reconciliation, Settlements, Support, Notifications, Audit).

The core business workflows require strong transactional consistency:
- An order checkout must atomically validate store status, verify catalog availability, consume cart contents, and establish an operational order record (`ORD-001`).
- Line-item grocery cancellations must atomically cancel the specific item and initiate a partial refund handoff without breaking order continuity (`ORD-007`, `PAY-012`).
- Customer OTP-verified delivery completion must atomically accrue Rider COD liability (`COD-001`) and generate settlement qualification line items (`SET-002`).

We evaluated two primary architecture patterns:
1. **Microservices Architecture** (independent microservice services communicating over network/gRPC).
2. **Modular Monolith Architecture** (strictly encapsulated domain modules sharing a single codebase, unified database, and in-process event bus).

## Decision

We formally select a **Modular Monolith** architecture for the Duggu backend platform.

Key characteristics:
1. **Single Deployable Unit:** Packaged and deployed as a single service, dramatically reducing operational overhead, CI/CD complexity, and cloud infrastructure costs.
2. **Strict Module Encapsulation:** Domain modules (`AuthModule`, `OrdersModule`, `DeliveryModule`, etc.) communicate through defined public interfaces and domain events. Direct cross-module database queries are strictly prohibited.
3. **Native ACID Transactions:** Atomic multi-table updates are executed within standard database transactions without distributed sagas or 2-phase commits.
4. **Future Decomposition Ready:** Clear module boundaries ensure that if high-throughput modules (e.g. GPS telemetry ingestion or dispatch matching) require independent scaling in Future / Scale phases, they can be extracted into standalone microservices with minimal refactoring.

## Consequences

### Positive
- Exceptional development velocity and minimal devops overhead for a small engineering team.
- Zero network latency or serialization overhead for internal cross-module method calls.
- Absolute transactional consistency for order placement, payment state transitions, and dual COD ledgers.
- Superior AI-assisted coding ergonomics and simplified end-to-end integration testing.

### Negative / Trade-offs
- The entire monolith must be redeployed when any module updates (mitigated by fast automated testing and zero-downtime rolling deployments).
- Developers must maintain strict module boundary discipline in code reviews to prevent tight coupling.

## Alternatives Considered

- **Microservices Architecture:** Rejected as premature for MVP. The operational overhead (Kubernetes, distributed tracing, network failure handling, eventual consistency complexity) would slow launch velocity without providing tangible benefits for a one-city launch (`03-NON-GOALS.md` §7).
- **Unstructured Monolith ("Spaghetti"):** Rejected. Without explicit module encapsulation and dependency injection, rapid code degradation would hinder long-term maintainability.
