# Duggu — Physical PostgreSQL Relational Schema & Prisma Data Model Specification

## Status

**Planning status:** Approved canonical technical architecture specification (Stage 5B.1).  
**Governing ADRs:** `ADR-001` through `ADR-006` (Stage 5A), `ADR-007` (D-075), `ADR-008` (D-076), `ADR-009` (D-077), `ADR-010` (D-078).  
**Prisma Representation:** [`docs/architecture/database/schema.prisma`](database/schema.prisma)  
**PostgreSQL Constraints & Triggers:** [`docs/architecture/database/postgres-constraints.sql`](database/postgres-constraints.sql)  
**Companion Architecture Diagrams:**  
- Overall Relational Persistence Model: [`docs/diagrams/relational-persistence-model.architecture.html`](../diagrams/relational-persistence-model.architecture.html)  
- Orders & Fulfillment Subsystem: [`docs/diagrams/orders-fulfillment-persistence.architecture.html`](../diagrams/orders-fulfillment-persistence.architecture.html)  
- Financial Ledgers (Payments, COD, Settlements): [`docs/diagrams/financial-ledgers-persistence.architecture.html`](../diagrams/financial-ledgers-persistence.architecture.html)

---

## 1. Purpose and Authority

This specification defines the complete, production-grade physical PostgreSQL relational schema, Prisma ORM data model, and database integrity constraints for the Duggu owned backend platform. It translates the approved canonical Domain Model ([`docs/architecture/01-DOMAIN-MODEL.md`](01-DOMAIN-MODEL.md)), Backend Architecture ([`docs/architecture/02-BACKEND-ARCHITECTURE.md`](02-BACKEND-ARCHITECTURE.md)), 155 approved requirements across 11 requirement catalogs, and foundation decisions (`D-001` through `D-078`) into an authoritative physical persistence model.

### Core Architectural Invariants

1. **Database as Persistence Source of Truth:** PostgreSQL 16+ with PostGIS is the authoritative persistence engine for all transactional, geospatial, operational, and financial data (`D-071`).
2. **Encapsulated Module Ownership:** The Modular Monolith comprises thirteen (13) strictly encapsulated domain modules. Direct cross-module database table mutations are strictly prohibited (`D-069`, `ADR-001`).
3. **Dual-Ledger Financial Integrity:** Rider COD cash liabilities and weekly delivery earnings are strictly segregated into independent append-only ledgers (`D-015`, `D-053`, `D-066`, `ADR-010`).
4. **Append-Only Immutability:** Operational event timelines, payment transactions, refund records, COD ledger entries, settlement line items, and audit logs are append-only; database triggers actively reject `UPDATE` and `DELETE` queries on finalized historical rows (`D-045`, `D-062`, `D-078`).
5. **No Speculative Non-Goals:** The schema strictly excludes dark stores, warehouse picker/packers, exact grocery stock counts, grocery substitutions, rider batching, coupons, loyalty points, and multi-tenant SaaS overhead (`docs/03-NON-GOALS.md`).

---

## 2. Database-Wide Conventions & Standards

### 2.1 Identifier Strategy (ADR-007, D-075)

