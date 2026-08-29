# ADR-011 — API Error Handling, Response Envelopes & Domain Error Standardization

## Status
**Accepted** (`D-079`)

## Context
Duggu connects four operational surfaces (Buyer mobile, Vendor mobile, Rider mobile, and Admin web) with its NestJS backend via the `@duggu/client-adapter` layer (`ADR-005`, `ADR-006`).
To ensure consistent client error handling, automated UI triggers, forensic debugging, and seamless translation through the client adapter, Duggu requires:
1. **Predictable JSON Error Envelope:** A uniform machine-readable error format that distinguishes HTTP transport errors, input validation errors, and domain-level business rule violations.
2. **Deterministic Domain Error Codes:** Stable, uppercase domain error codes (e.g. `CART_STORE_CONFLICT`, `DEL_INVALID_OTP`, `CAT_PRICE_DELTA_EXCEEDED`, `ORD_BUYER_CANCEL_LOCKED`) mapped to specific UI modals, banners, or actions.
3. **Structured Validation Details:** Field-level validation arrays for form-level error highlighting without string parsing.
4. **Standard Correlation & Tracing:** Tracing request IDs (`X-Request-Id`) across error responses to connect client errors with backend audit logs and telemetry (`D-045`, `ADR-010`).

## Decision
1. **Unified Error Envelope:** All error responses (4xx, 5xx) adhere to a standardized JSON schema:
   ```json
   {
     "statusCode": 409,
     "errorCode": "CART_STORE_CONFLICT",
     "message": "Cart contains items from another store.",
     "timestamp": "2026-08-29T12:00:00.000Z",
     "path": "/api/v1/cart/items",
     "requestId": "req_01953f9a-8b2c-7e11-8000-123456789abc",
     "details": {
       "currentStoreId": "01953f9a-...",
       "currentStoreName": "Sharma Sweets",
       "requestedStoreId": "01953f9a-...",
       "requestedStoreName": "Hisar Burger Hub"
     },
     "validationErrors": null
   }
   ```
2. **Field Validation Error Format:** When input validation fails (HTTP `422 Unprocessable Entity` or `400 Bad Request`), the `validationErrors` array contains structured field annotations:
   ```json
   {
     "statusCode": 422,
     "errorCode": "VALIDATION_FAILED",
     "message": "Request validation failed.",
     "timestamp": "2026-08-29T12:00:00.000Z",
     "path": "/api/v1/serviceability/addresses",
     "requestId": "req_01953f9a-...",
     "details": null,
     "validationErrors": [
       {
         "field": "latitude",
         "rule": "isLatitude",
         "message": "latitude must be a valid latitude coordinate (-90 to +90)"
       },
       {
         "field": "contactPhone",
         "rule": "isPhoneNumber",
         "message": "contactPhone must be a valid E.164 formatted phone number"
       }
     ]
   }
   ```
3. **Domain Error Code Namespaces:** Domain error codes are strictly categorized by module prefix:
   - `AUTH_*`: Authentication, OTP rate limits, session expiry, account suspension.
   - `SVC_*`: Out of service area, unserviceable store, invalid address coordinates.
   - `CAT_*`: Product unavailable, price guardrail exceeded (±10%), invalid category.
   - `CART_*`: Store conflict, empty cart, minimum order value unmet, price drift.
   - `ORD_*`: Invalid state transition, vendor response timeout, order cancellation locked.
   - `DEL_*`: 60s offer expired, offer already claimed, invalid 4-digit customer delivery OTP, rider unavailable.
   - `PAY_*`: Succeeded payment orphan, duplicate charge prevented, gateway signature mismatch, payment attempt failed.
   - `REF_*`: Refund amount exceeds captured balance, gateway refund failure fallback.
   - `COD_*`: Remittance threshold exceeded, invalid remittance verification, correction amount mismatch.
   - `SET_*`: Calculation cycle already closed, missing mandatory bank payout UTR reference, payout withheld.
   - `SUP_*`: Ticket SLA breach, invalid ticket reopening, unauthorized financial remedy.
   - `COMMON_*`: Rate limit exceeded (`429`), internal server error (`500`), service unavailable (`503`).
4. **Standard Success Envelope for Collections:** Paginated REST list responses use a canonical pagination envelope:
   ```json
   {
     "data": [ ... ],
     "pagination": {
       "page": 1,
       "limit": 20,
       "totalItems": 45,
       "totalPages": 3,
       "hasNextPage": true,
       "hasPrevPage": false
     }
   }
   ```
   Single-resource read endpoints return the resource object directly at the top level (`{ ... }`) with HTTP `200 OK` or `{ "id": "...", ... }` with HTTP `201 Created` on creation.

## Consequences
### Positive
- Client Adapter Layer (`@duggu/client-adapter`) can deterministically bind error codes to UI dialogs (e.g. single-store replacement modal, 10% price drift prompt).
- Complete decoupling of user-facing UI messages from backend internationalization/internal logs.
- Immediate correlation between frontend user bug reports (`requestId`) and backend audit trails.

### Negative / Trade-offs
- NestJS requires custom global `ExceptionFilter` and `ValidationPipe` implementations to enforce this uniform envelope across all framework exceptions.
