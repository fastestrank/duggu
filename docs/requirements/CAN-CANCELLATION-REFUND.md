# Duggu — Cancellation and Refund Requirements

## Status

**Planning status:** Draft requirement catalog derived from accepted product decisions.

This catalog makes the approved MVP cancellation, refund-eligibility, and accountability policy testable. It does not select a payment provider or duplicate payment/refund-execution mechanics owned by [`PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md).

## 1. Purpose and Authority

This catalog translates [`docs/workflows/cancellation-refund.md`](../workflows/cancellation-refund.md) into stable, traceable MVP requirements for order/item cancellation outcomes and their handoff to the payment, COD, delivery, support, and audit owners.

It is governed by the approved scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the approved exclusions in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), the approved order, delivery, and payment catalogs, and D-015, D-018 through D-021, D-032, D-040, D-042 through D-045, D-049 through D-052, D-056, D-058, and D-062 in [`docs/DECISION-LOG.md`](../DECISION-LOG.md). If a later document conflicts with an accepted decision, the decision log controls.

## 2. Scope Boundary

### In scope

- Buyer, Vendor, System, and Admin initiation/ownership of the accepted cancellation routes.
- The approved terminal order or item outcomes, including partial versus full applicable prepaid refund outcomes and COD no-collection consequences.
- Reason capture, notifications, permanent audit evidence, exceptional Admin intervention, and the separation of order terminality from refund completion.
- The cancellation/refund handoff for no-rider and delivery-failure outcomes without defining their delivery recovery or payment execution.

### Out of scope

- Payment provider selection, refund-provider execution, payment instruments/data, retry/idempotency implementation, API/database/event design, or user-interface design.
- COD cash collection, remittance/deposit evidence, reconciliation, settlement, payout, commission, tax, GST, invoice, or penalty automation.
- Rider-assignment mechanics, routing, delivery recovery detail, support-ticket SLA/routing, reason taxonomy, or the criteria for discretionary goodwill/legal refunds.
- Substitution workflows, exact grocery stock quantities, scheduled orders, multi-store checkout, Vendor self-delivery, or multi-tenant SaaS behavior.

## 3. Canonical Cancellation and Refund Model

Implementation may use different persisted/API names only if it preserves the following business meaning, terminal order/item result, payment/COD consequence, notifications, and audit trail.

| Trigger | Initiator / owner | Order or item result | Prepaid consequence | COD consequence |
|---|---|---|---|---|
| Buyer cancels before Vendor acceptance | Buyer | Order `Cancelled` | Applicable automatic refund outcome | No collection/refund |
| Vendor rejects | Vendor | Order `Rejected` | Applicable automatic refund outcome | No collection/refund |
| Vendor response unresolved for 20 minutes | System after the 10-minute Admin alert and unresolved period | Order `Cancelled` | Full applicable automatic refund outcome | No collection/refund |
| Buyer cancels after Vendor acceptance | Buyer | Order `Cancelled` | No refund by default | No collection/refund |
| Vendor cancels after acceptance | Vendor | Order `Cancelled` | Full applicable automatic refund outcome | No collection/refund |
| One post-order item unavailable and eligible items remain | Vendor/System | Affected item cancelled; order continues | Partial refund outcome for the affected applicable item amount | Amount due is reduced; no prepaid refund |
| Post-order unavailability leaves zero fulfillable items | Vendor/System | Order `Cancelled` | Full applicable automatic refund outcome | No collection/refund |
| No Rider secured by T+15 after Vendor acceptance | System after delivery recovery window | Order `Cancelled` | Applicable automatic refund outcome | No collection/refund |
| Customer-unavailable/COD-refusal or another approved post-pickup delivery failure | Rider escalates; Support/Admin controls resolution | Recovery or `Failed` through delivery policy | No automatic refund rule is introduced; an accountable Admin exception/refund handoff may occur where warranted | No collection on a non-delivered outcome; for COD refusal/unavailability, return to Vendor where practical |

`Rejected`, `Cancelled`, and `Failed` are terminal fulfillment outcomes. A triggered automatic refund enters the payment owner’s `Pending`, `Succeeded`, `Failed`, or Admin-fallback-required outcome; it does not determine whether fulfillment is terminal. COD is selected at checkout and becomes collectible only on a confirmed `Delivered` outcome. A post-pickup delivery failure therefore does not create a COD collection result merely because COD was selected.

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| CAN-001 | The Buyer shall be able to directly cancel an order freely before Vendor acceptance. The order shall become `Cancelled`, and the system shall initiate the applicable prepaid refund outcome or record the COD no-collection result. | D-015, D-020, D-021, D-045; ORD-010; PAY-009 | A Buyer cancellation before acceptance requires no Vendor approval, records the terminal order event and applicable reason, and produces the correct prepaid refund handoff or COD no-collection result. |
| CAN-002 | After Vendor acceptance, the Buyer may directly cancel the order under the accepted MVP policy. The order shall become `Cancelled` with no automatic refund by default; any Support/Admin exceptional intervention shall be separately attributable. | D-021, D-050, D-045; ORD-011; PAY-010 | A Buyer can complete a post-acceptance cancellation without Vendor approval; no refund is automatically initiated; an exceptional intervention, if recorded, identifies its responsible Admin/Support actor and reason without reopening fulfillment. |
| CAN-003 | A Vendor rejection of a new order shall terminate it as `Rejected` and initiate the applicable automatic prepaid refund outcome. COD shall have no collection or refund in this route. | D-019, D-020, D-045; ORD-004; PAY-008 | A Vendor rejection records the responsible Vendor, time, and outcome; a prepaid order receives a linked refund handoff, while a COD order has no cash-collection or refund result. |
| CAN-004 | If Vendor response remains unresolved, the system shall alert Admin at 10 minutes and auto-cancel the order at 20 minutes unless a Vendor or Admin resolution was recorded. A prepaid order shall receive the applicable full refund outcome; COD shall have no collection or refund. | D-032, D-042, D-045; ORD-005; PAY-018 | With controlled time, the 10-minute alert and 20-minute terminal event are auditable; a prior acceptance, rejection, or recorded Admin resolution prevents the timeout route; notifications and the correct prepaid/COD consequence are present. |
| CAN-005 | If a Vendor cancels an accepted order, the system shall require a Vendor cancellation reason, terminate the order as `Cancelled`, and initiate a full automatic prepaid refund outcome. COD shall have no collection or refund. | D-021, D-051, D-045; ORD-012; PAY-011 | An accepted-order Vendor cancellation cannot complete without a reason; it retains the Vendor/time and terminal result, and a prepaid order has a linked full refund outcome without an automated penalty. |
| CAN-006 | If one grocery item becomes unavailable after order placement while fulfillable items remain, the system shall cancel only the affected item, retain the order, and initiate the applicable partial prepaid refund outcome. A COD order shall reduce its amount due without a prepaid refund. | D-017, D-018, D-045; ORD-007; PAY-012 | The unavailable item, initiating Vendor/System, reason/trigger, and affected applicable amount are linked in the audit history; eligible items continue and no substitution selection or whole-order cancellation is inferred. |
| CAN-007 | If post-order item unavailability leaves zero fulfillable items, the system shall cancel the whole order and initiate the full applicable prepaid refund outcome. COD shall have no collection or refund. | D-018, D-058, D-045; ORD-007; PAY-013 | The item-level unavailable evidence and whole-order terminal cancellation are linked; the prepaid result is full rather than partial, while COD records no collection/refund. |
| CAN-008 | If no Rider is secured by T+15 minutes after Vendor acceptance, the system shall cancel the order, notify Admin, Vendor, and Buyer, and initiate the applicable prepaid refund outcome. COD shall have no collection or refund. | D-033, D-042, D-049, D-045; ORD-013; DEL-010; PAY-014 | With controlled time, the order remains in the approved recovery window through T+15, then records one auditable cancellation, recipient notifications, and the correct prepaid/COD handoff. |
| CAN-009 | For an approved delivery failure, including customer-unavailable or COD-refusal after pickup, the Rider shall escalate and Support/Admin shall control the recovery or `Failed` outcome. This catalog shall not create an automatic prepaid refund or penalty rule for that failure; any accountable exceptional refund intervention shall hand off to the payment owner. | D-040, D-045, D-052; ORD-014; DEL-011–015; PAY-015–017 | A Rider cannot silently mark the delivery failed or independently decide a refund; the escalation, Admin/Support resolution, `Failed` or recovery result, and any exceptional refund handoff are auditable. A non-delivered COD order has no collection result, and COD refusal/unavailability preserves return-to-Vendor-where-practical evidence. |
| CAN-010 | The system shall apply the approved prepaid/COD consequence for each cancellation route and distinguish a partial item refund outcome from a full order refund outcome. It shall not infer tax, fee, goodwill, compensation, penalty, or settlement adjustments. | D-015, D-018, D-020, D-032, D-049 through D-051, D-058; PAY-003, PAY-008–015 | Each route exposes only its approved applicable prepaid or COD result; an unavailable item with continuing items is partial, whereas Vendor accepted-order cancellation and zero fulfillable items are full. No unapproved monetary adjustment is created. |
| CAN-011 | Every human-initiated cancellation, rejection, or item-unavailability declaration and every Admin exceptional intervention shall retain the applicable reason. Every system-initiated cancellation shall retain its rule-based trigger. | D-045, D-051, D-062 | A human-initiated cancellation, rejection, unavailability declaration, or intervention cannot complete without a reason; each system timeout/no-rider/item rule records its triggering condition; the catalog does not require a predefined reason taxonomy. |
| CAN-012 | The system shall notify the relevant Buyer, Vendor, Rider, and/or Admin of each material cancellation, rejection, item-level cancellation, refund outcome, and delivery-failure resolution in accordance with the approved notification and privacy policy. | D-042, D-045, D-049, D-056; ORD-015; DEL-009–010; PAY-015 | Required recipients receive the material outcome appropriate to their role; notifications do not expose Buyer/Rider personal numbers; a refund-state notification follows the payment owner’s state rather than claiming execution here. |
| CAN-013 | The system shall retain a permanent, chronological cancellation/refund audit trail that links the trigger, actor/system, time, reason or rule-based trigger, order/item result, payment/COD consequence, notification, and Admin intervention where applicable. | D-045, D-062; ORD-016; DEL-014; PAY-007, PAY-015–017 | An Admin can inspect a single ordered history for every listed route, distinguish item cancellation from whole-order cancellation, and identify every accountable intervention without erasing prior events. |
| CAN-014 | Support/Admin shall retain exceptional intervention capability for approved cancellation/refund situations, including post-acceptance Buyer cancellation, automatic refund failure, and delivery failure. Intervention shall be attributable and shall not silently alter the governing default policy. | D-020, D-043, D-045, D-050, D-052, D-062; PAY-010, PAY-017 | An exceptional action records its responsible Admin/Support actor, reason, time, linked order/payment context, and resulting handoff/outcome. It does not create a default post-acceptance Buyer refund, automated penalty, or undisclosed delivery-failure refund policy. |
| CAN-015 | The system shall keep fulfillment terminality independent from payment/refund and support sub-process completion. A terminal `Rejected`, `Cancelled`, or `Failed` order shall remain terminal while a linked refund or exceptional support intervention continues to its own terminal outcome. | D-020, D-021, D-045, D-050, D-051, D-058; ORD-018; DEL-015; PAY-016–017 | A terminal prepaid order can display a pending, succeeded, failed, or Admin-fallback-required refund while fulfillment remains terminal; an open/resolved support action also cannot reactivate fulfillment or delivery. |

## 5. Business Rules and Negative Constraints

1. Buyer cancellation is freely available only before Vendor acceptance. After acceptance, the Buyer may cancel directly, but no refund is automatic by default (D-021, D-050).
2. Vendor rejection, unresolved Vendor response at 20 minutes, Vendor cancellation after acceptance, zero fulfillable items, and no-rider cancellation each have the approved prepaid/COD outcome. A Vendor cancellation after acceptance requires a reason and has no automated penalty (D-020, D-032, D-049, D-051, D-058).
3. One unavailable item affects only that item when fulfillable items remain. If none remain, the whole order cancels. Customer substitution selection and exact-stock inventory are not alternate paths (D-017, D-018, D-058).
4. COD is selected at checkout and becomes collectible only on confirmed delivery. A cancelled, rejected, or non-delivered order must not imply COD collection or a prepaid refund (D-015, D-041).
5. Customer-unavailable, COD-refusal, food-loss, and comparable post-pickup delivery exceptions remain supervised/manual operational outcomes. This catalog does not invent automatic refund eligibility, compensation, liability, or penalty rules for them (D-040, D-052).
6. Every human cancellation, rejection, item-unavailability declaration, or intervention requires a reason; every system route must identify its rule-based trigger. The catalog deliberately leaves reason taxonomy and UI to later work (D-045, D-051, D-062).
7. Refund automation occurs where technically possible and its states/fallback are owned by the payment lifecycle. A cancellation/refund requirement may require the correct refund outcome/handoff, but not provider mechanics (D-020; PAY-015–017).
8. Material outcomes require approved notifications and permanent actor/system-attributed audit evidence. Personal Buyer/Rider phone numbers must not be exposed (D-042, D-045, D-056).
9. Fulfillment, payment/refund, COD, settlement, and support are related but independently terminal processes. A later refund/support state must not reactivate a terminal order/delivery (D-045; ORD-018; DEL-015; PAY-016).
10. Payment provider, refund execution, payment method/instrument detail, APIs, database schema, tax/GST, support SLA, settlement, COD reconciliation, and penalty automation remain outside this catalog.

## 6. Edge Cases

1. If the Vendor accepts, rejects, or an Admin records a resolution before the 20-minute Vendor-response cutoff, the Vendor non-response auto-cancellation route must not run. If none occurs, it must create only the approved terminal route and its linked payment/COD outcome.
2. An unavailable item with eligible remaining items must not cancel the order or create a full prepaid refund. If zero fulfillable items remain, the item-level result must lead to the whole-order cancellation and full applicable prepaid outcome instead.
3. A Buyer post-acceptance cancellation must not automatically create a refund. Any legally or exceptionally necessary Admin/Support action is a separately attributable intervention, not evidence that the default policy changed.
4. An automatic cancellation trigger may be delivered/retried by underlying systems, but it must not create duplicate terminal order events or duplicate notifications. Detailed payment/refund execution safety remains owned by PAY requirements.
5. A terminal order can retain a pending, failed, or Admin-fallback-required refund while fulfillment remains terminal. A refund or support update cannot reopen fulfillment or delivery.
6. A Rider cannot silently convert customer unavailability, COD refusal, food loss, or post-pickup inability into an independently decided cancellation/refund. The escalation and accountable Admin/Support outcome remain required; COD refusal/unavailability preserves the return-to-Vendor-where-practical result.

## 7. Traceability and Dependencies

| Requirement group | Depends on / hands off to | Out of scope here |
|---|---|---|
| CAN-001–005 | Approved order outcomes and payment lifecycle | Vendor UI, refund-provider execution, payment/retry implementation |
| CAN-006–007 | Grocery availability and payment item/order linkage | Exact inventory, substitutions, tax/fee allocation |
| CAN-008 | Approved delivery assignment and no-rider terminal route | Rider-offer/recovery mechanics, refund execution |
| CAN-009 | Delivery exception workflow, Support/Admin operations, payment fallback where invoked | Delivery recovery detail, support SLA, refund eligibility calculation |
| CAN-010 | Payment/COD lifecycle and downstream settlement boundaries | COD remittance, settlement calculation, penalty/compensation rules |
| CAN-011–014 | Notifications, audit/observability, Admin/Support capabilities | Reason taxonomy, notification provider, Admin UI/permissions, ticket routing |
| CAN-015 | Order, delivery, payment/refund, and support lifecycle terminality | Reopening/compensation policy beyond accepted decisions |

## 8. QA Coverage Baseline

QA coverage for this catalog must verify the following cancellation/refund scenarios. Linked processes are observed only through their documented handoff outcome; this does not start their own requirement catalogs.

| Coverage area | Required scenarios |
|---|---|
| Buyer cancellation | Direct pre-acceptance cancellation with the applicable prepaid/COD result; direct post-acceptance cancellation with no automatic refund; separately attributable Admin/Support exceptional intervention. |
| Vendor response and cancellation | Vendor rejection; 10-minute Admin alert; 20-minute unresolved auto-cancel; Vendor accepted-order cancellation with required reason, full prepaid outcome, COD no-collection, and no automated penalty. |
| Post-order availability | One unavailable item with continuing order and partial applicable prepaid result/COD amount reduction; zero fulfillable items with whole-order cancellation and full applicable prepaid result/COD no-collection; no substitution path. |
| No-rider cancellation | T+0 acceptance, automatic assignment/recovery window through T+15, one terminal cancellation at the cutoff, required Admin/Vendor/Buyer notifications, and the correct prepaid/COD result. |
| Delivery-failure ownership | Customer-unavailable and COD-refusal escalation; no Rider-authorized silent failure/refund; Support/Admin-controlled recovery or failed outcome; no automatic refund/penalty invented; COD return-to-Vendor-where-practical result. |
| Reason and audit evidence | Required human reason and system trigger capture; chronological attribution of trigger, terminal result, payment/COD result, notifications, and Admin action; item versus order cancellation remains distinguishable. |
| Notification and privacy | Material recipient coverage for cancellation, refund state, and delivery-failure resolution; no Buyer/Rider personal-number exposure. |
| Independent terminality and duplicate safety | Terminal `Rejected`, `Cancelled`, and `Failed` outcomes remain terminal with pending/succeeded/failed/Admin-fallback refund or support states; replayed system triggers do not duplicate terminal/notification outcomes, while linked payment-result safety remains governed by PAY requirements. |

## 9. Requirement-Catalog Acceptance Gate

This draft may move to Approved only when every CAN requirement has source traceability, completed business-rule review, documented edge cases, testable acceptance criteria, and defined QA coverage. Implementation-issue linkage occurs later during architecture and implementation planning; it is not a prerequisite for catalog approval. Approval of this catalog does not approve any other workflow requirement catalog or permit implementation before all applicable AGENTS.md preconditions are met.
