# Duggu — Serviceability & Location Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog establishes the authoritative, testable MVP requirements for Buyer location acquisition, delivery address management, geographic serviceability determination, store reachability, and in-flight location change governance for the initial Hisar, Haryana launch. It defines product-level requirements without selecting third-party maps/geocoding vendors, which belong to Stage 5 Technical Architecture.

---

## 1. Purpose and Authority

This catalog translates the location and serviceability model from [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), [`docs/01-PRODUCT-VISION.md`](../01-PRODUCT-VISION.md) §6, [`docs/02-SCOPE.md`](../02-SCOPE.md) §§3.1 & 4, and the Stage 4 Enatega audit findings in [`docs/audits/enatega/ENATEGA-AUDIT.md`](../audits/enatega/ENATEGA-AUDIT.md) and [`docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`](../audits/enatega/ENATEGA-REUSE-MATRIX.md) into stable, traceable MVP requirements.

It is governed by:
- **D-010:** Initial commercial launch is Hisar, Haryana, India.
- **D-023:** Rider compensation uses auditable store-to-customer route distance.
- **D-030:** Delivery fee and minimum order thresholds are admin-configurable (launch customer delivery fee is ₹0).
- **D-031:** Hisar serviceability is broad practical city coverage through Duggu's rider fleet.
- **D-046:** White-label configuration boundary (city, geofence, and service zones are configurable parameters, not hardcoded).
- **ORD-001:** Checkout precondition requiring a valid, serviceable delivery context.

If any downstream specification conflicts with an accepted decision in [`docs/DECISION-LOG.md`](../DECISION-LOG.md), the decision log controls.

---

## 2. Scope Boundary

### In scope

- **Buyer location acquisition:** Device GPS coordinate acquisition, manual address search with autocomplete, and interactive map pin-dropping.
- **Permission & failure handling:** Graceful fallback when device location permissions are denied, GPS is disabled, or location services time out.
- **Hisar serviceability boundary:** Dynamic evaluation of coordinates against the configurable Hisar city delivery boundary (`Serviceable` vs `Non-Serviceable`).
- **Store-level delivery reachability:** Evaluating whether an individual store can serve the Buyer's active delivery coordinates within the broader city boundary.
- **Delivery address management:** Full address CRUD (House/Flat/Floor, Street/Colony/Area, Landmark, Pinned Coordinates, Delivery Contact Name/Number, and Labels: `Home`, `Work`, `Other`).
- **In-flight location change governance:** Re-evaluating store serviceability and cart validity when a Buyer switches delivery addresses while building a cart or prior to checkout.
- **Pre-checkout serviceability revalidation:** Mandatory validation gate ensuring the order cannot proceed to payment if the delivery address is unserviceable.
- **Enatega frontend adaptation:** Classification of Enatega location screens (`screens/Addresses`, `screens/SelectLocation`) as `REUSE` (leveraging existing Google Places autocomplete and map pin picker wired to Duggu serviceability check API).

### Out of scope

- **Maps/Geocoding provider selection:** Specific mapping infrastructure (Google Maps Platform, Mapbox, OpenStreetMap, Ola Maps, Radar) belongs to Stage 5.
- **Exact geofence polygon vertices:** Precise lat/long boundary coordinates for Hisar are a deployment-time operational configuration parameter, not hardcoded in requirements.
- **Advanced route dispatch algorithms:** Real-time multi-point route optimization, traffic heuristics, and rider batching are explicit MVP exclusions (`docs/03-NON-GOALS.md` §4).
- **Multi-city SaaS routing:** Multi-tenant multi-region service zone routing engines are excluded from MVP (D-029, D-046).

---

## 3. Logical Location & Serviceability Model