All relational tables enforce a strict two-tier identification model:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
|                               IDENTIFIER ARCHITECTURE                                  |
├───────────────────────────────────────────┬────────────────────────────────────────────┤
|       INTERNAL PRIMARY KEY (PK)           |      PUBLIC BUSINESS REFERENCE (INDEXED)   |
├───────────────────────────────────────────┼────────────────────────────────────────────┤
| • Data Type: `UUID` (16 bytes compact)    | • Data Type: `VARCHAR(32)` / `VARCHAR(50)` |
| • Generation: `UUIDv7` (RFC 9562)         | • Format: Human-readable, prefixed, unique |
| • Property: Time-ordered millisecond sort | • Examples:                                |
| • Purpose: Relational FKs, B-Tree indexes |   - Orders: `ORD-YYYYMMDD-XXXXX`           |
| • Scope: Internal to backend & database   |   - Refunds: `REF-YYYYMMDD-XXXXX`          |
| • Invariant: Never exposed in public URLs |   - Support: `SUP-YYYYMMDD-XXXXX`          |
|                                           |   - Remittances: `REM-YYYYMMDD-XXXXX`      |
|                                           |   - Settlements: `SET-V-YYYYWXX-XXXX`      |
└───────────────────────────────────────────┴────────────────────────────────────────────┘
```

- **UUIDv7 Primary Keys:** Eliminates sequential enumeration vulnerabilities (`AUTH-013`), prevents B-tree fragmentation on high-write tables (`orders`, `audit_log_entries`), and guarantees chronological clustering.
- **Foreign Key References:** All relational joins use the internal `id UUID` column, never human-readable strings.

### 2.2 Timestamp & Timezone Standards

- **Storage Format:** All timestamps are strictly persisted as **`TIMESTAMPTZ`** (PostgreSQL `TIMESTAMP WITH TIME ZONE`) in **UTC**.
- **Standard Audit Timestamps:** Every mutable table contains `created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()` and `updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()`. The `updated_at` column is automatically maintained via the database trigger `trg_set_updated_at`.
- **Milestone & Terminal Timestamps:** State transitions capture discrete UTC timestamps (`placed_at`, `vendor_accepted_at`, `vendor_ready_at`, `picked_up_at`, `delivered_at`, `terminal_at`, `resolved_at`, `closed_at`).
- **Settlement Business Cycle Interpretation:** Per `D-067`, weekly settlement cycles span **Monday 00:00:00 IST to Sunday 23:59:59 IST**. In the physical schema, cycle bounds are stored in UTC (`cycle_start_utc`, `cycle_end_utc`) accompanied by a canonical business cycle code (e.g., `cycle_code VARCHAR(30) UNIQUE` = `2026-W35-IST`).

### 2.3 Monetary & Currency Standards (ADR-008, D-076)

- **Integer Minor Units:** To eliminate floating-point precision loss and penny drift, all monetary amounts are stored as **`BIGINT` in minor currency units (paise for INR)**. For example:
  - ₹299.00 item price = `29900` paise
  - ₹10.00 base rider fee = `1000` paise
  - ₹1,000.00 COD threshold = `100000` paise
- **Column Naming:** All monetary columns explicitly carry the `_paise` suffix (e.g. `items_subtotal_paise`, `delivery_fee_paise`, `total_payable_paise`, `amount_paise`, `running_cod_liability_paise`, `net_payout_paise`).
- **Currency ISO Tagging:** All financial tables store `currency VARCHAR(3) NOT NULL DEFAULT 'INR'` to ensure multi-currency / white-label extensibility without schema migrations (`D-029`, `D-046`).
- **Rates & Percentages:**
  - Vendor commission: `commission_percentage NUMERIC(5, 2) DEFAULT 1.00` (`D-022`) or in settlements `commission_rate_bps INT DEFAULT 100` (100 basis points = 1.00%).
  - Vendor price changes: `percentage_delta NUMERIC(5, 2)` (e.g. `+5.50%` within ±10% per `D-037`).
- **Integrity Checks:** All monetary columns enforce non-negative check constraints (`CHECK (amount_paise >= 0)`).

### 2.4 Naming Conventions

- **Database Tables:** `snake_case`, pluralized (e.g., `orders`, `order_items`, `service_zones`, `rider_offers`).
- **Database Columns:** `snake_case` (e.g., `delivery_address_id`, `created_at`, `total_payable_paise`).
- **Prisma Models:** `PascalCase` mapped via `@@map("table_name")` with fields mapped via `@map("column_name")`.
- **Database Enums:** Native PostgreSQL `ENUM` types named in `PascalCase` with `SCREAMING_SNAKE_CASE` values (`ADR-009`).
- **Constraints:**
  - Primary Key: `pk_<table_name>` (column `id`)
  - Foreign Key: `fk_<table_name>_<foreign_table>_<column>`
  - Unique Constraint: `uq_<table_name>_<columns>`
  - Index: `idx_<table_name>_<columns>`
  - Check Constraint: `chk_<table_name>_<rule>`

### 2.5 Deletion & Retention Policy

To preserve unbroken financial, order, and audit history, table deletion behaviors are categorized into three explicit tiers:

| Deletion Tier | Behavior | Applied Tables | Foreign Key Rule |
|---|---|---|---|
| **1. Append-Only / Immutable** | Deletion and in-place updates strictly forbidden via triggers. Corrections require new compensating rows. | `order_event_timeline`, `payment_webhook_events`, `cod_order_liability_entries`, `cod_remittance_corrections`, `settlement_line_items`, `settlement_adjustments`, `exceptional_remedy_records`, `price_change_logs`, `audit_log_entries` | `ON DELETE RESTRICT` |
| **2. Status-Based Deactivation** | Soft-deactivation via `status` or `is_active` flags. Rows are never deleted. | `users`, `buyer_profiles`, `staff_profiles`, `rider_profiles`, `vendors`, `stores`, `catalogs`, `categories`, `products`, `orders`, `deliveries`, `payments`, `refunds`, `rider_cod_wallets`, `cod_remittances`, `settlement_cycles`, `vendor_settlements`, `rider_settlements`, `support_tickets` | `ON DELETE RESTRICT` / `NO ACTION` |
| **3. Ephemeral / Cascade Permitted** | Hard-deletion permitted for draft, session, or tightly owned child data. | `carts`, `cart_items` (on cart clear), `cart_item_addons`, `auth_sessions` (when revoked), `otp_requests` (after consumption/expiry), `store_delivery_zones` (on store drop) | `ON DELETE CASCADE` from owning parent |

---

## 3. Physical Schema Specification by Domain

Duggu comprises **48 physical relational tables** across 13 core domain modules plus 1 cross-cutting idempotency table.

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          PHYSICAL RELATIONAL TABLE INVENTORY                           │
├───────────────────────┬────────────────────────┬───────────────────────────────────────┤
│ 1. Identity & Access  │ 2. Geography & Service │ 3. Vendor & Store                     │
│  • users              │  • service_zones       │  • vendors                            │
│  • buyer_profiles     │  • delivery_addresses  │  • stores                             │
│  • staff_profiles     │  • store_delivery_zones│  • store_users                        │
│  • rider_profiles     │                        │  • store_operational_logs            │
│  • auth_sessions      │                        │                                       │
│  • otp_requests       │                        │                                       │
│  • account_status_logs│                        │                                       │
├───────────────────────┼────────────────────────┼───────────────────────────────────────┤
│ 4. Catalog & Menu     │ 5. Cart & Pre-Checkout │ 6. Order Management                   │
│  • catalogs           │  • carts               │  • orders                             │
│  • categories         │  • cart_items          │  • order_items                        │
│  • products           │  • cart_item_addons    │  • order_event_timeline               │
│  • product_variants   │                        │                                       │
│  • product_addons     │                        │                                       │
│  • price_change_logs  │                        │                                       │
├───────────────────────┼────────────────────────┼───────────────────────────────────────┤
│ 7. Delivery & Dispatch│ 8. Payments & Refunds  │ 9. COD Reconciliation                 │
│  • deliveries         │  • payments            │  • rider_cod_wallets                  │
│  • rider_offers       │  • payment_attempts    │  • cod_order_liability_entries        │
│  • rider_telemetry    │  • payment_webhook_evts│  • cod_remittances                    │
│                       │  • refunds             │  • cod_remittance_corrections         │
├───────────────────────┼────────────────────────┼───────────────────────────────────────┤
│ 10. Settlements       │ 11. Support Tickets    │ 12. Notifications Engine              │
│  • settlement_cycles  │  • support_tickets     │  • notification_dispatches            │
│  • vendor_settlements │  • ticket_activities   │                                       │
│  • rider_settlements  │  • exceptional_remedies│ 13. Audit & Observability             │
│  • settl_line_items   │                        │  • audit_log_entries                  │
│  • settl_adjustments  │                        │                                       │
├───────────────────────┴────────────────────────┴───────────────────────────────────────┤
│ Cross-Cutting Foundation: idempotency_keys                                             │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 3.1 Domain 1: Identity & Access Management (`AuthModule`)

Governing Requirements: `AUTH-001` through `AUTH-015`, `D-027`, `D-043`, `D-056`.

#### Table 1.1: `users`
- **Purpose:** Canonical identity entity for all platform actors (Buyers, Vendors, Riders, Admin staff).
- **Columns:**
  - `id` UUID PK (`UUIDv7`)
  - `phone_number` VARCHAR(15) NOT NULL UNIQUE (E.164 format, e.g. `+919876543210`)
  - `user_type` UserType NOT NULL (`BUYER`, `VENDOR_USER`, `RIDER`, `ADMIN`)
  - `status` UserStatus NOT NULL DEFAULT `ACTIVE` (`ACTIVE`, `SUSPENDED`, `DISABLED`)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Indexes:** `idx_users_phone` (`phone_number`), `idx_users_type_status` (`user_type`, `status`).
- **Deletion:** Deactivation only (`status = DISABLED`). Never hard-deleted.

#### Table 1.2: `buyer_profiles`
- **Purpose:** Customer-specific profile information.
- **Columns:**
  - `id` UUID PK
  - `user_id` UUID NOT NULL UNIQUE FK `users(id)` ON DELETE RESTRICT
  - `full_name` VARCHAR(100) NOT NULL
  - `email` VARCHAR(255) NULL
  - `is_phone_verified` BOOLEAN NOT NULL DEFAULT TRUE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 1.3: `staff_profiles`
- **Purpose:** Admin and operations staff role assignments per `D-043`.
- **Columns:**
  - `id` UUID PK
  - `user_id` UUID NOT NULL UNIQUE FK `users(id)` ON DELETE RESTRICT
  - `admin_role` AdminRole NOT NULL (`SUPER_ADMIN`, `OPS_ADMIN`, `SUPPORT_ADMIN`, `CATALOG_ADMIN`, `FINANCE_ADMIN`)
  - `department` VARCHAR(100) NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 1.4: `rider_profiles`
- **Purpose:** Delivery partner profile, vehicle info, and availability state (`D-026`).
- **Columns:**
  - `id` UUID PK
  - `user_id` UUID NOT NULL UNIQUE FK `users(id)` ON DELETE RESTRICT
  - `full_name` VARCHAR(100) NOT NULL
  - `vehicle_type` RiderVehicleType NOT NULL (`BIKE`, `SCOOTER`, `CYCLE`)
  - `vehicle_number` VARCHAR(20) NULL
  - `onboarding_status` RiderOnboardingStatus NOT NULL DEFAULT `PENDING_VERIFICATION`
  - `is_available` BOOLEAN NOT NULL DEFAULT FALSE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 1.5: `auth_sessions`
- **Purpose:** Active JWT/refresh session tracking and device binding (`AUTH-008`).
- **Columns:**
  - `id` UUID PK
  - `user_id` UUID NOT NULL FK `users(id)` ON DELETE CASCADE
  - `token_hash` VARCHAR(64) NOT NULL UNIQUE (SHA-256 hash of refresh token)
  - `device_id` VARCHAR(100) NULL
  - `client_ip` VARCHAR(45) NULL
  - `user_agent` VARCHAR(255) NULL
  - `expires_at` TIMESTAMPTZ NOT NULL
  - `is_revoked` BOOLEAN NOT NULL DEFAULT FALSE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Indexes:** `idx_auth_sessions_user_revoked` (`user_id`, `is_revoked`).

#### Table 1.6: `otp_requests`
- **Purpose:** Transient OTP request rate limiting, hash storage, and attempt tracking (`AUTH-002`, `AUTH-005`).
- **Columns:**
  - `id` UUID PK
  - `phone_number` VARCHAR(15) NOT NULL
  - `otp_hash` VARCHAR(64) NOT NULL (Argon2id/Bcrypt hash; never plaintext)
  - `attempts_remaining` INT NOT NULL DEFAULT 3
  - `expires_at` TIMESTAMPTZ NOT NULL (default T+5 minutes)
  - `resend_available_at` TIMESTAMPTZ NOT NULL (default T+60s cool-down)
  - `is_consumed` BOOLEAN NOT NULL DEFAULT FALSE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Indexes:** `idx_otp_requests_phone` (`phone_number`, `is_consumed`, `expires_at`).

#### Table 1.7: `account_status_logs`
- **Purpose:** Audit log for account suspension, disabling, and reactivation (`AUTH-011`).
- **Columns:**
  - `id` UUID PK
  - `user_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `from_status` UserStatus NOT NULL
  - `to_status` UserStatus NOT NULL
  - `changed_by_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `reason` TEXT NOT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Indexes:** `idx_account_logs_user` (`user_id`, `created_at`).

---

### 3.2 Domain 2: Geography & Serviceability (`ServiceabilityModule`)

Governing Requirements: `SVC-001` through `SVC-013`, `D-010`, `D-023`, `D-031`, `D-046`.

#### Table 2.1: `service_zones`
- **Purpose:** Defined municipal service boundaries (e.g., Hisar city geofence) per `SVC-001`.
- **Columns:**
  - `id` UUID PK
  - `zone_code` VARCHAR(50) NOT NULL UNIQUE (e.g. `HISAR_MUNICIPAL`)
  - `name` VARCHAR(100) NOT NULL
  - `boundary` `geometry(Polygon, 4326)` NOT NULL (PostGIS spatial polygon)
  - `status` ServiceZoneStatus NOT NULL DEFAULT `ACTIVE` (`ACTIVE`, `INACTIVE`)
  - `config` JSONB NOT NULL DEFAULT '{}'
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Spatial Index:** `idx_service_zones_boundary_gist` USING GIST (`boundary`).

#### Table 2.2: `delivery_addresses`
- **Purpose:** Customer saved delivery addresses with verified geographic coordinates (`SVC-002`).
- **Columns:**
  - `id` UUID PK
  - `buyer_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `label` AddressLabel NOT NULL DEFAULT `HOME` (`HOME`, `WORK`, `OTHER`)
  - `address_line1` VARCHAR(255) NOT NULL (House/Flat/Floor)
  - `address_line2` VARCHAR(255) NULL (Street/Sector)
  - `landmark` VARCHAR(255) NULL
  - `location` `geometry(Point, 4326)` NOT NULL (WGS84 Lat/Long point)
  - `contact_name` VARCHAR(100) NOT NULL
  - `contact_phone` VARCHAR(15) NOT NULL
  - `is_default` BOOLEAN NOT NULL DEFAULT FALSE
  - `is_serviceable` BOOLEAN NOT NULL DEFAULT TRUE
  - `service_zone_id` UUID NULL FK `service_zones(id)` ON DELETE SET NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Spatial Index:** `idx_delivery_addresses_location_gist` USING GIST (`location`).
- **Partial Unique Index:** `uq_delivery_addresses_default_buyer` (`buyer_id`) WHERE `is_default = TRUE`.

#### Table 2.3: `store_delivery_zones`
- **Purpose:** Store-specific delivery radius or polygon configuration (`SVC-003`).
- **Columns:**
  - `id` UUID PK
  - `store_id` UUID NOT NULL UNIQUE FK `stores(id)` ON DELETE CASCADE
  - `service_type` StoreServiceType NOT NULL DEFAULT `ZONE_BASED`
  - `radius_km` NUMERIC(5, 2) NULL
  - `custom_boundary` `geometry(Polygon, 4326)` NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

---

### 3.3 Domain 3: Vendor & Store Operations (`StoresModule`)

Governing Requirements: `01-VENDOR-SPEC.md`, `01-ADMIN-SPEC.md`, `D-003`, `D-011`, `D-022`, `D-025`, `D-035`.

