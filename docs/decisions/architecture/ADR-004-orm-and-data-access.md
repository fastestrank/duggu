# ADR-004 — ORM & Data Access Strategy: Prisma ORM with Raw PostGIS Queries

## Status

**Accepted** (Formal Decision: `D-072`)

## Context

With PostgreSQL 16+ selected as the primary database (`ADR-003`), Duggu requires an Object-Relational Mapping (ORM) and data access strategy that balances:
1. **End-to-End Type Safety:** Type-safe database queries aligned with NestJS domain services and TypeScript DTOs.
2. **Schema Declarativeness & Migrations:** A single, human-readable schema definition with automated, repeatable migration generation.
3. **Transactional Integrity:** Native multi-model transactions for atomic order checkout, line-item cancellations, and COD remittance updates.
4. **Geospatial & Complex Query Support:** Capability to execute raw SQL / PostGIS spatial functions (`ST_Contains`, `ST_Distance`) where standard ORM abstraction is insufficient.

We evaluated the following TypeScript data access libraries:
1. **Prisma ORM**
2. **Drizzle ORM**
3. **TypeORM**
4. **Kysely (Type-Safe Query Builder)**

## Decision

We formally select **Prisma ORM** as the primary data access layer, supplemented with **Prisma Raw SQL (`$queryRaw`)** for specialized PostGIS geospatial queries.

Key characteristics:
1. **Centralized Declarative Schema:** All entities, relations, foreign keys, and indexes are defined in `schema.prisma`.
2. **Automated Migration Engine (`prisma migrate`):** Deterministic SQL migration generation and execution for CI/CD pipelines and local development.
3. **Interactive Transactions (`prisma.$transaction`):** Seamless ACID transaction blocks supporting row-level operations across multiple entities.
4. **Zero Type Drift:** Generates TypeScript client types directly from the database schema, ensuring compile-time safety across all domain repositories.
5. **Raw SQL PostGIS Integration:** Standard relational queries use Prisma's fluent API; complex spatial queries (e.g. point-in-polygon geofence evaluation in `ServiceabilityModule`) execute via typed `$queryRaw` queries utilizing native PostGIS indexes.

## Consequences

### Positive
- Single, authoritative schema representation (`schema.prisma`) that is readable by both human developers and AI assistants.
- Compile-time query validation prevents runtime SQL syntax and type errors.
- Robust, automated migration history tracked directly in version control.

### Negative / Trade-offs
- Prisma client engine runs as a Rust binary sidecar under Node.js, introducing minor query overhead compared to raw SQL query builders (negligible for Duggu MVP throughput).
- Complex spatial queries require `$queryRaw` rather than native Prisma syntax.

## Alternatives Considered

- **Drizzle ORM:** Excellent lightweight alternative with pure TypeScript schema definitions, but Prisma offers a more mature migration workflow, declarative schema readability, and broader ecosystem integration with NestJS (`nestjs-prisma`).
- **TypeORM:** Widely used in NestJS, but suffers from active decorator maintenance issues, fragile migration generation, and runtime type-safety gaps.
- **Kysely:** Excellent query builder, but lacks an automated migration engine and declarative schema file.
