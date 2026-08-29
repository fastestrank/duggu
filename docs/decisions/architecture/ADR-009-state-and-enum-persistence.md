# ADR-009 — State & Enum Persistence Strategy: PostgreSQL Native ENUM Types Mapped via Prisma Enums

## Status
**Accepted** (`D-077`)

## Context
Duggu contains 8 critical domain state machines and numerous categorical attributes across its 13 bounded contexts (`01-DOMAIN-MODEL.md` §4):
- User account status and Admin roles (`AUTH-001`, `D-043`)
- Store operational states and types (`D-035`)
- Order fulfillment milestones (`ORD-001–018`, `D-059`)
- Delivery dispatch milestones and offer statuses (`DEL-001–015`, `D-033`, `D-049`)
- Payment and refund lifecycles (`PAY-001–019`, `CAN-001–015`)
- COD remittance verification states (`COD-001–011`, `D-066`)
- Settlement cycle and payout statuses (`SET-001–012`, `D-067`)
- Support ticket lifecycle and priority (`SUP-001–014`, `D-068`)

Persistence options for these fixed categorical domains include:
1. `VARCHAR` with Application-only validation: Fragile; leaves database vulnerable to invalid states via direct queries or bugs.
2. `VARCHAR` with PostgreSQL `CHECK` constraints: Enforces data integrity at DB level, but Prisma maps them as generic `String` in TypeScript, losing compile-time type safety.
3. Lookup Tables (Foreign Keys): Overkill for static lifecycle state machines; adds unnecessary JOIN overhead to high-frequency queries.
4. Native PostgreSQL `ENUM` mapped to Prisma `enum`: Combines strict database-level integrity, storage efficiency (4-byte internal integer in PostgreSQL), and full compile-time TypeScript type generation in Prisma client.

## Decision
1. **Native PostgreSQL ENUMs:** All fixed domain state machines and categorical attributes are persisted as native PostgreSQL `ENUM` types.
2. **Prisma Enum Declarations:** Every PostgreSQL enum is declared directly in `schema.prisma`, generating matching TypeScript enums used across backend services, DTOs, and the Client Adapter Layer (`ADR-006`).
3. **Naming Convention:** All enum types use `PascalCase` in Prisma and database schemas (e.g. `OrderStatus`, `DeliveryStatus`, `PaymentStatus`, `CodRemittanceStatus`, `AdminRole`), with enum values in `SCREAMING_SNAKE_CASE` (e.g. `READY_FOR_PICKUP`, `PENDING_VERIFICATION`).
4. **Migration & Evolution:** When state machines require new values during non-breaking lifecycle expansions, Prisma migrations execute `ALTER TYPE ... ADD VALUE 'NEW_STATE'`, which PostgreSQL 16+ supports as a non-blocking metadata update.

## Consequences
### Positive
- Strict database-level integrity guarantees impossible states cannot be persisted.
- End-to-end type safety from PostgreSQL through Prisma into TypeScript NestJS modules and Client Adapter DTOs.
- High query performance and compact 4-byte indexing in PostgreSQL.

### Negative / Trade-offs
- Renaming or removing existing enum values in PostgreSQL requires explicit migration scripts (`postgres-constraints.sql`).