#### Table 3.1: `vendors`
- **Purpose:** Legal business merchant entity onboarded manually by Admin (`D-025`).
- **Columns:**
  - `id` UUID PK
  - `business_name` VARCHAR(150) NOT NULL
  - `legal_entity_name` VARCHAR(150) NOT NULL
  - `pan_number` VARCHAR(10) NULL
  - `gstin` VARCHAR(15) NULL (deferred compliance per `D-048`)
  - `contact_email` VARCHAR(255) NULL
  - `contact_phone` VARCHAR(15) NOT NULL
  - `status` VendorStatus NOT NULL DEFAULT `ONBOARDING` (`ONBOARDING`, `ACTIVE`, `SUSPENDED`)
  - `created_by_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 3.2: `stores`
- **Purpose:** Physical storefront operating in Hisar under a Vendor parent.
- **Columns:**
  - `id` UUID PK
  - `vendor_id` UUID NOT NULL FK `vendors(id)` ON DELETE RESTRICT
  - `name` VARCHAR(150) NOT NULL
  - `store_type` StoreType NOT NULL (`RESTAURANT`, `GROCERY`, `BAKERY`, `GENERAL`)
  - `location` `geometry(Point, 4326)` NOT NULL (Physical store Lat/Long)
  - `address_text` TEXT NOT NULL
  - `service_zone_id` UUID NOT NULL FK `service_zones(id)` ON DELETE RESTRICT
  - `operational_status` StoreOperationalStatus NOT NULL DEFAULT `CLOSED` (`OPEN`, `CLOSED`, `PAUSED` per `D-035`)
  - `preparation_time_minutes` INT NOT NULL DEFAULT 20
  - `min_order_value_paise` BIGINT NOT NULL DEFAULT 0 (paise per `D-030`)
  - `commission_percentage` NUMERIC(5, 2) NOT NULL DEFAULT 1.00 (1.0% per `D-022`)
  - `auto_close_time` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Spatial Index:** `idx_stores_location_gist` USING GIST (`location`).
- **Operational Index:** `idx_stores_zone_status` (`service_zone_id`, `operational_status`).

#### Table 3.3: `store_users`
- **Purpose:** Merchant staff access bindings to individual storefronts.
- **Columns:**
  - `id` UUID PK
  - `store_id` UUID NOT NULL FK `stores(id)` ON DELETE CASCADE
  - `user_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `role` StoreStaffRole NOT NULL DEFAULT `STORE_STAFF` (`STORE_MANAGER`, `STORE_STAFF`)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Unique Constraint:** `UNIQUE(store_id, user_id)`.

#### Table 3.4: `store_operational_logs`
- **Purpose:** History of store open/closed toggle events for compliance & SLA tracking (`D-035`).
- **Columns:**
  - `id` UUID PK
  - `store_id` UUID NOT NULL FK `stores(id)` ON DELETE CASCADE
  - `from_status` StoreOperationalStatus NOT NULL
  - `to_status` StoreOperationalStatus NOT NULL
  - `changed_by_user_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `reason` VARCHAR(255) NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

---

### 3.4 Domain 4: Catalog & Menu Governance (`CatalogModule`)

Governing Requirements: `CAT-001` through `CAT-015`, `D-017`, `D-036`, `D-037`, `D-038`.

#### Table 4.1: `catalogs`
- **Purpose:** Store menu/catalog container.
- **Columns:**
  - `id` UUID PK
  - `store_id` UUID NOT NULL UNIQUE FK `stores(id)` ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `is_active` BOOLEAN NOT NULL DEFAULT TRUE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 4.2: `categories`
- **Purpose:** Categorical grouping within a catalog (e.g. "Main Course", "Dairy", "Beverages").
- **Columns:**
  - `id` UUID PK
  - `catalog_id` UUID NOT NULL FK `catalogs(id)` ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `sort_order` INT NOT NULL DEFAULT 0
  - `is_active` BOOLEAN NOT NULL DEFAULT TRUE
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Index:** `idx_categories_catalog_sort` (`catalog_id`, `sort_order`).

#### Table 4.3: `products`
- **Purpose:** Master product / menu item created by Admin (`D-036`), availability-controlled by Vendor (`D-017`), with ±10% price guardrail (`D-037`).
- **Columns:**
  - `id` UUID PK
  - `catalog_id` UUID NOT NULL FK `catalogs(id)` ON DELETE CASCADE
  - `category_id` UUID NOT NULL FK `categories(id)` ON DELETE RESTRICT
  - `name` VARCHAR(150) NOT NULL
  - `description` TEXT NULL
  - `image_url` TEXT NULL (Admin uploaded per `D-036`)
  - `food_type` FoodType NOT NULL DEFAULT `NOT_APPLICABLE` (`VEG`, `NON_VEG`, `EGG`, `NOT_APPLICABLE`)
  - `pack_size_unit` VARCHAR(50) NULL (e.g., "500g", "1L", "Pack of 2")
  - `mrp_paise` BIGINT NOT NULL
  - `base_approved_price_paise` BIGINT NOT NULL (Admin baseline)
  - `current_selling_price_paise` BIGINT NOT NULL (Vendor price, restricted to ±10%)
  - `is_available` BOOLEAN NOT NULL DEFAULT TRUE (Availability-only per `D-017`)
  - `sort_order` INT NOT NULL DEFAULT 0
  - `created_by_admin_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `chk_products_vendor_price_guard`:
  `CHECK (current_selling_price_paise >= ROUND(base_approved_price_paise * 0.90) AND current_selling_price_paise <= ROUND(base_approved_price_paise * 1.10))`
- **Indexes:** `idx_products_catalog_avail` (`catalog_id`, `is_available`), `idx_products_category_sort` (`category_id`, `sort_order`).

#### Table 4.4: `product_variants`
- **Purpose:** Basic product sizing/portions (e.g. "Regular", "Large", "500ml") per `D-038`.
- **Columns:**
  - `id` UUID PK
  - `productId` UUID NOT NULL FK `products(id)` ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `price_delta_paise` BIGINT NOT NULL DEFAULT 0
  - `is_available` BOOLEAN NOT NULL DEFAULT TRUE
  - `sort_order` INT NOT NULL DEFAULT 0
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 4.5: `product_addons`
- **Purpose:** Simple restaurant customization add-ons (e.g. "Extra Cheese", "Dip") per `D-038`.
- **Columns:**
  - `id` UUID PK
  - `productId` UUID NOT NULL FK `products(id)` ON DELETE CASCADE
  - `name` VARCHAR(100) NOT NULL
  - `price_paise` BIGINT NOT NULL DEFAULT 0
  - `is_available` BOOLEAN NOT NULL DEFAULT TRUE
  - `sort_order` INT NOT NULL DEFAULT 0
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 4.6: `price_change_logs`
- **Purpose:** Append-only audit history of all product price adjustments (`D-037`, `CAT-008`).
- **Columns:**
  - `id` UUID PK
  - `product_id` UUID NOT NULL FK `products(id)` ON DELETE RESTRICT
  - `previous_price_paise` BIGINT NOT NULL
  - `new_price_paise` BIGINT NOT NULL
  - `percentage_delta` NUMERIC(5, 2) NOT NULL
  - `actor_user_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `actor_role` ActorRole NOT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by trigger `trg_immutable_price_change_logs`.

---

### 3.5 Domain 5: Cart & Pre-Checkout (`CartModule`)

Governing Requirements: `CART-001` through `CART-015`, `D-012`, `D-030`, `D-037`, `D-038`, `ORD-001`.

#### Table 5.1: `carts`
- **Purpose:** Single-store active shopping basket for a Buyer (`D-012`).
- **Columns:**
  - `id` UUID PK
  - `buyer_id` UUID NOT NULL UNIQUE FK `users(id)` ON DELETE CASCADE
  - `store_id` UUID NULL FK `stores(id)` ON DELETE SET NULL (Null when empty)
  - `delivery_address_id` UUID NULL FK `delivery_addresses(id)` ON DELETE SET NULL
  - `delivery_instruction_note` VARCHAR(200) NULL (Max 200 chars per `D-038`)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 5.2: `cart_items`
- **Purpose:** Line items within the active cart.
- **Columns:**
  - `id` UUID PK
  - `cart_id` UUID NOT NULL FK `carts(id)` ON DELETE CASCADE
  - `product_id` UUID NOT NULL FK `products(id)` ON DELETE RESTRICT
  - `selected_variant_id` UUID NULL FK `product_variants(id)` ON DELETE SET NULL
  - `quantity` INT NOT NULL DEFAULT 1
  - `item_note` VARCHAR(200) NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (quantity >= 1 AND quantity <= 99)`.

#### Table 5.3: `cart_item_addons`
- **Purpose:** Normalized junction table for add-ons selected on a cart item.
- **Columns:**
  - `id` UUID PK
  - `cart_item_id` UUID NOT NULL FK `cart_items(id)` ON DELETE CASCADE
  - `product_addon_id` UUID NOT NULL FK `product_addons(id)` ON DELETE RESTRICT
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Unique Constraint:** `UNIQUE(cart_item_id, product_addon_id)`.

---

### 3.6 Domain 6: Order Management (`OrdersModule`)

Governing Requirements: `ORD-001` through `ORD-018`, `CAN-001` through `CAN-015`, `D-019`, `D-021`, `D-032`, `D-045`, `D-049`, `D-050`, `D-051`, `D-058`, `D-062`, `D-063`, `D-064`.

#### Table 6.1: `orders`
- **Purpose:** Core operational order aggregate root. Captures immutable snapshots of buyer, store, pricing, address, and fulfillment milestone states.
- **Columns:**
  - `id` UUID PK (`UUIDv7`)
  - `order_reference` VARCHAR(32) NOT NULL UNIQUE (e.g. `ORD-20260829-AB12`)
  - `buyer_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `store_id` UUID NOT NULL FK `stores(id)` ON DELETE RESTRICT
  - `delivery_address_id` UUID NULL FK `delivery_addresses(id)` ON DELETE SET NULL
  - `store_name_snapshot` VARCHAR(150) NOT NULL
  - `store_address_snapshot` TEXT NOT NULL
  - `store_location_snapshot` `geometry(Point, 4326)` NOT NULL
  - `buyer_phone_snapshot` VARCHAR(15) NOT NULL
  - `buyer_name_snapshot` VARCHAR(100) NOT NULL
  - `delivery_address_snapshot` JSONB NOT NULL
  - `status` OrderStatus NOT NULL DEFAULT `PLACED`
  - `payment_method` PaymentMethod NOT NULL (`ONLINE_PREPAID`, `COD`)
  - `items_subtotal_paise` BIGINT NOT NULL
  - `delivery_fee_paise` BIGINT NOT NULL DEFAULT 0 (₹0 at launch per `D-030`)
  - `taxes_paise` BIGINT NOT NULL DEFAULT 0 (Tax snapshot per `D-048`)
  - `total_payable_paise` BIGINT NOT NULL
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `delivery_instruction_note` VARCHAR(200) NULL
  - `placed_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `vendor_accepted_at` TIMESTAMPTZ NULL
  - `vendor_ready_at` TIMESTAMPTZ NULL
  - `picked_up_at` TIMESTAMPTZ NULL (Authoritative physical handover per `D-059`)
  - `delivered_at` TIMESTAMPTZ NULL (Customer OTP confirmed per `D-041`)
  - `terminal_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraints:** `chk_orders_amounts_non_negative`:
  `CHECK (items_subtotal_paise >= 0 AND delivery_fee_paise >= 0 AND taxes_paise >= 0 AND total_payable_paise >= 0)`.
- **Indexes:** `idx_orders_buyer_created` (`buyer_id`, `created_at`), `idx_orders_store_status` (`store_id`, `status`), `idx_orders_status_placed` (`status`, `placed_at`).

#### Table 6.2: `order_items`
- **Purpose:** Ordered line items with immutable price, product, variant, and addon snapshots.
- **Columns:**
  - `id` UUID PK
  - `order_id` UUID NOT NULL FK `orders(id)` ON DELETE RESTRICT
  - `product_id` UUID NOT NULL FK `products(id)` ON DELETE RESTRICT
  - `product_name_snapshot` VARCHAR(150) NOT NULL
  - `quantity` INT NOT NULL
  - `unit_price_paise` BIGINT NOT NULL
  - `total_price_paise` BIGINT NOT NULL
  - `item_note` VARCHAR(200) NULL
  - `variant_snapshot` JSONB NULL
  - `addons_snapshot` JSONB NULL
  - `item_status` OrderItemStatus NOT NULL DEFAULT `FULFILLABLE` (`FULFILLABLE`, `CANCELLED_OUT_OF_STOCK` per `D-018`/`D-058`)
  - `cancelled_at` TIMESTAMPTZ NULL
  - `cancellation_reason` TEXT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (quantity > 0 AND unit_price_paise >= 0 AND total_price_paise >= 0)`.

