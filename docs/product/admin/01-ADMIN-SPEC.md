# Duggu — Admin Product-Area Specification

## Status

**Planning status:** Approved canonical product-area specification aligned with canonical requirement catalogs `docs/requirements/ORD-ORDER-LIFECYCLE.md`, `docs/requirements/DEL-DELIVERY-LIFECYCLE.md`, `docs/requirements/PAY-PAYMENT-LIFECYCLE.md`, `docs/requirements/CAN-CANCELLATION-REFUND.md`, `docs/requirements/COD-COD-RECONCILIATION.md`, `docs/requirements/SET-SETTLEMENTS.md`, `docs/requirements/SUP-SUPPORT-TICKETS.md`, `docs/requirements/CAT-CATALOG-DISCOVERY.md`, `docs/requirements/SVC-SERVICEABILITY.md`, and `docs/requirements/AUTH-AUTHENTICATION.md`. Verified in `docs/audits/P0-ACTOR-REQUIREMENT-COVERAGE.md`.

This specification defines the web-based operational control layer for the approved Hisar MVP.

---

## 1. Objective

Give Duggu the control, visibility, intervention, support, finance, catalog, and audit capabilities required to run a small one-city marketplace safely.

---

## 2. Approved MVP Roles & Role Bounded Authority

| Role | MVP Responsibility & Authority | Canonical Requirement Linkages | Prohibited Actions / Negative Constraints |
|---|---|---|---|
| **Super Admin** | Overall platform control, cross-category Support intervention, exceptional monetary remedy approvals (> captured amount), and configuration governance. | `SVC-011`, `CAT-003`, `SET-001`, `SUP-004`, `SUP-008`, `ORD-016`, D-043, D-068 | Cannot silently mutate historical financial records (`D-045`). |
| **Operations Admin** | Orders, vendor non-response investigation, manual rider assignment/reassignment, and delivery recovery. | `ORD-005`, `ORD-013`, `DEL-005`, `DEL-010..013`, `CAN-005`, `CAN-008`, `SUP-004`, D-032, D-063 | **CANNOT accept an order on behalf of a Vendor** (`D-063`, `ORD-005`). |
| **Support Admin** | Customer ticket ownership, 6-state ticket lifecycle, Normal (4h) and Urgent (10m) first-review SLAs, Buyer communication, internal escalation, remedy recommendation, and resolution/closure. | `SUP-001..014`, `AUTH-011`, D-024, D-044, D-068 | **CANNOT directly mutate financial ledgers or execute payment refunds** (`D-068`, `SUP-007`). |
| **Catalog Admin** | Initial catalog/menu creation, product creation, master image ownership, and approval of pricing changes exceeding ±10%. | `CAT-003`, `CAT-005`, `CAT-006`, `CAT-008`, `CAT-014`, D-036, D-037 | Cannot bypass price change audit logging (`CAT-014`). |
| **Finance Admin** | Payment reconciliation, orphaned payment recovery, manual refund fallback, COD remittance verification & non-overwriting corrections, weekly settlement oversight, dispute investigation, and manual payout UTR recording. | `PAY-006`, `PAY-017`, `PAY-019`, `CAN-010`, `COD-005..007`, `SET-001..009`, `SUP-008`, D-020, D-054, D-060, D-061, D-066, D-067 | Cannot overwrite historical remittance/settlement calculations in place (`D-066`, `D-067`). |

---

## 3. Admin Capabilities

### Accounts, stores, and catalog

- Manually create, verify, activate, suspend, and manage vendor and rider accounts (`AUTH-005`, `AUTH-010`, D-025, D-026).
- Create initial vendor catalogs/menus, new product records, and approved product images (`CAT-003`, `CAT-006`, `CAT-008`, D-036).
- Intervene in catalog price changes that exceed the vendor's ±10% allowed price range (`CAT-005`, `CAT-014`, D-037).
- View/manage store operational status and launch vendor controls (`CAT-002`, `CAT-004`, D-035).

### Order and delivery operations

- Inspect every order and its chronological, tamper-proof audit timeline (`ORD-016`, D-045).
- Receive vendor non-response alerts at 10 minutes and investigate before the 20-minute auto-cancel path (`ORD-005`, `CAN-005`, `PAY-011`, D-032). Admin may manually cancel with full refund, but cannot accept on the vendor's behalf (`D-063`).
- Assign, override, or reassign riders during dispatch (`DEL-005`, D-014). Intervene during the T+8 to T+15 window before the automatic no-rider auto-cancel cutoff (`DEL-010`, `ORD-013`, `CAN-008`, D-049).
- Coordinate customer-unavailable (15m wait), COD-refusal, food-loss, vendor-cancellation, and rider breakdown exceptions without inventing automated penalties (`DEL-011`, `DEL-012`, `DEL-013`, D-040, D-051, D-052).

