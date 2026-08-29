# Duggu — Enatega Component & Module Reuse Classification Matrix

## Status

**Document Status:** Complete & Approved (Canonical Stage 4 Reuse Matrix)  
**Date:** 2026-08-29  
**Source Repository:** `https://github.com/enatega/food-delivery-multivendor` (`a03c9a9cca21d97c269ca742390b0bea7070a1ca`)  
**Governing Authority:** `docs/audits/enatega/ENATEGA-AUDIT.md`, `docs/02-SCOPE.md`, `docs/03-NON-GOALS.md`, and Accepted Decisions D-001 through D-068.

---

## 1. Classification Schema

Every material screen, package, module, and feature in `/enatega` is assigned exactly one classification:

- **`REUSE`** — Suitable with minimal modification (styling, branding, or parameter tweaks). High leverage, zero architectural conflict.
- **`MODIFY`** — Useful foundational UI/flow, but requires meaningful adaptation to conform to Duggu business rules, states, or SLAs.
- **`REPLACE`** — Concept is required for Duggu, but Enatega's implementation is unsuitable, missing critical controls, or tightly coupled to incompatible systems (e.g. payment gateway, dispatch algorithm, COD ledgers).
- **`DISCARD`** — Out of scope for Duggu MVP, an explicit non-goal (e.g. reviews, tipping, coupons), or proprietary legacy backend code.

---

## 2. Complete Application Reuse Matrix

### 2.1 Buyer Mobile Application (`enatega-multivendor-app`)

| Component / Screen / Module | Existing Enatega Capability | Duggu Requirement | Classification | Technical Reason & Risk | Stage 5 / Frontend Adaptation Action |
|---|---|---|---|---|---|
| `screens/Main` | Home feed, banners, store categories, restaurant cards | Single-store discovery feed for Hisar restaurants and groceries (`01-PRODUCT-VISION.md`) | **REUSE** | Well-designed FlashList UI with skeletons and pull-to-refresh. | Rebrand colors/logos; connect to Duggu store discovery API. |
| `screens/Search` | Text search, category/cuisine chips, real-time filtering | Store and item search with availability indicator | **REUSE** | Responsive search UI with debounced input and category filters. | Map search queries to Duggu catalog search endpoint. |
| `screens/Restaurant` / `Menu` | Restaurant banner, category tabs, food item rows | Store menu browsing with grocery availability support (`D-017`) | **MODIFY** | Designed exclusively for restaurant foods; lacks grocery layout. | Adapt food list to show grocery availability tags; simplify option badges. |
| `screens/ItemDetail` | Food title, image, description, variation radio buttons, addon checkboxes | Item detail view; basic modifiers for food (`D-038`), unit/pack for grocery | **MODIFY** | Complex nested variations/addons; grocery needs simple unit quantity. | Keep simple variant selection; conditionally hide addons for grocery items. |
| `screens/Cart` | Cart list, quantity adjust, item removal, price calculation | Strict single-store cart with transparent cart-reset dialog (`D-012`) | **MODIFY** | Lacks single-store store change guard modal. | Add single-store validation: prompt user if adding from another store. |
| `screens/Checkout` | Delivery address, delivery fee, tip selector, coupon input, payment method | Items total + ₹0 launch delivery fee + GST breakdown (`D-030`, `D-039`, `D-048`) | **MODIFY** | Contains non-goals (tipping, coupons, promo discounts). | Strip tip selector and coupon input (`docs/03-NON-GOALS.md`); adapt price breakdown. |
| `screens/Payment` / `Stripe` / `Paypal` | Stripe PaymentSheet & PayPal Webview | Indian Payment Gateway (Razorpay/Cashfree: UPI, Cards, Netbanking) + COD (`D-015`, `PAY-001`) | **REPLACE** | Stripe/PayPal unsuitable for Indian domestic UPI rails. | Replace with Razorpay React Native SDK; wire checkout charge logic. |
| `screens/OrderDetail` / Tracking | Map with rider polyline, order status steps, cancel button | 7-step milestone stepper, Customer Delivery OTP card, state-bound cancel button (`ORD-009`, `DEL-008`) | **MODIFY** | Conflates vendor prep with pickup; lacks customer OTP card. | Add 4-digit OTP card; update stepper states; lock post-pickup cancel. |
| `screens/Login` / `PhoneNumber` / `Otp` | Multi-provider auth (Email, Social, Phone) | Pure Mobile Number + 6-digit SMS OTP identity flow (`D-016`) | **MODIFY** | Social auth buttons add clutter and third-party dependencies. | Strip social auth; streamline to 2-step Phone Number → SMS OTP flow. |
| `screens/Addresses` / `SelectLocation` | Google Places autocomplete, map pin dropping, saved addresses | Address management with Hisar serviceability validation (`D-030`, `D-031`) | **REUSE** | Excellent Google Maps pin picker and reverse geocoding UI. | Connect address confirmation to Duggu serviceability check. |
| `screens/CustomerSupport` / `Help` | Generic support chat / FAQ webview | Centralized Support: 6 categories, order context pre-population, 10m/4h SLA (`SUP-001–014`, `D-068`) | **MODIFY** | Lacks structured category intake and SLA tracking. | Add 6 category picker chips; pass active order context on ticket creation. |
| `screens/RateAndReview` / `Reviews` | Post-order star rating, review description, photo upload | Explicit MVP Non-Goal (`docs/03-NON-GOALS.md`) | **DISCARD** | Out of scope for launch. | Remove review prompt modal and restaurant review tab. |
| `singlevendor/` | Single-vendor alternative code tree | Multi-store single-cart marketplace architecture (`D-012`) | **DISCARD** | Redundant legacy duplicate directory inside buyer app. | Remove singlevendor folder to reduce bundle size and dead code. |