```text
Buyer Enters Application / Sets Delivery Location
  │
  ├── Location Acquisition Method:
  │     ├── Option A: Device GPS (Current Location) ──► Lat / Long Coordinates
  │     ├── Option B: Address Search (Autocomplete) ──► Selected Place ──► Lat / Long
  │     ├── Option C: Interactive Pin Drop on Map   ──► Pinned Coordinates ──► Reverse Geocode
  │     └── Option D: Select Saved Address          ──► Stored Coordinates & Details
  │
  ▼
Evaluate Against Duggu Marketplace Service Boundary (Hisar Geofence)
  │
  ├── OUTSIDE Service Area (Non-Serviceable)
  │     ├── Display "Location Out of Service Area" Banner
  │     ├── Show Discovery Feed with Non-Serviceable Warning
  │     └── Disable "Add to Cart" and Checkout for this location
  │
  └── INSIDE Service Area (Serviceable)
        │
        ▼
      Evaluate Store-Level Reachability for Buyer Coordinates
        ├── Store Delivers to Location ──► Store Active & Browsable (Add to Cart Enabled)
        └── Store Does Not Deliver     ──► Store Dimmed / Badged "Out of Delivery Range"
              │
              ▼
            Buyer Adds Items to Cart (Bound to Store A)
              │
              ├── Buyer Changes Delivery Address:
              │     ├── New Address Serviceable by Store A ──► Retain Cart & Update Address
              │     ├── New Address Inside Hisar but Store A does NOT deliver ──► Alert Buyer & Block Checkout
              │     └── New Address Outside Hisar (Non-Serviceable) ──────────► Alert Buyer & Block Checkout
              │
              ▼
            Pre-Checkout Serviceability Revalidation (ORD-001 Gate)
              ├── All Serviceability Checks Pass ──► Proceed to Payment / Order Creation
              └── Any Serviceability Check Fails ──► Block Checkout & Prompt Address Change
```

### Address Data Structure

To ensure accurate rider navigation and order dispatch, delivery addresses are structured as follows:

1. **Geographic Coordinates:** Latitude and Longitude (mandatory, captured via GPS or map pin).
2. **Address Line 1:** House / Flat / Block / Floor / Building Name (mandatory string).
3. **Address Line 2:** Street / Colony / Sector / Area / Road (mandatory string).
4. **Landmark:** Nearby reference landmark (optional string).
5. **Address Label:** `Home`, `Work`, or `Other` (mandatory enum).
6. **Recipient Details:** Contact Name and optional alternate phone number (defaults to authenticated Buyer identity).
7. **Serviceability Cache / Status:** Computed evaluation status (`Serviceable` / `Non-Serviceable`).

