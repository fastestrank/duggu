# ADR-003 — Primary Database: PostgreSQL 16+ with PostGIS

## Status

**Accepted** (Formal Decision: `D-071`)

## Context

Duggu requires a primary system of record capable of supporting:
1. **Strict Relational & Transactional Integrity:** Relational models for users, stores, catalogs, orders, items, payments, refunds, COD liabilities, and weekly settlements.
2. **Dual-Ledger Accounting:** Separate tracking of Rider COD cash liabilities and weekly delivery earnings with non-overwriting audit trails (`D-066`, `D-067`).
3. **Geospatial Queries:** Point-in-polygon verification for the Hisar city service boundary (`SVC-001`), store reachability filtering (`SVC-005`), and route distance calculations (`D-023`).
4. **Semi-Structured Snapshots:** JSONB storage for item modifier snapshots, webhook payloads, and immutable audit event state snapshots (`D-045`, `ORD-016`).
5. **Concurrency & Locking:** Row-level locking to prevent race conditions during 60s rider dispatch offers (`DEL-003`) and order state transitions.

Enatega's legacy MongoDB database was evaluated in Stage 4 and classified as `DISCARD` due to its lack of relational constraints, foreign keys, and dual-ledger support (`ENATEGA-AUDIT.md` §3.1).

We evaluated the following database engines:
1. **PostgreSQL 16+ with PostGIS**
2. **MySQL 8.0+**
3. **MongoDB 7.0+ (Enatega legacy stack)**

## Decision

We formally select **PostgreSQL 16+** with the **PostGIS** geospatial extension as Duggu's primary database.

Key characteristics:
1. **ACID Transactions & Foreign Key Integrity:** Complete consistency across order creation, payment state transitions, and dual financial ledgers.
2. **PostGIS Geospatial Engine:** Industry-standard spatial functions (`ST_Contains`, `ST_DWithin`, `ST_Distance`) for high-precision, performant geofence evaluations and store reachability checks.
3. **Advanced JSONB & Indexing:** GIN-indexed JSONB columns provide efficient storage and querying for audit timelines, variant configurations, and configuration dictionaries without sacrificing relational schema rigor.
4. **Row-Level Concurrency:** `SELECT ... FOR UPDATE` row locks eliminate double-claiming of rider offers and prevent concurrent race conditions during admin interventions.
5. **Operational Maturity:** Widely supported across all managed cloud providers (AWS RDS, Supabase, Neon, GCP Cloud SQL) with automated point-in-time recovery (PITR) and replication.

## Consequences

### Positive
- Unified database engine supporting both relational business entities and advanced geospatial operations.
- Strong relational constraints guarantee that orphaned orders, phantom deliveries, or corrupted ledgers cannot occur at the database level.
- High developer productivity with modern TypeScript ORMs (Prisma).

### Negative / Trade-offs
- PostGIS extension must be enabled in the PostgreSQL instance (available natively on standard managed PostgreSQL services).
- Database migrations must be managed deterministically using Prisma Migrate.

## Alternatives Considered

- **MongoDB (Legacy Enatega):** Discarded. Lacks multi-table relational constraints and ACID rigor required for dual COD ledgers and settlement calculations. Document embedding leads to dangerous data duplication and race conditions.
- **MySQL 8.0:** Offers solid relational and spatial features, but PostGIS in PostgreSQL provides significantly superior polygon indexing, spatial functions, and richer JSONB querying capabilities.
