# Duggu — Enatega Dependency & License Audit

## Status

**Document Status:** Complete & Approved (Canonical Stage 4 Security & Licensing Audit)  
**Date:** 2026-08-29  
**Upstream Repository:** `https://github.com/enatega/food-delivery-multivendor`  
**Pinned Commit SHA:** `a03c9a9cca21d97c269ca742390b0bea7070a1ca` (`main` branch)  
**License:** MIT License (Copyright (c) 2023 Ninjas Code)  
**Governing Authority:** `docs/audits/enatega/ENATEGA-AUDIT.md`, `AGENTS.md`, and `docs/MASTER-PLAN.md`.

---

## 1. Upstream Identity & Licensing Verification

### 1.1 Source Repository & Snapshot
- **Repository URL:** `https://github.com/enatega/food-delivery-multivendor`
- **Pinned Commit:** `a03c9a9cca21d97c269ca742390b0bea7070a1ca`
- **Branch Tracked:** `main`
- **Latest Upstream Tags:** `v2.0.11`, `v2.0.9`, `v2.0.8`, `sv-v1.0.0`
- **Audit Verification:** The monorepo corresponds cleanly to upstream HEAD on `main`.

### 1.2 License Analysis
The upstream codebase is licensed under the standard **MIT License**:

```text
MIT License

Copyright (c) 2023 Ninjas Code

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 1.3 Legal & Commercial Verdict
- **Commercial Use:** Permitted without restriction or royalty obligations.
- **Modification & Adaptation:** Permitted.
- **Sublicensing & Distribution:** Permitted.
- **Copyleft / Viral Risk:** **Zero**. MIT does not force Duggu's owned backend or proprietary assets to be open-sourced.
- **Attribution Requirement:** Duggu must retain the original copyright notice in vendored `/enatega` code headers.

---

## 2. Package Dependency Matrix Across Applications

### 2.1 Core Framework Versions
| Package / Sub-Project | Framework | Version | React Version | UI System | State Management |
|---|---|---|---|---|---|
| `enatega-multivendor-app` | Expo SDK 53 | `0.79.5` (RN) | `19.0.0` | React Native Paper / Tailwind | Zustand `^5.0.14` / Apollo |
| `enatega-multivendor-store` | Expo SDK 54 / Expo Router v6 | `0.81.5` (RN) | `19.1.0` | NativeWind `^4.1.23` / Tailwind | Apollo `^3.14.0` / Context |
| `enatega-multivendor-rider` | Expo SDK 53 / Expo Router v5 | `0.79.5` (RN) | `19.0.0` | NativeWind `^4.1.23` / Tailwind | Apollo `^3.13.9` / Context |
| `enatega-multivendor-admin` | Next.js 14.2.35 | `14.2.35` | `18.x` | PrimeReact `10.8.3` / Tailwind | Apollo `^3.11.8` / Context |
| `enatega-multivendor-web` | Next.js 16.2.10 | `16.2.10` | `19.2.0` | PrimeReact `10.9.8` / Tailwind | Apollo `^3.11.8` / Context |

---

## 3. Security, Deprecation, & Technical Debt Analysis

### 3.1 Critical Deprecations & Build Risks

1. **`subscriptions-transport-ws` (High Technical Debt):**
   - **Found in:** `enatega-multivendor-app`, `enatega-multivendor-store`, `enatega-multivendor-rider`, `enatega-multivendor-admin`, `enatega-multivendor-web`.
   - **Risk:** This package is officially deprecated by the Apollo GraphQL team and has known memory leaks and unhandled reconnection errors on modern mobile operating systems.
   - **Remediation Plan:** Replace with `graphql-ws` or migrate real-time order/dispatch event streaming to native WebSockets / SSE in Stage 5.

2. **Hardcoded Upstream API Endpoints (Information Leak & Unsafe Routing):**
   - **Found in:** `environment.config.js` and `environment.js` across apps.
   - **Hardcoded Targets:**
     - `https://backup-server.enatega.com/graphql`
     - `https://aws-server-v2.enatega.com/graphql`
     - `https://enatega-multivendor-api-production-9b09.up.railway.app/graphql`
   - **Risk:** Build profiles could inadvertently leak telemetry or connect to inactive Enatega test backends if environment variables are unset.
   - **Remediation Plan:** Sever all hardcoded URLs. Mandate that all API client configurations read strictly from environment variables (`EXPO_PUBLIC_API_URL` / `NEXT_PUBLIC_API_URL`).

