# Duggu — Catalog, Store Discovery & Product/Menu Browsing Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog establishes the authoritative, testable MVP requirements for store discovery, store operational presentation, catalog ownership boundaries, restaurant menus, grocery product availability, vendor price controls, and catalog search. It defines product-level requirements without selecting search engines, database schemas, or CDN storage providers, which belong to Stage 5 Technical Architecture.

---

## 1. Purpose and Authority

This catalog translates the marketplace discovery and catalog model from [`docs/01-PRODUCT-VISION.md`](../01-PRODUCT-VISION.md) §4, [`docs/02-SCOPE.md`](../02-SCOPE.md) §§4–5, [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), [`docs/product/vendor/01-VENDOR-SPEC.md`](../product/vendor/01-VENDOR-SPEC.md), [`docs/product/admin/01-ADMIN-SPEC.md`](../product/admin/01-ADMIN-SPEC.md), and the Stage 4 Enatega audit findings in [`docs/audits/enatega/ENATEGA-AUDIT.md`](../audits/enatega/ENATEGA-AUDIT.md) and [`docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`](../audits/enatega/ENATEGA-REUSE-MATRIX.md) into stable, traceable MVP requirements.

It is governed by:
- **D-003:** One shared commerce platform for restaurant and grocery ordering.
- **D-011:** Curated merchant mix of independent restaurants and basic grocery vendors in Hisar.
- **D-017:** Grocery inventory is availability-only (no exact stock counts or warehouse management in MVP).
- **D-018 & D-058:** Post-order item unavailability cancels the item with automatic refund (no customer substitution selection); zero fulfillable items cancels the whole order.
- **D-035:** Store operational availability uses manual open/close controls by the Vendor.
- **D-036:** Catalog ownership: Admin creates initial catalogs, items, and product images; Vendor maintains availability and approved price changes.
- **D-037:** Vendor price changes are limited to ±10% of the approved price and must be auditable; larger changes require Admin intervention.
- **D-038:** Basic restaurant modifiers/add-ons and buyer notes; grocery uses pack size/SKU representation without complex modifier trees.

If any downstream specification conflicts with an accepted decision in [`docs/DECISION-LOG.md`](../DECISION-LOG.md), the decision log controls.

---

## 2. Scope Boundary

### In scope

- **Store discovery feed:** Multi-category browsing (Restaurant, Grocery, Bakery, General Store) filtered by the Buyer's active delivery serviceability.
- **Store operational states:** Real-time visual indication of `Open`, `Closed`, and `Temporarily Unavailable` states with appropriate interaction guards.
- **Catalog administration & ownership:** Admin creation and governance of store categories, master item records, and approved product images.
- **Vendor operational controls:** In-app toggling of item availability (`In Stock` / `Out of Stock`) and adjustment of item prices within the approved ±10% band.
- **Restaurant menu representation:** Category grouping, item details (name, description, image, price, Veg/Non-Veg/Egg dietary badges), and simple single-select variations or optional single-level add-ons.
- **Grocery catalog representation:** Name, pack size / unit (e.g. 500g, 1kg, 1L), MRP, selling price, approved image, and availability-only status.
- **Item unavailability presentation:** Real-time "Out of Stock" / "Unavailable" visual badges with disabled "Add to Cart" actions.
- **Discovery & in-store search:** Text-based search across store names, cuisines, categories, and item titles within serviceable areas.
- **Audit tracking:** Permanent logging of all catalog modifications, vendor availability toggles, and price adjustments with actor and timestamp.
- **Enatega frontend adaptation:** Classification of `screens/Main` (`REUSE`), `screens/Search` (`REUSE`), `screens/Restaurant`/`Menu` (`MODIFY`), `screens/ItemDetail` (`MODIFY`), and `screens/RateAndReview` (`DISCARD`).

### Out of scope

