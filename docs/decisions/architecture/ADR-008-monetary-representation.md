# ADR-008 — Monetary Representation: Integer Minor Units (Paise) with ISO-4217 Currency Tagging

## Status
**Accepted** (`D-076`)

## Context
Duggu processes financial transactions across multiple domains: order pricing (`CART`, `ORD`), payment gateway charging and refunds (`PAY`, `CAN`), COD cash liability tracking (`COD`), and weekly merchant/rider settlements (`SET`).
Representing monetary amounts in software presents well-known failure modes:
1. **Binary Floating Point Precision Loss:** Using `FLOAT` or `DOUBLE PRECISION` introduces inexact binary fractional representations (e.g. `0.1 + 0.2 = 0.30000000000000004`), resulting in accounting discrepancies, penny drift, and rounding errors that corrupt financial ledgers.
2. **Serialization Drift:** `NUMERIC` / `DECIMAL` types serialized across JSON APIs often get parsed into JavaScript `number` (IEEE 754 float) on client devices, reintroducing precision errors.
3. **Gateway & Fintech Compatibility:** Major payment gateways (Razorpay, Cashfree, Stripe, PayU) and banking networks transmit all transaction amounts in integer minor units (paise in INR).
4. **Multi-Currency / White-Label Extensibility:** While the MVP launch is in Hisar (INR paise), the platform must support future white-label deployments (`D-029`, `D-046`) without schema migrations.

## Decision
1. **Integer Minor Units:** All monetary amounts across the database schema are strictly stored as **`BIGINT` in minor currency units (paise for INR)**. For example:
   - ₹299.00 is stored as `29900`
   - ₹10.00 base rider fee is stored as `1000`
   - ₹1,000.00 COD threshold is stored as `100000`
   - ₹0.00 delivery fee is stored as `0`
2. **Column Naming Standard:** All monetary columns explicitly include the `_paise` suffix (e.g. `items_subtotal_paise`, `delivery_fee_paise`, `total_payable_paise`, `amount_paise`, `running_cod_liability_paise`, `net_payout_paise`).
3. **Currency Column:** All financial tables explicitly store an ISO-4217 3-letter currency code column: `currency VARCHAR(3) NOT NULL DEFAULT 'INR'`.
4. **Percentages & Basis Points:**
   - Vendor commission is stored as `NUMERIC(5, 2)` (e.g., `1.00` for 1.0% per `D-022`) or in settlement records as `commission_rate_bps INT NOT NULL DEFAULT 100` (100 basis points = 1.00%).
   - Price adjustment percentage deltas are stored as `NUMERIC(5, 2)` (e.g., `+5.50` or `-8.00` within ±10% per `D-037`).
5. **Database Check Constraints:** All monetary columns enforce non-negative check constraints (`CHECK (amount_paise >= 0)`), except for signed ledger adjustment entries which explicitly permit signed deltas.

## Consequences
### Positive
- Complete elimination of floating-point rounding errors and precision corruption across all calculations.
- Direct 1:1 alignment with payment gateway APIs (Razorpay / Cashfree) which consume paise.
- Deterministic cross-platform JSON serialization across NestJS, React Native mobile apps, and Admin web portals.
- Future-proof support for white-label currency configurations.

### Negative / Trade-offs
- UI layers must divide by 100 before displaying amounts to users (e.g. `amount_paise / 100` formatted with `Intl.NumberFormat('en-IN')`).
