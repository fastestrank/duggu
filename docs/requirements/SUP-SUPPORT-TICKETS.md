# Duggu — Support Tickets Requirements

## 1. Status

**Planning status:** Draft requirement catalog derived from accepted product decisions.

This catalog makes the approved MVP centralized customer support and support ticket boundary testable. It does not select a CRM provider, ticketing tool, telephony platform, database schema, or communication framework. This catalog remains **Draft** and is not approved while its stated material policy blockers remain open.

## 2. Purpose and Authority

This catalog translates [`docs/workflows/support-tickets.md`](../workflows/support-tickets.md) into stable, traceable MVP requirements for customer support ticket intake, ownership, investigation, internal cross-functional coordination, exceptional interventions, privacy enforcement, and audit accountability.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the Buyer specification [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), the Admin specification [`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md), the approved requirement catalogs [`ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), [`DEL-DELIVERY-LIFECYCLE.md`](DEL-DELIVERY-LIFECYCLE.md), and [`PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md), and accepted decisions D-024, D-040, D-042, D-043, D-044, D-045, D-050, D-052, D-056, and D-062 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

The canonical behavior sources are [`docs/workflows/support-tickets.md`](../workflows/support-tickets.md), [`docs/workflows/order-lifecycle.md`](../workflows/order-lifecycle.md), [`docs/workflows/delivery-lifecycle.md`](../workflows/delivery-lifecycle.md), [`docs/workflows/payment-lifecycle.md`](../workflows/payment-lifecycle.md), and [`docs/workflows/cancellation-refund.md`](../workflows/cancellation-refund.md). Every requirement below cites both its controlling decision(s) and an applicable workflow or specification source.

## 3. Scope Boundary

### In scope

- Centralized Duggu customer support acting as the single accountable contact point for Buyers (D-024).
- Built-in customer ticket intake across the six approved MVP categories: Order, Payment / Refund, Delivery, Product / Food, Account, and Other (D-044).
- Simple two-tier ticket priority: Normal and Urgent (D-044).
- Ticket management and ownership governed exclusively by Support Admin and Super Admin roles, with internal operational coordination with Operations, Catalog, and Finance Admins, Vendors, and Riders (D-043, D-044).
- Contextual ticket linking to orders, payments, deliveries, or customer accounts, and support for unlinked general/account tickets (D-044, D-045).
- Privacy protection prohibiting direct personal phone calling between Customers and Riders or Vendors (D-056).
- Support-initiated exceptional interventions (e.g., exceptional refunds, post-acceptance cancellations, delivery recovery, manual food-loss handling) and their mandatory actor/reason audit attribution (D-045, D-050, D-062).
- Independent support ticket lifecycle that operates without reopening or altering terminal order or delivery states (ORD-018).
- Operational escalation intake from delivery and payment failure paths into centralized support (D-040, D-052; PAY-017).

### Out of scope

- Selection of CRM platforms, customer service software, chat widgets, VoIP telephony, ticketing SaaS, database schemas, API structures, backend frameworks, or hosting infrastructure.
- Automated SLA penalties, automated vendor fines, algorithmic fault arbitration, or automated goodwill refund calculations.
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
| Support Admin and Super Admin manage and own tickets; Operations/Catalog/Finance Admins provide internal coordination (D-043, D-044). | Enterprise role-based access control engine, SSO integrations, or granular permission schemas. |
| Customer and Rider personal telephone numbers must never be exposed to each other (D-056). | Third-party masked calling provider, VoIP infrastructure, or virtual number routing algorithms. |
| Exceptional support interventions (refunds, cancellations, recovery) require explicit reason capture and actor attribution on the order audit timeline (D-045, D-062). | Database schema, event streaming bus, ORM mappings, or persistent storage indexing design. |
| Ticket lifecycle is independent of order/delivery/payment fulfillment terminality (ORD-018). | Workflow engine implementation, asynchronous state machine library, or background queue architecture. |

## 4. Logical Support Ticket Model

The following are the product-level support states, allowed transitions, and operational relationships. Implementation may use different persisted/API names only if it preserves the business meaning, allowed transitions, notifications, privacy constraints, and audit trail.

```text
Buyer Ticket Intake / Operational Escalation
→ Ticket created with Category, Priority (Normal / Urgent), and linked Context (Order / Account / None)
→ Initial State: Open

Ownership & Investigation
→ Claimed / Assigned to Support Admin or Super Admin
→ State: In Progress
→ Support Admin conducts internal coordination (Operations, Catalog, Finance, Vendor, Rider)
→ Internal coordination notes recorded (isolated from Buyer view)

Resolution & Intervention
→ Exceptional intervention applied if warranted (e.g., exceptional refund, post-acceptance cancel)
   → Interventions logged with Support Admin ID, timestamp, and explicit reason in order/ticket audit
→ Resolution outcome communicated to Buyer via approved notification channels
→ State: Resolved

Closure
→ Ticket finalized upon Buyer confirmation or operational closure policy
→ State: Closed

* Reopening: A Resolved ticket may return to In Progress if the Buyer provides follow-up within the allowed window.
```

### Sub-Process Independence

A support ticket's status is strictly decoupled from order fulfillment and payment/delivery terminality:
1. An order may reach a terminal state (`Delivered`, `Cancelled`, `Failed`, `Rejected`) while a related support ticket remains `Open` or `In Progress`.
2. Resolving or closing a support ticket must **never** reactivate or reopen a terminal order or delivery.
3. An exceptional refund or cancellation granted by Support Admin must hand off to the payment lifecycle as an auditable exception rather than silently rewriting fulfillment history.

## 5. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| SUP-001 | The system shall provide centralized Duggu support for Buyers. Buyers shall not be required or directed to contact Vendors or Riders directly to resolve issues. | D-024; `support-tickets.md` §§1–2; `01-BUYER-SPEC.md` §2 | Buyer support interface routes inquiries directly to Duggu Support; no default requirement, workflow, or contact details are provided for the Buyer to contact Vendor or Rider directly. |
| SUP-002 | The system shall support built-in ticket categories for MVP: Order, Payment / Refund, Delivery, Product / Food, Account, and Other. | D-044; `support-tickets.md` §2; `01-BUYER-SPEC.md` §2; `01-ADMIN-SPEC.md` §3 | A Buyer can select each approved category during ticket creation; an Admin can view and filter tickets by these categories; no unapproved categories are presented as default MVP options. |
| SUP-003 | The system shall support ticket priority classification of Normal and Urgent for MVP. | D-044; `support-tickets.md` §2; `01-BUYER-SPEC.md` §2; `01-ADMIN-SPEC.md` §3 | A Buyer or authorized Admin can set priority to Normal or Urgent during ticket creation; an authorized Admin can adjust priority during investigation; no complex multi-tiered priority schemas are introduced. |
| SUP-004 | Support tickets shall be managed and owned exclusively by Support Admin and Super Admin roles. Other Admin roles (Operations, Catalog, Finance) may supply internal operational information but shall not own or resolve customer support tickets. | D-043, D-044; `support-tickets.md` §2; `01-ADMIN-SPEC.md` §§2–3 | Only Support Admin and Super Admin can claim ticket ownership, assign tickets, update ticket resolution states, and mark tickets `Resolved` or `Closed`. Operations, Catalog, and Finance Admins cannot resolve customer tickets. |
| SUP-005 | The system shall allow support tickets to be linked to their relevant order, payment, delivery, or account context where applicable, and shall allow general tickets to exist without an order context. | D-044, D-045; `support-tickets.md` §§3, 5; `01-BUYER-SPEC.md` §2; ORD-003, ORD-016 | An order-related ticket links directly to the specific order context (order ID, store, items, delivery, payment outcome); an Account or Other ticket can be created without requiring an order context; authorized Admins can inspect linked order history from the ticket. |
| SUP-006 | The system shall enforce privacy by prohibiting direct Customer-Rider or Customer-Vendor personal telephone calling across support tickets, in-app messaging, and notifications. | D-056; `support-tickets.md` §5; `01-BUYER-SPEC.md` §3; `01-RIDER-SPEC.md` §3; DEL-009, DEL-011 | Support ticket views, in-app communications, and notifications do not expose the Buyer's or Rider's personal telephone number to each other; all communication between parties is mediated strictly through Duggu support channels. |
| SUP-007 | Exceptional interventions initiated through Support (e.g., exceptional refunds, post-acceptance cancellations, delivery recovery, manual food-loss handling) must be auditable, retaining the actor attribution (Support Admin ID), timestamp, and applicable reason in the order and ticket audit timeline. | D-040, D-045, D-050, D-052, D-062; `support-tickets.md` §4; ORD-011, ORD-016; PAY-010, PAY-017; CAN-014 | An exceptional action taken by Support Admin updates the ticket and order timeline with the responsible Admin ID, timestamp, and human-entered reason; the action does not silently alter default policies or erase prior historical events. |
| SUP-008 | The support ticket lifecycle shall operate independently of order fulfillment, payment/refund, and delivery terminal states. | D-020, D-024, D-045; `support-tickets.md` §3; ORD-018; DEL-015; PAY-016; CAN-015 | A ticket can remain open, in-progress, or updated after its linked order is marked `Delivered`, `Cancelled`, `Failed`, or `Rejected`; resolving a ticket does not reopen or reactivate a terminal order or delivery; a terminal order does not automatically close an active ticket. |
| SUP-009 | The system shall support internal cross-functional coordination between Support Admin and Operations Admin, Catalog Admin, Finance Admin, Vendors, or Riders to investigate issues, while keeping internal notes isolated from customer-facing views. | D-024, D-043, D-044; `support-tickets.md` §§2, 4; `01-ADMIN-SPEC.md` §3 | Support Admin can record internal investigation notes, request operational information from other Admins/Vendors/Riders, and review responses within the ticket workspace without exposing internal commentary or sensitive data to the Buyer. |
| SUP-010 | The system shall maintain product-level ticket states of `Open`, `In Progress`, `Resolved`, and `Closed`, preserving their business meaning, allowed transitions, and audit records. | D-044, D-045; `support-tickets.md` §3; `01-ADMIN-SPEC.md` §3 | A newly created ticket enters `Open`; assigning/investigating moves it to `In Progress`; completing resolution moves it to `Resolved` with a recorded outcome; finalizing marks it `Closed`; all state transitions record the initiating actor/system and timestamp. |
| SUP-011 | The system shall notify the Buyer and relevant Admins of material ticket events (ticket creation, status updates, resolution, and closure) using approved communication channels in compliance with privacy rules. | D-042, D-056; `support-tickets.md` §5; `01-BUYER-SPEC.md` §2 | Material ticket status transitions generate notifications to the ticket creator (Buyer) and managing Admin; notification payloads do not leak personal phone numbers or internal coordination notes. |
| SUP-012 | The system shall support creating or routing support cases from operational escalations (e.g., rider post-pickup inability, failed delivery escalation, payment fallback alert) into the centralized support workflow for Support Admin ownership. | D-040, D-052; `support-tickets.md` §§2–4; `01-ADMIN-SPEC.md` §3; DEL-011, DEL-012; PAY-017 | An operational escalation triggered by a Rider or Admin exception creates an attributable support context or ticket accessible to Support Admin/Super Admin for structured investigation and resolution. |
| SUP-013 | Support ticket records and customer-facing views shall prevent disclosure of confidential commercial data (e.g., vendor commission rates, rider earnings formulas, internal settlement calculations, profit margins) to Buyers, Vendors, or Riders. | D-022, D-023, D-044, D-056; `support-tickets.md` §§4–5; `01-BUYER-SPEC.md` §3; `01-ADMIN-SPEC.md` §4 | A Buyer inspecting an order-linked ticket sees only their order/payment/delivery details and support messages; internal commission, payout, and COD reconciliation figures remain strictly hidden. |
| SUP-014 | Every human-initiated ticket resolution, priority override, closure, or exceptional intervention shall require a recorded reason, and every system action shall record its rule-based trigger, retained in a permanent audit log. | D-045, D-062; `support-tickets.md` §5; ORD-016; DEL-014; PAY-007; CAN-011, CAN-013 | An Admin cannot resolve or close a ticket or apply an exceptional override without supplying an explanatory reason; system-generated transitions record their trigger; the full chronological event log is permanently queryable. |

## 6. Business Rules and Negative Constraints

1. **Centralized Support Only:** All Buyer issues flow strictly through Duggu Support. Direct Vendor/Rider contact is not the primary support mechanism (D-024).
2. **Fixed MVP Categories:** The system supports only the six approved MVP categories: Order, Payment / Refund, Delivery, Product / Food, Account, and Other (D-044).
3. **Simple Priority Schema:** Ticket priority is limited to Normal and Urgent. Multi-tiered SLA matrices or enterprise ticketing tiers are excluded from MVP (D-044).
4. **Restricted Ticket Ownership:** Only Support Admin and Super Admin can manage, own, and resolve customer support tickets. Other Admin roles provide internal input only (D-043, D-044).
5. **Absolute Privacy Protection:** Customer and Rider personal telephone numbers must never be exposed to each other through the support workflow, in-app messaging, or notifications (D-056).
6. **No Silent State Overrides:** Support cannot silently change an order's fulfillment state, refund outcome, or delivery status. Any exceptional action must use approved exception paths and leave a permanently attributable audit trail (D-045, D-062).
7. **Post-Acceptance Customer Cancellation Policy:** A Buyer cancellation after Vendor acceptance receives no refund by default (D-021, D-050). An exceptional refund granted by Support Admin is an attributable exception, not evidence that the default policy has changed.
8. **Independent Ticket Lifecycle:** Resolving a support ticket does not reopen a terminal order. A terminal order (`Delivered`, `Cancelled`, `Failed`, `Rejected`) does not automatically close an active support ticket (ORD-018).
9. **Confidentiality of Commercial Data:** Internal financial calculations, commission percentages (1%), rider pay formulas (₹10 + ₹2/km), and COD reconciliation ledgers must never be disclosed to Buyers or non-admin roles through tickets (D-022, D-023, D-053).
10. **Manual Dispute & Penalty Handling:** Food loss, failed deliveries, and vendor/rider disputes are handled manually by Support/Admin in MVP. Automated penalties, automated fines, or automated fault arbitration are non-goals (D-040, D-051).

## 7. Edge Cases

1. **Post-Acceptance Customer Cancellation Exception:** If a Buyer requests cancellation after vendor acceptance, the default policy is no refund (D-050). If Support Admin determines an exceptional refund is justified (e.g., verified major merchant delay), Support Admin executes an exceptional refund intervention. The order timeline and payment records retain the Support Admin ID, timestamp, and reason, while order fulfillment remains `Cancelled`.
2. **Post-Delivery Complaints (Food Quality, Missing Items, Damaged Goods):** A Buyer opens a Product / Food or Delivery ticket after an order is marked `Delivered`. The fulfillment state remains `Delivered` while Support Admin coordinates internally with the Vendor (for food quality/missing items) or Operations (for delivery handling). If a remedy/refund is exceptionally granted, it hands off to the payment lifecycle without reactivating delivery.
3. **Post-Pickup Delivery Failure and Food Loss:** A Rider escalates post-pickup inability (D-052) or customer unavailability after a 15-minute wait (D-040). Support Admin coordinates resolution. If goods are damaged or spoiled (food loss), Support Admin manages the case manually without triggering automated penalties for Vendor, Rider, or Buyer.
4. **General Account / Out-of-Order Inquiries:** A Buyer opens an Account or Other ticket (e.g., OTP login difficulties, profile address updates, general app inquiry) without an associated order ID. The system supports full ticket progression, ownership, and resolution without requiring an order context.
5. **Concurrent Tickets for a Single Context:** A Buyer opens multiple tickets for the same order (e.g., one for delivery delay and another for missing items). Support Admin can view and cross-reference multiple tickets associated with the same order/account without state-machine collisions.
6. **Reopening of Resolved Tickets:** A Buyer responds to a `Resolved` ticket within the permitted operational window before final closure. The ticket transitions back to `In Progress` for further review without altering the underlying order fulfillment history.
7. **Automated Refund Fallback Coordination:** When an automated refund fails (PAY-017), the payment lifecycle flags an Admin-fallback requirement. Support Admin coordinates with Finance Admin to resolve the payout and update the Buyer through the ticket.

## 8. Audit, Visibility, and Privacy Expectations

### Audience Visibility Matrix

| Audience | Must be able to see | Must not be inferred or exposed by this catalog |
|---|---|---|
| Buyer | Created tickets, current status (`Open`, `In Progress`, `Resolved`, `Closed`), priority, public support messages, linked order/account reference, and final resolution. | Rider/Vendor personal phone numbers, internal admin coordination notes, vendor commission rates, rider earnings, or internal financial margins. |
| Support Admin / Super Admin | All tickets, category, priority, status, linked order/payment/delivery/account context, customer communication history, internal cross-functional notes, and full audit trail. | Unaudited or unattributed intervention capabilities, permission to silently rewrite lifecycle history, or automated penalty execution. |
| Contributing Admins (Ops / Catalog / Finance) | Assigned internal investigation requests and linked operational context relevant to their domain. | Direct ownership/resolution controls for customer-facing tickets, or customer personal contact info beyond operational need. |
| Order & Ticket Audit Timeline | Ticket creation, priority changes, ownership assignment, internal notes, customer messages, state transitions, exceptional interventions, reasons, and timestamps. | A specific database schema, CRM data warehouse format, or silent overwriting of prior historical events. |

### Audit Requirements

- **Permanent Audit Trail:** Every ticket creation, assignment, status update, priority change, internal note, customer communication, and resolution must be recorded with actor/system attribution and timestamps (D-045).
- **Intervention Linking:** Exceptional actions taken via a ticket (cancellations, refunds, recovery) must reflect in both the ticket log and the linked order's audit timeline (D-045, D-062).
- **Mandatory Reasons:** Every human-initiated status change, resolution, or exceptional intervention must capture a mandatory reason (D-062).

## 9. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| SUP-001–003 | Buyer/Admin App interface, `01-BUYER-SPEC.md` | CRM software provider, UI component library, color styling |
| SUP-004, SUP-009 | Admin RBAC and Operations, `01-ADMIN-SPEC.md` | Granular enterprise permissions, SSO integrations |
| SUP-005, SUP-008 | Order, Payment, Delivery catalogs (`ORD`, `PAY`, `DEL`) | State machine engine implementation, database schema |
| SUP-006 | Notification & Privacy policy (`DEL-009`, D-056) | Third-party masked calling integration, VoIP telephony |
| SUP-007, SUP-014 | Audit, Cancellation/Refund (`CAN-014`, `PAY-017`, D-045, D-062) | Event bus design, audit log storage implementation |
| SUP-010, SUP-011 | Notification system, `01-BUYER-SPEC.md` (D-042) | Push notification provider SDK, SMS gateway selection |
| SUP-012 | Delivery exceptions (`DEL-011`, `DEL-012`), Payment fallback (`PAY-017`) | Automated dispatch recovery, banking API integrations |
| SUP-013 | Commercial rules (`01-VENDOR-SPEC.md`, `01-RIDER-SPEC.md`, D-022, D-023) | Accounting ledger design, billing generation |

## 10. QA Coverage Baseline

QA coverage for this catalog must verify the following support-level scenarios. Linked processes are observed only through their documented handoff outcome.

| Coverage area | Required scenarios |
|---|---|
| Centralized Intake & Categories | Buyer creates tickets across all six approved categories (Order, Payment/Refund, Delivery, Product/Food, Account, Other); ticket submission directs to Duggu support; no direct vendor/rider contact requirement. |
| Priority Handling | Buyer and Support Admin can set/adjust Normal and Urgent priorities; verify priority is retained and visible in admin queue without creating multi-tiered complex priority schemas. |
| Role Ownership & Permissions | Support Admin and Super Admin can claim, assign, investigate, and resolve tickets; Operations, Catalog, and Finance Admins can view/comment on internal inquiries but cannot resolve customer tickets. |
| Context Linking & Unlinked Tickets | Order-related tickets correctly link to order/payment/delivery history; Account and Other tickets can be created and resolved without an order context. |
| Privacy Enforcement | Verify Buyer and Rider personal phone numbers are never rendered or exposed in ticket views, messages, or notification payloads across all ticket categories. |
| Exceptional Interventions & Audit | Support Admin performs an exceptional refund or post-acceptance cancellation; verify Admin ID, timestamp, and mandatory reason appear in both ticket and order audit timelines without altering default policy. |
| Independent Lifecycle Terminality | Verify ticket remains active and manageable after linked order transitions to `Delivered`, `Cancelled`, or `Failed`; verify ticket resolution does not reopen or reactivate a terminal order. |
| Internal vs Customer Communication | Verify internal coordination notes are visible to authorized Admins but strictly hidden from the Buyer app interface. |
| Commercial Confidentiality | Verify order-linked tickets viewed by Buyer or Rider do not expose vendor commission percentages, rider calculation formulas, or COD reconciliation data. |
| State Progression & Notifications | Verify transitions through `Open` → `In Progress` → `Resolved` → `Closed`; verify Buyer and Admin receive notifications for material state changes via approved channels. |
| Operational Escalation Intake | Verify Rider post-pickup escalation (D-052), failed delivery escalation (D-040), or payment fallback alert (PAY-017) routes into the support queue for Support Admin handling. |

## 11. Explicit Open Policy Blockers for Integration Review

The following points are intentionally **not** resolved by this Draft. They must be decided by their owning policy/compliance specifications before this catalog can be moved to Approved. They are not authorization to add unapproved behavior to SUP.

1. **Detailed SLA & Response Time Targets:** Timeframes for first response, operational investigation, and resolution across Normal versus Urgent tickets are undefined.
2. **Auto-Escalation Timers:** Rules and timeout thresholds for automatically escalating unassigned or unresolved Urgent tickets to Super Admin remain open.
3. **Attachment and Media Handling Policy:** Policy on acceptable file formats (e.g., JPEG, PNG), maximum file size, retention duration, and security scanning for ticket attachments (e.g., photo evidence of damaged goods or wrong food items) is undefined.
4. **Ticket Closure & Reopening Window:** The exact inactivity duration before a `Resolved` ticket automatically transitions to `Closed`, and the maximum permitted elapsed time for a Buyer to reopen a `Resolved` ticket remain undefined.
5. **Support Discretionary Remedy Limits:** Financial delegation limits specifying the maximum monetary amount a Support Admin can exceptionally refund or compensate without Super Admin approval are undefined.
6. **Communication Provider & Channel Integration:** The exact mechanism and provider for real-time customer messaging (in-app chat, email, SMS, or masked calling integration) remain open architectural/operational decisions.

## 12. Requirement-Catalog Acceptance Gate

This catalog is ready to move from Draft to Approved only when every SUP requirement has confirmed source traceability, completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage, **and all Open Policy Blockers in Section 11 are formally resolved or deferred with an explicitly approved boundary**. Implementation-issue linkage occurs later during architecture and implementation planning; it is not a prerequisite for catalog approval. Approval of this catalog does not approve any other workflow requirement catalog or permit implementation before all applicable `AGENTS.md` preconditions are met.

