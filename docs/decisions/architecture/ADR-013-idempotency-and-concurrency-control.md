# ADR-013 — Distributed Idempotency Key Specification & Concurrency Control

## Status
**Accepted** (`D-081`)

## Context
Hyperlocal ordering and financial operations are subject to network timeouts, mobile app retries, duplicate webhook deliveries, and race conditions (`PAY-005`, `ORD-001`, `DEL-003`, `D-060`):
1. **Prepaid Payment Safety:** A buyer tapping "Pay Now" twice, or an unstable mobile connection retrying a checkout request, must never result in duplicate charges or duplicate operational orders (`D-060`, `D-061`).
2. **Gateway Webhook Duplication:** Payment gateways (Razorpay, Cashfree) routinely retry webhooks until an HTTP 200 response is acknowledged. The backend must process each event exactly once (`PAY-005`).
3. **Rider Offer Race Conditions:** Multiple riders or concurrent Admin overrides attempting to accept an offer must be resolved with absolute atomicity without double-assignment (`DEL-003`).
4. **COD & Settlement Deductions:** Remittance submissions and settlement payout records must never be duplicated upon client retry (`D-066`, `D-067`).

## Decision
1. **HTTP Idempotency Header Standard:**
   - Critical mutating endpoints require the client to supply an `Idempotency-Key: <UUIDv7 | UUIDv4>` header.
   - The key is scoped to the authenticated user ID and endpoint route.
   - TTL: Keys are retained for **24 hours** in the PostgreSQL `idempotency_keys` table and cached in Redis.
2. **Idempotency Lifecycle & State Machine:**
   - **`PROCESSING`**: When a request arrives, the backend atomically attempts to insert the idempotency key with status `PROCESSING`. If an active key exists with `PROCESSING`, the backend returns `409 Conflict` (`IDEMPOTENCY_CONFLICT`) to prevent concurrent duplicate execution.
   - **`COMPLETED`**: Upon successful transaction commit, the response body and HTTP status are cached in `response_payload` / `response_code`. Subsequent requests with the same key receive the exact cached response with HTTP `200 OK` or `201 Created`.
   - **`FAILED`**: If the underlying transaction fails with an unrecoverable validation error, the key status transitions to `FAILED`, allowing the client to correct inputs and retry or generate a new key.
3. **Critical Idempotent Endpoints (Client Commands via `Idempotency-Key` Header):**
   - `POST /api/v1/orders` (Order placement)
   - `POST /api/v1/payments/intent` (Payment intent initialization)
   - `POST /api/v1/payments/verify` (Payment confirmation)
   - `POST /api/v1/rider/offers/{offerId}/accept` (Offer acceptance)
   - `POST /api/v1/rider/deliveries/{deliveryId}/deliver` (OTP delivery confirmation)
   - `POST /api/v1/rider/cod/remit` (COD remittance submission)
   - `POST /api/v1/admin/settlements/calculate` (Weekly batch calculation)
   - `POST /api/v1/admin/settlements/vendor/{ref}/payout` (Vendor payout recording)
   - `POST /api/v1/admin/settlements/rider/{ref}/payout` (Rider payout recording)
4. **Payment Gateway Webhook Ingestion Idempotency:**
   - Webhook endpoints (`POST /api/v1/webhooks/payments/{provider}`) do NOT require the Duggu `Idempotency-Key` header, as third-party payment gateways (Razorpay, Cashfree) control outgoing HTTP headers.
   - Idempotency is enforced through:
     1. **Provider Signature Verification:** HMAC SHA-256 validation of `X-Razorpay-Signature` or `x-webhook-signature`.
     2. **Database Uniqueness Constraint:** `UNIQUE (provider, provider_event_id)` in the append-only `payment_webhook_events` table (`ADR-010`, `04-RELATIONAL-DATABASE-SCHEMA.md`).
     3. **Transactional Deduplication:** Duplicate webhook deliveries are acknowledged with `200 OK` without triggering repeated state changes or multiple refunds.
5. **Database Row-Level Concurrency Safeguards:**
   - For 60-second rider offer acceptance, the delivery module executes `SELECT ... FOR UPDATE` on the `RiderOffer` record inside an ACID transaction. If the offer has transitioned to `EXPIRED` or `REJECTED`, or the parent `Delivery` is no longer in `OFFERING` status, the transaction aborts with `409 Conflict` (`DEL_OFFER_ALREADY_CLAIMED` or `DEL_OFFER_EXPIRED`).

## Consequences
### Positive
- Zero risk of duplicate customer charges or ghost operational orders.
- Safe retries for mobile apps over unstable 4G/5G mobile connections in Hisar.
- Complete idempotency for payment gateway webhook deliveries.

### Negative / Trade-offs
- Slight latency overhead on mutating endpoints due to idempotency key persistence check.
- Clients must generate unique UUID keys before dispatching state-changing mutations.