#### Table 6.3: `order_event_timeline`
- **Purpose:** Append-only chronological audit timeline of all order status transitions, triggers, actors, and reasons (`D-045`, `D-062`, `ORD-016`).
- **Columns:**
  - `id` UUID PK
  - `order_id` UUID NOT NULL FK `orders(id)` ON DELETE RESTRICT
  - `event_name` VARCHAR(100) NOT NULL
  - `from_status` VARCHAR(50) NULL
  - `to_status` VARCHAR(50) NOT NULL
  - `actor_user_id` UUID NULL FK `users(id)` ON DELETE RESTRICT
  - `actor_role` ActorRole NOT NULL
  - `reason_or_trigger` TEXT NULL (Mandatory for cancellations/rejections per `D-062`)
  - `payload` JSONB NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by database trigger `trg_immutable_order_event_timeline`.
- **Index:** `idx_order_event_timeline_order` (`order_id`, `created_at`).

---

### 3.7 Domain 7: Delivery & Dispatch (`DeliveryModule`)

Governing Requirements: `DEL-001` through `DEL-015`, `D-013`, `D-014`, `D-033`, `D-034`, `D-040`, `D-041`, `D-049`, `D-052`, `D-059`.

#### Table 7.1: `deliveries`
- **Purpose:** Delivery fulfillment aggregate root. Tracks rider assignment, store-to-customer route distance (`D-023`), and customer OTP verification (`D-041`).
- **Columns:**
  - `id` UUID PK
  - `order_id` UUID NOT NULL UNIQUE FK `orders(id)` ON DELETE RESTRICT
  - `store_id` UUID NOT NULL FK `stores(id)` ON DELETE RESTRICT
  - `rider_id` UUID NULL FK `users(id)` ON DELETE RESTRICT (Null until assigned)
  - `pickup_location` `geometry(Point, 4326)` NOT NULL (Store location)
  - `dropoff_location` `geometry(Point, 4326)` NOT NULL (Customer address location)
  - `route_distance_km` NUMERIC(6, 2) NOT NULL (Auditable route distance for rider earnings per `D-023`)
  - `status` DeliveryStatus NOT NULL DEFAULT `UNASSIGNED`
  - `customer_delivery_otp_hash` VARCHAR(64) NOT NULL (SHA-256 hash of 4-digit customer OTP per `D-041`)
  - `otp_verified_at` TIMESTAMPTZ NULL
  - `failure_reason` TEXT NULL (Customer unavailable 15m wait per `D-040`)
  - `failure_reported_at` TIMESTAMPTZ NULL
  - `assigned_by_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `assigned_at` TIMESTAMPTZ NULL
  - `arrived_at_store_at` TIMESTAMPTZ NULL
  - `picked_up_at` TIMESTAMPTZ NULL (Handover timestamp per `D-059`)
  - `delivered_at` TIMESTAMPTZ NULL
  - `terminal_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Spatial Indexes:** `idx_deliveries_pickup_location_gist`, `idx_deliveries_dropoff_location_gist`.
- **Partial Unique Index:** `uq_deliveries_active_rider` (`rider_id`) WHERE `status IN ('ASSIGNED', 'ARRIVED_AT_STORE', 'PICKED_UP', 'OUT_FOR_DELIVERY')`.

#### Table 7.2: `rider_offers`
- **Purpose:** Timed 60-second dispatch offers sent sequentially to riders (max 3 offers per `D-033`).
- **Columns:**
  - `id` UUID PK
  - `delivery_id` UUID NOT NULL FK `deliveries(id)` ON DELETE CASCADE
  - `rider_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `offer_sequence` INT NOT NULL (1, 2, or 3 per `D-033`)
  - `status` RiderOfferStatus NOT NULL DEFAULT `PENDING` (`PENDING`, `ACCEPTED`, `REJECTED`, `EXPIRED`)
  - `offered_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `expires_at` TIMESTAMPTZ NOT NULL (T+60s)
  - `responded_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (offer_sequence >= 1 AND offer_sequence <= 3)`.
- **Partial Unique Index:** `uq_rider_offers_active_delivery` (`delivery_id`) WHERE `status IN ('PENDING', 'ACCEPTED')`.

#### Table 7.3: `rider_telemetry`
- **Purpose:** Periodic GPS location pings from online riders for proximity dispatching.
- **Columns:**
  - `id` UUID PK
  - `rider_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `current_location` `geometry(Point, 4326)` NOT NULL
  - `is_online` BOOLEAN NOT NULL DEFAULT TRUE
  - `active_delivery_id` UUID NULL FK `deliveries(id)` ON DELETE SET NULL
  - `recorded_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Spatial Index:** `idx_rider_telemetry_location_gist` USING GIST (`current_location`).
- **Index:** `idx_rider_telemetry_rider_time` (`rider_id`, `recorded_at` DESC).

---

### 3.8 Domain 8: Payments & Refunds (`PaymentsModule`)

Governing Requirements: `PAY-001` through `PAY-019`, `CAN-001` through `CAN-015`, `D-015`, `D-020`, `D-050`, `D-051`, `D-058`, `D-060`, `D-061`.

#### Table 8.1: `payments`
- **Purpose:** Primary payment record linked 1:1 to an Order.
- **Columns:**
  - `id` UUID PK
  - `order_id` UUID NOT NULL UNIQUE FK `orders(id)` ON DELETE RESTRICT
  - `payment_method` PaymentMethod NOT NULL (`ONLINE_PREPAID`, `COD`)
  - `amount_paise` BIGINT NOT NULL
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `status` PaymentStatus NOT NULL DEFAULT `PENDING` (`PENDING`, `CAPTURED`, `FAILED`, `RECONCILED`)
  - `gateway_provider` VARCHAR(50) NULL (e.g. `RAZORPAY`, `CASHFREE`)
  - `gateway_order_id` VARCHAR(100) NULL
  - `captured_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (amount_paise > 0)`.
- **Partial Unique Index:** `uq_payments_captured_order` (`order_id`) WHERE `status = 'CAPTURED'`.

#### Table 8.2: `payment_attempts`
- **Purpose:** Granular log of individual gateway payment attempts, ensuring duplicate charge protection (`D-060`).
- **Columns:**
  - `id` UUID PK
  - `payment_id` UUID NOT NULL FK `payments(id)` ON DELETE RESTRICT
  - `attempt_number` INT NOT NULL
  - `idempotency_key` VARCHAR(100) NOT NULL UNIQUE (Client idempotency key per `D-060`)
  - `gateway_transaction_id` VARCHAR(100) NULL
  - `gateway_signature` TEXT NULL
  - `status` PaymentAttemptStatus NOT NULL DEFAULT `INITIATED` (`INITIATED`, `SUCCEEDED`, `FAILED`)
  - `error_code` VARCHAR(50) NULL
  - `error_message` TEXT NULL
  - `raw_response` JSONB NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 8.3: `payment_webhook_events`
