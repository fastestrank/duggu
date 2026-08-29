# Duggu — Canonical Domain Model & Aggregate Boundaries

## Status

**Planning status:** Approved canonical technical architecture specification (Stage 5A).

This specification establishes the authoritative, implementation-ready domain model, aggregate boundaries, entity relationships, command/event contracts, and state machine ownership for the Duggu-owned backend platform.

---

## 1. Purpose and Authority

This document defines the conceptual and operational domain model for Duggu. It translates the 155 approved requirements across all 11 requirement catalogs ([`AUTH`](../requirements/AUTH-AUTHENTICATION.md), [`SVC`](../requirements/SVC-SERVICEABILITY.md), [`CAT`](../requirements/CAT-CATALOG-DISCOVERY.md), [`CART`](../requirements/CART-CART.md), [`ORD`](../requirements/ORD-ORDER-LIFECYCLE.md), [`DEL`](../requirements/DEL-DELIVERY-LIFECYCLE.md), [`PAY`](../requirements/PAY-PAYMENT-LIFECYCLE.md), [`CAN`](../requirements/CAN-CANCELLATION-REFUND.md), [`COD`](../requirements/COD-COD-RECONCILIATION.md), [`SET`](../requirements/SET-SETTLEMENTS.md), [`SUP`](../requirements/SUP-SUPPORT-TICKETS.md)) and the foundation decisions (`D-001` through `D-068`) into clean architectural domain boundaries.

### Core Architectural Invariants

1. **Owned Domain Model:** Duggu owns its business models, domain entities, database schemas, and API contracts. Enatega's legacy MongoDB models and GraphQL schemas are discarded (`D-005`, `docs/audits/enatega/ENATEGA-AUDIT.md`).
2. **One Shared Platform:** Restaurant and grocery domains share ordering, payment, delivery, settlement, and customer support primitives, differentiated strictly by store/catalog capabilities (`D-003`, `01-PRODUCT-VISION.md` §4).
3. **Strict Bounded Contexts:** No domain may directly mutate the internal database tables or state of another domain. Cross-domain interactions occur strictly via commands, published domain events, or read-only fact queries (`D-045`, `ORD-018`).
4. **Dual-Ledger Separation:** Rider COD cash liability is strictly segregated from Rider delivery earnings and weekly settlement calculations (`D-015`, `D-053`, `D-066`, `COD-001–011`, `SET-001–012`).
5. **Immutable Financial & Audit Evidence:** Order event timelines, payment transactions, refund records, COD remittance verifications, and settlement calculation snapshots are append-only and cannot be overwritten (`D-045`, `D-062`, `D-066`, `D-067`, `ORD-016`).

---

## 2. Canonical Domain Inventory

Duggu is partitioned into thirteen (13) bounded domain contexts:

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                    DUGGU CORE DOMAINS                                  │
├───────────────────────┬────────────────────────┬───────────────────────────────────────┤
│ 1. Identity & Access  │ 2. Geography & Service │ 3. Vendor & Store                     │
│    (AUTH-001..015)    │    (SVC-001..013)      │    (01-VENDOR-SPEC, D-025, D-035)     │
├───────────────────────┼────────────────────────┼───────────────────────────────────────┤
│ 4. Catalog & Menu     │ 5. Cart & Pre-Checkout │ 6. Order Management                   │
│    (CAT-001..015)     │    (CART-001..015)     │    (ORD-001..018, CAN-001..015)       │
├───────────────────────┼────────────────────────┼───────────────────────────────────────┤
│ 7. Delivery & Dispatch│ 8. Payments & Refunds  │ 9. COD Reconciliation                 │
│    (DEL-001..015)     │    (PAY-001..019)      │    (COD-001..011, D-066)              │
├───────────────────────┼────────────────────────┼───────────────────────────────────────┤
│ 10. Settlements       │ 11. Support Tickets    │ 12. Notifications Engine              │
│    (SET-001..012)     │    (SUP-001..014)      │    (D-042, D-056)                     │
├───────────────────────┴────────────────────────┴───────────────────────────────────────┤
│ 13. Audit & Observability (D-045, D-062, ORD-016, DEL-014, PAY-007, CAN-013, SET-007)  │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Domain Model Specifications

### 3.1 Domain 1: Identity & Access Management (IAM)

