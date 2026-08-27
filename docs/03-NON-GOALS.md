# Duggu — Explicit MVP Non-Goals

## Status

**Planning status:** Approved product-foundation specification on 2026-08-28.

This document makes the MVP boundary enforceable. An item on this list is not a launch requirement and must not be implemented, promised, or inferred from a similar marketplace product unless a later recorded decision moves it into scope.

## 1. Purpose

Duggu MVP is intended to operate a reliable marketplace in one city, not to prove every future business model. These non-goals protect launch readiness, operational clarity, and the ability to build the owned backend around approved Duggu rules.

## 2. Marketplace and Cart Model

- **Multi-store cart or checkout.** One cart/order belongs to one store; a customer creates a separate order for another store (D-012).
- **Customer-selected scheduled ordering.** MVP supports immediate/on-demand orders only (D-016).
- **Vendor self-delivery.** Delivery is performed by Duggu riders (D-013).
- **Duggu-owned stores, dark stores, or marketplace-owned inventory.** MVP uses existing independent vendors (D-011).
- **Full multi-tenant SaaS operation.** Reuse and white-label configuration are required design boundaries, but MVP is one Duggu deployment/client at a time (D-029, D-046).

## 3. Inventory and Catalog Operations

- **Exact grocery stock quantity tracking.** Grocery is availability-only in MVP (D-017).
- **Warehouse, purchase, supplier, replenishment, or inventory-allocation workflows** (D-006, D-017).
- **Picker/packer workforce management** (D-006).
- **Customer substitution selection or automated substitution workflows.** A post-order unavailable grocery item is cancelled/refunded; other items continue (D-018).
- **Vendor-created product records or product-image management.** Admin owns initial catalog creation, new product creation, and images (D-036).
- **Complex restaurant modifier trees.** Only basic modifiers/add-ons and buyer notes are needed (D-038).

## 4. Dispatch and Delivery Optimization

- **Advanced route optimization, rider batching, fleet optimization, or predictive dispatch** (D-006, D-014).
- **Independent rider abandonment/failure after pickup.** Admin manages recovery or reassignment (D-052).
- **Photo or signature proof as a launch dependency.** Customer OTP is the required proof method (D-041).
- **Direct customer-rider personal-number calling.** Communication uses approved app/support paths; masked calling can be assessed later (D-056).
- **Automated food-loss penalties and complex failed-delivery accounting.** These are manual support/admin exceptions in MVP (D-040).

## 5. Commercial, Settlement, and Compliance Automation

- **Automated vendor or rider payouts.** Weekly amounts are system-calculated but paid/recorded manually by admin (D-054, D-055).
- **Automatic COD offsetting against rider earnings.** COD is reconciled separately (D-015).
- **Fully automated COD verification/evidence rules.** The workflow remains a later focused specification (D-053, D-056).
- **Automated vendor penalties.** Vendor cancellation reasons are recorded; penalties are later work (D-021, D-051).
- **Assumed GST, invoice, or tax ownership rules.** Proper compliance is mandatory before production release, but its exact design belongs to a dedicated specification (D-048).

## 6. Customer Growth Features

- **Ratings and reviews.** They are outside the first launch scope.
- **Coupons, broad promotion engine, loyalty programs, memberships, subscriptions, referrals, and gamification.** These are not needed to establish reliable core ordering.
- **AI recommendations, personalization, or advanced search/ranking.**
- **Native iOS apps.** Android apps plus admin web are the release targets (D-047).

## 7. Enterprise and Technical Expansion

- **ERP, POS, accounting, or enterprise data integrations** unless explicitly approved for a launch-critical merchant.
- **Microservices, multi-region deployment, or advanced operational analytics** before the owned MVP backend has a validated need.
- **A backend shaped around Enatega's proprietary API.** Duggu owns its contracts and business logic (D-005).
- **Product implementation changes in `/enatega` before the formal audit.** The audit must classify the relevant area as REUSE, MODIFY, REPLACE, or DISCARD (D-009).

## 8. Reconsideration Rule

An excluded capability may move to Optional / Growth or Future / Scale only through a recorded decision that identifies its customer/operational value, dependencies, cost, workflow consequences, and impact on the Hisar launch. It must not enter MVP through a UI library, a third-party reference, or an unstated assumption.
