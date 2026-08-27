# Duggu — Start Here

## What Duggu Is

Duggu is a planned multi-vendor food, grocery, and hyperlocal delivery platform.

The product connects four operational sides:

1. Buyer / Customer
2. Vendor / Store / Restaurant
3. Rider / Delivery Partner
4. Admin / Platform Operations

The customer-facing concept combines restaurant ordering similar to food-delivery marketplaces with grocery/general-store ordering similar to quick-commerce experiences, while keeping V1 operationally simpler than a full dark-store network.

## Current Product Strategy

The initial platform should support:

- Restaurant ordering
- Local grocery ordering
- General store/product ordering where suitable
- Multi-vendor marketplace operations
- Delivery fulfillment through riders
- Central platform administration

V1 should avoid unnecessary warehouse and dark-store complexity unless the product scope later explicitly requires it.

## Current Technical Strategy

### Frontend foundation
Enatega Multi-Vendor is currently the preferred product/UI reference and potential reusable frontend foundation because it already models customer, store/vendor, rider, and admin experiences.

It is not the authority for Duggu business rules.

### Backend ownership
Duggu should own its backend, API contracts, data model, business rules, and integrations.

The project should not be architected as a clone of Enatega's proprietary backend API.

### Architecture principle
Build one shared commerce platform where store type and product capabilities determine behavior.

Example:

- Restaurant: preparation time, modifiers, add-ons
- Grocery: SKU, pack size, stock, MRP/selling price

These should share ordering, payment, delivery, customer, vendor, and admin infrastructure wherever practical.

## Project Planning Principle

This repository is designed to be the persistent project brain for both ChatGPT and Codex.

Long conversations are disposable. Important project knowledge is not.

Every meaningful decision, requirement, workflow, scope boundary, or architecture choice should eventually be represented in this repository.

## Scope Layers

Use these terms consistently:

### MVP
Required to launch a reliable first version.

### Optional / Growth
Useful commercial or operational enhancements that may be selected after MVP definition.

### Future / Scale
Advanced capabilities that should influence architecture but should not be built in V1 unless explicitly approved.

## Known Future / Scale Examples

- Dark-store warehouse operations
- Picker/packer workflows
- Rider batching
- Advanced route optimization
- Multi-warehouse inventory allocation
- Sophisticated loyalty programs
- AI recommendations
- Advanced subscriptions/memberships

These examples are not automatically in scope.

## How to Continue Planning

Before starting work:

1. Read `AGENTS.md`.
2. Read this file.
3. Read `PROGRESS.md`.
4. Read `DECISION-LOG.md` if the task could affect an existing decision.
5. Work on one bounded area in depth.
6. Update the repository with accepted outcomes.
7. Update `PROGRESS.md` before ending a meaningful work session.

## Planned Knowledge Tree

The tree should grow only as planning requires it:

```text
docs/
├── 00-START-HERE.md
├── PROGRESS.md
├── DECISION-LOG.md
├── product/
│   ├── buyer/
│   ├── vendor/
│   ├── rider/
│   └── admin/
├── architecture/
├── modules/
├── workflows/
├── requirements/
└── decisions/
```

Do not create empty documentation for appearance. Create files when they have a clear purpose and enough content to become authoritative.

## Immediate Planning Priority

The project is still in foundation planning.

Before writing client-facing proposals or beginning implementation, establish:

1. Product vision and boundaries
2. Core actor responsibilities
3. MVP definition
4. Major cross-platform workflows
5. Feature/module map
6. Backend domain model
7. Enatega reuse/gap analysis
8. Technical architecture
9. Acceptance criteria
10. Delivery phases

The client proposal, pricing configurator, presentation, SOW, and implementation plan should be derived from this internal planning base later.