### Support, payments, and finance

- Support Admin manages the six-state ticket lifecycle (`Open`, `In Progress`, `Waiting on Buyer`, `Waiting on Vendor/Rider`, `Resolved`, `Closed`), Normal (4h) and Urgent (10m) first-review SLAs, and validity-based reopening (`SUP-001..010`, D-044, D-068).
- Support escalates active live-order issues to Operations (`SUP-004`) and financial issues to Finance (`SUP-005`). Support cannot silently alter order, delivery, payment, COD, or settlement records (`D-068`).
- Finance Admin executes exceptional refunds up to captured payment amount (`SUP-008`, `PAY-017`, `CAN-010`). Any additional monetary remedy requires Super Admin approval and legal/operational justification (`SUP-008`, D-068).
- Reconcile orphaned payment attempts to exactly one operational order or issue a refund without double-charging the Buyer (`PAY-006`, `PAY-019`, D-060, D-061).
- Verify rider COD remittances (`Verified`, `Rejected`) and apply non-overwriting corrections with mandatory reason logging (`COD-005`, `COD-006`, `COD-007`, D-066).
- Oversee system-calculated weekly vendor/rider settlements (Mon–Sun IST); record manual off-platform payouts with mandatory bank UTR reference and timestamp (`SET-001..005`, D-054, D-055, D-067). Apply prospective rate changes and withhold payouts for delinquent COD riders (`SET-006`, `SET-009`).

### Configuration and audit

- Configure permitted commercial inputs: ₹0 launch delivery fee, minimum order value, 1% vendor commission, ₹10 + ₹2/km rider compensation, and Hisar city geofence boundaries (`SVC-011`, `CART-006`, `SET-002`, `SET-003`, D-030, D-031, D-046).
- Retain permanent, immutable order, delivery, payment, COD, settlement, and admin-action audit logs (`ORD-016`, `DEL-014`, `PAY-007`, `CAN-013`, `SET-007`, `SUP-014`, D-045).

---

## 4. Admin Boundaries

Admin control is intentionally operational, not a substitute for undefined policy. The Admin surface does not infer undefined tax/invoice rules (formalized in dedicated tax specification per D-048), bypass customer OTP delivery verification (`DEL-008`), accept orders on behalf of vendors (`D-063`), or execute automated electronic fund payouts (`D-054`).

---

## 5. Cross-Platform Dependencies

| Admin activity | Canonical dependency |
|---|---|
| Vendor & Rider onboarding, staff RBAC, and account suspension | `../../requirements/AUTH-AUTHENTICATION.md` |
| Service boundary and delivery reachability configuration | `../../requirements/SVC-SERVICEABILITY.md` |
| Master catalog, image ownership, and price change governance | `../../requirements/CAT-CATALOG-DISCOVERY.md` |
| Order timeline inspection and non-response intervention | `../../requirements/ORD-ORDER-LIFECYCLE.md` |
| Manual rider assignment, override, and delivery recovery | `../../requirements/DEL-DELIVERY-LIFECYCLE.md` |
| Payment reconciliation and manual fallback refunds | `../../requirements/PAY-PAYMENT-LIFECYCLE.md` and `../../requirements/CAN-CANCELLATION-REFUND.md` |
| COD remittance verification, correction, and settlement recovery | `../../requirements/COD-COD-RECONCILIATION.md` |
| Weekly settlement statement oversight and manual payout UTR recording | `../../requirements/SET-SETTLEMENTS.md` |
| Centralized support ticket intake, SLA tracking, and role-bounded escalation | `../../requirements/SUP-SUPPORT-TICKETS.md` |

---

## 6. Admin Acceptance Outcomes

The MVP requirements demonstrate that authorized admins can:

1. onboard and activate vendors and riders (`AUTH-005`);
2. create initial master catalogs and approve >±10% price changes (`CAT-003`, `CAT-005`);
3. see the 10m vendor non-response alert and execute manual cancellation during T+10..T+20 without accepting on vendor's behalf (`ORD-005`, `CAN-005`);
4. manually assign or reassign riders and recover delivery exceptions (`DEL-005`, `DEL-011..013`);
5. inspect complete immutable order audit histories (`ORD-016`);
6. manage every ticket category, SLA state, 6-state lifecycle, and role-bounded escalation (`SUP-001..010`);
7. verify COD remittances, execute non-overwriting corrections, and oversee weekly settlement statements with UTR payout recording (`COD-005..007`, `SET-001..005`); and
8. configure launch commercials without code modification (`SVC-011`, `CART-006`, `SET-002`, `SET-003`).

---

## 7. Explicit Exclusions

Enterprise fine-grained permissions engine, automated bank payout gateway, tax/invoice rule inference, advanced dispatch routing heuristics, and multi-tenant SaaS administration are outside MVP (`docs/03-NON-GOALS.md`).