- **Purpose:** Append-only log of raw gateway webhook events for tamper-proof auditing and replay protection (`PAY-005`, `D-060`).
- **Columns:**
  - `id` UUID PK
  - `gateway_provider` VARCHAR(50) NOT NULL
  - `event_id` VARCHAR(100) NOT NULL (Gateway event identifier)
  - `event_type` VARCHAR(100) NOT NULL
  - `payload` JSONB NOT NULL
  - `status` WebhookEventStatus NOT NULL DEFAULT `RECEIVED` (`RECEIVED`, `PROCESSED`, `IGNORED`, `FAILED`)
  - `processed_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Unique Constraint:** `UNIQUE(gateway_provider, event_id)`.
- **Immutability:** Protected by trigger `trg_immutable_payment_webhook_events`.

#### Table 8.4: `refunds`
- **Purpose:** Append-only refund transaction record for full cancellations, partial item unavailability (`D-018`), or Admin exceptional remedies (`D-068`).
- **Columns:**
  - `id` UUID PK
  - `refund_reference` VARCHAR(32) NOT NULL UNIQUE (e.g. `REF-20260829-XXXX`)
  - `payment_id` UUID NOT NULL FK `payments(id)` ON DELETE RESTRICT
  - `order_id` UUID NOT NULL FK `orders(id)` ON DELETE RESTRICT
  - `order_item_id` UUID NULL FK `order_items(id)` ON DELETE SET NULL (Populated for partial line-item refund per `D-018`)
  - `amount_paise` BIGINT NOT NULL
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `refund_type` RefundType NOT NULL (`FULL_ORDER_CANCELLATION`, `PARTIAL_ITEM_UNAVAILABLE`, `EXCEPTIONAL_ADMIN_REMEDY`)
  - `status` RefundStatus NOT NULL DEFAULT `PENDING` (`PENDING`, `SUCCEEDED`, `FAILED_ADMIN_FALLBACK`)
  - `reason` TEXT NOT NULL (Mandatory attribution per `D-062`)
  - `gateway_refund_id` VARCHAR(100) NULL
  - `authorized_by_user_id` UUID NULL FK `users(id)` ON DELETE RESTRICT
  - `completed_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (amount_paise > 0)`.
- **Index:** `idx_refunds_order` (`order_id`), `idx_refunds_payment` (`payment_id`).

---

### 3.9 Domain 9: COD Reconciliation (`CodModule`)

Governing Requirements: `COD-001` through `COD-011`, `D-015`, `D-053`, `D-066`, `ADR-010`.

#### Table 9.1: `rider_cod_wallets`
- **Purpose:** Running COD cash liability tracker for each Rider (`D-066`).
- **Columns:**
  - `id` UUID PK
  - `rider_id` UUID NOT NULL UNIQUE FK `users(id)` ON DELETE RESTRICT
  - `running_cod_liability_paise` BIGINT NOT NULL DEFAULT 0 (Cached balance derived from ledger)
  - `remittance_threshold_paise` BIGINT NOT NULL DEFAULT 100000 (₹1,000 threshold per `D-066`)
  - `is_remittance_due` BOOLEAN NOT NULL DEFAULT FALSE
  - `last_remitted_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (running_cod_liability_paise >= 0 AND remittance_threshold_paise > 0)`.

#### Table 9.2: `cod_order_liability_entries`
- **Purpose:** Append-only ledger recording cash liability accrued upon customer-OTP confirmed delivery (`D-066`, `COD-001`).
- **Columns:**
  - `id` UUID PK
  - `wallet_id` UUID NOT NULL FK `rider_cod_wallets(id)` ON DELETE RESTRICT
  - `order_id` UUID NOT NULL UNIQUE FK `orders(id)` ON DELETE RESTRICT (Prevents duplicate liability accrual)
  - `delivery_id` UUID NOT NULL FK `deliveries(id)` ON DELETE RESTRICT
  - `rider_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `amount_paise` BIGINT NOT NULL
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `customer_otp_verified_at` TIMESTAMPTZ NOT NULL
  - `status` CodLiabilityStatus NOT NULL DEFAULT `OUTSTANDING` (`OUTSTANDING`, `REMITTED`, `RECOVERED_IN_SETTLEMENT`)
  - `settlement_line_item_id` UUID NULL (Linked when recovered in weekly settlement)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (amount_paise > 0)`.
- **Immutability:** Protected by trigger `trg_immutable_cod_order_liability`.

#### Table 9.3: `cod_remittances`
- **Purpose:** Rider remittance submissions via UPI, bank transfer, or cash deposit (`D-066`, `COD-004`).
- **Columns:**
  - `id` UUID PK
  - `remittance_reference` VARCHAR(32) NOT NULL UNIQUE (e.g. `REM-20260829-XXXX`)
  - `wallet_id` UUID NOT NULL FK `rider_cod_wallets(id)` ON DELETE RESTRICT
  - `rider_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `amount_paise` BIGINT NOT NULL
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `channel` CodPaymentChannel NOT NULL (`UPI`, `BANK_TRANSFER`, `PHYSICAL_CASH_DEPOSIT`)
  - `transaction_reference` VARCHAR(100) NOT NULL (Bank UTR or deposit receipt number)
  - `proof_document_url` TEXT NULL
  - `verification_status` CodRemittanceStatus NOT NULL DEFAULT `PENDING_VERIFICATION`
  - `verified_by_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL (Finance Admin per `D-066`)
  - `verified_at` TIMESTAMPTZ NULL
  - `rejection_reason` TEXT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `CHECK (amount_paise > 0)`.
- **Partial Unique Index:** `uq_cod_remittances_tx_ref` (`transaction_reference`) WHERE `verification_status != 'REJECTED'`.

#### Table 9.4: `cod_remittance_corrections`
- **Purpose:** Append-only audit record of any manual Admin correction to a remittance amount (`D-066`, `COD-009`).
- **Columns:**
  - `id` UUID PK
  - `remittance_id` UUID NOT NULL FK `cod_remittances(id)` ON DELETE RESTRICT
  - `previous_amount_paise` BIGINT NOT NULL
  - `corrected_amount_paise` BIGINT NOT NULL
  - `reason` TEXT NOT NULL
  - `admin_user_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by trigger `trg_immutable_cod_remittance_corrections`.

---

### 3.10 Domain 10: Settlements & Merchant Payouts (`SettlementsModule`)

Governing Requirements: `SET-001` through `SET-012`, `D-022`, `D-023`, `D-054`, `D-055`, `D-067`, `ADR-010`.

#### Table 10.1: `settlement_cycles`
- **Purpose:** Weekly settlement cycle period (Monday 00:00:00 IST to Sunday 23:59:59 IST per `D-067`).
- **Columns:**
  - `id` UUID PK
  - `cycle_code` VARCHAR(30) NOT NULL UNIQUE (e.g. `2026-W35-IST`)
  - `cycle_start_utc` TIMESTAMPTZ NOT NULL
  - `cycle_end_utc` TIMESTAMPTZ NOT NULL
  - `status` SettlementCycleStatus NOT NULL DEFAULT `OPEN` (`OPEN`, `PROCESSING`, `CALCULATED`, `CLOSED`)
  - `calculated_at` TIMESTAMPTZ NULL
  - `closed_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

#### Table 10.2: `vendor_settlements`
- **Purpose:** Immutable weekly statement and manual payout record for a Vendor (`D-054`, `D-067`).
- **Columns:**
  - `id` UUID PK
  - `settlement_reference` VARCHAR(32) NOT NULL UNIQUE (e.g. `SET-V-2026W35-XXXX`)
  - `cycle_id` UUID NOT NULL FK `settlement_cycles(id)` ON DELETE RESTRICT
  - `vendor_id` UUID NOT NULL FK `vendors(id)` ON DELETE RESTRICT
  - `gross_order_value_paise` BIGINT NOT NULL (Sum of delivered orders)
  - `commission_rate_bps` INT NOT NULL DEFAULT 100 (100 bps = 1.00% per `D-022`)
  - `commission_deducted_paise` BIGINT NOT NULL
  - `adjustments_paise` BIGINT NOT NULL DEFAULT 0
  - `net_payable_paise` BIGINT NOT NULL (Gross - Commission + Adjustments)
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `status` VendorSettlementStatus NOT NULL DEFAULT `PENDING_PAYOUT` (`PENDING_PAYOUT`, `PAID`, `DISPUTED`)
  - `payout_utr_ref` VARCHAR(100) NULL (Mandatory bank UTR for `PAID` status per `D-067`)
  - `paid_at` TIMESTAMPTZ NULL
  - `payout_recorded_by_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Unique Constraint:** `UNIQUE(cycle_id, vendor_id)` (Prevents duplicate settlement per vendor per cycle).
- **Check Constraint:** `chk_vendor_settlements_amounts`.

#### Table 10.3: `rider_settlements`
- **Purpose:** Immutable weekly statement, COD liability deduction, and manual payout record for a Rider (`D-055`, `D-067`).
- **Columns:**
  - `id` UUID PK
  - `settlement_reference` VARCHAR(32) NOT NULL UNIQUE (e.g. `SET-R-2026W35-XXXX`)
  - `cycle_id` UUID NOT NULL FK `settlement_cycles(id)` ON DELETE RESTRICT
  - `rider_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `total_completed_trips` INT NOT NULL
  - `total_route_km` NUMERIC(8, 2) NOT NULL
  - `base_rate_per_trip_paise` BIGINT NOT NULL DEFAULT 1000 (₹10 base per `D-023`)
  - `distance_rate_per_km_paise` BIGINT NOT NULL DEFAULT 200 (₹2/km per `D-023`)
  - `base_earnings_paise` BIGINT NOT NULL (Trips * ₹10)
  - `distance_earnings_paise` BIGINT NOT NULL (Km * ₹2)
  - `gross_earnings_paise` BIGINT NOT NULL (Base + Distance)
  - `cod_liability_recovered_paise` BIGINT NOT NULL DEFAULT 0 (`COD Recovery from Rider Earnings` per `D-066`)
  - `adjustments_paise` BIGINT NOT NULL DEFAULT 0
  - `net_payout_paise` BIGINT NOT NULL (Gross - COD Recovered + Adjustments)
  - `currency` VARCHAR(3) NOT NULL DEFAULT 'INR'
  - `status` RiderSettlementStatus NOT NULL DEFAULT `PENDING_PAYOUT` (`PENDING_PAYOUT`, `PAID`, `WITHHELD_DELINQUENT` per `D-067`)
  - `payout_utr_ref` VARCHAR(100) NULL (Mandatory bank UTR for `PAID` status)
  - `paid_at` TIMESTAMPTZ NULL
  - `payout_recorded_by_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `withheld_reason` TEXT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Unique Constraint:** `UNIQUE(cycle_id, rider_id)`.
- **Check Constraint:** `chk_rider_settlements_amounts`.

#### Table 10.4: `settlement_line_items`
- **Purpose:** Granular line items linking individual delivered orders and trips to weekly settlements (`SET-003`).
- **Columns:**
  - `id` UUID PK
  - `cycle_id` UUID NOT NULL FK `settlement_cycles(id)` ON DELETE RESTRICT
  - `vendor_settlement_id` UUID NULL FK `vendor_settlements(id)` ON DELETE CASCADE
  - `rider_settlement_id` UUID NULL FK `rider_settlements(id)` ON DELETE CASCADE
  - `order_id` UUID NULL FK `orders(id)` ON DELETE RESTRICT
  - `delivery_id` UUID NULL FK `deliveries(id)` ON DELETE RESTRICT
  - `item_type` SettlementLineItemType NOT NULL (`VENDOR_ORDER_PAYOUT`, `RIDER_TRIP_BASE`, `RIDER_TRIP_DISTANCE`, `COD_RECOVERY_DEDUCTION`)
  - `amount_paise` BIGINT NOT NULL
  - `delivered_at_snapshot` TIMESTAMPTZ NOT NULL (OTP delivery timestamp anchor per `D-067`)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by trigger `trg_immutable_settlement_line_items`.