- **Purpose:** Manages user authentication, phone-based OTP verification, active sessions, RBAC staff authorization, account lifecycle (`Active`, `Suspended`, `Disabled`), and phone privacy enforcement.
- **Governing Requirements:** `AUTH-001` through `AUTH-015`, `D-027`, `D-043`, `D-056`.
- **Entities & Value Objects:**
  - `User` (Root Entity): `id`, `phone_number` (E.164 unique), `user_type` (`BUYER`, `VENDOR_USER`, `RIDER`, `ADMIN`), `status` (`ACTIVE`, `SUSPENDED`, `DISABLED`), `created_at`, `updated_at`.
  - `BuyerProfile`: `id`, `user_id` (FK), `full_name`, `email` (optional), `is_phone_verified`.
  - `StaffProfile`: `id`, `user_id` (FK), `admin_role` (`SUPER_ADMIN`, `OPS_ADMIN`, `SUPPORT_ADMIN`, `CATALOG_ADMIN`, `FINANCE_ADMIN`), `department`.
  - `AuthSession`: `id`, `user_id` (FK), `token_hash`, `device_id`, `ip_address`, `expires_at`, `is_revoked`.
  - `OtpRequest` (Value Object): `phone_number`, `otp_hash`, `attempts_remaining`, `expires_at`, `cool_down_until`, `lockout_until`.
- **Authoritative State:** User account status (`ACTIVE`, `SUSPENDED`, `DISABLED`), OTP verification attempt state, active session validity.
- **Commands Owned:** `RequestOtp`, `VerifyOtp`, `CreateSession`, `RevokeSession`, `UpdateBuyerProfile`, `SuspendAccount`, `ReactivateAccount`.
- **Events Published:** `UserAuthenticatedEvent`, `UserRegisteredEvent`, `AccountSuspendedEvent`, `AccountReactivatedEvent`, `SessionRevokedEvent`.
- **Forbidden Mutations:** IAM must not store or mutate delivery addresses (owned by SVC), bank payout details (owned by SET), or order histories (owned by ORD).

---

### 3.2 Domain 2: Geography & Serviceability (SVC)

- **Purpose:** Manages geographic boundaries, Hisar geofence verification, store delivery reachability, customer address CRUD, and route distance calculation.
- **Governing Requirements:** `SVC-001` through `SVC-013`, `D-010`, `D-023`, `D-031`, `D-046`.
- **Entities & Value Objects:**
  - `ServiceZone` (Aggregate Root): `id`, `city_name` (e.g. "Hisar"), `boundary_polygon` (PostGIS Polygon / GeoJSON), `status` (`ACTIVE`, `INACTIVE`), `config` (JSONB).
  - `DeliveryAddress`: `id`, `buyer_id` (FK User), `label` (`HOME`, `WORK`, `OTHER`), `address_line1` (Flat/House/Floor), `address_line2` (Street/Sector/Colony), `landmark`, `coordinates` (Point: `latitude`, `longitude`), `contact_name`, `contact_phone`, `is_default`, `is_serviceable`.
  - `StoreDeliveryZone`: `id`, `store_id` (FK), `service_type` (`RADIUS_KM`, `POLYGON`), `radius_km`, `custom_polygon` (optional).
  - `RouteDistanceSnapshot` (Value Object): `origin_coordinates`, `destination_coordinates`, `route_distance_km`, `calculated_at`.
- **Authoritative State:** City serviceability boundary, customer address coordinates, store-to-customer serviceability status, verified route km distance.
- **Commands Owned:** `CreateAddress`, `UpdateAddress`, `DeleteAddress`, `VerifyLocationServiceability`, `VerifyStoreReachability`, `CalculateRouteDistance`, `UpdateServiceZoneBoundary`.
- **Events Published:** `AddressCreatedEvent`, `AddressUpdatedEvent`, `ServiceZoneUpdatedEvent`.
- **Forbidden Mutations:** SVC must not update Cart items, mutate Store operating status, or alter Rider compensation ledgers.

---

### 3.3 Domain 3: Vendor & Store Operations

- **Purpose:** Manages merchant business records, individual physical storefronts, store categories, operational open/closed toggles, and commercial commission rates.
- **Governing Requirements:** `01-VENDOR-SPEC.md`, `01-ADMIN-SPEC.md`, `D-003`, `D-011`, `D-022`, `D-025`, `D-035`.
- **Entities & Value Objects:**
  - `Vendor` (Aggregate Root): `id`, `business_name`, `legal_entity_name`, `pan_number`, `gstin` (optional per D-048), `contact_email`, `contact_phone`, `status` (`ONBOARDING`, `ACTIVE`, `SUSPENDED`).
  - `Store`: `id`, `vendor_id` (FK), `name`, `store_type` (`RESTAURANT`, `GROCERY`, `BAKERY`, `GENERAL`), `coordinates` (Point: `lat`, `long`), `address_text`, `operational_status` (`OPEN`, `CLOSED`, `PAUSED`), `preparation_time_minutes`, `min_order_value_inr` (D-030), `commission_percentage` (default 1.0 per D-022), `created_at`.
  - `StoreStaff`: `id`, `store_id` (FK), `user_id` (FK User), `role` (`STORE_MANAGER`, `STAFF`).
- **Authoritative State:** Store operational status (`OPEN`/`CLOSED`), store physical coordinates, commercial commission percentage (1%), minimum order value.
- **Commands Owned:** `CreateVendor`, `CreateStore`, `UpdateStoreOperationalStatus`, `ConfigureStoreCommercials`, `AssignStoreStaff`.
- **Events Published:** `StoreStatusChangedEvent` (`OPEN`/`CLOSED`), `StoreCommercialsUpdatedEvent`.
- **Forbidden Mutations:** Vendor/Store domain must not directly modify catalog product records without Catalog domain commands, and cannot alter weekly settlement payouts.

