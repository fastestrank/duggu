# Duggu — Progress

## Current Stage
Foundation planning — MVP scope validation through founder interview.

The repository is the persistent project brain for ChatGPT, Codex, and human contributors.

## Completed

- Repository role defined in `README.md`
- AI/contributor routing defined in `AGENTS.md`
- Project mental model documented in `docs/00-START-HERE.md`
- Master project planning map created in `docs/MASTER-PLAN.md`
- Initial accepted decisions recorded in `docs/DECISION-LOG.md`
- Product vision and V1 direction defined in `docs/01-PRODUCT-VISION.md`
- Draft MVP / Growth / Future scope boundary created in `docs/02-SCOPE.md`
- Buyer, vendor, rider, admin, and shared-platform MVP capability boundaries mapped at foundation level
- Founder interview completed for the major V1 business-model decisions
- Hisar, Haryana confirmed as the initial one-city launch market
- Small curated set of restaurants and basic grocery suppliers confirmed for launch
- Existing independent vendors only confirmed for MVP
- Single-store cart/checkout confirmed
- Duggu rider delivery confirmed as the MVP delivery model
- Hybrid automatic rider assignment with admin override confirmed
- Cash on delivery confirmed for launch
- Scheduled restaurant and grocery ordering confirmed for MVP
- Grocery inventory simplified to available/unavailable only
- Out-of-stock post-order items will be cancelled rather than substituted
- Vendor acceptance required before fulfillment
- Online payment charged at checkout
- Customer may cancel freely until vendor acceptance
- Vendor commercial model confirmed as percentage commission plus fixed fee at model level
- Rider earning model confirmed as fixed amount per completed delivery at model level
- Customer-facing support centralized through Duggu
- Vendor and rider onboarding confirmed as admin/manual for initial launch
- Mobile OTP confirmed as the preferred buyer authentication baseline
- MVP objective confirmed as a production-ready one-city launch, not a disposable prototype
- Duggu confirmed as the client's brand, while the underlying platform should remain cleanly reusable/white-labelable for future clients
- Accepted outcomes recorded in `docs/DECISION-LOG.md`
- Enatega selected as the current frontend/product reference, subject to a deeper reuse/gap audit
- Decision recorded to build and own the backend rather than depend on Enatega's proprietary backend
- Decision recorded to model food and grocery inside one shared platform
- Decision recorded to keep full dark-store/quick-commerce operations outside V1 unless explicitly added
- Automatic Enatega overwrite/import workflow removed
- Enatega directory frozen from product implementation changes until a formal reuse audit is completed
- Rule established that any Enatega snapshot must be pinned to an explicit upstream commit and not auto-synced over Duggu changes

## Important Scope Corrections From Interview

The original `docs/02-SCOPE.md` recommendations need to be reconciled with the newly accepted decisions before the scope is marked Approved.

Important changes include:

1. Scheduled delivery is MVP, not Optional / Growth.
2. COD is MVP, not conditional.
3. Grocery inventory is availability-only, not quantity-aware.
4. Rider assignment should be automatic-first with admin override, not manual-first.
5. Vendor and rider onboarding are explicitly manual/admin-created for MVP.
6. Mobile OTP is the preferred customer identity baseline.
7. Customer-facing support is centralized through Duggu.
8. Initial launch is specifically Hisar with a small curated vendor set.
9. Reusability/white-label readiness is a design constraint, but full multi-tenant SaaS architecture is not automatically required for MVP.

## Not Yet Done

- Reconcile `docs/02-SCOPE.md` with the accepted founder-interview decisions and mark it Approved
- Define exact post-vendor-acceptance cancellation/refund behavior
- Define COD cash custody and reconciliation workflow
- Define scheduled-order timing/lead-time rules
- Define delivery fee calculation
- Define Hisar serviceability/radius/zone model
- Define vendor commission percentage/fixed-fee basis and settlement cadence
- Define exact rider fixed earning and settlement cadence
- Define taxes/GST/invoice ownership
- Define delivery confirmation/proof method
- Define promotions/discount funding responsibility if promotions enter MVP
- Define support escalation tooling/workflow
- Define exact white-label strategy boundary
- `docs/03-NON-GOALS.md`
- `docs/04-ROADMAP.md`
- Full pinned Enatega source snapshot import
- Detailed Buyer responsibilities and workflows
- Detailed Vendor responsibilities and workflows
- Detailed Rider responsibilities and workflows
- Detailed Admin responsibilities and workflows
- Shared module specifications
- Order lifecycle
- Payment/refund lifecycle
- Delivery lifecycle
- Enatega code/reuse gap analysis
- Backend domain model
- Technical stack decision
- API contract strategy
- Database architecture
- Security model
- QA and acceptance criteria
- Delivery phases and engineering estimate

## Current Planning Priority

Continue the founder interview only on decisions that can materially change workflows, architecture, cost, or launch readiness.

The next interview round should focus on:

- delivery pricing and serviceability
- COD operations
- scheduled-order rules
- post-acceptance cancellation/refunds
- commissions and settlements
- rider settlement
- taxes/invoicing
- delivery proof
- vendor/store operating rules
- support/escalation

After these are resolved:

1. reconcile and approve `docs/02-SCOPE.md`
2. create `docs/03-NON-GOALS.md`
3. create `docs/04-ROADMAP.md`
4. proceed to detailed platform-area specifications

Do not dive into screen-level implementation or technical architecture before the MVP business rules are sufficiently clear.

The full Enatega snapshot can be imported as a separate pinned reference operation; it does not block product planning.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new ChatGPT or Codex session should continue by reading `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, and `docs/DECISION-LOG.md`.