---

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| **SVC-001** | The system shall evaluate the Buyer's selected delivery location against the configured Hisar city service boundary and assign a status of `Serviceable` or `Non-Serviceable`. | D-010, D-031; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §3.1 | Coordinates within the active Hisar geofence return `Serviceable`; coordinates outside the geofence return `Non-Serviceable`; boundary coordinates are evaluated accurately. |
| **SVC-002** | The system shall support location acquisition through device GPS current-location permission, text-based address search with autocomplete, interactive map pin-dropping, and saved address selection. | D-031; `01-BUYER-SPEC.md` §2; `ENATEGA-REUSE-MATRIX.md` §2.1 | A Buyer can grant GPS permissions to auto-detect location, search for landmarks/sectors via autocomplete, manually drag a map pin to set exact coordinates, or pick a saved address. |
| **SVC-003** | If GPS permission is denied or location hardware is disabled, the system shall seamlessly fall back to manual address search and saved address selection without blocking application access or store browsing. | `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | Denying location permissions displays a non-intrusive prompt allowing the Buyer to type their address or choose a saved address; the app does not crash or display a blocking blank screen. |
| **SVC-004** | If the Buyer's active location is `Non-Serviceable`, the system shall display an out-of-service banner, allow catalog browsing, but prevent cart creation and block checkout until a serviceable address is selected. | D-031; `01-BUYER-SPEC.md` §2; ORD-001 | When set to a location outside Hisar, the home feed shows "We don't deliver to your area yet"; tapping "Add to Cart" or "Proceed to Checkout" displays an address-selection prompt. |
| **SVC-005** | The system shall evaluate store-level delivery eligibility, filtering or badging stores that do not deliver to the Buyer's specific coordinates even if the location is within the broad city service boundary. | D-031; `01-PRODUCT-VISION.md` §6; `01-BUYER-SPEC.md` §2 | A store whose operational delivery radius does not reach the Buyer's coordinates is badged "Out of Delivery Range" with disabled cart actions or filtered from available store lists. |
| **SVC-006** | The system shall allow authenticated Buyers to create, view, edit, label (`Home`, `Work`, `Other`), and delete multiple saved delivery addresses. | `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | An authenticated Buyer can save multiple addresses with custom details; editing an address updates its pinned coordinates and text; deleting an address removes it from saved lists. |
| **SVC-007** | A valid delivery address must include latitude/longitude coordinates, House/Flat/Floor details, and Street/Colony/Area details prior to being selected for checkout. | `01-BUYER-SPEC.md` §2; ORD-001 | Checkout validation blocks submission if coordinates or mandatory text lines (Flat/Street) are missing, prompting the Buyer to complete required fields. |
| **SVC-008** | If the Buyer changes the active delivery address while items are in the cart: (a) if the store serves the new address, the cart is retained; (b) if the store does not serve the new address, the system alerts the Buyer and blocks checkout until the address is reverted or the cart is cleared. | D-012, D-031; `01-BUYER-SPEC.md` §2; ORD-001 | Switching to another serviceable address within the store's delivery range retains cart items; switching to an unserved address shows "Store cannot deliver to this address" and blocks checkout. |
| **SVC-009** | The system shall perform a mandatory pre-checkout serviceability revalidation immediately prior to payment initiation and order creation. If serviceability has lapsed, checkout is blocked. | D-031; ORD-001; PAY-001, PAY-002 | If an address becomes unserviceable between cart addition and final checkout confirmation (e.g. zone deactivation), the checkout button is disabled with an explanatory alert. |
| **SVC-010** | For rider compensation auditing and operational distance tracking, the system shall compute the store-to-customer route distance based on the store's verified coordinates and the customer's delivery pin coordinates. | D-023; DEL-007; SET-003 | Completed deliveries record the auditable store-to-customer route distance in kilometers, providing the input for rider earnings calculation (₹10 base + ₹2/km). |
| **SVC-011** | The system shall provide Super Admin and Operations Admin the capability to view, update, activate, and deactivate city service boundaries and operational delivery zones via configuration without requiring code deployments. | D-031, D-046; `01-ADMIN-SPEC.md` §3 | Admin web platform allows updating geofence parameters; changes propagate immediately to serviceability evaluation endpoints across client apps. |
| **SVC-012** | The system shall adapt Enatega's location UI components (`screens/Addresses`, `screens/SelectLocation`) classified as `REUSE` in the Stage 4 audit, connecting them to Duggu's serviceability verification API. | D-004, D-009; `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md` §2.1 | The mobile client reuses Enatega's Google Places autocomplete search bar and interactive map pin picker, replacing Enatega's legacy backend check with Duggu's `/api/v1/serviceability/check` endpoint. |
| **SVC-013** | The system shall record an audit log of significant serviceability configuration updates, including geofence modifications and zone status toggles, with Admin actor attribution and timestamp. | D-045; `01-ADMIN-SPEC.md` §3; ORD-016 | Modifying a service area geofence records the previous boundary, new boundary, initiating Admin ID, and effective timestamp in the operational audit log. |

---

## 5. Business Rules and Negative Constraints

1. **Broad City Boundary Governance:** MVP launch is strictly restricted to the practical Hisar, Haryana service area. Locations outside Hisar cannot place orders (D-010, D-031).
2. **Serviceability Precondition for Orders:** An order cannot be placed, charged, or accepted without a verified `Serviceable` delivery address status (ORD-001, PAY-001).
3. **No Blind Address Placement:** Orders cannot be placed using raw unverified text strings alone; every delivery address must possess validated latitude/longitude coordinates (SVC-007).
4. **Single Delivery Address per Order:** An order is delivered to exactly one physical drop-off address. Multi-drop or split-location deliveries are excluded from MVP (`docs/03-NON-GOALS.md` §4).
5. **No Direct Rider Calling for Address Guidance:** Riders cannot view or call the Buyer's direct personal phone number to ask for directions; addresses must contain complete text details and landmarks, with in-app chat/support used for exceptions (D-056, DEL-009).
6. **No Client-Side Serviceability Overrides:** Serviceability checks must be validated authoritatively by the Duggu backend; client-side caching must not bypass server-side validation during checkout (SVC-009).

---

## 6. Edge Cases and Failure Handling