- **Exact grocery inventory tracking:** Real-time stock quantity decrements, low-stock alerts, and warehouse bin locations are explicit non-goals (`docs/03-NON-GOALS.md` §3).
- **Substitution workflows:** Customer-directed substitution selection or picker-suggested replacements are excluded from MVP (D-018, `docs/03-NON-GOALS.md` §3).
- **Dark-store & warehouse management:** Multi-warehouse inventory allocation, picker/packer apps, and supplier replenishment belong to Future / Scale (D-006).
- **Complex modifier trees:** Multi-level nested customization trees, minimum/maximum option matrices, and nested add-on groups are excluded (`docs/03-NON-GOALS.md` §3).
- **Vendor self-service onboarding & item creation:** Direct creation of new products or uploading uncontrolled images by Vendors is prohibited in MVP (D-025, D-036).
- **Promotions, coupons, ratings, & reviews:** Promo engines, discount vouchers, star ratings, and review comments are explicit MVP non-goals (`docs/03-NON-GOALS.md` §6).

---

## 3. Logical Catalog & Discovery Model

```text
Buyer Home Feed / Discovery (Filtered by SVC Serviceability)
  │
  ├── Store Types: [ Restaurant | Grocery | Bakery | General Store ]
  │
  ├── Store Operational Status:
  │     ├── OPEN ──────────────► Show Store Card, Estimated Prep Time, "Open" Badge
  │     │                          └── Menu/Catalog is fully browsable; "Add to Cart" ENABLED
  │     │
  │     └── CLOSED / PAUSED ───► Dim Store Card, Show "Closed" / "Opens at..." Badge
  │                                └── Menu/Catalog is browsable; "Add to Cart" DISABLED
  │
  ▼
Store Menu / Catalog Browsing
  │
  ├── RESTAURANT STORE TYPE:
  │     ├── Menu Categories (e.g., Starters, Breads, Main Course, Beverages)
  │     ├── Dietary Indicator: [ Veg (Green) | Non-Veg (Red) | Egg (Yellow) ]
  │     ├── Item Representation: Title, Description, Image, Base Price
  │     └── Customization (Basic per D-038):
  │           ├── Single-Select Variant (e.g., Size: Regular | Large)
  │           └── Optional Add-on Checkboxes (e.g., Extra Dip, Extra Cheese)
  │
  └── GROCERY / GENERAL STORE TYPE:
        ├── Grocery Categories (e.g., Dairy, Staples, Snacks, Personal Care)
        ├── Item Representation: Title, Pack Size/Unit (e.g., 500g, 1L), MRP, Selling Price, Image
        └── Availability-Only Model (D-017):
              ├── AVAILABLE   ──► "In Stock" ──► "Add" Button Enabled
              └── UNAVAILABLE ──► "Out of Stock" ──► "Add" Button Disabled (Greyed Out)
```

### Catalog Governance Boundary

```text
Admin Platform (D-036)               Vendor Store App (D-036, D-037)
  ├── Creates Store Profile            ├── Toggles Item Status (Available / Unavailable)
  ├── Creates Categories               └── Edits Item Price within ±10% limit of Approved Price
  ├── Creates Master Product Records         │
  ├── Uploads Approved Images                ├── If change <= ±10% ──► Approved & Audited Instantly
  └── Approves Over-limit Price (> ±10%)     └── If change > ±10%  ──► Blocked; Requires Admin Action
```

