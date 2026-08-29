# Duggu — Buyer Product-Area Specification

## Status

**Planning status:** Approved product-area specification aligned with canonical requirement catalogs `docs/requirements/AUTH-AUTHENTICATION.md`, `docs/requirements/SVC-SERVICEABILITY.md`, `docs/requirements/CAT-CATALOG-DISCOVERY.md`, and `docs/requirements/CART-CART.md`.

This specification defines the Buyer surface within the approved MVP boundary. `docs/02-SCOPE.md` and the decision log remain authoritative for scope and product policy; shared state transitions live in `docs/workflows/` and `docs/requirements/`.

## 1. Objective

Enable a customer in the practical Hisar service area to place and complete an immediate, single-store order with clear price, state, delivery, payment, cancellation, and support outcomes.

## 2. Buyer Capabilities

### Identity and delivery context

- Use mobile-based buyer identity with OTP as the MVP product direction (`AUTH-001` through `AUTH-015`, D-027).
- Add/select a delivery address that the serviceability rule can evaluate (`SVC-001` through `SVC-013`, D-031).
- See an unavailable/out-of-service result rather than placing an order outside the practical rider service area (`SVC-004`).

The technical authentication provider, session design, address-geocoding/routing provider, and detailed service boundary are deferred decisions.

### Discovery and basket

- Browse available restaurants and basic grocery vendors (`CAT-001`, `CAT-002`).
- Browse the relevant menu/catalog, price, and availability (`CAT-006`, `CAT-008`).
- Add items to a cart for one store only; choosing another store requires a separate cart/order (`CART-001`, `CART-002`, D-012).
- Add buyer/item notes and simple restaurant modifiers/add-ons. Grocery variants follow the later catalog/Enatega-audit representation (`CAT-007`, `CART-004`, `CART-005`, D-038).
- Receive a clear validation result when an item is unavailable or cart conditions are not met (`CART-008`, `CART-009`).

### Checkout and order visibility

- Review items, taxes/charges when defined, delivery fee, and minimum order before placing the order (`CART-006`, `CART-007`, `CART-008`).
- Choose COD or online payment. Online payment is charged during checkout (`CART-013`, `PAY-001`, `PAY-002`, `PAY-003`, D-015, D-020).
- Place only immediate/on-demand orders; scheduled order selection is not present (D-016, `03-NON-GOALS.md` §2).
- Receive and view material order updates from placement through delivery, cancellation, failure, and refund where applicable (`ORD-009`, `ORD-015`).
- Complete delivery by providing the delivery OTP to the rider (`DEL-008`, D-041).

### Cancellation and support

- Cancel freely before vendor acceptance, with the applicable prepaid refund (`CAN-001`, `ORD-010`, `PAY-009`, D-021).
- After vendor acceptance and before pickup, cancel directly in-app with a clear no-refund-by-default outcome. Once picked up, direct cancellation is disabled and must be requested via Duggu Support with zero refund by default and return to Vendor where practical (`CAN-002`, `ORD-011`, `PAY-010`, D-021, D-040, D-050, D-064). Support/admin may handle exceptional or legal intervention (`SUP-007`, `CAN-014`, D-068).
- Create a Duggu support ticket from a specific order or the account/help area for Order, Payment/Refund, Delivery, Product/Food, Account, or Other issues. Order tickets automatically include known order/payment/delivery/refund context; priority is Normal or Urgent; the Buyer can follow `Open`, `In Progress`, `Waiting on Buyer`, `Waiting on Vendor/Rider`, `Resolved`, and `Closed` states and valid reopening (`SUP-001` through `SUP-014`, D-024, D-044, D-068).
- Use in-app/support communication. The Buyer does not receive the rider's direct personal number (`AUTH-011`, `DEL-009`, `SUP-006`, D-056).

## 3. Buyer Information and Permissions

| Buyer can see | Buyer cannot do in MVP |
|---|---|
| Store catalog/menu, availability, approved prices, order status, payment method/state, applicable refund state, delivery progress, support-ticket status | Inspect other customers' data, change vendor/rider/admin decisions, use a multi-store cart, schedule an order, require a substitution, or directly call a rider's personal number |

The Buyer needs no access to internal COD reconciliation, vendor commission, rider earnings, or admin audit detail.

## 4. Cross-Platform Dependencies

| Buyer activity | Canonical dependency |
|---|---|
| Authenticate & manage profile | `../../requirements/AUTH-AUTHENTICATION.md` |
| Acquire location & verify serviceability | `../../requirements/SVC-SERVICEABILITY.md` |
| Browse stores & catalog | `../../requirements/CAT-CATALOG-DISCOVERY.md` |
| Build cart & review pre-checkout pricing | `../../requirements/CART-CART.md` |
| Place order | `../../workflows/order-lifecycle.md`, `../../requirements/ORD-ORDER-LIFECYCLE.md`, `../../workflows/payment-lifecycle.md`, and `../../requirements/PAY-PAYMENT-LIFECYCLE.md` |
| Track pickup/delivery or delivery exception | `../../workflows/delivery-lifecycle.md` and `../../requirements/DEL-DELIVERY-LIFECYCLE.md` |
| Cancel or receive a refund | `../../workflows/cancellation-refund.md` and `../../requirements/CAN-CANCELLATION-REFUND.md` |
| Ask for help | `../../workflows/support-tickets.md` and `../../requirements/SUP-SUPPORT-TICKETS.md` |

## 5. Buyer Acceptance Outcomes

The product-area specification is ready for MVP requirements when a test can demonstrate that a Buyer can:

1. authenticate with the approved mobile identity flow and select a serviceable address;
2. create one store's cart, add an allowed note/modifier, and see checkout pricing;
3. place an immediate COD and an immediate prepaid order;
4. receive state visibility/notifications through a normal completion;
5. use the correct pre- and post-acceptance cancellation behavior;
6. provide OTP delivery proof; and
7. open and follow an order-linked or account/help ticket without re-entering known context or exposing Vendor/Rider personal contact details.

## 6. Explicit Exclusions

See `docs/03-NON-GOALS.md` for the canonical list. Buyer-specific exclusions include multi-store checkout, scheduled ordering, direct rider calling, ratings/reviews, coupons, loyalty, subscriptions, advanced recommendations, and iOS at launch.
