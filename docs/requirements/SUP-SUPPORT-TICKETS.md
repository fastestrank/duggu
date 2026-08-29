# Duggu — Support Tickets Requirements

## 1. Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog makes the approved MVP centralized customer support and support ticket boundary testable. It does not select a CRM provider, ticketing tool, telephony platform, database schema, or communication framework. D-068 resolves the material lifecycle, SLA, escalation, reopening, closure, and exceptional-remedy authority questions required for approval.

## 2. Purpose and Authority

This catalog translates [`docs/workflows/support-tickets.md`](../workflows/support-tickets.md) into stable, traceable MVP requirements for customer support ticket intake, ownership, investigation, internal cross-functional coordination, exceptional interventions, privacy enforcement, and audit accountability.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the Buyer specification [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), the Admin specification [`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md), the approved requirement catalogs [`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), [`DEL-DELIVERY-LIFECYCLE.md`](DEL-DELIVERY-LIFECYCLE.md), [`PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md), [`CAN-CANCELLATION-REFUND.md`](CAN-CANCELLATION-REFUND.md), [`COD-COD-RECONCILIATION.md`](COD-COD-RECONCILIATION.md), and [`SET-SETTLEMENTS.md`](SET-SETTLEMENTS.md), and accepted decisions D-024, D-040, D-042 through D-045, D-050, D-052, D-056, D-062, and D-068 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

The canonical behavior sources are [`docs/workflows/support-tickets.md`](../workflows/support-tickets.md), [`docs/workflows/order-lifecycle.md`](../workflows/order-lifecycle.md), [`docs/workflows/delivery-lifecycle.md`](../workflows/delivery-lifecycle.md), [`docs/workflows/payment-lifecycle.md`](../workflows/payment-lifecycle.md), [`docs/workflows/cancellation-refund.md`](../workflows/cancellation-refund.md), [`docs/workflows/cod-reconciliation.md`](../workflows/cod-reconciliation.md), and [`docs/workflows/settlements.md`](../workflows/settlements.md). Every requirement below cites its controlling decision(s) and an applicable workflow or specification source.

## 3. Scope Boundary

### In scope

- Centralized Duggu customer support acting as the single accountable contact point for Buyers (D-024).
- Built-in customer ticket intake across the six approved MVP categories: Order, Payment / Refund, Delivery, Product / Food, Account, and Other (D-044).
- Simple two-tier ticket priority and first-review SLA: Normal within four business hours and Urgent within ten elapsed minutes, with live-order escalation beginning immediately after review (D-044, D-068).
- Ticket management and ownership by Support Admin, with Super Admin intervention and bounded operational/financial handoffs to Operations and Finance Admins (D-043, D-044, D-068).
- Buyer intake from a specific order or account/help area; automatic contextual linking to known order, Buyer, Vendor, Rider, payment, delivery, and cancellation/refund data; and support for unlinked general/account tickets (D-044, D-045, D-068).
- Privacy protection prohibiting direct personal phone calling between Customers and Riders or Vendors (D-056).
- Support recommendation/escalation of exceptional interventions, with domain action performed only by the Admin role authorized under D-068 and the owning workflow, and mandatory actor/reason/amount/timestamp audit attribution (D-045, D-050, D-062, D-068).
- Independent support ticket lifecycle that operates without reopening or altering terminal order or delivery states (ORD-018).
- Operational escalation intake from delivery and payment failure paths into centralized support (D-040, D-052; PAY-017).

### Out of scope

- Selection of CRM platforms, customer service software, chat widgets, VoIP telephony, ticketing SaaS, database schemas, API structures, backend frameworks, or hosting infrastructure.
- Automated SLA penalties or compensation, automated vendor fines, algorithmic fault arbitration, or automated goodwill refund calculations.
- Direct Customer-Rider or Customer-Vendor communication or phone number exchange.
- Customer-facing loyalty, promo codes, referral compensation, or marketing ticket management.
- Multi-tenant enterprise permissions, granular ticket routing engines, or AI chatbot automation in MVP.
- Technical implementation of masked phone calling (deferred to Optional / Growth under D-056).
- GST/tax calculation, invoice dispute resolution, and legal compliance workflows (deferred to dedicated tax/invoicing spec under D-048).

### Product policy versus implementation detail

| Product policy fixed by source | Intentionally not specified here |
|---|---|
| Customer support is centralized through Duggu; Buyers do not contact Vendors or Riders directly (D-024). | CRM software vendor, ticketing SaaS platform, telephony infrastructure, or chat widget framework. |
| Built-in ticket categories (Order, Payment / Refund, Delivery, Product / Food, Account, Other) and priorities (Normal, Urgent) are MVP (D-044). | UI layout, color coding, typography, screen flow, or frontend component architecture. |
| Support Admin owns and manages tickets; Super Admin may intervene; Operations and Finance perform only their authorized domain actions (D-043, D-044, D-068). | Enterprise role-based access control engine, SSO integrations, or granular permission schemas. |
| Customer and Rider personal telephone numbers must never be exposed to each other (D-056). | Third-party masked calling provider, VoIP infrastructure, or virtual number routing algorithms. |
| Support recommends/escalates exceptional remedies; Operations, Finance, or Super Admin performs the authorized domain action with reason, actor, amount where financial, timestamp, and linked outcome (D-045, D-062, D-068). | Database schema, event streaming bus, ORM mappings, or persistent storage indexing design. |
| Urgent first review is due within ten elapsed minutes and Normal within four configured business hours; SLA status is within target, approaching breach after 75% elapsed, or breached at the target (D-068). | Queue implementation, background-job architecture, and visual warning treatment. |
| Ticket lifecycle is independent of order/delivery/payment fulfillment terminality (ORD-018). | Workflow engine implementation, asynchronous state machine library, or background queue architecture. |

## 4. Logical Support Ticket Model

The following are the product-level support states, allowed transitions, and operational relationships. Implementation may use different persisted/API names only if it preserves the business meaning, allowed transitions, notifications, privacy constraints, and audit trail.

```text
Buyer Ticket Intake / Operational Escalation
→ Ticket created with Category, Priority (Normal / Urgent), and linked Context (Order / Account / None)
→ Open
→ In Progress
→ Waiting on Buyer ───────────────┐
→ Waiting on Vendor/Rider ────────┤→ In Progress
→ Resolved                        │
→ Closed                          │
   └─ valid unresolved issue ─────┘
```

Support owns the customer conversation and records internal coordination without exposing it to the Buyer. A first review occurs only when Support claims/opens the case and records an initial assessment or action; an automated acknowledgement does not stop the SLA clock. `Resolved` means Support has reached and communicated an outcome. `Closed` means the outcome is acknowledged or operationally complete, or remaining work has a clearly linked independent owner/process. Valid reopening from `Resolved` or `Closed` returns the same ticket to `In Progress` with actor, reason, and timestamp retained.

### Sub-Process Independence

A support ticket's status is strictly decoupled from order fulfillment and payment/delivery terminality:
1. An order may reach a terminal state (`Delivered`, `Cancelled`, `Failed`, `Rejected`) while a related support ticket remains `Open` or `In Progress`.
2. Resolving or closing a support ticket must **never** reactivate or reopen a terminal order or delivery.
3. Support may recommend an exceptional refund or cancellation, but only the authorized Operations, Finance, or Super Admin may perform the owning domain action. The handoff remains auditable and never silently rewrites fulfillment history.

## 5. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| SUP-001 | The system shall provide centralized Duggu support for Buyers through ticket creation from a specific order and from the account/help area. Buyers shall not be required or directed to contact Vendors or Riders directly. | D-024, D-068; `support-tickets.md` §§1–2; `01-BUYER-SPEC.md` §2 | Buyer can open a ticket from an order or account/help area; both routes go to Duggu Support; no workflow or personal contact details require direct Buyer contact with Vendor or Rider. |
| SUP-002 | The system shall support built-in ticket categories for MVP: Order, Payment / Refund, Delivery, Product / Food, Account, and Other. | D-044; `support-tickets.md` §2; `01-BUYER-SPEC.md` §2; `01-ADMIN-SPEC.md` §3 | A Buyer can select each approved category during ticket creation; an Admin can view and filter tickets by these categories; no unapproved categories are presented as default MVP options. |
| SUP-003 | The system shall limit priority to Normal and Urgent and track first-review SLA as `Within target`, `Approaching breach`, or `Breached`. Urgent first review is due within ten elapsed minutes; Normal first review is due within four business hours on the configured Support calendar; approaching breach begins after 75% of the applicable target elapses. | D-044, D-068; `support-tickets.md` §4; `01-BUYER-SPEC.md` §2; `01-ADMIN-SPEC.md` §3 | Buyer or managing Admin can select only Normal or Urgent; Support/Super Admin adjustment requires an attributable reason. Controlled time shows Urgent approaching breach after 7 minutes 30 seconds and breached at 10 minutes, and Normal approaching breach after 3 configured business hours and breached at 4; an attributable initial assessment/action stops the first-review clock, while an automated acknowledgement does not. |
| SUP-004 | Support Admin and Super Admin shall be able to own/manage customer tickets; Support Admin may resolve/close normal cases and Super Admin may intervene across categories. Operations Admin performs authorized order/delivery actions, Finance Admin performs authorized payment/refund/COD/settlement actions, and contributing roles do not take ticket ownership. | D-043, D-044, D-068; `support-tickets.md` §5; `01-ADMIN-SPEC.md` §§2–3 | Support/Super Admin can claim, assign, and change ticket state; Support can resolve/close normal cases and Super Admin can intervene; Operations and Finance can complete linked domain requests without becoming ticket owner; Support cannot accept an order for Vendor or execute a financial-record mutation. |
| SUP-005 | An order-linked ticket shall automatically include the known order ID, Buyer, Vendor, assigned Rider if any, payment context, delivery status, and applicable cancellation/refund status. Account/Other tickets may exist without order context, and the Buyer shall not re-enter known system data. | D-044, D-045, D-068; `support-tickets.md` §2; `01-BUYER-SPEC.md` §2; ORD-003, ORD-016 | Creating from an order produces the complete authorized linked context without duplicate Buyer entry; creating from account/help permits an unlinked ticket; later Rider assignment or domain-status changes remain visible as linked context without overwriting ticket history. |
| SUP-006 | The system shall enforce privacy by prohibiting direct Customer-Rider or Customer-Vendor personal telephone calling across support tickets, in-app messaging, and notifications. | D-056; `support-tickets.md` §7; `01-BUYER-SPEC.md` §3; `01-RIDER-SPEC.md` §3; DEL-009, DEL-011 | Support ticket views, in-app communications, and notifications do not expose the Buyer's or Rider's personal telephone number to each other; all communication between parties is mediated strictly through Duggu support channels. |
| SUP-007 | Support may recommend/escalate an exceptional remedy but shall not silently execute a financial or lifecycle override. Operations Admin handles authorized operational action; Finance Admin may approve/execute a refund against the recorded payment up to the affected order's captured amount; any additional monetary remedy requires Super Admin approval and legal/operational justification. | D-040, D-045, D-050, D-052, D-062, D-068; `support-tickets.md` §5; ORD-011, ORD-016; PAY-010, PAY-017; CAN-014 | The ticket records Support's recommendation and the authorized Admin's separate action. Financial exceptions retain amount, actor, timestamp, reason, linked order/ticket, and resulting payment/refund state; no refund exceeds captured amount without Super Admin approval, and no SLA breach creates automatic credit/coupon/wallet compensation. |
| SUP-008 | The support ticket lifecycle shall operate independently of order fulfillment, payment/refund, and delivery terminal states. | D-020, D-024, D-045, D-068; `support-tickets.md` §§3, 6; ORD-018; DEL-015; PAY-016; CAN-015 | A ticket can remain active after its linked order is `Delivered`, `Cancelled`, `Failed`, or `Rejected`; resolving/closing/reopening a ticket does not reactivate a terminal order or delivery or imply a payment/refund state; a terminal order does not automatically close an active ticket. |
| SUP-009 | The system shall support internal cross-functional requests/responses between Support and Operations, Catalog, Finance, Vendor, or Rider, retaining who was contacted, when, the request/action, response, and resulting decision while hiding internal notes from the Buyer. | D-024, D-043, D-044, D-068; `support-tickets.md` §§2, 5, 7; `01-ADMIN-SPEC.md` §3 | Support can request and review relevant input; each request/response is attributable and chronological; internal commentary and sensitive data are absent from Buyer views and public notifications. |
| SUP-010 | The system shall maintain `Open`, `In Progress`, `Waiting on Buyer`, `Waiting on Vendor/Rider`, `Resolved`, and `Closed` states with the transitions and meanings in the canonical workflow. A valid unresolved issue may reopen a `Resolved` or `Closed` ticket to `In Progress` without replacing its history. | D-044, D-045, D-068; `support-tickets.md` §3; `01-ADMIN-SPEC.md` §3 | New ticket is `Open`; attributable handling moves it to `In Progress`; waiting states return to `In Progress` after response/action; outcome moves to `Resolved`; acknowledgement/completion or documented independent handoff permits `Closed`; Buyer follow-up or Admin determination can reopen the same ticket with actor, reason, and timestamp. |
| SUP-011 | The system shall notify the Buyer of meaningful ticket events using approved channels: creation, public Support response, request for Buyer information, resolution, and relevant closure/reopening. Managing Admins shall receive assignment, SLA, and escalation alerts. | D-042, D-056, D-068; `support-tickets.md` §7; `01-BUYER-SPEC.md` §2 | Each listed event produces the intended audience notification; internal-only state/notes do not create Buyer-visible leakage; payloads contain no personal phone numbers or confidential commercial/financial data; provider choice is not asserted. |
| SUP-012 | Operational escalations such as active delivery blockage, Rider post-pickup inability, failed-delivery escalation, payment-state inconsistency, or refund fallback shall enter centralized Support ownership. Urgent live-order escalation shall begin immediately after first review. | D-040, D-052, D-068; `support-tickets.md` §§4–6; `01-ADMIN-SPEC.md` §3; DEL-011, DEL-012; PAY-017 | An attributable operational case/ticket enters the Support queue, is classified Urgent where active operations require rapid intervention, receives first review within ten elapsed minutes, and immediately creates the relevant Operations/Finance request without granting Support the owning domain permission. |
| SUP-013 | Support ticket records and customer-facing views shall prevent disclosure of confidential commercial data (e.g., vendor commission rates, rider earnings formulas, internal settlement calculations, profit margins) to Buyers, Vendors, or Riders. | D-022, D-023, D-044, D-056; `support-tickets.md` §§6–7; `01-BUYER-SPEC.md` §3; `01-ADMIN-SPEC.md` §4 | A Buyer inspecting an order-linked ticket sees only their order/payment/delivery details and support messages; internal commission, payout, and COD reconciliation figures remain strictly hidden. |
| SUP-014 | The system shall retain a permanent chronological ticket history covering creation, category, priority and SLA state, status/ownership changes, Buyer responses, Vendor/Rider coordination, internal escalations, exceptional actions, resolution, closure, and reopening. Human actions require actor, reason, and timestamp; system actions record their rule trigger. | D-045, D-062, D-068; `support-tickets.md` §7; ORD-016; DEL-014; PAY-007; CAN-011, CAN-013 | The complete event sequence remains queryable and non-overwriting; resolution, closure, reopening, priority change, and exceptional action cannot complete without required attribution; system-generated SLA/status events retain their trigger. |

## 6. Business Rules and Negative Constraints

1. **Centralized Support Only:** All Buyer issues flow strictly through Duggu Support. Direct Vendor/Rider contact is not the primary support mechanism (D-024).
2. **Fixed MVP Categories:** The system supports only the six approved MVP categories: Order, Payment / Refund, Delivery, Product / Food, Account, and Other (D-044).
3. **Simple Priority and SLA:** Priority is limited to Normal and Urgent. First review is due within ten elapsed minutes for Urgent and four configured business hours for Normal; approaching breach starts after 75% elapsed. These are operational targets, not resolution or compensation guarantees (D-044, D-068).
4. **Bounded Ownership and Handoffs:** Support Admin owns/manages tickets and resolves normal cases; Super Admin may intervene; Operations and Finance perform only the linked domain actions authorized by their owning workflows (D-043, D-044, D-068).
5. **Absolute Privacy Protection:** Customer and Rider personal telephone numbers must never be exposed to each other through the support workflow, in-app messaging, or notifications (D-056).
6. **No Silent State Overrides:** Support cannot silently change an order, delivery, payment/refund, COD, or settlement state and cannot mutate financial records. Exceptional action uses the authorized domain role/path and leaves a permanently attributable audit trail (D-045, D-062, D-068).
7. **Post-Acceptance Customer Cancellation Policy:** A Buyer cancellation after Vendor acceptance receives no refund by default (D-021, D-050). Support may recommend an exception; Finance Admin may approve/execute a refund up to captured payment, while any additional monetary remedy requires Super Admin approval and justification (D-068).
8. **Independent Ticket Lifecycle:** Ticket state does not reopen a terminal order or delivery and does not imply payment/refund completion. A ticket may be `Resolved` while its linked refund is `Pending`, with both states shown clearly (ORD-018, D-068).
9. **Confidentiality of Commercial Data:** Internal financial calculations, commission percentages (1%), rider pay formulas (₹10 + ₹2/km), and COD reconciliation ledgers must never be disclosed to Buyers or non-admin roles through tickets (D-022, D-023, D-053).
10. **Manual Dispute & Penalty Handling:** Food loss, failed deliveries, and vendor/rider disputes are handled manually by Support/Admin in MVP. Automated penalties, automated fines, or automated fault arbitration are non-goals (D-040, D-051).

## 7. Edge Cases

1. **Post-Acceptance Customer Cancellation Exception:** If a Buyer requests cancellation after Vendor acceptance, the default is no refund (D-050). Support may document and recommend an exceptional remedy. Finance Admin reviews and, if approved, executes a refund no greater than captured payment; any additional monetary remedy requires Super Admin approval and justification. The ticket, order timeline, and payment records retain each actor, timestamp, reason, amount, and resulting state while fulfillment remains terminal.
2. **Post-Delivery Complaints (Food Quality, Missing Items, Damaged Goods):** A Buyer opens a Product / Food or Delivery ticket after an order is marked `Delivered`. The fulfillment state remains `Delivered` while Support Admin coordinates internally with the Vendor (for food quality/missing items) or Operations (for delivery handling). If a remedy/refund is exceptionally granted, it hands off to the payment lifecycle without reactivating delivery.
3. **Post-Pickup Delivery Failure and Food Loss:** A Rider escalates post-pickup inability (D-052) or customer unavailability after a 15-minute wait (D-040). Support Admin coordinates resolution. If goods are damaged or spoiled (food loss), Support Admin manages the case manually without triggering automated penalties for Vendor, Rider, or Buyer.
4. **General Account / Out-of-Order Inquiries:** A Buyer opens an Account or Other ticket (e.g., OTP login difficulties, profile address updates, general app inquiry) without an associated order ID. The system supports full ticket progression, ownership, and resolution without requiring an order context.
5. **Concurrent Tickets for a Single Context:** A Buyer opens multiple tickets for the same order (e.g., one for delivery delay and another for missing items). Support Admin can view and cross-reference multiple tickets associated with the same order/account without state-machine collisions.
6. **Reopening of Resolved or Closed Tickets:** Buyer follow-up presenting a valid unresolved issue, or Support/Admin determination that the issue was not completed, returns the same `Resolved` or `Closed` ticket to `In Progress`. No fixed expiry window or duplicate ticket is required; actor, reason, timestamp, and full prior history remain intact without altering underlying fulfillment/payment states.
7. **Automated Refund Fallback Coordination:** When an automated refund fails (PAY-017), the payment lifecycle flags an Admin-fallback requirement. Support Admin coordinates with Finance Admin to resolve the payout and update the Buyer through the ticket.

## 8. Audit, Visibility, and Privacy Expectations

### Audience Visibility Matrix

| Audience | Must be able to see | Must not be inferred or exposed by this catalog |
|---|---|---|
| Buyer | Created tickets, all six current ticket states, priority, public Support messages, linked order/account reference, final resolution, and separately labelled linked payment/refund state. | Rider/Vendor personal phone numbers, internal admin coordination notes, vendor commission rates, rider earnings, or internal financial margins. |
| Support Admin / Super Admin | All tickets, category, priority, status, linked order/payment/delivery/account context, customer communication history, internal cross-functional notes, and full audit trail. | Unaudited or unattributed intervention capabilities, permission to silently rewrite lifecycle history, or automated penalty execution. |
| Contributing Admins (Ops / Catalog / Finance) | Assigned internal investigation requests and linked operational context relevant to their domain. | Direct ownership/resolution controls for customer-facing tickets, or customer personal contact info beyond operational need. |
| Order & Ticket Audit Timeline | Ticket creation, category, priority/SLA changes, ownership assignment, internal requests/responses, customer messages, state transitions, exceptional interventions, closure/reopening, reasons, and timestamps. | A specific database schema, CRM data warehouse format, or silent overwriting of prior historical events. |

### Audit Requirements

- **Permanent Audit Trail:** Every creation, assignment, status/SLA/priority change, internal request/response, customer communication, resolution, closure, and reopening is recorded with actor/system attribution, reason or trigger, and timestamp (D-045, D-068).
- **Intervention Linking:** Exceptional actions taken via a ticket (cancellations, refunds, recovery) must reflect in both the ticket log and the linked order's audit timeline (D-045, D-062).
- **Mandatory Reasons:** Every human-initiated status change, resolution, or exceptional intervention must capture a mandatory reason (D-062).

## 9. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| SUP-001–003 | Buyer/Admin interface, configured Support calendar, `01-BUYER-SPEC.md` | CRM provider, UI component library, queue implementation |
| SUP-004, SUP-009 | Admin roles and Operations/Finance handoffs, `01-ADMIN-SPEC.md` | Granular enterprise permissions, SSO integrations |
| SUP-005, SUP-008 | `ORD`, `DEL`, `PAY`, `CAN`, `COD`, and `SET` context/state handoffs | State-machine engine implementation, database schema |
| SUP-006 | Notification & Privacy policy (`DEL-009`, D-056) | Third-party masked calling integration, VoIP telephony |
| SUP-007, SUP-014 | Audit and authorized Cancellation/Refund handoff (`CAN-014`, `PAY-017`, D-045, D-062, D-068) | Event bus design, audit-log storage implementation |
| SUP-010, SUP-011 | Ticket lifecycle and notification system, `01-BUYER-SPEC.md` (D-042, D-068) | Push/SMS provider, automatic inactivity closure |
| SUP-012 | Delivery exceptions (`DEL-011`, `DEL-012`), Payment fallback (`PAY-017`) | Automated dispatch recovery, banking API integrations |
| SUP-013 | Commercial rules (`01-VENDOR-SPEC.md`, `01-RIDER-SPEC.md`, D-022, D-023) | Accounting ledger design, billing generation |

## 10. QA Coverage Baseline

QA coverage for this catalog must verify the following support-level scenarios. Linked processes are observed only through their documented handoff outcome.

| Coverage area | Required scenarios |
|---|---|
| Centralized Intake & Categories | Buyer creates all six categories from an order and account/help; both route to Duggu Support with no direct Vendor/Rider contact requirement. |
| Priority & First-Review SLA | Controlled time verifies only Normal/Urgent; Urgent approaching at 7m30s and breach at 10m elapsed; Normal approaching at 3 and breach at 4 configured business hours; attributable human review stops the clock; breach creates no automatic remedy. |
| Role Ownership & Permissions | Support owns/resolves normal tickets; Super Admin intervenes; Operations performs authorized operational actions; Finance performs authorized payment/refund/COD/settlement actions; Support cannot accept for Vendor or mutate financial records. |
| Context Linking & Unlinked Tickets | Order ticket automatically links all known Buyer/Vendor/Rider/payment/delivery/cancellation-refund context; Account/Other works without order; Buyer does not re-enter known data. |
| Privacy Enforcement | Verify Buyer and Rider personal phone numbers are never rendered or exposed in ticket views, messages, or notification payloads across all ticket categories. |
| Exceptional Interventions & Audit | Support recommends; authorized Operations/Finance/Super Admin acts; verify role, user, timestamp, reason, amount where financial, linked ticket/order, and resulting state without altering default policy or exceeding the D-068 authority bound. |
| Independent Lifecycle Terminality | Verify ticket remains active and manageable after linked order transitions to `Delivered`, `Cancelled`, or `Failed`; verify ticket resolution does not reopen or reactivate a terminal order. |
| Internal vs Customer Communication | Verify internal coordination notes are visible to authorized Admins but strictly hidden from the Buyer app interface. |
| Commercial Confidentiality | Verify order-linked tickets viewed by Buyer or Rider do not expose vendor commission percentages, rider calculation formulas, or COD reconciliation data. |
| State, Waiting, Reopening & Notifications | Verify all six states, both waiting returns, validity-based reopening from Resolved/Closed with preserved history, and Buyer/Admin notifications for the documented meaningful events. |
| Operational Escalation Intake | Verify Rider post-pickup, failed-delivery, active payment inconsistency, or refund fallback routes into Support; urgent live-order cases trigger the relevant domain escalation immediately after first review. |

## 11. Approval Determinations and Deferred Implementation Detail

D-068 resolves the former material blockers: lifecycle, waiting states, validity-based reopening, closure, first-review SLA, live-order escalation, role authority, and exceptional financial-remedy limits are defined and testable.

The following are explicitly non-blocking implementation or later-scope details:

1. **Providers and UI:** Notification/chat/telephony provider, visual queue treatment, UI layout, storage schema, and backend architecture remain deferred. Existing D-042/D-056 policy still controls channel and privacy behavior.
2. **Attachments:** Ticket attachments are not required by SUP-001 through SUP-014. If a later accepted requirement introduces them, file type/size, malware scanning, access, and retention must be specified before implementation.
3. **Automatic timers beyond first review:** MVP does not require automatic Super Admin reassignment, automatic inactivity closure, or a fixed reopening expiry. Alerts and validity-based human handling are sufficient.
4. **Compensation:** SLA breach does not create automatic refund, credit, coupon, wallet balance, or other compensation. Financial exceptions follow SUP-007 and the owning payment/refund workflow.

## 12. Requirement-Catalog Acceptance Gate

This catalog is **Approved** because SUP-001 through SUP-014 retain confirmed source traceability, completed business-rule review, documented edge cases, testable acceptance criteria, defined QA coverage, and no material Support business-policy blocker. Section 11 records the approved boundaries for deferred implementation detail. Implementation-issue linkage occurs later during architecture and implementation planning; it is not a prerequisite for catalog approval. Approval does not permit implementation before all applicable `AGENTS.md` preconditions are met.