---

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| **CAT-001** | The system shall display serviceable stores categorized by supported MVP store types: Restaurant, Grocery, Bakery, and General Store. | D-003, D-011; `01-PRODUCT-VISION.md` §4; `02-SCOPE.md` §4 | Home feed displays store cards grouped or filterable by store category; only stores serving the Buyer's active address are shown as available. |
| **CAT-002** | The system shall display the real-time operational status of each store as `Open`, `Closed`, or `Temporarily Unavailable`, reflecting the Vendor's manual toggle. | D-035; `01-VENDOR-SPEC.md` §2; `02-SCOPE.md` §5 | When a Vendor toggles store status to Closed in the Vendor app, the store card in the Buyer app updates immediately with a "Closed" badge and disables "Add to Cart". |
| **CAT-003** | Duggu Admin shall exclusively own the creation and administration of initial store catalogs, master product/menu records, and approved product images. | D-036; `01-ADMIN-SPEC.md` §3; `02-SCOPE.md` §5 | Admin web platform provides catalog management tools to create categories, items, and upload images; Vendor app does not expose buttons to create new SKU records or upload uncontrolled images. |
| **CAT-004** | An onboarded Vendor shall be permitted to maintain approved operational fields only: toggling item availability (`Available` / `Unavailable`) and adjusting prices within the approved ±10% band. | D-036, D-037; `01-VENDOR-SPEC.md` §2; `02-SCOPE.md` §5 | Vendor app menu management allows switching an item between In Stock and Out of Stock and editing prices within ±10%; all other fields (title, description, image, category) are read-only. |
| **CAT-005** | The system shall enforce a strict ±10% boundary on direct Vendor price changes relative to the current Admin-approved base price, recording all price adjustments in an auditable price log. | D-037; `01-VENDOR-SPEC.md` §2; `01-ADMIN-SPEC.md` §3 | Attempting to enter a price beyond ±10% of the approved base price displays an error: "Price change exceeds permitted 10% limit. Contact Admin."; valid changes apply immediately and log previous price, new price, vendor ID, and timestamp. |
| **CAT-006** | Restaurant menus shall be organized by categories and display Item Name, Description, Admin-approved Image, Selling Price, and Dietary Indicator (Veg, Non-Veg, Egg). | D-003; `01-PRODUCT-VISION.md` §4; `01-BUYER-SPEC.md` §2 | Menu screen renders category sections with food item cards; dietary badges are visibly distinct (green for veg, red for non-veg, yellow for egg); items display prices formatted in INR (₹). |
| **CAT-007** | The system shall support basic restaurant modifiers: simple single-select variants (e.g. Regular / Large) and optional single-level add-ons (e.g. Extra Cheese) with incremental pricing. Complex modifier trees are excluded. | D-038; `01-BUYER-SPEC.md` §2; `03-NON-GOALS.md` §3 | Tapping an item with options opens an item detail sheet displaying radio buttons for variants and checkboxes for basic add-ons; selecting an add-on adds its incremental price to the item total. |
| **CAT-008** | Grocery catalogs shall represent products with Name, Category, Pack Size / Unit (e.g. 500g, 1kg, 1L, Pack of 2), MRP, Selling Price, Image, and Availability-only status (`In Stock` / `Out of Stock`). | D-017; `01-PRODUCT-VISION.md` §4; `02-SCOPE.md` §8.1 | Grocery item card displays title, pack size/weight badge, MRP with strikethrough if discounted, selling price, and "Add" button; no exact inventory numbers (e.g. "3 left") are displayed. |
| **CAT-009** | Items marked `Unavailable` or `Out of Stock` by the Vendor or Admin shall be badged as unavailable in the catalog, with their "Add to Cart" action disabled. | D-017; `01-BUYER-SPEC.md` §2; `01-VENDOR-SPEC.md` §2 | An item set to Unavailable displays a dimmed visual state with an "Out of Stock" overlay badge; tapping the item card does not open customization or add it to the cart. |
| **CAT-010** | The system shall provide search capability across serviceable store names, cuisines, categories, and item titles, returning matching results with operational status indicators. | `01-PRODUCT-VISION.md` §2; `01-BUYER-SPEC.md` §2; `ENATEGA-REUSE-MATRIX.md` §2.1 | Typing a search query (e.g. "Pizza", "Milk", "Bakery") in the search bar returns matching stores and items within the serviceable area; items from closed or unserviceable stores are flagged accordingly. |
| **CAT-011** | Catalog availability updates shall not retroactively modify in-flight placed orders. Post-order unavailable items follow downstream lifecycle rules (ORD-007, PAY-012, CAN-006) without customer substitution selection. | D-017, D-018, D-058; ORD-007; PAY-012; CAN-006 | Marking an item out of stock in the catalog disables future additions; if an order containing that item was already placed, the vendor handles it via the order line-item cancellation flow, triggering an automatic partial refund without substitution. |
| **CAT-012** | Catalog browsing and store presentation shall strictly exclude ratings/reviews, promo coupon inputs, loyalty reward points, and AI-driven personalized ranking in MVP. | `01-PRODUCT-VISION.md` §10; `03-NON-GOALS.md` §§3, 6 | Store pages and item detail views do not render star rating widgets, review counts, customer review lists, coupon code entry boxes, or loyalty point balances. |
| **CAT-013** | The system shall adapt the Enatega frontend catalog screens (`screens/Main`, `screens/Search`, `screens/Restaurant`/`Menu`, `screens/ItemDetail`, `screens/RateAndReview`) in accordance with Stage 4 audit classifications. | D-004, D-009; `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md` §2.1 | `screens/Main` and `screens/Search` are reused with Duggu APIs; `screens/Restaurant` is modified to support grocery pack-size badges; `screens/ItemDetail` is modified to simplify modifiers; `screens/RateAndReview` is discarded. |
| **CAT-014** | The system shall maintain an immutable, chronological audit log of all catalog administration events, price updates, and vendor availability toggles with actor, timestamp, and before/after values. | D-045; `01-ADMIN-SPEC.md` §3; ORD-016 | Admin can view an audit history for any catalog item showing who created it, when the Vendor toggled availability, and every price modification with the exact delta. |
| **CAT-015** | Store closing operating policy: Vendors shall be instructed to stop accepting orders ~15 minutes before physical closing by setting their in-app status to Closed. Catalog display shall reflect the updated closed state immediately. | D-035; `01-VENDOR-SPEC.md` §2; `02-SCOPE.md` §5 | When a Vendor switches their store to Closed 15 minutes before closing, the app immediately disables new cart additions and order checkout, while allowing in-flight accepted orders to finish fulfillment. |