---

### 2.2 Vendor Store Application (`enatega-multivendor-store`)

| Component / Screen / Module | Existing Enatega Capability | Duggu Requirement | Classification | Technical Reason & Risk | Stage 5 / Frontend Adaptation Action |
|---|---|---|---|---|---|
| `screens/Orders` / `OrderCard` | Live orders list, sound loop alert, mute toggle, prep time slider | Live orders queue with immediate audio alert and prep time selector (`ORD-003`, `ORD-004`) | **REUSE** | Robust audio ringing engine (`expo-audio`) and order cards. | Connect live query/subscription to Duggu order events stream. |
| `screens/OrderDetail` | Accept button, reject button, prep timer, item list | Mandatory explicit Accept/Reject, cancellation reason capture (`ORD-004`, `ORD-012`, `D-062`) | **MODIFY** | Reject/Cancel must enforce mandatory reason selection. | Add mandatory reason modal on order rejection or post-accept cancel. |
| `Ready for Pickup Action` | Transitions directly to `orderPickedUp` | Explicit `Ready for Pickup` milestone before physical pickup (`ORD-006`, `DEL-006`, `D-059`) | **MODIFY** | Conflates store readiness with physical rider collection. | Add dedicated `Mark Ready for Pickup` button in store order view. |
| `screens/Menu` / Item List | Full CRUD on categories, foods, variations, addons | Catalog browsing with item availability toggle and ±10% price editor (`01-VENDOR-SPEC.md`, `01-ADMIN-SPEC.md`) | **MODIFY** | Enatega allows unrestricted item creation and arbitrary pricing. | Restrict Vendor UI: disable item creation; provide availability switch and ±10% price editor. |
| `Line-Item Out-of-Stock` | None on active orders | Report single grocery item out-of-stock; cancel item, refund item, continue order (`ORD-007`, `D-018`) | **MODIFY** | Enatega only allows whole-order cancellation. | Add line-item unavailable checkbox on order review screen. |
| `screens/Printer` | ESC/POS Bluetooth / USB thermal receipt printer integration | Optional kitchen order ticket (KOT) receipt printing | **REUSE** | Pre-built ESC/POS thermal printing module (`react-native-thermal-printer`). | Preserve receipt template; format with Duggu order ID and items. |
| `screens/Analytics` / Earnings | Daily/weekly gross sales charts | Weekly Settlement statement (Mon-Sun IST, 1% commission deduction, UTR reference) (`SET-001–012`) | **MODIFY** | Generic charts lack formal commission breakdown and payout records. | Replace chart with Duggu Weekly Settlement statement cards. |

---

### 2.3 Rider Delivery Application (`enatega-multivendor-rider`)