---

### 3.4 Domain 4: Catalog & Menu Governance (CAT)

- **Purpose:** Manages menu/grocery catalog hierarchies, item details, Admin master image ownership, basic restaurant modifiers, availability-only grocery inventory, and Vendor ±10% price guardrails.
- **Governing Requirements:** `CAT-001` through `CAT-015`, `D-017`, `D-036`, `D-037`, `D-038`.
- **Entities & Value Objects:**
  - `Catalog` (Aggregate Root): `id`, `store_id` (FK Store), `name`, `version`, `is_active`.
  - `Category`: `id`, `catalog_id` (FK), `name`, `sort_order`, `is_active`.
  - `Product`: `id`, `catalog_id` (FK), `category_id` (FK), `name`, `description`, `image_url` (Admin-approved), `food_type` (`VEG`, `NON_VEG`, `EGG`, `NONE`), `pack_size_unit` (e.g., "500g", "1kg", "1L"), `mrp_inr`, `base_approved_price_inr` (Admin base), `current_selling_price_inr`, `is_available` (Boolean availability-only), `created_by_admin_id` (FK).
  - `ProductVariant`: `id`, `product_id` (FK), `name` (e.g., "Regular", "Large"), `price_delta_inr`, `is_available`.
  - `ProductAddon`: `id`, `product_id` (FK), `name` (e.g., "Extra Cheese"), `price_inr`, `is_available`.
  - `PriceChangeLog` (Audit Entity): `id`, `product_id` (FK), `previous_price_inr`, `new_price_inr`, `percentage_delta`, `actor_user_id` (FK), `actor_type` (`VENDOR`, `ADMIN`), `timestamp`.
- **Authoritative State:** Master product metadata, Admin-approved base prices, Vendor current selling prices (within ±10%), boolean availability status (`is_available`).
- **Commands Owned:** `CreateCategory`, `CreateProduct` (Admin only), `UpdateProductAvailability` (Vendor/Admin), `UpdateProductPrice` (Vendor ±10% / Admin), `UploadProductImage` (Admin only).
- **Events Published:** `ProductAvailabilityChangedEvent`, `ProductPriceUpdatedEvent`, `ProductCreatedEvent`.
- **Forbidden Mutations:** CAT must not track exact stock quantities (prohibited per D-017) and must not mutate in-flight order items.

---

### 3.5 Domain 5: Cart & Pre-Checkout (CART)

- **Purpose:** Manages single-store basket composition, cross-store conflict detection, modifier calculations, buyer instructions, and pre-checkout revalidation gates.
- **Governing Requirements:** `CART-001` through `CART-015`, `D-012`, `D-030`, `D-037`, `D-038`, `ORD-001`.
- **Entities & Value Objects:**
  - `Cart` (Aggregate Root): `id`, `buyer_id` (FK User), `store_id` (FK Store, nullable when empty), `status` (`ACTIVE`, `ABANDONED`, `CONVERTED`), `subtotal_inr`, `delivery_fee_inr` (default ₹0), `taxes_inr`, `total_inr`, `delivery_instruction_note` (max 200 chars), `updated_at`.
  - `CartItem`: `id`, `cart_id` (FK), `product_id` (FK Product), `quantity`, `unit_price_inr`, `item_subtotal_inr`, `item_note` (max 200 chars), `selected_variant_id` (optional FK), `selected_addon_ids` (array).
  - `CartValidationSnapshot` (Value Object): `is_store_open`, `all_items_available`, `prices_match_catalog`, `is_address_serviceable`, `meets_min_order_value`, `validation_timestamp`.
- **Authoritative State:** Active basket line items, store binding, snapshot subtotal calculations, revalidation status.
- **Commands Owned:** `AddItemToCart`, `UpdateItemQuantity`, `RemoveItemFromCart`, `ClearCart`, `ReplaceCartStore`, `SetBuyerNotes`, `ValidateCartForCheckout`.
- **Events Published:** `CartItemAddedEvent`, `CartClearedEvent`, `CartValidatedEvent`.
- **Forbidden Mutations:** CART must not create operational orders directly, process payment charges, or reserve inventory.

---

### 3.6 Domain 6: Order Management (ORD)

