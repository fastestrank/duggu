# ADR-007 — Database Identifier Strategy: UUIDv7 Internal Primary Keys with Decoupled Business References

## Status
**Accepted** (`D-075`)

## Context
Duggu requires an authoritative identifier strategy for all relational database tables across its 13 domain modules (`01-DOMAIN-MODEL.md`). The identifier strategy must satisfy the following critical criteria:
1. **Global Uniqueness & Security:** Internal database primary keys must not be sequential integers (e.g. `SERIAL` / `BIGSERIAL`) to eliminate sequential ID enumeration, public data scraping, and business volume leakage (`AUTH-013`, `ORD-016`).
2. **B-Tree Index Clustering & Write Performance:** High-throughput operational entities (e.g. `orders`, `order_event_timeline`, `payment_attempts`, `audit_log_entries`, `rider_telemetry`) suffer significant B-tree index fragmentation and page-split overhead when indexed on random UUIDv4 keys.
3. **Time-Ordered Sortability:** UUIDv7 (RFC 9562) embeds a 48-bit millisecond Unix timestamp in the most significant bits, enabling natural chronological clustering, index locality, and time-range query optimization without secondary index overhead.
4. **Decoupled Human-Readable Public References:** End-users (Buyers, Vendors, Riders, Support staff) require short, memorable, human-readable reference codes for operational interactions (e.g., `ORD-20260829-XXXX`, `REF-20260829-XXXX`, `SUP-20260829-XXXX`, `REM-20260829-XXXX`). These must never serve as relational primary keys.
5. **Prisma ORM & PostgreSQL Compatibility:** Native compatibility with PostgreSQL 16+ `uuid` type (16 bytes compact storage) and Prisma ORM `@id @default(uuid(7))` or application-level UUIDv7 generation.

## Decision
1. **Internal Primary Keys:** All relational database tables use **UUIDv7** as their canonical internal Primary Key (`id UUID PRIMARY KEY`).
2. **Public Business References:** Entities exposed to actors have a distinct, indexed, immutable business reference column:
   - Orders: `order_reference VARCHAR(32) UNIQUE` (e.g. `ORD-YYYYMMDD-XXXXX`)
   - Refunds: `refund_reference VARCHAR(32) UNIQUE` (e.g. `REF-YYYYMMDD-XXXXX`)
   - Support Tickets: `ticket_reference VARCHAR(32) UNIQUE` (e.g. `SUP-YYYYMMDD-XXXXX`)
   - COD Remittances: `remittance_reference VARCHAR(32) UNIQUE` (e.g. `REM-YYYYMMDD-XXXXX`)
   - Settlements: `settlement_reference VARCHAR(32) UNIQUE` (e.g. `SET-V-2026W35-XXXX`, `SET-R-2026W35-XXXX`)
   - Settlement Cycles: `cycle_code VARCHAR(30) UNIQUE` (e.g. `2026-W35-IST`)
3. **Foreign Key Relations:** All foreign key constraints reference the internal `id UUID` column, never the public reference string.
4. **Generation Location:** Primary key UUIDv7 values are generated in application services using a standard TypeScript UUIDv7 generator (`uuidv7()` or `crypto.randomUUID()`) or via PostgreSQL database functions where bulk raw SQL inserts occur.

## Consequences
### Positive
- Zero sequential ID leakage across client APIs and public URLs.
- Optimal PostgreSQL B-tree index insertion performance and cache locality compared to UUIDv4.
- Clean separation between internal relational pointers and customer-facing reference codes.
- Deterministic 16-byte fixed-width storage across all tables.

### Negative / Trade-offs
- Requires 16 bytes per row compared to 8-byte `BIGINT` (negligible for Duggu's dataset size in Hisar).
- Application services must generate both internal UUIDv7 and public reference codes upon entity creation.
