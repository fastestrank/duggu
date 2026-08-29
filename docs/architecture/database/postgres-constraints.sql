-- ======================================================================================
-- Duggu — Canonical PostgreSQL & PostGIS Physical Constraints & Triggers Reference
-- ======================================================================================
-- Specification: docs/architecture/04-RELATIONAL-DATABASE-SCHEMA.md
-- Governing Decisions: D-071 (PostgreSQL/PostGIS), D-072 (Prisma + Raw SQL),
--                      D-075 (UUIDv7), D-076 (Paise Minor Units), D-077 (Enums), D-078 (Ledgers)
-- ======================================================================================

-- --------------------------------------------------------------------------------------
-- 1. Required PostgreSQL Extensions
-- --------------------------------------------------------------------------------------
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- --------------------------------------------------------------------------------------
-- 2. PostGIS Spatial Indexes (GiST)
-- --------------------------------------------------------------------------------------
-- Enables high-performance polygon containment (ST_Contains) and distance (ST_Distance)
-- queries that Prisma ORM cannot generate natively.

-- Zone boundaries for Hisar serviceability checks (SVC-001)
CREATE INDEX IF NOT EXISTS idx_service_zones_boundary_gist 
ON service_zones USING GIST (boundary);

-- Buyer delivery address coordinates for geofence validation (SVC-002, SVC-004)
CREATE INDEX IF NOT EXISTS idx_delivery_addresses_location_gist 
ON delivery_addresses USING GIST (location);

-- Store physical locations for reachability & route-distance evaluation (SVC-003, D-023)
CREATE INDEX IF NOT EXISTS idx_stores_location_gist 
ON stores USING GIST (location);

-- Store custom delivery zone polygons (if configured)
CREATE INDEX IF NOT EXISTS idx_store_delivery_zones_boundary_gist 
ON store_delivery_zones USING GIST (custom_boundary);

-- Delivery pickup and dropoff points for spatial reporting & dispatch routing (DEL-001)
CREATE INDEX IF NOT EXISTS idx_deliveries_pickup_location_gist 
ON deliveries USING GIST (pickup_location);

CREATE INDEX IF NOT EXISTS idx_deliveries_dropoff_location_gist 
ON deliveries USING GIST (dropoff_location);

-- Real-time rider location tracking for dispatch proximity queries (DEL-002)
CREATE INDEX IF NOT EXISTS idx_rider_telemetry_location_gist 
ON rider_telemetry USING GIST (current_location);


-- --------------------------------------------------------------------------------------
-- 3. Partial Unique Indexes (Critical Business Invariants)
-- --------------------------------------------------------------------------------------

-- 3.1 At most ONE active (PENDING or ACCEPTED) offer per delivery at any time (D-033, DEL-003)
CREATE UNIQUE INDEX IF NOT EXISTS uq_rider_offers_active_delivery 
ON rider_offers (delivery_id) 
WHERE status IN ('PENDING', 'ACCEPTED');

-- 3.2 At most ONE active delivery in-flight per rider (DEL-002, DEL-006)
CREATE UNIQUE INDEX IF NOT EXISTS uq_deliveries_active_rider 
ON deliveries (rider_id) 
WHERE status IN ('ASSIGNED', 'ARRIVED_AT_STORE', 'PICKED_UP', 'OUT_FOR_DELIVERY');

-- 3.3 At most ONE default address per buyer (SVC-002)
CREATE UNIQUE INDEX IF NOT EXISTS uq_delivery_addresses_default_buyer 
ON delivery_addresses (buyer_id) 
WHERE is_default = TRUE;

-- 3.4 At most ONE successfully CAPTURED payment per order (PAY-005, D-060)
CREATE UNIQUE INDEX IF NOT EXISTS uq_payments_captured_order 
ON payments (order_id) 
WHERE status = 'CAPTURED';

-- 3.5 Prevent duplicate remittance transaction references for non-rejected entries (D-066, COD-007)
CREATE UNIQUE INDEX IF NOT EXISTS uq_cod_remittances_tx_ref 
ON cod_remittances (transaction_reference) 
WHERE verification_status != 'REJECTED';

-- 3.6 Webhook idempotency: unique gateway event ID per provider (PAY-005, D-060)
CREATE UNIQUE INDEX IF NOT EXISTS uq_payment_webhook_events_provider_event 
ON payment_webhook_events (gateway_provider, event_id);


-- --------------------------------------------------------------------------------------
-- 4. Advanced CHECK Constraints (Integrity & Guardrails)
-- --------------------------------------------------------------------------------------

