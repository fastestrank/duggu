# ADR-012 — Real-Time WebSocket Protocol, Event Envelope & Subscription Architecture

## Status
**Accepted** (`D-080`)

## Context
Hyperlocal food and grocery delivery platforms require low-latency, bidirectional real-time communications for critical operational milestones (`01-DOMAIN-MODEL.md`, `02-BACKEND-ARCHITECTURE.md` §3.4):
1. **Vendor New-Order Audio Ringing:** Instant notification of new `PLACED` orders requiring vendor acceptance (`ORD-003`).
2. **Rider Sequential 60s Offers:** Instant delivery offer presentation with high-precision countdown timers (`DEL-002`, `DEL-003`).
3. **Buyer Milestone Progression:** Live tracking of order state transitions (`PLACED` → `ACCEPTED` → `PREPARING` → `READY_FOR_PICKUP` → `PICKED_UP` → `OUT_FOR_DELIVERY` → `DELIVERED`) and live rider GPS location (`ORD-009`, `DEL-012`).
4. **Admin Operational Alerting:** Instant alert notifications for 10-minute vendor timeouts (`ORD-005`), dispatch offer exhaustion (`DEL-004`), delivery exceptions (`DEL-010`), and Support SLA breach warnings (`SUP-003`).

In Stage 4, Enatega's legacy `subscriptions-transport-ws` implementation was discarded due to deprecation and backend incompatibility (`ENATEGA-AUDIT.md` §3.1). Duggu requires an authoritative WebSocket architecture.

## Decision
1. **WebSocket Protocol & Endpoint:**
   - Real-time gateway is hosted at `/ws/v1`.
   - Transport: Standard WebSockets (WSS) powered by NestJS `@nestjs/websockets` with Socket.IO engine.
   - Authentication: Authenticated exclusively during connection handshake via Socket.IO `auth: { token: "<JWT>" }` or HTTP Upgrade `Authorization: Bearer <JWT>` header. Passing JWT tokens in query parameters (e.g. `?token=...`) is strictly prohibited to prevent credential leakage in access logs, proxy traces, and browser histories.
2. **Canonical Event Envelope:** All inbound and outbound WebSocket messages adhere to a typed envelope:
   ```json
   {
     "eventId": "evt_01953f9a-8b2c-7e11-8000-123456789abc",
     "event": "order.status_updated",
     "version": "1.0",
     "timestamp": "2026-08-29T12:00:00.000Z",
     "correlationId": "req_01953f9a-...",
     "payload": {
       "orderReference": "ORD-20260829-00142",
       "previousStatus": "PREPARING",
       "currentStatus": "READY_FOR_PICKUP",
       "updatedAt": "2026-08-29T12:00:00.000Z"
     }
   }
   ```
3. **Room & Channel Subscription Model:**
   - **Buyer Rooms:**
     - `buyer:user:{userId}`: Personal account updates, push sync.
     - `buyer:order:{orderReference}`: Live milestone stepper and delivery updates for active order.
   - **Vendor Rooms:**
     - `vendor:store:{storeId}`: Store-specific order events (`order.new_placed`, `order.cancelled_by_buyer`, `delivery.rider_assigned`, `delivery.rider_arrived`).
   - **Rider Rooms:**
     - `rider:{riderUserId}`: Targeted 60s delivery offers (`dispatch.new_offer`, `dispatch.offer_expired`), assignment notices, order readiness alerts, cancellation aborts.
   - **Admin Rooms:**
     - `admin:ops`: Operational alerts (vendor SLA 10m alert, unassigned order recovery at T+8, delivery exceptions).
     - `admin:support`: Support ticket events and SLA breach alerts.
     - `admin:finance`: COD remittance submissions and settlement triggers.
4. **Heartbeat & Resync Strategy:**
   - Client sends ping every 25 seconds; server responds with pong. Connection closes if no heartbeat received within 60 seconds.
   - Reconnection Policy: Exponential backoff with jitter (1s, 2s, 4s, max 10s).
   - Replay/Resync: On reconnect, mobile and web clients invoke REST state-sync endpoints (`GET /api/v1/orders/{ref}`, `GET /api/v1/rider/offers/active`, `GET /api/v1/vendor/orders`) to ensure state consistency during intermittent mobile network loss.

## Consequences
### Positive
- Ultra-low latency push delivery without polling overhead.
- Total isolation of room subscriptions bounded by JWT actor identity and store/rider bindings.
- Automatic recovery from mobile connection drops via unified state-sync queries.

### Negative / Trade-offs
- Requires maintaining active WebSocket connection states and Redis pub/sub adapters when backend instances scale horizontally.