---

## 5. Business Rules and Negative Constraints

1. **Strict Catalog Ownership:** Only Duggu Admin can create stores, categories, products, or upload images. Vendors cannot create new catalog entities in MVP (D-036).
2. **±10% Price Change Ceiling:** Direct Vendor price adjustments must not exceed ±10% of the Admin-approved base price. Larger modifications are rejected by the system and require Admin intervention (D-037).
3. **Availability-Only Inventory:** Inventory is modeled strictly as a boolean status (`Available` / `Unavailable`). Exact inventory counts, safety stock, and inventory reservations are prohibited in MVP (D-017, `docs/03-NON-GOALS.md` §3).
4. **No Customer Substitution Selection:** The catalog does not provide substitution preference pickers (e.g. "Substitute with brand Y"). Post-order unavailability triggers item cancellation and refund (D-018, ORD-007).
5. **No Multi-Store Mixing in Catalog:** Browsing is structured per-store. Adding an item from another store initiates the single-store cart replacement flow governed by CART-002 (D-012).
6. **No Ratings, Reviews, or Coupons:** Ratings, reviews, promo codes, and loyalty features are excluded non-goals and must not appear on catalog surfaces (`docs/03-NON-GOALS.md` §6).

---

## 6. Edge Cases and Failure Handling

1. **Vendor Toggles Item Unavailable While Buyer Is Viewing Detail Sheet:** If a Buyer opens an item detail sheet and the Vendor marks it out of stock before the Buyer taps "Add to Cart", the add action fails with an alert: "This item has just become unavailable."
2. **Vendor Adjusts Price While Buyer Is Browsing Menu:** If the price is updated while browsing, the menu list refreshes. If the item was already added to the cart, the cart revalidation flow handles the price delta per CART-010.
3. **Store Closes While Buyer Is Browsing Menu:** The store banner updates to "Closed", and all "Add to Cart" buttons are disabled immediately.
4. **Search Query Yields Zero Results:** The search screen renders a clean empty state: "No stores or items found for '[query]'" with suggestions to search for other cuisines or check spelling.
5. **Search Performed in Unserviceable Location:** Search results filter out stores that do not deliver to the active location or badge them as "Does not deliver to your location."
6. **Network Interruption During Catalog Fetch:** If the catalog API fails to load, the app displays a "Couldn't load menu. Tap to retry" error banner with a retry button.

