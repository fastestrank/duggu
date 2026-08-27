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
- Founder interview rounds 1–3 completed for major MVP business and operating decisions
- Hisar confirmed as the initial launch market
- Small curated restaurant + basic grocery launch confirmed
- Existing independent vendors only confirmed for MVP
- Single-store cart/checkout confirmed
- Duggu rider delivery confirmed as the MVP delivery model
- Hybrid automatic rider assignment with admin override confirmed
- Rider assignment starts five minutes after vendor acceptance
- One-rider-at-a-time automatic offers with retry then admin fallback confirmed
- COD confirmed for launch; rider collects and remits cash to Duggu
- Scheduled ordering removed from MVP
- Grocery inventory simplified to available/unavailable only
- Out-of-stock item cancellation with partial automatic refund confirmed
- Vendor acceptance required before fulfillment
- Vendor acceptance escalation at 10 minutes and auto-cancel at 20 minutes confirmed
- Online payment charged at checkout
- Customer may cancel freely until vendor acceptance; post-acceptance cancellation normally has no refund
- Vendor cancellation after acceptance allowed; automated penalty logic deferred
- Vendor commercial model supports percentage commission and configurable fee components
- One common commission rate is sufficient for MVP
- Vendor settlements are weekly
- Rider earning model confirmed as configurable base fee + per-kilometer amount, using store-to-customer route distance
- Rider settlements are weekly
- Customer delivery fee configurable but zero at initial launch
- Minimum order configurable in admin
- Customer-facing support centralized through Duggu
- Built-in support tickets confirmed for MVP
- Vendor and rider onboarding confirmed as admin/manual for launch
- Mobile OTP confirmed as preferred buyer authentication baseline
- Vendor manual open/close control confirmed; closing-time buffer handled through operating policy
- Admin creates initial catalogs; vendors maintain allowed fields after onboarding
- New product creation and product image management are admin-only in MVP
- Vendor price changes allowed within a later-defined limit
- Buyer order notes and basic restaurant modifiers confirmed
- Customer OTP confirmed as primary proof of delivery
- Customer-unavailable delivery escalates to support/admin; failed COD orders return goods where practical
- Food-loss exceptions handled manually in MVP
- Push, essential SMS/WhatsApp, and relevant email notifications confirmed
- One super-admin plus multiple admins with basic roles confirmed
- Mandatory admin order audit timeline confirmed
- White-label configuration boundaries confirmed without requiring multi-tenant SaaS architecture
- Launch platform targets confirmed: Android Buyer, Vendor, and Rider apps plus Admin web; iOS later
- GST/tax/invoice compliance explicitly deferred to a dedicated specification before production release
- Accepted outcomes recorded through D-048 in `docs/DECISION-LOG.md`

## Scope Reconciliation Still Required

`docs/02-SCOPE.md` was written before the founder interview and now contains outdated recommendations in several places.

Before it can be marked Approved it must be reconciled with accepted decisions, especially:

1. Scheduled ordering is OUT of MVP.
2. COD is required.
3. Grocery stock is availability-only.
4. Rider assignment is automatic-first with admin fallback and begins five minutes after vendor acceptance.
5. Vendor timeout path is 10-minute admin escalation, then auto-cancel after another 10 minutes.
6. Customer delivery fee is configurable but zero at launch.
7. Rider earnings are base + per-km, not fixed-only.
8. Support tickets are MVP.
9. Ratings and coupons are outside MVP.
10. Catalog creation/images are admin-owned in MVP; vendors maintain only permitted fields.
11. Customer OTP is the primary delivery proof.
12. Android apps + Admin web are the launch surfaces; iOS is Growth.

## Not Yet Done

- Reconcile `docs/02-SCOPE.md` with all accepted founder-interview decisions and mark it Approved
- Define exact rider automatic-offer retry count and timeout
- Define exact vendor price-change threshold
- Define exact failed-delivery customer wait duration
- Define exact COD deposit/remittance and reconciliation controls
- Define exact vendor commission percentage and fee values
- Define exact vendor weekly settlement process
- Define exact rider base fee/per-km values and weekly settlement process
- Define tax/GST/invoice ownership and implementation in a dedicated compliance specification
- Define exact customer/rider calling or masked-number integration
- Define exact support-ticket categories, priorities, and admin workflow
- Define detailed Hisar geofence/service boundary
- Define exact admin roles/permissions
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

The core MVP direction is now sufficiently clear that the next interview should focus only on the remaining workflow-critical ambiguities rather than broad feature brainstorming.

Highest-value remaining questions include:

- exact rider offer/retry timing
- cancellation/refund edge cases
- COD custody and reconciliation
- vendor/rider settlement mechanics
- support-ticket operation
- admin permissions
- vendor price-change controls
- delivery failure timing
- customer/rider communication privacy

After these are resolved:

1. reconcile and approve `docs/02-SCOPE.md`
2. create `docs/03-NON-GOALS.md`
3. create `docs/04-ROADMAP.md`
4. proceed to detailed actor and workflow specifications

Do not start technical architecture or implementation merely because most business decisions are now known. The detailed workflows still need to be authoritative before coding.

## Session Handover Rule

At the end of every meaningful planning or implementation session:

1. Update the canonical document(s) affected.
2. Record newly accepted decisions.
3. Update this file with completed work, unresolved questions, and the next recommended task.
4. Update `docs/MASTER-PLAN.md` if the overall project direction or planning sequence changes.

A new ChatGPT or Codex session should continue by reading `AGENTS.md`, `docs/MASTER-PLAN.md`, `docs/00-START-HERE.md`, `docs/PROGRESS.md`, `docs/DECISION-LOG.md`, `docs/01-PRODUCT-VISION.md`, and `docs/02-SCOPE.md`.