- **Purpose:** Manages the primary operational order lifecycle, vendor acceptance/rejection, item-level out-of-stock cancellations, no-rider auto-cancel, customer cancellations, and immutable order history.
- **Governing Requirements:** `ORD-001` through `ORD-018`, `CAN-001` through `CAN-015`, `D-019`, `D-021`, `D-032`, `D-045`, `D-049`, `D-050`, `D-051`, `D-058`, `D-062`, `D-063`, `D-064`.
- **Entities & Value Objects:**
  - `Order` (Aggregate Root): `id` (e.g., `ORD-XXXXX`), `buyer_id` (FK User), `store_id` (FK Store), `delivery_address_id` (FK), `payment_method` (`ONLINE_PREPAID`, `COD`), `fulfillment_status` (`PLACED`, `ACCEPTED`, `PREPARING`, `READY_FOR_PICKUP`, `PICKED_UP`, `OUT_FOR_DELIVERY`, `DELIVERED`, `CANCELLED`, `REJECTED`, `FAILED`), `subtotal_inr`, `delivery_fee_inr`, `tax_inr`, `total_payable_inr`, `buyer_notes`, `placed_at`, `vendor_accepted_at`, `vendor_ready_at`, `picked_up_at`, `delivered_at`, `terminal_at`.
  - `OrderItem`: `id`, `order_id` (FK), `product_id` (FK), `product_name`, `quantity`, `unit_price_inr`, `total_price_inr`, `variant_snapshot` (JSONB), `addon_snapshot` (JSONB), `item_status` (`FULFILLABLE`, `CANCELLED_OUT_OF_STOCK`), `cancellation_reason`.
  - `OrderEventTimeline` (Immutable Audit Entity): `id`, `order_id` (FK), `event_name`, `from_status`, `to_status`, `actor_user_id` (FK), `actor_role` (`BUYER`, `VENDOR`, `RIDER`, `ADMIN`, `SYSTEM`), `reason_or_trigger`, `payload` (JSONB), `timestamp`.
- **Authoritative State:** Order fulfillment lifecycle state, item fulfillment status, chronological order timeline.
- **Commands Owned:** `CreateOrder`, `AcceptOrder` (Vendor), `RejectOrder` (Vendor), `CancelItemOutOfStock` (Vendor), `MarkReadyForPickup` (Vendor), `MarkPickedUp` (Rider physical handover), `MarkDelivered` (with customer OTP), `CancelOrder` (Buyer/Vendor/System/Admin), `FailOrder` (Delivery exception).
- **Events Published:** `OrderCreatedEvent`, `OrderAcceptedEvent`, `OrderRejectedEvent`, `OrderItemCancelledEvent`, `OrderReadyForPickupEvent`, `OrderPickedUpEvent`, `OrderDeliveredEvent`, `OrderCancelledEvent`, `OrderFailedEvent`, `VendorResponseTimedOutEvent`.
- **Forbidden Mutations:** ORD must not process card/UPI charges directly, calculate weekly vendor settlements, or modify COD liabilities.

---

### 3.7 Domain 7: Delivery & Dispatch (DEL)

- **Purpose:** Manages rider dispatch queue, timed sequential 60s offers (up to 3 riders), assignment handoff at ~T+5, manual Admin assignment/override, customer delivery OTP verification, and delivery failure recovery.
- **Governing Requirements:** `DEL-001` through `DEL-015`, `D-013`, `D-014`, `D-033`, `D-034`, `D-040`, `D-041`, `D-049`, `D-052`, `D-059`.
- **Entities & Value Objects:**
  - `Delivery` (Aggregate Root): `id`, `order_id` (FK Order), `rider_id` (FK User Rider, nullable until assigned), `store_id` (FK), `pickup_coordinates`, `dropoff_coordinates`, `route_distance_km` (D-023), `delivery_status` (`UNASSIGNED`, `OFFERING`, `ASSIGNED`, `ARRIVED_AT_STORE`, `PICKED_UP`, `OUT_FOR_DELIVERY`, `DELIVERED`, `FAILED`, `CANCELLED`), `customer_delivery_otp` (4-digit string), `failed_reason`, `created_at`.
  - `RiderOffer`: `id`, `delivery_id` (FK), `rider_id` (FK), `offer_sequence` (1, 2, 3), `status` (`PENDING`, `ACCEPTED`, `REJECTED`, `EXPIRED`), `offered_at`, `expires_at` (60s timer), `responded_at`.
  - `RiderTelemetry`: `id`, `rider_id` (FK), `current_coordinates` (Point), `is_online`, `active_delivery_id` (nullable), `recorded_at`.
- **Authoritative State:** Dispatch queue state, active 60s offer timer, assigned rider identity, 4-digit customer delivery OTP, delivery execution milestone.
- **Commands Owned:** `InitiateDispatch`, `GenerateRiderOffer`, `AcceptRiderOffer`, `RejectRiderOffer`, `ExpireRiderOffer`, `AdminAssignRider`, `AdminReassignRider`, `ConfirmPickup`, `VerifyDeliveryOtpAndComplete`, `EscalateDeliveryFailure`.
- **Events Published:** `RiderOfferCreatedEvent`, `RiderAssignedEvent`, `DeliveryPickedUpEvent`, `DeliveryCompletedEvent`, `DeliveryFailedEvent`, `NoRiderSecuredEvent` (triggers T+15 cutoff).
- **Forbidden Mutations:** DEL must not mutate order pricing, alter vendor commission, or bypass customer OTP verification on normal delivery.