#### Table 10.5: `settlement_adjustments`
- **Purpose:** Append-only audit record of manual Finance Admin dispute adjustments (`D-067`, `SET-007`).
- **Columns:**
  - `id` UUID PK
  - `vendor_settlement_id` UUID NULL FK `vendor_settlements(id)` ON DELETE CASCADE
  - `rider_settlement_id` UUID NULL FK `rider_settlements(id)` ON DELETE CASCADE
  - `amount_paise` BIGINT NOT NULL (Signed integer delta)
  - `reason` TEXT NOT NULL
  - `authorized_by_admin_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by trigger `trg_immutable_settlement_adjustments`.

---

### 3.11 Domain 11: Support Ticket Management (`SupportModule`)

Governing Requirements: `SUP-001` through `SUP-014`, `D-024`, `D-044`, `D-068`.

#### Table 11.1: `support_tickets`
- **Purpose:** Centralized support ticket aggregate root across 6 categories with Normal (4h) and Urgent (10m) SLAs (`D-044`, `D-068`).
- **Columns:**
  - `id` UUID PK
  - `ticket_reference` VARCHAR(32) NOT NULL UNIQUE (e.g. `SUP-20260829-XXXX`)
  - `buyer_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `order_id` UUID NULL FK `orders(id)` ON DELETE SET NULL (Carries full order context per `D-068`)
  - `category` SupportTicketCategory NOT NULL (`ORDER`, `PAYMENT_REFUND`, `DELIVERY`, `PRODUCT_FOOD`, `ACCOUNT`, `OTHER`)
  - `priority` SupportTicketPriority NOT NULL DEFAULT `NORMAL` (`NORMAL`, `URGENT`)
  - `status` SupportTicketStatus NOT NULL DEFAULT `OPEN` (`OPEN`, `IN_PROGRESS`, `WAITING_ON_BUYER`, `WAITING_ON_VENDOR_RIDER`, `RESOLVED`, `CLOSED`)
  - `assigned_admin_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `sla_first_review_due_at` TIMESTAMPTZ NOT NULL (10m for Urgent, 4 business hours for Normal)
  - `sla_first_review_completed_at` TIMESTAMPTZ NULL
  - `sla_status` SupportSlaStatus NOT NULL DEFAULT `WITHIN_TARGET` (`WITHIN_TARGET`, `APPROACHING_BREACH`, `BREACHED`)
  - `resolved_at` TIMESTAMPTZ NULL
  - `closed_at` TIMESTAMPTZ NULL
  - `reopened_at` TIMESTAMPTZ NULL (Valid reopening preserves history per `D-068`)
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Check Constraint:** `chk_support_tickets_sla_dates`.
- **Indexes:** `idx_support_tickets_buyer` (`buyer_id`, `status`), `idx_support_tickets_status_prio` (`status`, `priority`), `idx_support_tickets_sla` (`sla_status`, `sla_first_review_due_at`).

#### Table 11.2: `ticket_activities`
- **Purpose:** Full chronological thread of customer messages, public staff replies, internal notes, escalations, and status transitions (`SUP-002`, `D-068`).
- **Columns:**
  - `id` UUID PK
  - `ticket_id` UUID NOT NULL FK `support_tickets(id)` ON DELETE CASCADE
  - `activity_type` TicketActivityType NOT NULL
  - `author_user_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `author_role` ActorRole NOT NULL
  - `message_text` TEXT NOT NULL
  - `is_public_to_buyer` BOOLEAN NOT NULL DEFAULT FALSE (False for internal coordination notes per `D-068`)
  - `payload` JSONB NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Index:** `idx_ticket_activities_ticket_time` (`ticket_id`, `created_at`).

#### Table 11.3: `exceptional_remedy_records`
- **Purpose:** Append-only audit record for exceptional financial remedies authorized by Finance/Super Admin (`D-068`, `SUP-007`).
- **Columns:**
  - `id` UUID PK
  - `ticket_id` UUID NOT NULL FK `support_tickets(id)` ON DELETE RESTRICT
  - `order_id` UUID NOT NULL FK `orders(id)` ON DELETE RESTRICT
  - `refund_id` UUID NULL FK `refunds(id)` ON DELETE SET NULL
  - `remedy_type` ExceptionalRemedyType NOT NULL (`REFUND_CHARGE_EXCEPTION`, `GOODWILL_PAYOUT_SUPERADMIN`)
  - `amount_paise` BIGINT NOT NULL
  - `justification_reason` TEXT NOT NULL
  - `authorized_by_admin_id` UUID NOT NULL FK `users(id)` ON DELETE RESTRICT
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by trigger `trg_immutable_exceptional_remedy_records`.

---

### 3.12 Domain 12: Notification & Communications (`NotificationsModule`)

Governing Requirements: `D-042`, `D-056`, `ORD-015`, `DEL-009`, `PAY-015`, `CAN-012`, `SUP-011`.

#### Table 12.1: `notification_dispatches`
- **Purpose:** Asynchronous notification outbox and delivery receipts for Push, SMS, and Email channels.
- **Columns:**
  - `id` UUID PK
  - `recipient_user_id` UUID NOT NULL FK `users(id)` ON DELETE CASCADE
  - `channel` NotificationChannel NOT NULL (`PUSH`, `SMS`, `EMAIL`)
  - `template_key` VARCHAR(100) NOT NULL
  - `payload` JSONB NOT NULL
  - `recipient_target` VARCHAR(255) NULL (Masked target; raw buyer phone never logged to riders per `D-056`)
  - `status` NotificationDispatchStatus NOT NULL DEFAULT `QUEUED` (`QUEUED`, `SENT`, `FAILED`, `DELIVERED`)
  - `attempts` INT NOT NULL DEFAULT 0
  - `last_error` TEXT NULL
  - `gateway_message_id` VARCHAR(100) NULL
  - `scheduled_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `sent_at` TIMESTAMPTZ NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
  - `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Indexes:** `idx_notification_status_sched` (`status`, `scheduled_at`), `idx_notification_user` (`recipient_user_id`, `created_at`).

---

### 3.13 Domain 13: Centralized Audit & Observability (`AuditModule`)

Governing Requirements: `D-045`, `D-062`, `D-066`, `D-067`, `ORD-016`, `DEL-014`, `PAY-007`, `CAN-013`, `SET-007`, `SUP-014`.

#### Table 13.1: `audit_log_entries`
- **Purpose:** Centralized, immutable, append-only chronological log of all administrative actions, overrides, and security events.
- **Columns:**
  - `id` UUID PK
  - `domain` VARCHAR(30) NOT NULL (e.g. `AUTH`, `SVC`, `CAT`, `ORD`, `DEL`, `PAY`, `COD`, `SET`, `SUP`)
  - `aggregate_id` VARCHAR(64) NOT NULL
  - `aggregate_type` VARCHAR(50) NOT NULL
  - `event_type` VARCHAR(100) NOT NULL
  - `initiator_user_id` UUID NULL FK `users(id)` ON DELETE SET NULL
  - `initiator_role` VARCHAR(50) NOT NULL
  - `action_reason` TEXT NULL
  - `before_state` JSONB NULL
  - `after_state` JSONB NULL
  - `client_ip` VARCHAR(45) NULL
  - `user_agent` VARCHAR(255) NULL
  - `correlation_id` VARCHAR(64) NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Immutability:** Protected by trigger `trg_immutable_audit_log_entries`.
- **Indexes:** `idx_audit_domain_agg` (`domain`, `aggregate_id`), `idx_audit_type_time` (`aggregate_type`, `created_at`), `idx_audit_correlation` (`correlation_id`).

---

### 3.14 Cross-Cutting Foundation: Durable Idempotency Store

Governing Requirements: `D-060`, `PAY-005`, `ORD-001`, `ADR-002`.