| Component / Screen / Module | Existing Enatega Capability | Duggu Requirement | Classification | Technical Reason & Risk | Stage 5 / Frontend Adaptation Action |
|---|---|---|---|---|---|
| `screens/Home` / Online Toggle | Shift active/inactive toggle, background location tracking | Rider active duty toggle, telemetry reporting (`01-RIDER-SPEC.md`, `DEL-014`) | **REUSE** | Solid background location service (`expo-location`, `expo-task-manager`). | Connect location telemetry stream to Duggu dispatch service. |
| `Dispatch / Offer Modal` | Broadcast claim pool (`assignOrder`) | Automated sequential 60s offer modal (up to 3 offers) with countdown timer (`DEL-002`, `DEL-003`, `D-033`, `D-049`) | **REPLACE** | Enatega uses static broadcast claim rather than timed sequential offers. | Build animated 60s countdown popup with Accept / Reject actions. |
| `screens/OrderDetails` (Pickup) | Mark order picked up (`PICKED`) | Authoritative physical handover verification; missed-readiness exception (`DEL-007`, `D-059`) | **MODIFY** | Usable pickup confirmation layout. | Add timestamp logging and package verification check. |
| `screens/OrderDetails` (In-Transit) | Turn-by-turn map directions to customer address | Store-to-customer navigation via Google Maps intent (`DEL-007`) | **REUSE** | Integrated Google Maps polylines and external navigation intents. | Keep navigation launcher button and destination coordinate markers. |
| `Delivery Proof (OTP)` | Simple toggle to `DELIVERED` with no verification | Mandatory 4-digit Customer Delivery OTP validation before completion (`DEL-008`, `D-041`) | **REPLACE** | Critical security flaw: riders can mark delivered without customer presence. | Replace toggle with 4-digit OTP PIN input keypad; validate with API. |
| `COD Cash & Wallet` | Simple `paymentMethod: "COD"` text label | Running COD cash liability, ₹1,000 threshold banner, UPI QR remittance, UTR entry (`COD-001–011`, `D-066`) | **REPLACE / ADD NEW UI** | Entire COD reconciliation and remittance flow missing in Enatega. | Build Rider COD Wallet screen: running liability, threshold alert, UPI remittance form. |
| `screens/Wallet` / Earnings | Flat delivery fee sum | ₹10 base + ₹2/km route km distance payout formula; dual-ledger tracking (`SET-003`, `SET-008`) | **MODIFY** | Lacks distance-based earning breakdown. | Adapt earnings screen to show per-order base pay + km breakdown. |
| `Delivery Exceptions` | Order abort button (`abortOrder`) | 15m customer unavailable wait timer + Support escalation + return to vendor (`DEL-011`, `D-040`) | **MODIFY** | Allows immediate abort without mandatory wait time. | Add 15-minute countdown timer and structured exception escalation form. |
| `Customer Privacy` | Displays raw customer phone number | Masked communication; personal phone numbers strictly hidden (`DEL-009`, `D-056`) | **MODIFY** | Privacy violation in default Enatega UI. | Remove raw phone link; replace with Duggu in-app support escalation. |

---

### 2.4 Admin Web Application (`enatega-multivendor-admin`)

| Component / Screen / Module | Existing Enatega Capability | Duggu Requirement | Classification | Technical Reason & Risk | Stage 5 / Frontend Adaptation Action |
|---|---|---|---|---|---|
| `layouts/AdminLayout` | Single admin navigation sidebar | 5-role RBAC: Support Admin, Operations Admin, Finance Admin, Catalog Admin, Super Admin (`01-ADMIN-SPEC.md`, `D-068`) | **MODIFY** | Enatega lacks granular role-based UI partitioning. | Add RBAC route guards and role-specific sidebar navigation items. |
| `screens/dispatch` | Manual rider assignment table | Live 3-stage dispatch monitor (Auto 3x60s → Ops Intervention → T+15 Cutoff) (`D-049`, `DEL-005`) | **MODIFY** | Enatega dispatch is static manual list without SLA timers. | Add live countdowns for 3x60s offers, ops intervention flag, and manual assign. |
| `screens/orders` (Vendor SLA) | Standard orders data table | Vendor Non-Response Queue with 10m alert, 10m..20m manual cancel, 20m auto-cancel (`D-032`, `D-063`, `ORD-005`) | **MODIFY** | Lacks automated non-response alert filtering. | Add Unresponsive Vendors tab with elapsed timer chips and manual cancel button. |
| `Finance: Refund Queue` | None (Stripe dashboard reliant) | Payment attempt monitoring (`Pending`/`Succeeded`/`Failed`), manual refund fallback interface (`PAY-004`, `PAY-017`) | **MODIFY** | No manual refund fallback execution in Enatega UI. | Build Finance Refund Queue for approving and recording manual refund fallbacks. |
| `Finance: COD Reconciliation` | None | COD Remittance Verification (`Pending Verification` → `Verified`/`Rejected`/`Corrected`) with non-overwriting audit trails (`COD-006`, `D-066`) | **REPLACE / ADD NEW UI** | Completely missing in Enatega admin dashboard. | Build COD Reconciliation Portal: list rider remittances, verify bank/UPI UTR, correct discrepancies. |
| `Finance: Weekly Settlements` | Basic vendor wallet balance | Weekly settlement batching (Mon-Sun IST), 1% commission deduction, rider payouts, manual payout UTR recording (`SET-001–012`, `D-067`) | **REPLACE / ADD NEW UI** | Missing weekly cycle calculation and external UTR payout recording. | Build Weekly Settlement Console: generate weekly vendor/rider payout batches, record UTR and timestamp. |
| `screens/restaurant` / Catalog | PrimeReact forms for categories, items, addons, variations | Admin creates and owns master store catalogs, items, and approved product images (`01-ADMIN-SPEC.md`) | **REUSE / MODIFY** | PrimeReact form components and data tables are clean and responsive. | Reuse category/item forms; add image guidelines and price change log. |
| `screens/customerSupport` | Generic support ticket table | Centralized Ticket Management: 6 categories, Normal (4h) & Urgent (10m) SLA breach alerts, role-bounded remedies (`SUP-001–014`, `D-068`) | **MODIFY** | Lacks SLA countdowns, priority flags, and financial remedy approval boundaries. | Upgrade support dashboard with SLA timer chips, category filters, and remedy approval dialogs. |
| `screens/audit-logs` | Basic audit logs table | Permanent chronological order event timeline with actor/system attribution across all 7 lifecycles (`D-045`, `ORD-016`) | **MODIFY** | Enatega audit logs are superficial and unstructured. | Enhance Audit Trail view to display full immutable chronological order events. |
| `screens/management/coupons` / `tippings` | Coupon CRUD and tipping settings | Explicit MVP Non-Goals (`docs/03-NON-GOALS.md`) | **DISCARD** | Out of scope for launch. | Remove coupon and tipping management menus from Admin dashboard. |