---

### 3.8 Domain 8: Payments & Refunds (PAY)

- **Purpose:** Manages checkout payment attempts (`Pending`, `Succeeded`, `Failed`), duplicate-charge protection, operational order confirmation recovery (`D-061`), automatic and manual refund tracking (`PAY-015–017`).
- **Governing Requirements:** `PAY-001` through `PAY-019`, `CAN-001` through `CAN-015`, `D-015`, `D-020`, `D-050`, `D-051`, `D-058`, `D-060`, `D-061`.
- **Entities & Value Objects:**
  - `Payment` (Aggregate Root): `id`, `order_id` (FK Order), `payment_method` (`ONLINE_PREPAID`, `COD`), `amount_inr`, `payment_status` (`PENDING`, `CAPTURED`, `FAILED`, `RECONCILED`), `captured_at`, `created_at`.
  - `PaymentAttempt`: `id`, `payment_id` (FK), `attempt_number`, `idempotency_key`, `gateway_order_id`, `gateway_payment_id`, `gateway_signature`, `status` (`INITIATED`, `SUCCEEDED`, `FAILED`), `error_message`, `attempted_at`.
  - `Refund`: `id`, `payment_id` (FK), `order_id` (FK), `order_item_id` (optional FK for partial refund), `amount_inr`, `reason`, `refund_type` (`FULL_ORDER`, `PARTIAL_ITEM`, `EXCEPTIONAL_ADMIN`), `refund_status` (`PENDING`, `SUCCEEDED`, `FAILED_ADMIN_FALLBACK`), `gateway_refund_id`, `created_at`, `completed_at`.
- **Authoritative State:** Payment capture status, payment attempt idempotency state, refund execution and fallback status.
- **Commands Owned:** `CreatePaymentIntent`, `RecordPaymentAttempt`, `VerifyPaymentCapture`, `ReconcileOrphanedPayment` (D-061), `InitiateRefund`, `RecordRefundSuccess`, `RecordRefundFailureFallback`, `AdminExecuteManualRefund`.
- **Events Published:** `PaymentSucceededEvent`, `PaymentFailedEvent`, `RefundInitiatedEvent`, `RefundCompletedEvent`, `RefundFallbackRequiredEvent`.
- **Forbidden Mutations:** PAY must not reactivate a terminal order or delivery status upon refund completion (independent terminality per `ORD-018`, `PAY-016`).

---

### 3.9 Domain 9: COD Reconciliation (COD)

- **Purpose:** Manages Rider running COD cash liability (accumulated upon OTP-verified delivery), ₹1,000 threshold monitoring, remittance submissions (UPI/Bank/Cash), Admin verification workflows, and non-overwriting financial corrections.
- **Governing Requirements:** `COD-001` through `COD-011`, `D-015`, `D-053`, `D-066`.
- **Entities & Value Objects:**
  - `RiderCodWallet` (Aggregate Root): `id`, `rider_id` (FK User, unique), `running_cod_liability_inr`, `remittance_threshold_inr` (default ₹1,000), `is_remittance_due` (Boolean), `last_remittance_at`, `updated_at`.
  - `CodOrderLiabilityEntry`: `id`, `wallet_id` (FK), `order_id` (FK Order), `delivery_id` (FK Delivery), `amount_inr`, `customer_otp_verified_at`, `status` (`OUTSTANDING`, `REMITTED`, `RECOVERED_IN_SETTLEMENT`).
  - `CodRemittance`: `id`, `wallet_id` (FK), `rider_id` (FK), `amount_inr`, `payment_channel` (`UPI`, `BANK_TRANSFER`, `CASH_DEPOSIT`), `transaction_utr_ref` (or deposit receipt), `proof_document_url`, `verification_status` (`PENDING_VERIFICATION`, `VERIFIED`, `REJECTED`, `CORRECTED`), `verified_by_admin_id` (FK), `verified_at`, `submitted_at`.
  - `CodRemittanceCorrection` (Audit Entity): `id`, `remittance_id` (FK), `previous_amount_inr`, `corrected_amount_inr`, `reason`, `admin_user_id` (FK), `timestamp`.
- **Authoritative State:** Rider running COD cash liability balance, remittance verification status, immutable remittance correction history.
- **Commands Owned:** `AccrueCodLiabilityFromDelivery`, `SubmitCodRemittance`, `VerifyCodRemittance` (Finance Admin), `RejectCodRemittance` (Finance Admin), `CorrectCodRemittance` (Finance Admin with non-overwriting audit), `OffsetCodLiabilityViaSettlement`.
- **Events Published:** `CodLiabilityAccruedEvent`, `CodRemittanceSubmittedEvent`, `CodRemittanceVerifiedEvent`, `CodRemittanceCorrectedEvent`, `CodThresholdExceededEvent`.
- **Forbidden Mutations:** COD must not directly deduct from Rider earnings without producing an auditable `COD Recovery from Rider Earnings` ledger entry in the Settlement domain (`D-066`, `SET-008`).

