# Duggu — Frontend Client Adapter Boundary & Contract Abstraction

## Status

**Planning status:** Approved canonical technical architecture specification (Stage 5A).

This specification establishes the authoritative architectural boundary and typed client adapter layer separating Enatega-derived frontend user interfaces from Duggu's owned backend contracts, APIs, and data models.

---

## 1. Purpose and Authority

In Stage 4, the Formal Enatega Repository Audit established that while Enatega's mobile and web UI components provide valuable visual foundations (`REUSE: 11`, `MODIFY: 21`), Enatega's legacy Apollo GraphQL backend is completely incompatible with Duggu's business rules and must be discarded (`D-005`, `ENATEGA-AUDIT.md` §3.1).

The **Duggu Client Adapter Layer** is the architectural mediator that allows the frontend applications (Buyer App, Vendor App, Rider App, Admin Web) to interact with Duggu's owned backend contracts without coupling the backend API to Enatega's legacy assumptions, and without rewriting the entire frontend presentation layer at once.

---

## 2. Adapter Architecture & Responsibilities

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                               FRONTEND APPLICATION LAYER                               │
│            (Enatega-derived React Native Mobile & PrimeReact Web Screens)              │
│                                                                                        │
│   Buyer Screens           Vendor Screens          Rider Screens         Admin Screens  │
│   (screens/Main,          (screens/Orders,        (screens/Home,        (layouts/Admin,│
│    Cart, Checkout)         OrderDetail, Menu)      DispatchModal, etc)   dispatch, etc)│
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │ Calls Typed Methods
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                             DUGGU CLIENT ADAPTER LAYER                                 │
│                           (@duggu/client-adapter package)                              │
│                                                                                        │
│   ┌─────────────────────┐  ┌─────────────────────┐  ┌──────────────────────────────┐   │
│   │   Auth & Session    │  │    DTO Transformers │  │  State Machine Translators   │   │
│   │   Token Manager     │  │   (Duggu <-> Client)│  │ (Enatega <-> Duggu 7-Steps)  │   │
│   └─────────────────────┘  └─────────────────────┘  └──────────────────────────────┘   │
│   ┌─────────────────────┐  ┌─────────────────────┐  ┌──────────────────────────────┐   │
│   │   HTTP Transport    │  │ WebSocket Transport │  │  Error & Exception Normalizer│   │
│   │  (Axios / Fetch)    │  │  (Native WS / SSE)  │  │   (Duggu Error Codes -> UI)  │   │
│   └─────────────────────┘  └─────────────────────┘  └──────────────────────────────┘   │
└───────────────────────────────────────────┬────────────────────────────────────────────┘
                                            │ HTTP / WebSocket (REST + OpenAPI)
                                            ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              DUGGU OWNED BACKEND SERVICE                               │
│                             (NestJS Modular Monolith API)                              │
│                                                                                        │
│   /api/v1/auth    /api/v1/stores    /api/v1/cart    /api/v1/orders    /api/v1/delivery │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

### 2.1 What the Adapter Layer Owns

1. **Transport Abstraction:** Encapsulates all network communication (HTTP REST requests via a typed client and real-time WebSocket connection management with automatic reconnect).
2. **DTO & Contract Transformation:** Translates Duggu's authoritative snake_case / relational REST DTOs into the camelCase props expected by frontend UI components.
3. **Lifecycle State Translation:** Maps Duggu's authoritative 7-step order milestones (`PLACED`, `ACCEPTED`, `PREPARING`, `READY_FOR_PICKUP`, `PICKED_UP`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`, `REJECTED`, `FAILED`) into frontend stepper view-models (`ORD-009`).
4. **Session & Token Management:** Manages bearer tokens, automatic header injection, secure local storage persistence, and session expiration interception (`AUTH-008`, `AUTH-009`).
5. **Error & Exception Normalization:** Maps backend domain error codes (e.g. `STORE_CLOSED`, `ITEM_OUT_OF_STOCK`, `PRICE_CHANGED`, `OUT_OF_SERVICE_AREA`) into user-friendly UI error banners and action prompts (`CART-008`, `SVC-004`).

### 2.2 What the Adapter Layer Must NOT Own

1. **No Business Logic or State Machine Rules:** The adapter layer must never validate orders locally or enforce permissions; it is a stateless translation conduit for backend contracts.
2. **No Direct Database Access:** The adapter executes strictly in client runtimes (React Native / Web Browser).
3. **No Legacy Enatega Backend Passthrough:** The adapter must never attempt to forward requests to `backup-server.enatega.com` or preserve legacy GraphQL schemas.

---

## 3. Core Transformation Contracts

### 3.1 Order Lifecycle State Translation

The adapter translates Duggu's strictly separated fulfillment milestones (`01-DOMAIN-MODEL.md` §4) into clear UI stepper view models:

| Duggu Backend State | Buyer UI Display | Vendor UI Display | Rider UI Display | Allowed Actions |
|---|---|---|---|---|
| `PLACED` | "Order Placed — Awaiting Store" | "New Order" (Audio Ringing Loop) | Unassigned | Buyer: Cancel (Full Refund) / Vendor: Accept or Reject |
| `ACCEPTED` | "Store Accepted — Preparing" | "In Kitchen / Preparing" | Offer Queue (~T+5) | Vendor: Mark Ready for Pickup |
| `PREPARING` | "Store Preparing Food/Items" | "Preparing" | In Transit to Store | Vendor: Mark Ready for Pickup |
| `READY_FOR_PICKUP` | "Order Ready for Pickup" | "Ready for Rider" | At Store / Ready | Rider: Confirm Physical Pickup (`D-059`) |
| `PICKED_UP` | "Rider Picked Up Order" | "Handed Over to Rider" | In Transit to Customer | Buyer Direct Cancel Locked (`D-064`) |
| `OUT_FOR_DELIVERY` | "Out for Delivery" | "Out for Delivery" | Navigating Drop-off | Rider: Enter Customer OTP (`D-041`) |
| `DELIVERED` | "Delivered Successfully" | "Completed" | "Trip Completed" | Terminal State (Audit recorded) |
| `CANCELLED` | "Order Cancelled" (with reason) | "Cancelled" | "Delivery Cancelled" | Terminal State (Refund visible) |
| `REJECTED` | "Store Declined Order" | "Declined" | — | Terminal State (Refund visible) |
| `FAILED` | "Delivery Failed — Support Help" | "Delivery Failed" | "Exception Handled" | Routed to Centralized Support (`SUP-012`) |

---

### 3.2 Error Code Mapping & Action Normalization

Duggu backend returns structured error responses:

```json
{
  "statusCode": 409,
  "errorCode": "STORE_CONFLICT",
  "message": "Cart contains items from another store.",
  "details": {
    "currentStoreId": "store_123",
    "currentStoreName": "Sharma Sweets",
    "requestedStoreId": "store_456",
    "requestedStoreName": "Hisar Burger Hub"
  }
}
```

The adapter normalizes this error into an actionable UI event:
- **`STORE_CONFLICT`:** Triggers the single-store replacement modal dialog (`CART-002`).
- **`PRICE_CHANGED`:** Triggers the price integrity acknowledgement banner (`CART-010`).
- **`ITEM_OUT_OF_STOCK`:** Highlights the specific unavailable line item in red and disables checkout (`CART-009`).
- **`OUT_OF_SERVICE_AREA`:** Opens the delivery address selector with an out-of-service warning (`SVC-004`).
- **`ACCOUNT_SUSPENDED`:** Immediately redirects user to the support ticket intake screen (`AUTH-010`, `SUP-001`).

---

## 4. Real-Time WebSocket Event Adapter

The adapter replaces Enatega's deprecated `subscriptions-transport-ws` package with a native WebSocket client subscribing to typed event channels:

```text
WebSocket Connection: wss://api.duggu.in/ws/v1?token=<jwt>
  │
  ├── Channel: `buyer:orders:{order_id}`
  │     ├── `order:status_updated`       ──► Updates Stepper UI & Live Map
  │     ├── `order:item_cancelled`       ──► Alerts Buyer of Partial Refund (`ORD-007`)
  │     └── `delivery:rider_location`    ──► Smooths Rider Marker on Map
  │
  ├── Channel: `vendor:store:{store_id}`
  │     ├── `order:new_placed`           ──► Triggers Loud Audio Ringing & Order Card
  │     ├── `order:cancelled_by_buyer`   ──► Stops Ringing / Alerts Kitchen
  │     └── `delivery:rider_assigned`    ──► Displays Rider Name & Arrival ETA
  │
  └── Channel: `rider:{rider_id}`
        ├── `dispatch:new_offer`         ──► Launches 60s Countdown Offer Popup (`DEL-002`)
        ├── `dispatch:offer_expired`     ──► Dismisses Offer Popup
        └── `order:cancelled`            ──► Alerts Rider of Immediate Abort
```

---

## 5. Screen Migration & Adaptation Roadmap

In Stage 5B / Frontend Adaptation, screens classified in Stage 4 will be connected to the `@duggu/client-adapter`:

1. **`REUSE` Screens (`screens/Main`, `screens/Search`, `screens/Addresses`, `screens/SelectLocation`):**
   - Retain 95% of existing JSX/styling.
   - Replace Apollo GraphQL queries (`useQuery`, `useMutation`) with adapter hooks (e.g. `useStoreDiscovery()`, `useAddressManager()`).
2. **`MODIFY` Screens (`screens/Restaurant`, `screens/ItemDetail`, `screens/Cart`, `screens/Checkout`, `screens/OrderDetail`):**
   - Adapt JSX to display grocery pack-size badges (`CAT-008`) and hide non-goals (tipping, coupons per `03-NON-GOALS.md`).
   - Wire the single-store replacement modal to `adapter.cart.addItem()` conflict exceptions (`CART-002`).
   - Wire the 4-digit Customer Delivery OTP card to `adapter.delivery.verifyOtp()` (`DEL-008`).
3. **`REPLACE` Modules (`screens/Payment`, `Dispatch/Offer Modal`, `COD Wallet`, `Settlement Portal`):**
   - Build clean, purpose-built components connected directly to Duggu adapter services (`RazorpayPaymentSheet`, `SequentialOfferModal`, `CodRemittanceForm`, `WeeklySettlementConsole`).
4. **`DISCARD` Screens (`screens/RateAndReview`, `singlevendor/`, legacy coupons):**
   - Delete from the client bundle to optimize performance and eliminate dead code.

---

## 6. Requirement Acceptance Gate

This client adapter boundary specification is **Complete, Authoritative, and Approved** for Stage 5 Technical Architecture. It establishes a resilient decoupling barrier between frontend views and backend contracts, guarantees type-safe DTO and state translation, and provides a clear migration path for frontend integration.