-- 4.1 Vendor ±10% Price Delta Guardrail (D-037, CAT-007)
-- Current selling price must remain within ±10% of the Admin-approved base price.
ALTER TABLE products 
DROP CONSTRAINT IF EXISTS chk_products_vendor_price_guard;

ALTER TABLE products 
ADD CONSTRAINT chk_products_vendor_price_guard 
CHECK (
    current_selling_price_paise >= ROUND(base_approved_price_paise * 0.90) 
    AND 
    current_selling_price_paise <= ROUND(base_approved_price_paise * 1.10)
);

-- 4.2 Non-Negative Monetary Amounts across all financial tables (ADR-008)
ALTER TABLE orders 
DROP CONSTRAINT IF EXISTS chk_orders_amounts_non_negative;

ALTER TABLE orders 
ADD CONSTRAINT chk_orders_amounts_non_negative 
CHECK (
    items_subtotal_paise >= 0 AND 
    delivery_fee_paise >= 0 AND 
    taxes_paise >= 0 AND 
    total_payable_paise >= 0
);

ALTER TABLE order_items 
DROP CONSTRAINT IF EXISTS chk_order_items_amounts_positive;

ALTER TABLE order_items 
ADD CONSTRAINT chk_order_items_amounts_positive 
CHECK (quantity > 0 AND unit_price_paise >= 0 AND total_price_paise >= 0);

ALTER TABLE payments 
DROP CONSTRAINT IF EXISTS chk_payments_amount_positive;

ALTER TABLE payments 
ADD CONSTRAINT chk_payments_amount_positive 
CHECK (amount_paise > 0);

ALTER TABLE refunds 
DROP CONSTRAINT IF EXISTS chk_refunds_amount_positive;

ALTER TABLE refunds 
ADD CONSTRAINT chk_refunds_amount_positive 
CHECK (amount_paise > 0);

ALTER TABLE rider_cod_wallets 
DROP CONSTRAINT IF EXISTS chk_cod_wallets_liability_non_negative;

ALTER TABLE rider_cod_wallets 
ADD CONSTRAINT chk_cod_wallets_liability_non_negative 
CHECK (running_cod_liability_paise >= 0 AND remittance_threshold_paise > 0);

ALTER TABLE cod_order_liability_entries 
DROP CONSTRAINT IF EXISTS chk_cod_liability_amount_positive;

ALTER TABLE cod_order_liability_entries 
ADD CONSTRAINT chk_cod_liability_amount_positive 
CHECK (amount_paise > 0);

ALTER TABLE cod_remittances 
DROP CONSTRAINT IF EXISTS chk_cod_remittances_amount_positive;

ALTER TABLE cod_remittances 
ADD CONSTRAINT chk_cod_remittances_amount_positive 
CHECK (amount_paise > 0);

ALTER TABLE vendor_settlements 
DROP CONSTRAINT IF EXISTS chk_vendor_settlements_amounts;

ALTER TABLE vendor_settlements 
ADD CONSTRAINT chk_vendor_settlements_amounts 
CHECK (
    gross_order_value_paise >= 0 AND 
    commission_deducted_paise >= 0 AND 
    net_payable_paise >= 0 AND 
    commission_rate_bps >= 0
);

ALTER TABLE rider_settlements 
DROP CONSTRAINT IF EXISTS chk_rider_settlements_amounts;

ALTER TABLE rider_settlements 
ADD CONSTRAINT chk_rider_settlements_amounts 
CHECK (
    total_completed_trips >= 0 AND 
    total_route_km >= 0 AND 
    base_earnings_paise >= 0 AND 
    distance_earnings_paise >= 0 AND 
    gross_earnings_paise >= 0 AND 
    cod_liability_recovered_paise >= 0 AND 
    net_payout_paise >= 0
);

-- 4.3 Rider Offer Sequence Range (D-033: Max 3 automated offers)
ALTER TABLE rider_offers 
DROP CONSTRAINT IF EXISTS chk_rider_offers_sequence_range;

ALTER TABLE rider_offers 
ADD CONSTRAINT chk_rider_offers_sequence_range 
CHECK (offer_sequence >= 1 AND offer_sequence <= 3);

-- 4.4 Cart Item Quantity Guard (1 to 99 items)
ALTER TABLE cart_items 
DROP CONSTRAINT IF EXISTS chk_cart_items_quantity_range;