3. **External GitHub Reference in Dependencies (Supply Chain Risk):**
   - **Found in:** `enatega-multivendor-app/package.json` (`"activity-controller": "git+https://github.com/enatega/activity-controller.git#72b42897aa97ce4e000ecec95d610efa46f54979"`).
   - **Risk:** If upstream removes or renames the repository, automated CI/CD builds will fail immediately.
   - **Remediation Plan:** Vendor the `activity-controller` code locally or replace with standard iOS Live Activities / Android Ongoing Notifications in Duggu codebase.

4. **`deprecated-react-native-prop-types`:**
   - **Found in:** `enatega-multivendor-app`.
   - **Risk:** Temporary polyfill for deprecated React Native prop types; increases maintenance overhead.
   - **Remediation Plan:** Clean up component prop type imports during frontend adaptation.

---

## 4. Third-Party Services & Vendor Lock-In Audit

| Service Category | Enatega Bundled Provider | Duggu Requirement | Lock-In Severity | Remediation Strategy |
|---|---|---|---|---|
| **Payment Processing** | Stripe SDK (`@stripe/stripe-react-native`) + PayPal | Domestic Indian Payment Gateway (Razorpay / Cashfree / PhonePe) (`D-015`, `PAY-001`) | **High** | Replace Stripe/PayPal with Razorpay React Native SDK + Webhooks in Stage 5. |
| **Maps & Routing** | Google Maps API (`react-native-maps`, `@react-google-maps/api`) | Google Maps / MapmyIndia / OpenStreetMap (`01-BUYER-SPEC.md`) | **Medium** | Retain standard Google Maps interface; abstract geocoding via backend adapter. |
| **Push Notifications** | Expo Notifications + Firebase Cloud Messaging (`@react-native-firebase/messaging`) | Firebase Cloud Messaging (FCM) + APNs (`D-042`) | **Low** | Standard, production-grade push delivery. Reuse FCM setup with Duggu Firebase project credentials. |
| **Telemetry & Crash Reporting** | Sentry (`@sentry/react-native`), Amplitude, Microsoft Clarity | Duggu-owned Sentry / OpenTelemetry logging | **Low** | Point DSN keys to Duggu Sentry organization or disable in local development. |
| **Thermal Receipt Printing** | `react-native-thermal-printer` (ESC/POS) | Bluetooth / USB thermal receipt printing for kitchen order tickets | **None** | Highly portable standard ESC/POS protocol. Directly reusable. |

---

## 5. Security & Licensing Action Plan for Implementation

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                   DEPENDENCY REMEDIATION ROADMAP (STAGE 5/6)                │
├───────────────────────────────────┬─────────────────────────────────────────┤
│  1. Sever Legacy Endpoints        │  Remove all backup-server.enatega.com   │
│                                   │  references and mandate env vars.       │
├───────────────────────────────────┼─────────────────────────────────────────┤
│  2. Migrate WebSocket Transport   │  Discard subscriptions-transport-ws;   │
│                                   │  implement graphql-ws or native SSE/WS. │
├───────────────────────────────────┼─────────────────────────────────────────┤
│  3. Integrate Indian Payments     │  Replace Stripe with Razorpay SDK for   │
│                                   │  UPI, Card, and Netbanking support.     │
├───────────────────────────────────┼─────────────────────────────────────────┤
│  4. Vendor Supply Chain Assets    │  Vendor activity-controller locally.    │
└───────────────────────────────────┴─────────────────────────────────────────┘
```

This audit concludes that Enatega's dependencies are modern, viable, and legally unencumbered under the MIT license, with clear, low-risk remediation paths for deprecated libraries and proprietary endpoints.