---

### 3.10 Domain 10: Settlements & Merchant Payouts (SET)

- **Purpose:** Calculates weekly immutable settlement statements for Vendors (gross sales - 1% commission) and Riders (₹10 base + ₹2/km - COD recovery), processes dispute adjustments, and records manual bank payout references (UTR).
- **Governing Requirements:** `SET-001` through `SET-012`, `D-022`, `D-023`, `D-054`, `D-055`, `D-067`.
- **Entities & Value Objects:**
  - `SettlementCycle` (Aggregate Root): `id`, `cycle_start_ist` (Monday 00:00:00 IST), `cycle_end_ist` (Sunday 23:59:59 IST), `status` (`OPEN`, `PROCESSING`, `CALCULATED`, `CLOSED`), `calculated_at`.
  - `VendorSettlement`: `id`, `cycle_id` (FK), `vendor_id` (FK), `gross_order_value_inr`, `commission_deducted_inr` (1%), `net_payable_inr`, `status` (`PENDING_PAYOUT`, `PAID`, `DISPUTED`), `payout_utr_ref`, `payout_recorded_by_admin_id` (FK), `paid_at`.
  - `RiderSettlement`: `id`, `cycle_id` (FK), `rider_id` (FK), `total_completed_trips`, `total_route_km`, `base_earnings_inr` (trips * ₹10), `distance_earnings_inr` (km * ₹2), `gross_earnings_inr`, `cod_liability_recovered_inr`, `net_payout_inr`, `status` (`PENDING_PAYOUT`, `PAID`, `WITHHELD_DELINQUENT`), `payout_utr_ref`, `payout_recorded_by_admin_id` (FK), `paid_at`.
  - `SettlementLineItem`: `id`, `settlement_id` (FK), `order_id` (FK), `delivery_id` (FK), `item_type` (`ORDER_PAYOUT`, `TRIP_BASE`, `TRIP_DISTANCE`, `COD_RECOVERY_DEDUCTION`), `amount_inr`, `delivered_timestamp`.
  - `SettlementAdjustment` (Audit Entity): `id`, `settlement_id` (FK), `adjustment_amount_inr`, `reason`, `authorized_by_admin_id` (FK), `timestamp`.
- **Authoritative State:** Weekly settlement calculation snapshots, payout status (`PENDING_PAYOUT`/`PAID`), payout UTR references.
- **Commands Owned:** `ExecuteWeeklySettlementBatch`, `RecordVendorManualPayout` (Finance Admin), `RecordRiderManualPayout` (Finance Admin), `ApplySettlementAdjustment` (Finance Admin with reason), `WithholdDelinquentRiderPayout`.
- **Events Published:** `SettlementBatchCalculatedEvent`, `VendorPayoutRecordedEvent`, `RiderPayoutRecordedEvent`, `SettlementDisputeRaisedEvent`.
- **Forbidden Mutations:** SET must not mutate historical delivery/order records, and must apply commission/rate changes prospectively (`D-067`).

---

### 3.11 Domain 11: Support Ticket Management (SUP)

- **Purpose:** Manages centralized customer support intake across 6 categories, Normal (4h) and Urgent (10m) first-review SLAs, ticket lifecycle (6 states), role-bounded escalation, and exceptional remedy recommendations.
- **Governing Requirements:** `SUP-001` through `SUP-014`, `D-024`, `D-044`, `D-068`.
- **Entities & Value Objects:**
  - `SupportTicket` (Aggregate Root): `id` (e.g. `SUP-XXXXX`), `buyer_id` (FK User), `order_id` (optional FK Order), `category` (`ORDER`, `PAYMENT_REFUND`, `DELIVERY`, `PRODUCT_FOOD`, `ACCOUNT`, `OTHER`), `priority` (`NORMAL`, `URGENT`), `status` (`OPEN`, `IN_PROGRESS`, `WAITING_ON_BUYER`, `WAITING_ON_VENDOR_RIDER`, `RESOLVED`, `CLOSED`), `assigned_admin_id` (FK User Support Admin), `sla_first_review_due_at`, `sla_first_review_completed_at`, `sla_status` (`WITHIN_TARGET`, `APPROACHING_BREACH`, `BREACHED`), `created_at`, `resolved_at`, `closed_at`.
  - `TicketActivity`: `id`, `ticket_id` (FK), `activity_type` (`BUYER_MESSAGE`, `SUPPORT_PUBLIC_REPLY`, `INTERNAL_NOTE`, `STATUS_CHANGE`, `ESCALATION_REQUEST`, `REMEDY_RECOMMENDATION`, `REOPEN_EVENT`), `author_user_id` (FK), `author_role` (`BUYER`, `SUPPORT_ADMIN`, `OPS_ADMIN`, `FINANCE_ADMIN`, `SUPER_ADMIN`), `message_text`, `is_public_to_buyer` (Boolean), `timestamp`.
  - `ExceptionalRemedyRecord` (Audit Entity): `id`, `ticket_id` (FK), `remedy_type` (`REFUND_CAPTURE`, `GOODWILL_SUPERADMIN`), `amount_inr`, `authorized_by_admin_id` (FK Finance/Super Admin), `justification_reason`, `payment_refund_id` (FK Refund), `timestamp`.