ALTER TABLE cart_items 
ADD CONSTRAINT chk_cart_items_quantity_range 
CHECK (quantity >= 1 AND quantity <= 99);

-- 4.5 Support Ticket SLA Integrity (D-068)
ALTER TABLE support_tickets 
DROP CONSTRAINT IF EXISTS chk_support_tickets_sla_dates;

ALTER TABLE support_tickets 
ADD CONSTRAINT chk_support_tickets_sla_dates 
CHECK (
    sla_first_review_completed_at IS NULL OR 
    sla_first_review_completed_at >= created_at
);


-- --------------------------------------------------------------------------------------
-- 5. Automated `updated_at` Timestamp Trigger
-- --------------------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION fn_set_updated_at_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all mutable entity tables
DO $$
DECLARE
    t text;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.columns 
        WHERE column_name = 'updated_at' 
          AND table_schema = 'public'
    LOOP
        EXECUTE format('DROP TRIGGER IF EXISTS trg_set_updated_at ON %I;', t);
        EXECUTE format('CREATE TRIGGER trg_set_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at_timestamp();', t);
    END LOOP;
END;
$$;


-- --------------------------------------------------------------------------------------
-- 6. Append-Only Immutability Protection for Financial & Audit Tables (ADR-010, D-078)
-- --------------------------------------------------------------------------------------
-- Prevents UPDATE and DELETE operations on authoritative historical records.

CREATE OR REPLACE FUNCTION fn_prevent_row_mutation()
RETURNS TRIGGER AS $$
BEGIN
    RAISE EXCEPTION 'Table % is append-only. UPDATE and DELETE operations are strictly prohibited.', TG_TABLE_NAME;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- 6.1 Order Event Timeline (D-045, D-062, ORD-016)
DROP TRIGGER IF EXISTS trg_immutable_order_event_timeline ON order_event_timeline;
CREATE TRIGGER trg_immutable_order_event_timeline
BEFORE UPDATE OR DELETE ON order_event_timeline
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.2 Payment Webhook Events (PAY-005, D-060)
DROP TRIGGER IF EXISTS trg_immutable_payment_webhook_events ON payment_webhook_events;
CREATE TRIGGER trg_immutable_payment_webhook_events
BEFORE UPDATE OR DELETE ON payment_webhook_events
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.3 COD Order Liability Entries (D-066, COD-001)
DROP TRIGGER IF EXISTS trg_immutable_cod_order_liability ON cod_order_liability_entries;
CREATE TRIGGER trg_immutable_cod_order_liability
BEFORE UPDATE OR DELETE ON cod_order_liability_entries
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.4 COD Remittance Corrections (D-066, COD-009)
DROP TRIGGER IF EXISTS trg_immutable_cod_remittance_corrections ON cod_remittance_corrections;
CREATE TRIGGER trg_immutable_cod_remittance_corrections
BEFORE UPDATE OR DELETE ON cod_remittance_corrections
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.5 Settlement Line Items (D-067, SET-003)
DROP TRIGGER IF EXISTS trg_immutable_settlement_line_items ON settlement_line_items;
CREATE TRIGGER trg_immutable_settlement_line_items
BEFORE UPDATE OR DELETE ON settlement_line_items
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.6 Settlement Adjustments (D-067, SET-007)
DROP TRIGGER IF EXISTS trg_immutable_settlement_adjustments ON settlement_adjustments;
CREATE TRIGGER trg_immutable_settlement_adjustments
BEFORE UPDATE OR DELETE ON settlement_adjustments
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.7 Exceptional Remedy Records (D-068, SUP-007)
DROP TRIGGER IF EXISTS trg_immutable_exceptional_remedy_records ON exceptional_remedy_records;
CREATE TRIGGER trg_immutable_exceptional_remedy_records
BEFORE UPDATE OR DELETE ON exceptional_remedy_records
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.8 Price Change Logs (D-037, CAT-008)
DROP TRIGGER IF EXISTS trg_immutable_price_change_logs ON price_change_logs;
CREATE TRIGGER trg_immutable_price_change_logs
BEFORE UPDATE OR DELETE ON price_change_logs
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();

-- 6.9 Centralized Audit Log Entries (D-045, ORD-016)
DROP TRIGGER IF EXISTS trg_immutable_audit_log_entries ON audit_log_entries;
CREATE TRIGGER trg_immutable_audit_log_entries
BEFORE UPDATE OR DELETE ON audit_log_entries
FOR EACH ROW EXECUTE FUNCTION fn_prevent_row_mutation();
