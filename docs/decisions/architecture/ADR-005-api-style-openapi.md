# ADR-005 — API Protocol & Documentation: RESTful APIs with OpenAPI 3.0 & WebSockets

## Status

**Accepted** (Formal Decision: `D-073`)

## Context

Duggu requires a well-documented, predictable, and maintainable communication protocol between its client applications (Buyer, Vendor, Rider mobile apps and Admin web platform) and the backend Modular Monolith.

In Stage 4, Enatega's legacy Apollo GraphQL API was audited and discarded (`ENATEGA-AUDIT.md` §3.1) because:
1. It is hardcoded to a third-party proprietary server (`backup-server.enatega.com`).
2. Its schema enforces single-collection MongoDB documents without relational constraints or dual-ledger support.
3. It relies on unmaintained WebSocket libraries (`subscriptions-transport-ws`).

We evaluated the following API paradigms for Duggu:
1. **RESTful HTTP APIs with OpenAPI 3.0 (Swagger) + WebSockets**
2. **GraphQL with Apollo / Yoga Server + WebSockets**
3. **gRPC / ConnectRPC (Protocol Buffers)**

## Decision

We formally select **RESTful HTTP APIs** documented via **OpenAPI 3.0 / Swagger**, supplemented by **WebSockets** for real-time order and dispatch event streaming.

Key characteristics:
1. **Predictable Resource-Oriented Endpoints:** Organized by domain resources (`/api/v1/auth`, `/api/v1/serviceability`, `/api/v1/stores`, `/api/v1/catalog`, `/api/v1/cart`, `/api/v1/orders`, `/api/v1/delivery`, `/api/v1/payments`, `/api/v1/cod`, `/api/v1/settlements`, `/api/v1/support`).
2. **Automated OpenAPI Contract Generation:** NestJS `@nestjs/swagger` decorators automatically compile a live OpenAPI 3.0 specification (`/api/docs`), providing auto-generated API documentation and client SDK generation.
3. **Real-time Event Streaming via WebSockets:** Dedicated WebSocket gateways (`/ws/v1`) handle low-latency operational push events:
   - Vendor audio alerts on new incoming orders (`ORD-003`).
   - Rider 60-second countdown offer popups (`DEL-002`, `DEL-003`).
   - Buyer real-time order milestone steppers (`ORD-009`).
4. **Standard HTTP Semantics:** Leverage standard HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409 Conflict`, `422`, `500`), request headers, and cache-control headers.

## Consequences

### Positive
- Total decoupling from Enatega's proprietary GraphQL schemas.
- Clean integration with the Duggu Client Adapter Layer across mobile and web clients.
- Automated API documentation and interactive Swagger UI for development and testing.
- Simple HTTP caching for catalog and store discovery endpoints.

### Negative / Trade-offs
- Mobile clients must make structured REST calls instead of single multi-query GraphQL requests (mitigated by specialized composite view endpoints for home feed and checkout).

## Alternatives Considered

- **GraphQL:** Rejected. Adds unnecessary query complexity, schema resolvers overhead, and caching difficulties without providing meaningful benefit for a dedicated mobile/web marketplace where endpoints are tightly aligned with application views.
- **gRPC:** Excellent performance for microservice-to-microservice communication, but introduces high complexity and poor debugging ergonomics for React Native mobile and web browser clients.