- **Authoritative State:** Support ticket lifecycle state (6 states), SLA first-review compliance state, internal investigation activity thread.
- **Commands Owned:** `CreateTicket`, `ClaimTicket`, `PostTicketMessage`, `EscalateToOperations`, `EscalateToFinance`, `RecommendExceptionalRemedy`, `ResolveTicket`, `CloseTicket`, `ReopenTicket`.
- **Events Published:** `TicketCreatedEvent`, `TicketAssignedEvent`, `TicketSlaBreachedEvent`, `TicketResolvedEvent`, `TicketReopenedEvent`, `RemedyRecommendedEvent`.
- **Forbidden Mutations:** Support domain must not directly mutate financial ledgers, execute payment refunds, or accept orders on behalf of vendors (`D-063`, `D-068`).

---

### 3.12 Domain 12: Notification & Communications Engine

- **Purpose:** Coordinates operational notifications across Push, SMS (for OTP/critical fallback), and Email channels without leaking personal phone numbers between parties.
- **Governing Requirements:** `D-042`, `D-056`, `ORD-015`, `DEL-009`, `PAY-015`, `CAN-012`, `SUP-011`.
- **Entities & Value Objects:**
  - `NotificationDispatch` (Aggregate Root): `id`, `recipient_user_id` (FK User), `channel` (`PUSH`, `SMS`, `EMAIL`), `template_key`, `payload` (JSONB), `status` (`QUEUED`, `SENT`, `FAILED`, `DELIVERED`), `attempts`, `gateway_message_id`, `created_at`, `sent_at`.
- **Authoritative State:** Notification dispatch queue and delivery receipt statuses.
- **Commands Owned:** `QueueNotification`, `DispatchNotification`, `RecordDeliveryReceipt`, `RetryFailedNotification`.
- **Events Published:** `NotificationSentEvent`, `NotificationFailedEvent`.
- **Forbidden Mutations:** Notification engine does not own business rules and must never log or expose raw Buyer phone numbers to Riders (`D-056`).

---

### 3.13 Domain 13: Audit & Observability

- **Purpose:** Provides a centralized, tamper-proof, append-only chronological log of all material business events, state transitions, financial adjustments, and administrative overrides across the platform.
- **Governing Requirements:** `D-045`, `D-062`, `D-066`, `D-067`, `ORD-016`, `DEL-014`, `PAY-007`, `CAN-013`, `SET-007`, `SUP-014`.
- **Entities & Value Objects:**
  - `AuditLogEntry` (Immutable Entity): `id`, `domain` (`ORD`, `DEL`, `PAY`, `CAN`, `COD`, `SET`, `SUP`, `AUTH`, `CAT`), `aggregate_id`, `event_type`, `initiator_user_id` (FK), `initiator_role` (`BUYER`, `VENDOR`, `RIDER`, `ADMIN`, `SYSTEM`), `action_reason`, `before_state` (JSONB), `after_state` (JSONB), `client_ip`, `user_agent`, `timestamp`.
- **Authoritative State:** Immutable chronological event log.
- **Commands Owned:** `RecordAuditEvent`, `QueryAuditTimeline`.
- **Events Published:** `SecurityAlertTriggeredEvent` (when anomaly detected).
- **Forbidden Mutations:** Audit records are strictly read-only and append-only; update and delete operations are forbidden at the database level.

---

## 4. State Machine Ownership & Transition Matrix

The table below establishes the authoritative owning domain, source requirements, valid initiators, terminal states, and forbidden direct cross-domain mutations for all eight (8) platform state machines:

