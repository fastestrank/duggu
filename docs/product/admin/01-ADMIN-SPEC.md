# Duggu — Admin Product-Area Specification

## Status

**Planning status:** Draft for workflow and requirements validation.

This specification defines the web-based operational control layer for the approved Hisar MVP.

## 1. Objective

Give Duggu the control, visibility, intervention, support, finance, catalog, and audit capabilities required to run a small one-city marketplace safely.

## 2. MVP Roles

| Role | MVP responsibility |
|---|---|
| Super Admin | Overall platform control, cross-category Support intervention, and exceptional cross-domain/remedy approval |
| Operations Admin | Orders, vendor/rider operational intervention, assignment and delivery recovery |
| Support Admin | Customer ticket ownership, Buyer communication, internal coordination, remedy recommendation, and normal-case resolution/closure |
| Catalog Admin | Initial catalog/menu, product, image, and controlled catalog governance |
| Finance Admin | Payment reconciliation, refund review/execution, COD reconciliation/correction, and manual settlement recording |

These are basic functional roles, not a granular enterprise permission engine (D-043). Exact permission matrices belong to later requirements/auth-RBAC work.

## 3. Admin Capabilities

### Accounts, stores, and catalog

- Manually create, verify, activate, suspend, and manage vendor and rider accounts (D-025, D-026).
- Create initial vendor catalogs/menus, new product records, and product images (D-036).
- Intervene in catalog changes that exceed the vendor's ±10% allowed price range (D-037).
- View/manage store operational status and launch vendor controls.

### Order and delivery operations

- Inspect every order and its chronological audit timeline (D-045).
- Receive vendor non-response alerts at 10 minutes and intervene before the 20-minute auto-cancel path (D-032).
- Assign, override, or reassign riders; intervene after automatic assignment fails or after a rider escalates a post-pickup issue (D-014, D-052).
- Coordinate customer-unavailable, COD-refusal, food-loss, vendor-cancellation, and no-rider exceptions without inventing automated penalties (D-040, D-049, D-051).

### Support, payments, and finance

- Support Admin manages the six-state ticket lifecycle, Normal/Urgent priority, first-review SLA, waiting states, valid reopening, and Buyer communication; Super Admin may intervene across categories (D-044, D-068).
- Support escalates active order/delivery action to Operations and financial action to Finance. Support cannot accept an order for a Vendor or silently alter order, delivery, payment/refund, COD, or settlement records (D-063, D-068).
- Exceptional action records actor, reason, timestamp, amount when financial, linked order/ticket, and resulting state. Finance may refund up to captured payment; additional monetary remedy requires Super Admin approval and justification (D-062, D-068).
- See prepaid payment/refund outcomes and exercise the documented operational fallback where automation is unavailable (D-020).
- See rider COD liability, order contribution, remittance/deposit history, and record/reconcile manual deposits (D-053).
- See system-calculated weekly vendor/rider settlement amounts; record manual payouts with status and payment reference (D-054, D-055).

### Configuration and audit

- Configure permitted pricing/commercial inputs such as delivery fee, minimum order, commission/rider rates, and brand/service configuration (D-030, D-039, D-046).
- Retain permanent order/payment/delivery/admin-action audit records unless a later legal/compliance policy changes retention (D-045).

## 4. Admin Boundaries

Admin control is intentionally operational, not a substitute for undefined policy. The Admin surface must not silently decide tax/invoice ownership, payment provider behavior, exact geofence, or automated penalty rules. Those remain in their named later specifications; the no-rider terminal cutoff is already fixed by D-049 at T+15 minutes after Vendor acceptance.

## 5. Cross-Platform Dependencies

| Admin activity | Canonical dependency |
|---|---|
| Order intervention and timeline | `../../workflows/order-lifecycle.md` |
| Rider assignment/recovery | `../../workflows/delivery-lifecycle.md` |
| Payments and refunds | `../../workflows/payment-lifecycle.md`, `../../workflows/cancellation-refund.md` |
| COD and settlements | `../../workflows/cod-reconciliation.md`, `../../workflows/settlements.md` |
| Ticket management | `../../workflows/support-tickets.md` |

## 6. Admin Acceptance Outcomes

MVP requirements must demonstrate that authorized admins can:

1. onboard/activate vendors and riders;
2. create an initial catalog and control an over-limit price change;
3. see the 10-minute vendor-acceptance alert and take an order/rider intervention;
4. inspect complete order audit history;
5. manage every ticket category, priority/SLA state, six-state lifecycle, waiting/reopening route, and role-bounded Operations/Finance escalation;
6. view/refile payment and refund information, COD balance/deposits, and weekly settlement records; and
7. configure delivery/minimum-order/commercial inputs without a code change.

## 7. Explicit Exclusions

Enterprise permission granularity, automated financial payout, tax/invoice rule inference, advanced fleet optimization, and full multi-tenant administration are outside MVP.