---

## 7. Traceability and Cross-Catalog Dependencies

| Requirement Group | Depends on / Hands off to | Non-Duplication Boundary |
|---|---|---|
| **CAT-001 – CAT-002** | Filtered by `SVC` (SVC-001, SVC-005) | Does not compute delivery geofences or evaluate GPS coordinates. |
| **CAT-006 – CAT-009** | Hands off selected item instances to `CART` (CART-001, CART-003) | Does not calculate order subtotal, delivery fee, or checkout total. |
| **CAT-011** | References downstream lifecycle rules in `ORD` (ORD-007), `PAY` (PAY-012), and `CAN` (CAN-006) | Does not execute refund transactions or update order fulfillment states. |
| **CAT-003 – CAT-005** | Admin and Vendor governance from `01-ADMIN-SPEC.md` and `01-VENDOR-SPEC.md` | Does not manage staff RBAC roles or execute vendor settlements. |
| **CAT-013** | Adapts Stage 4 Enatega audit findings (`ENATEGA-REUSE-MATRIX.md`) | Does not modify `/enatega` source files directly prior to Stage 5. |
| **CAT-014** | Integrates with centralized audit timeline (`ORD-016`, D-045) | Does not record order lifecycle fulfillment milestones. |

---

## 8. QA Coverage Baseline

| Test Domain | Required Test Scenarios |
|---|---|
| **Store Discovery** | 1. Serviceable address displays active nearby stores.<br>2. Non-serviceable address dims/filters stores.<br>3. Open store displays "Open" status; closed store displays "Closed" badge.<br>4. Category filter chips (Restaurant, Grocery, Bakery) filter store list correctly. |
| **Catalog Ownership & Governance** | 1. Admin can create categories, master items, and upload images.<br>2. Vendor app does not expose "Create Item" or image upload actions.<br>3. Vendor toggling availability updates catalog status in real time.<br>4. Vendor adjusting price within ±10% succeeds and logs audit record.<br>5. Vendor adjusting price > ±10% is rejected with error. |
| **Menu & Modifiers** | 1. Restaurant menu displays items with Veg/Non-Veg badges and description.<br>2. Item with variants displays single-select radio options (e.g. Regular/Large).<br>3. Item with add-ons displays checkboxes with incremental pricing.<br>4. Selecting add-ons correctly adds modifier cost to base price. |
| **Grocery Catalog** | 1. Grocery items display pack size (e.g. 1kg), MRP, and selling price.<br>2. Available grocery item shows active "Add" button.<br>3. Unavailable grocery item shows dimmed "Out of Stock" badge and disabled button. |
| **Search Functionality** | 1. Searching store name returns matching store card.<br>2. Searching food item returns matching items with store attribution.<br>3. Search query with no matches displays friendly empty state.<br>4. Search results respect serviceability filtering. |

---

## 9. Unresolved Non-Blocking Parameters

The following parameters are deliberately deferred to Stage 5 Technical Architecture and do not block approval of this product requirement catalog:
1. **Search Technology / Engine:** PostgreSQL Full-Text Search vs Meilisearch / Elasticsearch.
2. **Product Image Storage & CDN:** S3 / Cloudflare R2 / Google Cloud Storage with CDN caching.
3. **Image Dimension & Size Specifications:** Standardized aspect ratio (1:1 square recommended) and file compression thresholds.

---

## 10. Requirement Acceptance Gate

This requirement catalog is **Complete, Authoritative, and Approved** for MVP planning. It enforces strict catalog ownership boundaries, availability-only grocery inventory, ±10% vendor pricing limits, and basic modifier models, aligns with Stage 4 Enatega audit classifications, and provides testable acceptance criteria for implementation in Stage 5.