| State Machine | Owning Domain | Source Requirements | Valid Initiators | Logical State Progression | Terminal States | Forbidden Direct Mutations |
|---|---|---|---|---|---|---|
| **1. Order Fulfillment** | **Order (ORD)** | `ORD-001–018`, `CAN-001–015` | Buyer, Vendor, Rider, System, Admin | `PLACED` → `ACCEPTED` → `PREPARING` → `READY_FOR_PICKUP` → `PICKED_UP` → `OUT_FOR_DELIVERY` → `DELIVERED` | `DELIVERED`, `CANCELLED`, `REJECTED`, `FAILED` | Payment domain cannot mark order `ACCEPTED`. Support cannot mark order `CANCELLED` without Ops/System command. |
| **2. Delivery Lifecycle** | **Delivery (DEL)** | `DEL-001–015`, `D-041`, `D-059` | System Dispatch, Rider, Ops Admin | `UNASSIGNED` → `OFFERING` → `ASSIGNED` → `ARRIVED_AT_STORE` → `PICKED_UP` → `OUT_FOR_DELIVERY` → `DELIVERED` | `DELIVERED`, `FAILED`, `CANCELLED` | Delivery domain cannot mark order `DELIVERED` without valid 4-digit Customer Delivery OTP (`D-041`). |
| **3. Rider Assignment** | **Delivery (DEL)** | `DEL-002–005`, `D-033`, `D-049` | System Dispatch Engine, Ops Admin | `OFFER_1_PENDING` (60s) → `OFFER_2_PENDING` (60s) → `OFFER_3_PENDING` (60s) → `OPS_RECOVERY_WINDOW` (T+8..T+15) | `ASSIGNED`, `EXHAUSTED_AUTO_CANCEL` (at T+15) | Rider cannot assign themselves without an offer. Vendor cannot select specific riders. |
| **4. Payment Attempt** | **Payments (PAY)** | `PAY-001–007`, `D-060`, `D-061` | Buyer, Gateway Webhook, System | `INITIATED` → `PENDING` → `SUCCEEDED` / `FAILED` | `SUCCEEDED`, `FAILED` | Order domain cannot mark payment `SUCCEEDED` without verified gateway signature or COD delivery proof. |
| **5. Refund Lifecycle** | **Payments (PAY)** | `PAY-015–017`, `CAN-001–015` | System (Auto-refund), Finance Admin | `INITIATED` → `PENDING` → `SUCCEEDED` / `FAILED_ADMIN_FALLBACK` | `SUCCEEDED`, `FAILED_ADMIN_FALLBACK` | Refund completion must never reopen a terminal `CANCELLED` or `REJECTED` order (`ORD-018`). |
| **6. COD Remittance** | **COD (COD)** | `COD-001–011`, `D-066` | Rider, Finance Admin | `PENDING_VERIFICATION` → `VERIFIED` / `REJECTED` / `CORRECTED` | `VERIFIED`, `REJECTED`, `CORRECTED` | Admin cannot silently overwrite remittance amounts; corrections create immutable audit entries (`D-066`). |
| **7. Settlement Cycle** | **Settlements (SET)** | `SET-001–012`, `D-067` | System Batch Scheduler, Finance Admin | `OPEN` → `PROCESSING` → `CALCULATED` → `PENDING_PAYOUT` → `PAID` / `WITHHELD` | `PAID`, `WITHHELD` | Changing commission rates applies prospectively; cannot mutate past `PAID` settlement batches (`D-067`). |
| **8. Support Ticket** | **Support (SUP)** | `SUP-001–014`, `D-068` | Buyer, Support Admin, System SLA | `OPEN` → `IN_PROGRESS` → `WAITING_ON_BUYER` / `WAITING_ON_VENDOR_RIDER` → `RESOLVED` → `CLOSED` (Valid reopen: `RESOLVED`/`CLOSED` → `IN_PROGRESS`) | `CLOSED` (can reopen if valid unresolved issue) | Support ticket closure or reopening must never reactivate a terminal order or alter financial transactions. |

---

## 5. Domain Collaboration & Inter-Module Communication

Cross-domain collaboration strictly adheres to the following decoupled communication rules:

```text
┌─────────────────────────┐          Synchronous Method Call / Query          ┌─────────────────────────┐
│     Calling Domain      ├──────────────────────────────────────────────────►│    Target Domain API    │
│  (e.g., Cart Checkout)  │◄──────────────────────────────────────────────────┤  (e.g., Serviceability) │
└─────────────────────────┘                   Read-only Fact                  └─────────────────────────┘

┌─────────────────────────┐                 Domain Event Bus                  ┌─────────────────────────┐
│     Triggering Domain   ├──────────────────────────────────────────────────►│    Subscribing Domain   │
│  (e.g., Order Created)  │               (Asynchronous Event)                │  (e.g., Notifications)  │
└─────────────────────────┘                                                   └─────────────────────────┘
```

1. **Synchronous Internal APIs:** Used exclusively for read-only fact queries (e.g. `Cart` querying `Serviceability` to check address validity, or `Order` querying `Product` for current approved price snapshot).
2. **Asynchronous Event Publishing:** Used for side-effects and cross-domain state transitions (e.g. `OrderAcceptedEvent` published by ORD triggers `DEL` to schedule dispatch offer timer at T+5; `OrderDeliveredEvent` published by ORD triggers `COD` liability accrual and `SET` delivery line item recording).
3. **Transactional Isolation:** If Domain A requires Domain B to perform a state mutation, it issues a typed Command. If both must commit in the same database transaction, they do so within a shared transactional unit of work without violating domain entity encapsulation.

---

## 6. Requirement Acceptance Gate

This canonical domain model is **Complete, Authoritative, and Approved** for Stage 5 Technical Architecture. It establishes unequivocal domain boundaries, aggregate root ownership, entity definitions, and state machine transitions across all 155 approved requirements.
