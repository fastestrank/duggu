# Duggu — Product and Planning Roadmap

## Status

**Planning status:** Approved product-foundation roadmap on 2026-08-28.

This is a dependency-led roadmap, not a calendar or commercial delivery commitment. Dates, staffing, and estimates are created later from approved requirements and architecture.

## 1. Roadmap Goal

Take Duggu from an approved Hisar MVP boundary to a production-ready, one-city launch without bypassing workflow definition, the Enatega audit, owned-backend design, or acceptance planning.

## 2. Current Position

Product foundation is complete:

- `docs/01-PRODUCT-VISION.md` is approved.
- `docs/02-SCOPE.md` is approved and reconciled with D-010 through D-065.
- `docs/03-NON-GOALS.md` is approved.
- this roadmap is approved.

The next work is detailed actor and canonical workflow specification. No product implementation in `/enatega` is permitted until its formal audit has classified the relevant area.

## 3. Roadmap Phases

| Phase | Objective | Core outputs | Exit condition |
|---|---|---|---|
| 1. Product foundation | Establish vision, scope, exclusions, and planning order | 01–04 foundation documents; decision log | Completed on 2026-08-28 |
| 2. Actor specifications | Define Buyer, Vendor, Rider, and Admin responsibilities and boundaries | Four product-area specifications | Each surface has clear scope, permissions, dependencies, and workflow references |
| 3. Canonical workflows | Define shared lifecycle rules across surfaces | Order, delivery, payment, cancellation/refund, COD, settlements, and support workflows | State transitions, actors, notifications, audit, and exception paths are coherent |
| 4. Enatega audit | Identify safe frontend reuse boundaries | Pinned snapshot, architecture/gap audit, REUSE/MODIFY/REPLACE/DISCARD classifications, license/dependency review | Any intended `/enatega` change has an approved classification |
| 5. Technical architecture | Design the owned backend and supporting architecture | Domain model, database, API, real-time, auth/RBAC, integrations, security, infrastructure | Technical choices support approved workflows without inheriting proprietary backend contracts |
| 6. Requirements and quality | Convert approved behavior into buildable, testable work | Stable IDs, acceptance criteria, edge cases, QA strategy | Each MVP capability is traceable from decision to test |
| 7. Estimation and commercial packaging | Prepare credible delivery and client materials | Estimates, phases, MVP/Growth/Scale packages, pricing inputs, configurator, client scope | Materials derive from the authoritative plan rather than assumptions |
| 8. Implementation and launch readiness | Build, validate, and operate the Hisar MVP | Incremental implementation, operational preparation, launch checks | Product, operations, compliance, and support are ready for controlled launch |

## 4. Phase 2 — Actor Specification Order

1. Buyer — customer journey, checkout, visibility, cancellation, support.
2. Vendor — catalog ownership boundaries, acceptance, preparation/ready signals, availability, exceptions.
3. Rider — offer/assignment, pickup, delivery proof, COD, exceptions, earnings visibility.
4. Admin — role boundaries, operational intervention, catalog control, finance, support, audit.

These documents must refer to shared lifecycle rules instead of recreating their own conflicting payment, refund, delivery, or settlement policy.

## 5. Phase 3 — Workflow Order

1. Order lifecycle — the primary state machine.
2. Delivery lifecycle — dispatch, pickup, delivery, failure, and proof.
3. Payment lifecycle — COD and prepaid payments, refunds, reconciliation visibility.
4. Cancellation/refund lifecycle — permission, timing, refund, and audit rules.
5. COD reconciliation — rider balance, deposit/remittance, and admin recording.
6. Settlements — weekly calculation and manual vendor/rider payout.
7. Support tickets — customer intake, ownership, operational escalation, closure.

Support SLA, COD evidence, tax/invoice rules, and service boundary remain controlled deferred parameters. Workflows may define their owner and configuration behavior but must not invent a value or provider without a decision. The no-rider auto-cancel cutoff is already fixed by D-049 at T+15 minutes after Vendor acceptance.

## 6. Non-Negotiable Gates Before Coding

Before a capability is implemented, the relevant product-area specification, workflow, dependencies, acceptance criteria, and required decisions must exist. Before `/enatega` is modified, the formal audit must classify the exact affected area and any snapshot must be pinned to a known upstream commit.

## 7. Launch-Readiness Principle

The launch target is a controlled, production-ready Hisar operation—not a disposable demo. Success means a small vendor/rider network can accept orders, collect payment/COD, deliver with proof, resolve customer issues, reconcile cash, calculate weekly settlements, and retain a complete operational audit trail (D-028, D-045, D-053 through D-055).
