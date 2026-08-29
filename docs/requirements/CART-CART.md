# Duggu — Cart & Pre-Checkout Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog establishes the authoritative, testable MVP requirements for cart creation, single-store cart enforcement, cross-store conflict resolution, item quantity management, modifier calculations, buyer notes, price calculation and integrity, pre-checkout revalidation, and the handoff boundary to payment and order lifecycle. It defines product-level requirements without selecting client-side persistence or database locking technologies, which belong to Stage 5 Technical Architecture.

---

## 1. Purpose and Authority

This catalog translates the pre-checkout commerce model from [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), [`docs/01-PRODUCT-VISION.md`](../01-PRODUCT-VISION.md) §4, [`docs/02-SCOPE.md`](../02-SCOPE.md) §4, [`docs/requirements/ORD-ORDER-LIFECYCLE.md`](ORD-ORDER-LIFECYCLE.md), [`docs/requirements/PAY-PAYMENT-LIFECYCLE.md`](PAY-PAYMENT-LIFECYCLE.md), and the Stage 4 Enatega audit findings in [`docs/audits/enatega/ENATEGA-AUDIT.md`](../audits/enatega/ENATEGA-AUDIT.md) and [`docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`](../audits/enatega/ENATEGA-REUSE-MATRIX.md) into stable, traceable MVP requirements.

It is governed by:
- **D-012:** Single-store cart and checkout is mandatory. Multi-store cart or checkout is strictly excluded from MVP.
- **D-015 & D-020:** Checkout payment options are online/prepaid (charged during checkout) and COD (collected upon delivery).
- **D-016:** Immediate/on-demand orders only; scheduled order selection is excluded from MVP.
- **D-017:** Grocery inventory is availability-only in MVP.
- **D-030:** Delivery fee and minimum order thresholds are admin-configurable (launch customer delivery fee is ₹0).
- **D-031:** Serviceability is verified before checkout.
- **D-037:** Vendor price changes are limited to ±10% and must be auditable.
- **D-038:** Basic buyer notes and simple restaurant modifiers/add-ons are supported.
- **D-039:** Customer delivery fee is independent of rider earnings.
- **D-048:** Tax, GST, and invoice compliance rules are mandatory before release (formalized in dedicated tax spec).

If any downstream specification conflicts with an accepted decision in [`docs/DECISION-LOG.md`](../DECISION-LOG.md), the decision log controls.

---

## 2. Scope Boundary

### In scope

- **Single-store cart lifecycle:** Adding initial item to create a store-bound cart, item quantity increment/decrement/removal, and clearing the cart.
- **Cross-store conflict resolution:** Detecting additions from another store and presenting an explicit, transparent prompt to replace or keep the existing cart.
- **Variant & modifier representation:** Managing line items with distinct size variants and optional add-ons with accurate incremental subtotal calculations.
- **Buyer instructions & notes:** Item-level preparation notes and order-level delivery notes subject to character limits.
- **Pricing breakdown & calculation:** Item subtotal, launch delivery fee (₹0 default, configurable), applicable taxes/charges, and total payable amount.
- **Minimum order threshold enforcement:** Blocking checkout when cart subtotal is below the store's configured minimum order value.
- **Pre-checkout cart revalidation:** Real-time validation of store operational status, item availability, price integrity, and address serviceability before payment initiation.
- **Price integrity guarantee:** Transparent notification and explicit Buyer consent if an item price changes while in the cart prior to payment.
- **Cart persistence:** Session-bound and local persistence across app restarts.
- **Handoff to checkout & order lifecycle:** Clean transition from validated cart to payment initiation (`PAY-001`, `PAY-002`) and operational order creation (`ORD-001`, `ORD-003`).
- **Enatega frontend adaptation:** Classification of `screens/Cart` (`MODIFY` — adding single-store conflict modal) and `screens/Checkout` (`MODIFY` — stripping non-goals like tipping and coupons).

### Out of scope