#### Table 14.1: `idempotency_keys`
- **Purpose:** Durable, database-backed idempotency protection for critical operations (checkout, payment creation, webhooks, refunds, settlement runs).
- **Columns:**
  - `id` UUID PK
  - `idempotency_key` VARCHAR(100) NOT NULL UNIQUE
  - `resource_type` VARCHAR(50) NOT NULL (e.g. `ORDER_CHECKOUT`, `PAYMENT_INTENT`, `WEBHOOK_EVENT`, `REFUND_EXECUTION`)
  - `resource_id` VARCHAR(64) NULL
  - `request_hash` VARCHAR(64) NOT NULL (SHA-256 of canonical request payload)
  - `response_status_code` INT NULL
  - `response_body` JSONB NULL
  - `status` IdempotencyStatus NOT NULL DEFAULT `PROCESSING` (`PROCESSING`, `COMPLETED`, `FAILED`)
  - `expires_at` TIMESTAMPTZ NOT NULL
  - `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- **Indexes:** `idx_idempotency_key_status` (`idempotency_key`, `status`), `idx_idempotency_expires` (`expires_at`).

---

## 4. Relational Ownership & Mutation Boundaries

To enforce the Modular Monolith encapsulation rules (`ADR-001`), the table below defines the authoritative **Write Authority** and permitted **Read Access** for every table in the schema:

| Table Name | Owning Domain Module | Write Authority (Direct Mutation) | Permitted Internal Readers (Queries) | Forbidden Direct Mutations |
|---|---|---|---|---|
| `users`, `buyer_profiles`, `staff_profiles`, `rider_profiles`, `auth_sessions`, `otp_requests`, `account_status_logs` | `AuthModule` | `AuthModule` only | All modules (via Auth DTOs / session guards) | Orders, Delivery, Payments, or Support modules cannot modify user statuses or profiles directly. |
| `service_zones`, `delivery_addresses`, `store_delivery_zones` | `ServiceabilityModule` | `ServiceabilityModule` only | `CartModule`, `OrdersModule`, `StoresModule`, `DeliveryModule` | Cart and Orders modules cannot mutate address coordinates. |
| `vendors`, `stores`, `store_users`, `store_operational_logs` | `StoresModule` | `StoresModule` only | `CatalogModule`, `CartModule`, `OrdersModule`, `DeliveryModule`, `SettlementsModule` | Delivery or Settlement modules cannot modify store commission rates or operational status. |
| `catalogs`, `categories`, `products`, `product_variants`, `product_addons`, `price_change_logs` | `CatalogModule` | `CatalogModule` only (Admin create, Vendor toggle/price) | `CartModule`, `OrdersModule`, `StoresModule` | Cart checkout or Orders cannot alter catalog master product rows. |
| `carts`, `cart_items`, `cart_item_addons` | `CartModule` | `CartModule` only | `OrdersModule` (during checkout order conversion) | Orders module cannot mutate cart items; it converts and clears the cart. |
| `orders`, `order_items`, `order_event_timeline` | `OrdersModule` | `OrdersModule` only | `DeliveryModule`, `PaymentsModule`, `SettlementsModule`, `SupportModule` | Payments cannot mark order `ACCEPTED`; Delivery cannot alter order line items or pricing. |
| `deliveries`, `rider_offers`, `rider_telemetry` | `DeliveryModule` | `DeliveryModule` only | `OrdersModule`, `SettlementsModule`, `CodModule`, `SupportModule` | Orders cannot alter dispatch offer timers; Support cannot assign riders without Ops command. |
| `payments`, `payment_attempts`, `payment_webhook_events`, `refunds` | `PaymentsModule` | `PaymentsModule` only | `OrdersModule`, `SettlementsModule`, `SupportModule` | Orders or Support cannot mark payments `CAPTURED` or refunds `SUCCEEDED` without gateway confirmation. |
| `rider_cod_wallets`, `cod_order_liability_entries`, `cod_remittances`, `cod_remittance_corrections` | `CodModule` | `CodModule` only | `DeliveryModule`, `SettlementsModule`, `SupportModule` | Settlement module cannot mutate COD liability without generating distinct settlement recovery entries. |
| `settlement_cycles`, `vendor_settlements`, `rider_settlements`, `settlement_line_items`, `settlement_adjustments` | `SettlementsModule` | `SettlementsModule` only | `OrdersModule`, `DeliveryModule`, `CodModule` | Changing store commission rates applies prospectively; cannot mutate past `PAID` settlement cycles. |
| `support_tickets`, `ticket_activities`, `exceptional_remedy_records` | `SupportModule` | `SupportModule` only | `OrdersModule`, `PaymentsModule`, `DeliveryModule` | Support cannot silently mutate financial transactions or accept orders on behalf of merchants. |
| `notification_dispatches` | `NotificationsModule` | `NotificationsModule` only | Background job consumers | Notification failure must never roll back or alter upstream order/payment state. |
| `audit_log_entries` | `AuditModule` | `AuditModule` only (Append-only) | Admin platform query services | Immutable; update and delete operations prohibited. |
| `idempotency_keys` | Shared Infrastructure | All modules via Idempotency Interceptor | All modules | Records are updated only during state completion or failure. |

---

## 5. State Machine Persistence & PostgreSQL Enums

The 8 core platform state machines (`01-DOMAIN-MODEL.md` §4) are mapped to native PostgreSQL `ENUM` types:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                          STATE MACHINE PERSISTENCE MAPPING                             │
├──────────────────────┬────────────────────────┬────────────────────────────────────────┤
│ State Machine        │ Owning Table & Column  │ PostgreSQL ENUM Values                 │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 1. Order Fulfillment │ `orders.status`        │ `PLACED`, `ACCEPTED`, `PREPARING`,     │
│                      │                        │ `READY_FOR_PICKUP`, `PICKED_UP`,       │
│                      │                        │ `OUT_FOR_DELIVERY`, `DELIVERED`,       │
│                      │                        │ `CANCELLED`, `REJECTED`, `FAILED`      │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 2. Delivery          │ `deliveries.status`    │ `UNASSIGNED`, `OFFERING`, `ASSIGNED`,  │
│    Lifecycle         │                        │ `ARRIVED_AT_STORE`, `PICKED_UP`,       │
│                      │                        │ `OUT_FOR_DELIVERY`, `DELIVERED`,       │
│                      │                        │ `FAILED`, `CANCELLED`                  │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 3. Rider Offer       │ `rider_offers.status`  │ `PENDING`, `ACCEPTED`,                 │
│                      │                        │ `REJECTED`, `EXPIRED`                  │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 4. Payment Lifecycle │ `payments.status`      │ `PENDING`, `CAPTURED`,                 │
│                      │                        │ `FAILED`, `RECONCILED`                 │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 5. Refund Lifecycle  │ `refunds.status`       │ `PENDING`, `SUCCEEDED`,                │
│                      │                        │ `FAILED_ADMIN_FALLBACK`                │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 6. COD Remittance    │ `cod_remittances       │ `PENDING_VERIFICATION`, `VERIFIED`,    │
│                      │  .verification_status` │ `REJECTED`, `CORRECTED`                │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 7. Settlement Cycle  │ `settlement_cycles     │ `OPEN`, `PROCESSING`,                  │
│                      │  .status`              │ `CALCULATED`, `CLOSED`                 │
├──────────────────────┼────────────────────────┼────────────────────────────────────────┤
│ 8. Support Ticket    │ `support_tickets       │ `OPEN`, `IN_PROGRESS`,                 │
│                      │  .status`              │ `WAITING_ON_BUYER`,                    │
│                      │                        │ `WAITING_ON_VENDOR_RIDER`,             │
│                      │                        │ `RESOLVED`, `CLOSED`                   │
└──────────────────────┴────────────────────────┴────────────────────────────────────────┘
```

---

## 6. Concurrency Control & Database Locking Model

To guarantee zero race conditions and protect multi-sided transactional invariants, Duggu implements the following database-level concurrency controls:

1. **Rider Offer Acceptance Race Protection (`DEL-003`, `D-033`):**
   - When a Rider accepts a 60-second offer, the backend opens an interactive transaction executing:
     ```sql
     SELECT id, status, expires_at FROM rider_offers 
     WHERE id = $offerId FOR UPDATE;
     ```
   - If `status != 'PENDING'` or `NOW() > expires_at`, the transaction aborts with `OFFER_EXPIRED`.
   - The partial unique index `uq_rider_offers_active_delivery` guarantees at the engine level that two simultaneous acceptances for the same delivery cannot both commit.
2. **Checkout Price Revalidation Gate (`CART-010`, `ORD-001`):**
   - During order creation, the transaction compares the submitted cart unit prices against current `products.current_selling_price_paise`. If a price changed within ±10% or an item became unavailable, the checkout transaction rolls back cleanly and returns `PRICE_CHANGED_REVALIDATION_REQUIRED`.
3. **Vendor Response vs Admin Override Concurrency (`ORD-003`, `D-063`):**
   - When Vendor accepts/rejects or Admin intervenes during the T+10..T+20 window, the service executes:
     ```sql
     SELECT id, status FROM orders WHERE id = $orderId FOR UPDATE;
     ```
   - If `status != 'PLACED'`, the subsequent action aborts cleanly without contradictory state transitions.
4. **Payment Webhook Idempotency & Duplicate Charge Prevention (`PAY-005`, `D-060`):**
   - Webhook processing locks on `uq_payment_webhook_events_provider_event` (`gateway_provider`, `event_id`). If an entry exists, the transaction returns HTTP 200 immediately without re-executing order confirmation.
   - The partial unique index `uq_payments_captured_order` (`order_id` WHERE `status = 'CAPTURED'`) guarantees that an order cannot be captured more than once.
5. **COD Liability Accrual & Duplicate Prevention (`D-066`, `COD-001`):**
   - Accruing COD cash liability executes within the delivery completion transaction. The unique constraint `cod_order_liability_entries.order_id` strictly prevents duplicate liability accruals for the same order.
6. **Settlement Batch Uniqueness (`D-067`, `SET-001`):**
   - The unique constraints `uq_vendor_settlements_cycle_vendor` (`cycle_id`, `vendor_id`) and `uq_rider_settlements_cycle_rider` (`cycle_id`, `rider_id`) prevent duplicate settlement snapshot generation for the same weekly cycle.

---

## 7. Authoritative Ledgers vs Derived Projections