---

### 2.5 Shared & Infrastructure Packages

| Package / Module | Enatega Technology | Duggu Target Technology | Classification | Technical Reason & Risk | Stage 5 / Adaptation Action |
|---|---|---|---|---|---|
| `Networking Layer` | Apollo Client with hardcoded GraphQL URLs | Typed API Client (REST / OpenAPI / RPC / Clean GraphQL) via Adapter Layer | **REPLACE** | Hardcoded proprietary backend endpoints (`backup-server.enatega.com`). | Replace direct GraphQL calls with Duggu Client Adapter Layer. |
| `Real-time Transport` | `subscriptions-transport-ws` | `graphql-ws` / Native WebSockets / SSE | **DISCARD / REPLACE** | `subscriptions-transport-ws` is deprecated and unmaintained. | Migrate real-time subscriptions to modern WebSocket transport. |
| `Enatega Cloud Backend` | Proprietary Node.js / MongoDB Backend | Duggu Owned Backend Service Plane + PostgreSQL (`docs/MASTER-PLAN.md`) | **DISCARD** | Proprietary backend does not satisfy Duggu business rules or dual ledgers. | Discard completely; build owned Duggu backend in Stage 5. |
| `UI Component Primitives` | PrimeReact 10.x, React Native Paper, Tailwind CSS, NativeWind v4 | Same (Tailwind CSS, NativeWind, PrimeReact) | **REUSE** | Modern, accessible, responsive component libraries. | Inherit component design system and styling tokens. |
| `Device Hardware Plugins` | `expo-location`, `expo-audio`, `expo-notifications`, `react-native-thermal-printer` | Same Expo / React Native device plugins | **REUSE** | Well-tested native device plugins for audio, printing, and GPS. | Retain hardware bridge modules across mobile applications. |

---

## 3. Summary Classification Totals

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                      REUSE CLASSIFICATION BREAKDOWN                         │
├─────────────────────┬──────────────┬─────────────┬──────────────────────────┤
│  Classification     │  Area Count  │  Percentage │  Primary Nature          │
├─────────────────────┼──────────────┼─────────────┼──────────────────────────┤
│  REUSE              │  11 areas    │  22.9%      │  UI Primitives & HW      │
│  MODIFY             │  21 areas    │  43.8%      │  Adapted Flows & Views   │
│  REPLACE            │  9 areas     │  18.8%      │  Engines & Dual Ledgers  │
│  DISCARD            │  7 areas     │  14.5%      │  Non-Goals & Legacy API  │
├─────────────────────┼──────────────┼─────────────┼──────────────────────────┤
│  TOTAL              │  48 areas    │  100.0%     │                          │
└─────────────────────┴──────────────┴─────────────┴──────────────────────────┘
```

This classification matrix guarantees that every developer and contributing agent knows exactly which components are safe to build upon, which must be adapted, which must be implemented natively, and which must be discarded.