- **Multi-store cart / multi-store checkout:** Combining items from multiple stores into a single cart or checkout is an explicit MVP non-goal (D-012, `docs/03-NON-GOALS.md` §2).
- **Stock reservation & inventory locking:** Exact inventory locks, countdown timers, or cart item holds are prohibited in MVP (D-017, `docs/03-NON-GOALS.md` §3).
- **Scheduled order checkout:** Scheduling orders for future times is excluded from MVP (D-016).
- **Coupons, promotions, & tip selector:** Coupon discount engines and in-app tipping selectors are explicit MVP non-goals (`docs/03-NON-GOALS.md` §6).
- **Payment processing & operational order management:** Payment gateway execution (`PAY-001–019`) and post-checkout order progression (`ORD-001–018`) belong to their respective catalogs.
- **Post-order item cancellation / refund:** Post-order item unavailability is owned by `ORD-007`, `PAY-012`, and `CAN-006`.

---

## 3. Logical Cart & Pre-Checkout Model

```text
Buyer Selects Item from Store A
  │
  ├── Cart is Empty:
  │     └── Create New Cart bound to Store A ──► Add Item (qty: 1, selected modifiers)
  │
  ├── Cart contains items from Store A:
  │     └── Add Item / Increment Quantity / Append Variant Instance to Store A Cart
  │
  └── Cart contains items from Store B (Cross-Store Conflict):
        │
        ▼
      Display Explicit Cart Replacement Dialog:
      "Your cart contains items from [Store B]. Would you like to clear your cart and add items from [Store A]?"
        ├── Buyer selects "Keep Existing Cart" ──► Dismiss dialog; Store B cart is UNCHANGED
        └── Buyer selects "Clear & Add"        ──► Empty Store B items; Add Store A item
```

### Pre-Checkout Revalidation & Handoff Pipeline

```text
Buyer Taps "Proceed to Checkout" / "Pay"
  │
  ▼
Execute Mandatory Pre-Checkout Validation Gate (ORD-001)
  │
  ├── 1. Store Status Check       ──► Store must be OPEN (CAT-002, D-035)
  ├── 2. Item Availability Check  ──► All cart items must be IN STOCK (CAT-009, D-017)
  ├── 3. Price Integrity Check    ──► Cart prices must match CURRENT approved prices (D-037)
  ├── 4. Serviceability Check     ──► Delivery address must be SERVICEABLE by store (SVC-009, D-031)
  └── 5. Minimum Order Check      ──► Subtotal must meet configured Minimum Order Value (D-030)
  │
  ├── ANY Check Fails:
  │     └── Block Checkout ──► Highlight specific failure (e.g. item out of stock / price changed) ──► Prompt Buyer to resolve
  │
  └── ALL Checks Pass:
        │
        ▼
      Proceed to Payment Selection (PAY-001)
        ├── Online / Prepaid:
        │     └── Initiate Payment Attempt (PAY-002) ──► On Success ──► Create Order (ORD-003) ──► Clear Cart
        │
        └── Cash on Delivery (COD):
              └── Record COD Selection (PAY-003) ──► Create Order (ORD-003) ──► Clear Cart
```