To maintain complete accounting integrity while ensuring sub-millisecond query performance in mobile apps, the schema cleanly separates **authoritative append-only ledgers** from **cached summary projections**:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                     AUTHORITATIVE LEDGER VS CACHED PROJECTION MODEL                    │
├───────────────────────────────────────────┬────────────────────────────────────────────┤
|           AUTHORITATIVE LEDGER (SOURCE)   |          CACHED PROJECTION (DERIVED)       |
├───────────────────────────────────────────┼────────────────────────────────────────────┤
| 1. COD Liabilities:                       | 1. `rider_cod_wallets                      |
|    `cod_order_liability_entries`          |    .running_cod_liability_paise`           |
| 2. COD Remittances:                       |                                            |
|    `cod_remittances`                      | Reconciliation:                            |
| 3. Remittance Corrections:                | Liability = Σ(Delivered COD Orders)        |
|    `cod_remittance_corrections`           |           - Σ(Verified Remittances)        |
| 4. Settlement Deductions:                 |           - Σ(Settlement COD Recoveries)   |
|    `settlement_line_items`                |                                            |
├───────────────────────────────────────────┼────────────────────────────────────────────┤
| 1. Order Fulfillment Snapshot:            | 1. `orders.status`                         |
|    `order_event_timeline`                 |    (Current operational state for UI)      |
├───────────────────────────────────────────┼────────────────────────────────────────────┤
| 1. Vendor & Rider Trip Lines:             | 1. `vendor_settlements.net_payable_paise`  |
|    `settlement_line_items`                | 2. `rider_settlements.net_payout_paise`    |
| 2. Dispute Adjustments:                   |    (Pre-computed weekly payout snapshot)   |
|    `settlement_adjustments`               |                                            |
└───────────────────────────────────────────┴────────────────────────────────────────────┘
```

- **Reconciliation Engine:** A scheduled background job (`settlement-batch.queue`) mathematically recalculates all cached wallet balances against their append-only ledger entries, raising immediate alerts if any discrepancy is detected.

---

## 8. PostGIS Spatial Modeling & Geospatial Indexing

All geographic coordinates and service boundaries use the standard **EPSG:4326 (WGS 84)** spatial reference system:

1. **Spatial Types:**
   - Coordinate Points: `geometry(Point, 4326)` representing `(longitude, latitude)`. Used in `delivery_addresses.location`, `stores.location`, `deliveries.pickup_location`, `deliveries.dropoff_location`, and `rider_telemetry.current_location`.
   - Municipal Polygons: `geometry(Polygon, 4326)` representing geofence polygons. Used in `service_zones.boundary` and `store_delivery_zones.custom_boundary`.
2. **Spatial Queries & SQL Functions:**
   - Geofence Containment: `ST_Contains(service_zones.boundary, delivery_addresses.location)` verifies whether a delivery address lies within the active Hisar geofence (`SVC-001`).
   - Store Reachability: `ST_DWithin(stores.location::geography, delivery_addresses.location::geography, radius_meters)` verifies store delivery radius reachability (`SVC-003`).
   - Distance Calculation: `ST_Distance(stores.location::geography, delivery_addresses.location::geography) / 1000.0` calculates store-to-customer route distance in kilometers (`D-023`).
3. **GiST Spatial Indexing:** All spatial geometry columns are indexed with PostgreSQL GiST indexes (`idx_*_gist`) in `postgres-constraints.sql`, ensuring sub-millisecond containment queries across thousands of locations.

---

## 9. PII Classification & Data Security Governance

To comply with data protection regulations and preserve party privacy (`AUTH-014`, `D-056`), database columns are classified into six security tiers:

| Security Tier | Description & Handling | Classified Database Fields |
|---|---|---|
| **Tier 1: Sensitive Auth & Secrets** | Cryptographically hashed using Argon2id / SHA-256; never stored in plaintext; redacted from all application logs. | `users.phone_number` (encrypted at rest), `auth_sessions.token_hash`, `otp_requests.otp_hash`, `deliveries.customer_delivery_otp_hash` |
| **Tier 2: Personally Identifiable Info (PII)** | Accessible only to authorized roles on a need-to-know basis. Masked on rider/vendor interfaces. | `buyer_profiles.full_name`, `buyer_profiles.email`, `delivery_addresses.contact_name`, `delivery_addresses.contact_phone`, `orders.buyer_phone_snapshot`, `orders.buyer_name_snapshot` |
| **Tier 3: Financial & Commercial Data** | Append-only ledger protection; access restricted to Finance and Super Admin roles. | `vendors.pan_number`, `vendors.gstin`, `payments.amount_paise`, `refunds.amount_paise`, `rider_cod_wallets.*`, `vendor_settlements.*`, `rider_settlements.*` |
| **Tier 4: Operational Data** | Standard operational visibility across active dispatch, merchant, and buyer views. | `orders.status`, `order_items.*`, `deliveries.status`, `deliveries.route_distance_km`, `stores.operational_status`, `products.is_available` |
| **Tier 5: Audit & Security Logs** | Tamper-proof append-only storage; accessible to Super Admin and automated compliance reporting. | `order_event_timeline.*`, `payment_webhook_events.*`, `cod_remittance_corrections.*`, `settlement_adjustments.*`, `audit_log_entries.*` |
| **Tier 6: Public Catalog Data** | Publicly accessible through buyer discovery and store browsing endpoints. | `stores.name`, `stores.store_type`, `categories.name`, `products.name`, `products.description`, `products.image_url`, `products.current_selling_price_paise` |

- **Customer-Rider Phone Number Privacy (`D-056`):** Customer phone numbers are stored in `delivery_addresses` and snapshotted on `orders`, but are never exposed in Rider App API responses. Communication occurs exclusively through the central support workflow (`D-024`).

---

## 10. GST & Tax Extensibility (D-048)

Per `D-048`, exact GST and tax invoicing workflows are deferred to a dedicated compliance specification before production release. To ensure future compliance without breaking migrations:
1. `orders.taxes_paise` stores the aggregate tax snapshot calculated at order time.
2. `order_items.unit_price_paise` and `total_price_paise` store tax-inclusive selling prices.
3. `vendors.gstin` and `vendors.pan_number` store merchant tax identification numbers.
4. `settlement_line_items` and `vendor_settlements` maintain auditable commercial splits, providing all data required to generate future separate B2B invoices for vendor goods vs Duggu platform/delivery fees.

---

## 11. Search Infrastructure & Database Baseline

1. **Initial PostgreSQL Baseline:** MVP catalog search operates directly against PostgreSQL using trigram indexing (`pg_trgm`) and GIN indexes:
   ```sql
   CREATE EXTENSION IF NOT EXISTS "pg_trgm";
   CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);
   CREATE INDEX idx_stores_name_trgm ON stores USING GIN (name gin_trgm_ops);
   ```
2. **Search Decoupling:** Master catalog ownership remains strictly inside `CatalogModule`. An external search engine (e.g. Meilisearch, Elasticsearch) can consume `ProductCreatedEvent` and `ProductPriceUpdatedEvent` domain events later without altering the relational schema.

---

## 12. 155-Requirement Physical Schema Traceability Matrix

The table below maps all 155 approved requirements across all 11 requirement catalogs to their governing physical database entities and constraints:

| Requirement Catalog | Approved Requirement IDs | Governing Physical Database Tables | Critical Persistence & Integrity Rules |
|---|---|---|---|
| **Authentication (`AUTH`)** | `AUTH-001` through `AUTH-015` | `users`, `buyer_profiles`, `staff_profiles`, `rider_profiles`, `auth_sessions`, `otp_requests`, `account_status_logs` | E.164 phone uniqueness, hashed OTPs/tokens, role-bounded staff profiles (`D-043`), immutable status logs (`AUTH-011`). |
| **Serviceability (`SVC`)** | `SVC-001` through `SVC-013` | `service_zones`, `delivery_addresses`, `store_delivery_zones` | PostGIS `Polygon` geofencing (`SVC-001`), `Point` coordinates (`SVC-002`), GiST spatial indexing, single default address per buyer (`SVC-002`). |
| **Catalog (`CAT`)** | `CAT-001` through `CAT-015` | `catalogs`, `categories`, `products`, `product_variants`, `product_addons`, `price_change_logs` | Admin master catalog (`D-036`), availability-only grocery inventory (`D-017`), ±10% vendor price guard check constraint (`D-037`), append-only price logs. |
| **Cart (`CART`)** | `CART-001` through `CART-015` | `carts`, `cart_items`, `cart_item_addons` | Single-store cart binding (`D-012`), 1 active cart per buyer, quantity bounds (1..99), normalized addon junction table, max 200 char buyer notes (`D-038`). |
| **Order Lifecycle (`ORD`)** | `ORD-001` through `ORD-018` | `orders`, `order_items`, `order_event_timeline` | Immutable price/address snapshots, 7-step order milestones (`D-059`), out-of-stock item cancellations (`D-018`, `D-058`), append-only timeline trigger (`D-045`, `D-062`). |
| **Delivery Lifecycle (`DEL`)** | `DEL-001` through `DEL-015` | `deliveries`, `rider_offers`, `rider_telemetry` | Store-to-customer route distance (`D-023`), max 3 sequential 60s offers (`D-033`), customer delivery OTP hash (`D-041`), unique active rider delivery constraint. |
| **Payment Lifecycle (`PAY`)** | `PAY-001` through `PAY-019` | `payments`, `payment_attempts`, `payment_webhook_events`, `refunds` | Paise integer minor units (`ADR-008`), single captured payment per order (`D-060`), webhook idempotency (`PAY-005`), partial item & full refund records (`D-018`, `D-021`). |
| **Cancellation & Refund (`CAN`)** | `CAN-001` through `CAN-015` | `orders`, `order_items`, `order_event_timeline`, `refunds` | Human-initiated cancellation reasons (`D-062`), post-acceptance no-refund default (`D-050`), post-pickup lock (`D-064`), full vendor cancel refund (`D-051`). |
| **COD Reconciliation (`COD`)** | `COD-001` through `COD-011` | `rider_cod_wallets`, `cod_order_liability_entries`, `cod_remittances`, `cod_remittance_corrections` | Segregated COD liability ledger (`ADR-010`), ₹1,000 threshold (`D-066`), UPI/Bank/Cash remittances, append-only remittance correction audit (`COD-009`). |
| **Settlements (`SET`)** | `SET-001` through `SET-012` | `settlement_cycles`, `vendor_settlements`, `rider_settlements`, `settlement_line_items`, `settlement_adjustments` | Mon-Sun IST cycle (`D-067`), customer-OTP delivered qualification anchor, 1% vendor commission (`D-022`), ₹10+₹2/km rider pay (`D-023`), COD earnings recovery, bank UTR proof. |
| **Support Tickets (`SUP`)** | `SUP-001` through `SUP-014` | `support_tickets`, `ticket_activities`, `exceptional_remedy_records` | 6 ticket categories (`D-044`), 10m Urgent / 4h Normal SLAs (`D-068`), public vs internal notes, valid reopening, exceptional remedy audit records (`SUP-007`). |

---

## 13. Overengineering Review & Non-Goals Verification

Before final architectural sign-off, the schema was audited against the approved Non-Goals (`docs/03-NON-GOALS.md`) to verify zero scope creep or premature complexity:

- **No Dark Store or Warehouse Inventory:** Zero tables exist for warehouse bins, picking zones, packing stations, barcode scanners, or supplier replenishment (`03-NON-GOALS.md` §1).
- **No Exact Grocery Stock Quantities:** Grocery items utilize a single boolean `products.is_available` flag; no decrementing stock count columns exist (`03-NON-GOALS.md` §2, `D-017`).
- **No Grocery Substitution Workflows:** Post-order out-of-stock items transition to `CANCELLED_OUT_OF_STOCK` and trigger automatic partial refunds; no substitution replacement tables exist (`03-NON-GOALS.md` §2, `D-018`).
- **No Rider Batching or Pooled Orders:** Deliveries maintain a strict 1:1 binding with orders; multi-order batching tables are excluded (`03-NON-GOALS.md` §3).
- **No Loyalty Engine or Coupon Tables:** Promotions and complex discount coupon engines are excluded from MVP (`03-NON-GOALS.md` §4).
- **No Multi-Tenant SaaS Overhead:** The schema models a single client deployment for Hisar with configurable brand/commercial parameters; complex tenant isolation tables are excluded (`03-NON-GOALS.md` §6, `D-046`).
- **Normalized Relational Hygiene:** Conceptual arrays from early draft notes (such as `selected_addon_ids`) have been replaced with proper normalized relational tables (`cart_item_addons`, `settlement_line_items`) and structured JSONB snapshots where immutability is required.

---

## 14. Requirement Acceptance Gate

This physical relational database schema and Prisma data model specification is **Complete, Authoritative, and Approved** for Stage 5B.1. It provides an unbroken, verified data persistence foundation covering all 13 domain modules and all 155 approved requirements.
