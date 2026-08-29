# ADR-010 — Financial Ledger Integrity: Dual Append-Only Ledgers & Non-Overwriting Audit History

## Status
**Accepted** (`D-078`)

## Context
Duggu operates a multi-sided hyperlocal marketplace where financial integrity across all participants is paramount:
1. **COD Cash Liability vs Rider Earnings Separation:** Per `D-015`, `D-053`, `D-066`, and `SET-008`, cash collected by Riders from COD deliveries is Duggu's physical property and constitutes a liability owed to the platform. Rider delivery earnings (base ₹10 + ₹2/km per `D-023`) are compensation owed by the platform to the Rider. Merging these into a single mutable "wallet balance" column obscures auditability, hides delinquency, and prevents dispute reconstruction.
2. **Immutability of Historical Settlements & Payouts:** Per `D-054`, `D-055`, and `D-067`, once a weekly settlement cycle is calculated and paid (with bank UTR proof), its line items and calculations must never be updated in place or overwritten by subsequent commission/rate changes.
3. **Non-Overwriting Adjustments & Corrections:** Any dispute adjustment, manual remittance correction, or exceptional remedy (`D-062`, `D-066`, `D-067`, `D-068`) must create an append-only compensating ledger record linking the actor, reason, timestamp, and signed delta without mutating past rows.

## Decision
1. **Dual Append-Only Financial Ledgers:**
   - **Rider COD Ledger:** Every delivered COD order writes an immutable `cod_order_liability_entries` record. Every remittance writes a `cod_remittances` record. Any remittance correction writes a distinct `cod_remittance_corrections` record.
   - **Settlement Ledger:** Every weekly cycle generates immutable `vendor_settlements` and `rider_settlements` backed by granular `settlement_line_items`. Any dispute adjustment writes a distinct `settlement_adjustments` row.
2. **Separation of Authoritative Ledgers from Cached Balances:**
   - The `running_cod_liability_paise` column on `rider_cod_wallets` is a high-performance cached projection for real-time app queries.
   - The authoritative financial source of truth is always the sum of all immutable ledger entries:
     $$\text{Authoritative Liability} = \sum \text{Verified COD Order Liabilities} - \sum \text{Verified Remittances} - \sum \text{Settlement Deductions}$$
   - Cached balances are updated atomically within the same database transaction that appends the ledger row. Periodic background reconciliation jobs verify cache-to-ledger parity.
3. **Database-Level Immutability Safeguards:**
   - Triggers and rules in PostgreSQL (`postgres-constraints.sql`) prevent `UPDATE` and `DELETE` queries against finalized ledger tables: `order_event_timeline`, `cod_order_liability_entries`, `cod_remittance_corrections`, `settlement_line_items`, `settlement_adjustments`, `exceptional_remedy_records`, and `audit_log_entries`.

## Consequences
### Positive
- 100% forensic auditability: every rupee of COD liability, remittance, fee deduction, and payout can be mathematically reconstructed from append-only records.
- Complete protection against race conditions, accidental data deletion, and silent balance overwrites.
- Strict compliance with accounting principles and financial reconciliation standards.

### Negative / Trade-offs
- Requires queries to aggregate ledger rows for deep reconciliation reports (mitigated by indexing and cached summary projections).