---

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| **CART-001** | The system shall enforce a strict single-store cart model. A cart shall hold items from exactly one store at any given time. | D-012; `01-PRODUCT-VISION.md` §8; `02-SCOPE.md` §4 | Adding an initial item binds the cart to that store; all subsequent items in the cart must belong to the same store; multi-store cart creation is prohibited. |
| **CART-002** | If a Buyer with items from Store A attempts to add an item from Store B, the system shall display an explicit conflict dialog prompting the Buyer to choose between retaining Store A items or clearing the cart and adding the Store B item. | D-012; `01-BUYER-SPEC.md` §2; `ENATEGA-REUSE-MATRIX.md` §2.1 | Adding an item from a different store displays a modal: "Replace cart items? Your cart contains items from [Store A]. Clear cart and add from [Store B]?"; "Keep" leaves the cart untouched; "Clear & Add" empties Store A items and adds the Store B item. Carts are never silently overwritten or merged. |
| **CART-003** | The system shall allow the Buyer to increment item quantity, decrement item quantity (reducing to 0 removes the item), and directly remove specific line items or clear the entire cart. | `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | Tapping "+" increments quantity; tapping "-" decrements quantity; decrementing at quantity 1 removes the item from the cart; tapping "Clear Cart" removes all items and resets store binding. |
| **CART-004** | The system shall support line-item representation of items with distinct size variants and optional add-ons, computing incremental modifier costs accurately into the line-item subtotal. | D-038; `01-BUYER-SPEC.md` §2; CAT-007 | Selecting a Large pizza (+₹100) with Extra Cheese (+₹40) creates a distinct line item with a unit price equal to Base + ₹100 + ₹40; changing quantity scales the configured line item total. |
| **CART-005** | The system shall support optional item-level preparation notes (e.g. "extra spicy", "no onions") and an order-level delivery note (e.g. "ring bell", "leave at door"), enforcing a 200-character limit per note field. | D-038; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | Buyer can input text into an item instruction field or order delivery instruction field; notes are saved with the cart and passed to the operational order; text exceeding 200 characters is prevented. |
| **CART-006** | The system shall compute and display a transparent pricing breakdown in the cart and checkout screens: (a) Items Subtotal, (b) Customer Delivery Fee (₹0 launch default, configurable), (c) Taxes & Platform Charges where applicable, and (d) Total Payable Amount. | D-030, D-039, D-048; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §8.3 | The cart view displays itemized prices in INR (₹); subtotal accurately reflects items + variants; delivery fee shows ₹0 at launch; total payable equals subtotal + delivery fee + taxes; tipping and coupon lines are excluded. |
| **CART-007** | If a store or the platform has a configured Minimum Order Value, the system shall block checkout when Items Subtotal is below the threshold and display the remaining amount needed to meet the minimum. | D-030; `01-BUYER-SPEC.md` §2; ORD-001 | If Minimum Order is ₹200 and cart subtotal is ₹150, the checkout button is disabled and displays: "Add ₹50 more to reach minimum order value of ₹200". |
| **CART-008** | The system shall execute a mandatory pre-checkout revalidation gate before payment initiation or order placement, validating: (a) store is Open, (b) all items are Available, (c) prices match approved catalog prices, (d) address is Serviceable by store, and (e) Minimum Order threshold is met. | D-012, D-017, D-030, D-031, D-035, D-037; ORD-001; PAY-001 | Tapping "Proceed to Checkout" triggers server-side validation; if any precondition fails, checkout is blocked with an explicit error identifying the failure reason; if all pass, checkout proceeds. |
| **CART-009** | If a cart item becomes unavailable before checkout, the system shall badge that item as "Unavailable / Out of Stock" in the cart and disable checkout until the item is removed or updated. | D-017; `01-BUYER-SPEC.md` §2; ORD-001 | When an item in the cart is marked out of stock by the Vendor, the cart item is badged with an error overlay and the checkout button is disabled with a notice: "Please remove unavailable items to continue." |
| **CART-010** | Price integrity requirement: If an item's price is updated by the Vendor (within approved ±10%) while in the Buyer's cart, the system shall update the cart price and require explicit Buyer acknowledgement before checkout. The system shall never silently charge a different amount than confirmed. | D-037; `01-BUYER-SPEC.md` §2; PAY-002 | If a ₹200 item price changes to ₹210, the cart highlights the updated price with an alert: "Item prices have been updated. New Total: ₹210. Proceed?"; the Buyer must confirm the updated total before payment is charged. |
| **CART-011** | If a store closes while items are in the Buyer's cart, the cart shall display a "Store is currently closed" banner and block checkout while preserving the cart items for when the store reopens. | D-035; `01-BUYER-SPEC.md` §2; ORD-001 | When a store status becomes Closed, the cart UI disables the checkout button and displays the store closed notice; items remain in the cart and can be ordered once the store reopens. |
| **CART-012** | The cart shall persist across application restarts and app backgrounding for the active Buyer session until an order is successfully placed, the cart is explicitly cleared, or the store is replaced. | D-027; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | Force-quitting and reopening the app restores the active cart items, selected modifiers, and notes without data loss. |
| **CART-013** | The system shall hand off the validated cart state cleanly to payment selection (`PAY-001`) and order creation (`ORD-001`, `ORD-003`). The cart shall be cleared only upon confirmed operational order creation. | D-020; ORD-001, ORD-003; PAY-001, PAY-002, PAY-003 | On successful online payment charge or COD confirmation, the order is created in `Placed` status and the cart is emptied; if payment fails or is cancelled, cart items are preserved for retry. |
| **CART-014** | The system shall adapt the Enatega frontend cart and checkout screens (`screens/Cart`, `screens/Checkout`) by adding the single-store replacement modal and removing non-goals (tipping selector, coupon input). | D-004, D-009; `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md` §2.1; `03-NON-GOALS.md` §6 | Enatega's Cart screen is modified to trigger the store conflict modal; Checkout screen is stripped of tip buttons, promo code fields, and Stripe elements, connecting directly to Duggu's pricing and payment contracts. |
| **CART-015** | Cart operations shall respect availability-only inventory rules and shall not implement stock quantity reservations, cart countdown timers, or inventory holds prior to order placement. | D-017; `01-PRODUCT-VISION.md` §6; `03-NON-GOALS.md` §3 | Items in the cart do not decrement inventory or hold stock; availability is confirmed at pre-checkout revalidation and final vendor acceptance; no countdown timer is displayed. |

---

## 5. Business Rules and Negative Constraints

1. **Strict Single-Store Rule:** An order can contain items from only one store. Multi-store checkout or mixed carts are strictly prohibited (D-012, `docs/03-NON-GOALS.md` §2).
2. **Explicit Cart Replacement Consent:** Adding an item from another store must never silently overwrite or merge with existing cart items. The Buyer must explicitly confirm replacement (CART-002).
3. **No Silent Price Escalation:** The system must never charge an amount different from the confirmed checkout breakdown. Any catalog price update requires revalidation and explicit Buyer confirmation (CART-010).
4. **No Inventory Holds / Stock Reservation:** Adding an item to a cart does not reserve or lock stock. Inventory is evaluated solely by availability status at pre-checkout and vendor acceptance (D-017, CART-015).
5. **No Scheduled Order Placement:** Cart checkout supports immediate on-demand fulfillment only. Future date/time delivery scheduling is prohibited for MVP (D-016, `docs/03-NON-GOALS.md` §2).
6. **No Coupon, Discount, or Tip Adjustments:** Cart calculations must not include coupon codes, loyalty points, or driver tipping lines in MVP (`docs/03-NON-GOALS.md` §6).
7. **Cart Purged Only Upon Confirmed Order Creation:** Cart contents must remain intact if payment fails or is abandoned by the Buyer, allowing seamless retry without re-adding items (CART-013, PAY-006).

---

## 6. Edge Cases and Failure Handling

1. **Simultaneous Cross-Store Addition:** If a Buyer rapidly taps items from two different stores, the first item creates the cart and the second immediately triggers the replacement modal.
2. **Item Deleted from Catalog while in Cart:** If an Admin deletes an item from the master catalog while it sits in a Buyer's cart, pre-checkout revalidation flags the line item as invalid and prompts the Buyer to remove it before continuing.
3. **Price Decreases while in Cart:** If a Vendor lowers an item price (within ±10%), pre-checkout revalidation automatically applies the lower price and notifies the Buyer of the savings.
4. **Price Increases while in Cart:** If a Vendor raises an item price (within ±10%), the cart updates the line item, shows a clear price increase alert, and requires the Buyer to re-tap "Proceed to Checkout".
5. **Store Reaches Closing Time while Buyer is on Checkout Screen:** If the store closes while the Buyer is viewing checkout, tapping "Pay" fails the store-status validation check and displays: "Store has just closed. Please try again later."
6. **Prepaid Payment Fails / Cancelled at Gateway:** The cart is NOT emptied. The Buyer is returned to the checkout screen with cart items preserved and an option to retry payment or switch to COD.
7. **Buyer Changes Delivery Address to Different Sector:** If the new address is still served by the store, cart items and prices remain intact. If the new address is not served, checkout is blocked with an explanatory warning.

---

## 7. Traceability and Cross-Catalog Dependencies

| Requirement Group | Depends on / Hands off to | Non-Duplication Boundary |
|---|---|---|
| **CART-001, CART-002** | Consumes items from `CAT` (CAT-001, CAT-006, CAT-008) | Does not modify master catalog items or vendor availability. |
| **CART-004, CART-005** | Consumes modifiers from `CAT` (CAT-007) and notes from D-038 | Does not implement complex modifier option trees. |
| **CART-006, CART-007** | Pricing inputs from D-030, D-039, D-048 | Does not calculate commission, settlements, or tax filing reports. |
| **CART-008 – CART-011** | Revalidation gates from `CAT` (CAT-002, CAT-009) and `SVC` (SVC-009) | Does not execute GPS calculations or order lifecycle transitions. |
| **CART-013** | Hands off validated checkout to `ORD` (ORD-001, ORD-003) and `PAY` (PAY-001, PAY-002, PAY-003) | Does not initiate payment gateway API calls or manage order status transitions. |
| **CART-014** | Adapts Stage 4 Enatega audit findings (`ENATEGA-REUSE-MATRIX.md`) | Does not modify `/enatega` source files directly prior to Stage 5. |

---

## 8. QA Coverage Baseline

| Test Domain | Required Test Scenarios |
|---|---|
| **Single-Store Enforcement** | 1. Add item from Store A -> Cart created for Store A.<br>2. Add item from Store B -> Replacement modal displayed with Store names.<br>3. Select "Keep" -> Store A cart preserved, Store B item not added.<br>4. Select "Clear & Add" -> Store A cart emptied, Store B item added. |
| **Quantity & Modifiers** | 1. Increment and decrement quantity updates line-item total.<br>2. Decrementing quantity 1 removes item from cart.<br>3. Adding item with variant (Large) and add-on (Cheese) calculates correct unit total.<br>4. Adding Buyer note saves note text and enforces 200-char limit. |
| **Pricing & Minimum Order** | 1. Subtotal matches sum of (base + modifiers) * qty.<br>2. Delivery fee displays ₹0 at launch.<br>3. Total payable equals subtotal + delivery fee + taxes.<br>4. Subtotal < Minimum Order Value disables checkout with remaining amount notice.<br>5. Subtotal >= Minimum Order Value enables checkout. |
| **Pre-Checkout Revalidation** | 1. Attempt checkout with store Open, items Available, address Serviceable -> Proceeds to payment.<br>2. Attempt checkout with store Closed -> Checkout blocked with store closed alert.<br>3. Attempt checkout with item Unavailable -> Checkout blocked with out of stock alert.<br>4. Attempt checkout with price changed -> Price update alert shown; requires confirmation.<br>5. Attempt checkout with unserviceable address -> Checkout blocked with address error. |
| **Persistence & Handoff** | 1. App restart restores active cart items, variants, and notes.<br>2. Explicit "Clear Cart" resets cart and store binding.<br>3. Confirmed order placement clears cart.<br>4. Failed payment preserves cart for retry. |

---

## 9. Unresolved Non-Blocking Parameters

The following parameters are deliberately deferred to Stage 5 Technical Architecture and do not block approval of this product requirement catalog:
1. **Client-Side Cart Storage Mechanism:** Redux Persist / Zustand / AsyncStorage / MMKV storage format.
2. **Server-Side Cart Validation API Contract:** REST endpoint schema (`POST /api/v1/cart/validate`).
3. **Exact Tax Line Item Calculation:** To be formalized in dedicated tax/invoicing specification per D-048 prior to production release.

---

## 10. Requirement Acceptance Gate

This requirement catalog is **Complete, Authoritative, and Approved** for MVP planning. It guarantees single-store checkout integrity, transparent price calculations, strict pre-checkout revalidation, and clean handoff boundaries to downstream order and payment lifecycles, aligns with Stage 4 Enatega audit classifications, and provides testable acceptance criteria for implementation in Stage 5.