1. **Location Permission Denied on First App Launch:** The app immediately displays a friendly location picker screen: "Set delivery location to see nearby stores" with a search bar for entering colony, sector, or street name.
2. **GPS Inaccuracy / Pin Drifting:** When GPS accuracy is poor (e.g. >100m radius), the app prompts the Buyer: "Confirm your pin location on the map" and allows dragging the pin to the exact rooftop or gate.
3. **Address on the Exact Geofence Border:** Boundary evaluation uses point-in-polygon mathematical verification. If coordinates lie outside by even a small margin, the location is safely marked `Non-Serviceable` to prevent stranded deliveries.
4. **Store Changes Delivery Radius while Buyer is Browsing:** If a store contracts its delivery radius while a Buyer is building a cart, the pre-checkout validation catches the change and alerts the Buyer: "This store no longer delivers to your address."
5. **Network Timeout during Reverse Geocoding:** If geocoding fails, the Buyer's pinned coordinates are preserved, and the UI allows manual entry of Address Line 1 & Line 2 without blocking address creation.
6. **Buyer Switches Address at Final Checkout Step:** If the Buyer taps "Change Address" on the checkout screen and picks an unserviceable address, checkout is disabled immediately with a banner explaining the service conflict.

---

## 7. Traceability and Cross-Catalog Dependencies

| Requirement Group | Depends on / Hands off to | Non-Duplication Boundary |
|---|---|---|
| **SVC-001 – SVC-005** | Hands off serviceable store list to `CAT` (CAT-001) | Does not manage store catalog hierarchies or item availability. |
| **SVC-006 – SVC-008** | Hands off validated delivery context to `CART` (CART-008) | Does not calculate item pricing, taxes, or cart subtotal. |
| **SVC-009** | Enforces checkout precondition for `ORD` (ORD-001) and `PAY` (PAY-001) | Does not create operational order records or initiate payment intents. |
| **SVC-010** | Provides verified route distance to `DEL` (DEL-007) and `SET` (SET-003) | Does not calculate rider settlement balances or execute manual payouts. |
| **SVC-011, SVC-013** | Admin configuration governance from `01-ADMIN-SPEC.md` | Does not manage Admin RBAC roles or staff permissions (D-043). |
| **SVC-012** | Adapts Stage 4 Enatega audit findings (`ENATEGA-REUSE-MATRIX.md`) | Does not modify `/enatega` source files directly prior to Stage 5. |

---

## 8. QA Coverage Baseline

| Test Domain | Required Test Scenarios |
|---|---|
| **Boundary & Geofence** | 1. Coordinates inside Hisar geofence return `Serviceable`.<br>2. Coordinates outside Hisar geofence return `Non-Serviceable`.<br>3. Coordinates on the boundary line evaluate deterministically without errors. |
| **Location Acquisition** | 1. Granting GPS permission populates coordinates and reverse-geocodes area.<br>2. Denying GPS permission triggers manual search fallback cleanly.<br>3. Dragging pin on map updates coordinates and reverse-geocoded address. |
| **Address Management** | 1. Create saved address with mandatory fields (Flat, Street, Pin coords, Label).<br>2. Reject address creation if Flat or Street is empty.<br>3. Edit existing saved address updates coordinates and text.<br>4. Delete saved address removes it from saved list. |
| **In-Flight Address Change** | 1. Change address to another location served by Store A -> Cart retained.<br>2. Change address to Hisar location NOT served by Store A -> Alert displayed, checkout blocked.<br>3. Change address to Non-Serviceable location -> Out-of-service alert displayed, checkout blocked. |
| **Pre-Checkout Gate** | 1. Attempt checkout with Serviceable address -> Pre-checkout check passes, proceeds to payment.<br>2. Attempt checkout with Non-Serviceable address -> Checkout blocked with error message. |
| **Distance Calculation** | 1. Store coordinates (Lat1, Long1) to Customer coordinates (Lat2, Long2) generates valid route distance in km.<br>2. Route distance is preserved on order record for rider payout calculation. |

---

## 9. Unresolved Non-Blocking Parameters

The following parameters are deliberately deferred to Stage 5 Technical Architecture and do not block approval of this product requirement catalog:
1. **Mapping & Geocoding Provider:** Final selection of map SDK / Places API (Google Maps, Mapbox, OpenStreetMap, Ola Maps).
2. **Exact Geofence Coordinate Array:** Operational polygon coordinates defining the initial Hisar boundary (to be loaded into configuration during environment setup).
3. **Route Distance API Method:** Haversine great-circle vs Road Network Routing API (Road network distance preferred for rider compensation per D-023).

---

## 10. Requirement Acceptance Gate

This requirement catalog is **Complete, Authoritative, and Approved** for MVP planning. It establishes unambiguous rules for location acquisition, geofence serviceability, store reachability, and cart revalidation, aligns with Stage 4 Enatega audit classifications, and provides testable acceptance criteria for implementation in Stage 5.
