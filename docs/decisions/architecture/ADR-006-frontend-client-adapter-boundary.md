# ADR-006 — Frontend Client Adapter Layer & Backend Decoupling Boundary

## Status

**Accepted** (Formal Decision: `D-074`)

## Context

Duggu utilizes Enatega Multi-Vendor mobile (React Native) and web (React) applications as a reusable frontend foundation (`D-004`, `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`).

However, direct coupling of Enatega's UI components to Duggu's owned backend contracts presents significant risks:
1. Enatega screens expect legacy camelCase GraphQL response structures and flat MongoDB data models.
2. Duggu's owned backend uses strict relational REST contracts, snake_case DTOs, and distinct lifecycle milestone states (7-step order milestones, separate vendor readiness vs physical pickup per `D-059`).
3. Direct scattered modification of API calls inside 48+ frontend screens would introduce high regression risk and make frontend testing brittle.

We needed to establish an architectural boundary separating frontend views from backend contracts.

## Decision

We formally establish the **Duggu Client Adapter Layer** (`@duggu/client-adapter`) as the mandatory architectural boundary between frontend views and backend REST/WebSocket APIs.

Key characteristics:
1. **Encapsulated Client Package:** A lightweight, typed TypeScript client layer shared across Buyer, Vendor, Rider mobile apps and Admin web platform.
2. **DTO & State Transformation:** Translates backend relational DTOs into frontend view-models, and normalizes Duggu domain error codes (`STORE_CONFLICT`, `ITEM_OUT_OF_STOCK`, `PRICE_CHANGED`) into actionable UI events (`03-CLIENT-ADAPTER-BOUNDARY.md`).
3. **Transport Encapsulation:** Manages HTTP requests (via Axios/Fetch) and WebSocket lifecycle (connection, authentication, subscription channels, auto-reconnect).
4. **Session & Token Management:** Encapsulates bearer token injection, secure storage access, and session revocation handling.
5. **Enatega Isolation:** Enatega UI components (`screens/`) only interact with `@duggu/client-adapter` methods and hooks (e.g. `useStoreDiscovery()`, `useOrderStepper()`). They never make direct raw HTTP/GraphQL calls to backend URLs.

## Consequences

### Positive
- Total architectural isolation between frontend visual components and backend relational models.
- Backend API contracts can evolve without breaking frontend UI component styling.
- Dramatically simplifies testing by allowing mock adapter implementations during UI component testing.
- Clean migration path for `REUSE`, `MODIFY`, and `REPLACE` screens without modifying upstream libraries directly.

### Negative / Trade-offs
- Additional layer of DTO translation in the client runtime (minimal overhead in React Native).
- Developers must maintain adapter client methods in sync with backend OpenAPI schemas.

## Alternatives Considered

- **Direct Frontend-to-Backend REST Calls in Screen Components:** Rejected. Scattering `fetch()` calls and DTO transformations directly across 48+ screens creates massive technical debt, duplicates error handling, and violates separation of concerns.
- **BFF (Backend for Frontend) Proxy Service:** Rejected as premature. An intermediate Node.js gateway server between mobile clients and the Modular Monolith adds unnecessary deployment and maintenance overhead for MVP.
