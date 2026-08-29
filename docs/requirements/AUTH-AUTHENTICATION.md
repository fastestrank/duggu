# Duggu — Authentication & Account Access Requirements

## Status

**Planning status:** Approved requirement catalog derived from accepted product decisions.

This catalog establishes the authoritative, testable MVP requirements for Buyer authentication, identity management, session continuity, account security, and privacy protection. It defines product-level requirements without selecting third-party SMS/OTP providers, identity infrastructure, or token technologies, which belong to Stage 5 Technical Architecture.

---

## 1. Purpose and Authority

This catalog translates the Buyer identity model from [`docs/product/buyer/01-BUYER-SPEC.md`](../product/buyer/01-BUYER-SPEC.md), the foundational scope in [`docs/02-SCOPE.md`](../02-SCOPE.md), the non-goals in [`docs/03-NON-GOALS.md`](../03-NON-GOALS.md), and the Stage 4 Enatega audit findings in [`docs/audits/enatega/ENATEGA-AUDIT.md`](../audits/enatega/ENATEGA-AUDIT.md) and [`docs/audits/enatega/ENATEGA-REUSE-MATRIX.md`](../audits/enatega/ENATEGA-REUSE-MATRIX.md) into stable, traceable MVP requirements.

It is governed by:
- **D-027:** Mobile identity with SMS OTP is the mandatory Buyer authentication baseline for MVP.
- **D-042:** Notification channels policy (SMS for OTP and critical fallback; Push for operations; Email for receipts).
- **D-043:** Admin account model (Super Admin, Operations, Support, Catalog, Finance) and account management authority.
- **D-045:** Permanent chronological audit logging of security and account events.
- **D-056:** Complete privacy protection prohibiting direct personal phone number exposure between Buyers and Riders.
- **D-068:** Support ticket context linking without exposing personal identity or requiring duplicate data re-entry.

If any downstream specification conflicts with an accepted decision in [`docs/DECISION-LOG.md`](../DECISION-LOG.md), the decision log controls.

---

## 2. Scope Boundary

### In scope

- **Buyer mobile authentication:** Pure phone-number-based account access with one-time password (OTP) verification over SMS.
- **OTP lifecycle:** Generation, dispatch, validity duration, resend cool-down, attempt throttling, expiration, and abuse mitigation at the product requirement level.
- **Account resolution & onboarding:** Zero-friction automated account provisioning for new mobile numbers and seamless instant login for existing registered numbers.
- **Buyer profile model:** Minimal data collection (mobile number mandatory, full name required before checkout, optional email for receipts).
- **Session management:** Persistent authentication across app restarts, explicit logout, session revocation on account deactivation.
- **Account status governance:** Active, Suspended, and Disabled states managed by Admin with immediate session invalidation.
- **Privacy & security boundaries:** Strict shielding of Buyer phone numbers from Riders and Vendors; rate limiting on authentication endpoints.
- **Enatega frontend adaptation:** Classification of Enatega auth screens as `MODIFY` (stripping social logins and email/password forms to create a streamlined 2-step Phone Number → SMS OTP UI).

### Out of scope

- **Technical provider selection:** Specific SMS gateway vendors (e.g. Twilio, MSG91, Gupshup, Firebase Phone Auth, AWS SNS) are deferred to Stage 5.
- **Session/Token implementation:** JWT vs server-side sessions, refresh token rotation mechanics, encryption algorithms, and Redis session stores belong to Stage 5.
- **Vendor/Rider/Admin authentication mechanisms:** Vendor, Rider, and Admin authentication lifecycles are governed by their respective product specs; Admin manual onboarding is governed by D-025/D-026.
- **Social logins & password auth:** Google, Apple, Facebook, and email/password auth are explicit MVP exclusions (`docs/03-NON-GOALS.md` §6).
- **Biometric authentication:** Fingerprint/FaceID integration is Optional / Growth.

---

## 3. Logical Authentication & Identity Model

```text
Buyer Enters Mobile Number (10-digit Indian Mobile / E.164)
  │
  ├── Valid 10-digit format check passed
  │     ▼
  ├── Generate Numeric OTP & Start Validity Window (5 mins) & Cool-down Timer (60s)
  │     ▼
  ├── Dispatch OTP via SMS (D-042)
  │     ▼
  ├── Buyer Submits OTP
  │     ├── Correct OTP within validity window:
  │     │     ├── Phone exists ──► Authenticate Existing Buyer ──► Create Active Session
  │     │     └── Phone new    ──► Auto-provision New Buyer  ──► Create Active Session
  │     │
  │     ├── Incorrect OTP:
  │     │     ├── Attempts < Max (5)  ──► Decrement attempts, show error, allow retry
  │     │     └── Attempts >= Max (5) ──► Lockout phone/IP temporarily (15 mins)
  │     │
  │     └── Expired OTP (t > 5 mins):
  │           └── Reject with "OTP Expired" notice ──► Require new OTP request
  │
  └── Resend Requested:
        ├── Within cool-down (t < 60s) ──► Action disabled / rejected
        └── After cool-down (t >= 60s) ──► Invalidate old OTP, generate new OTP, reset timer
```

### Identity Data Boundary

To respect user privacy and avoid collecting unnecessary personal data, the Buyer identity model is strictly segregated into three distinct tiers:

1. **Authentication Identity (Credentials):** Primary Phone Number, Verification Status, Account Status (`Active`, `Suspended`, `Disabled`), Creation Timestamp.
2. **Profile Information (Attributes):** Full Name (mandatory prior to first order placement), Email Address (optional, used exclusively for order receipts and official notices).
3. **Delivery Context (Managed by SVC):** Saved physical addresses, GPS pin coordinates, delivery instructions (managed independently in `docs/requirements/SVC-SERVICEABILITY.md`).

---

## 4. MVP Requirements

All requirements in this catalog are **P0 / MVP** unless an accepted decision changes the scope.

| ID | Requirement | Source | Acceptance criteria |
|---|---|---|---|
| **AUTH-001** | The system shall use the Buyer's mobile phone number (10-digit Indian mobile number) as the primary and unique account identifier for authentication and account access. | D-027; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | A Buyer can initiate authentication by providing a valid 10-digit mobile number; the system does not require or request email, password, or username to initiate login. |
| **AUTH-002** | Upon receiving a valid mobile number, the system shall generate a secure numeric One-Time Password (OTP) and dispatch it via SMS to the provided phone number. | D-027, D-042; `01-BUYER-SPEC.md` §2 | Submitting a valid phone number triggers OTP generation and an SMS dispatch event; the OTP is not exposed in public client responses. |
| **AUTH-003** | The system shall enforce a product-level OTP validity duration of five (5) minutes. An OTP submitted after expiration shall be rejected. | D-027; `01-BUYER-SPEC.md` §2 | An OTP entered within 5 minutes of generation is eligible for verification; an OTP entered at T+5m01s is rejected with an explicit expiration message prompting the Buyer to request a new OTP. |
| **AUTH-004** | The system shall enforce a resend cool-down period of sixty (60) seconds between consecutive OTP requests for the same mobile number. | D-027; `01-BUYER-SPEC.md` §2 | The "Resend OTP" action in the UI is disabled with a visible countdown timer for 60 seconds after request; API requests received before 60 seconds elapse are rejected with a rate-limit error. |
| **AUTH-005** | Upon successful OTP verification, the system shall automatically authenticate existing registered accounts or provision a new Buyer account without requiring separate registration screens. | D-027; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | If the phone number exists in the database, the system logs in the existing Buyer and restores profile data; if the number is new, a new Buyer record is instantly created in `Active` status and authenticated. |
| **AUTH-006** | The system shall limit failed OTP verification attempts to at most five (5) consecutive tries per OTP request. Exceeding this limit shall invalidate the active OTP and enforce a temporary fifteen (15) minute lockout for that phone number. | D-027; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | Entering an incorrect OTP decrements the remaining attempts counter; on the 5th consecutive failure, the OTP is invalidated, and subsequent verification or generation attempts for that phone number are blocked for 15 minutes with a security alert. |
| **AUTH-007** | The system shall maintain a minimal Buyer profile consisting of Full Name (mandatory before checkout) and Email Address (optional for receipts). It shall not collect gender, date of birth, or social profiles in MVP. | D-027; `01-PRODUCT-VISION.md` §3.1; `03-NON-GOALS.md` §6 | A newly registered Buyer can browse immediately without entering a name; the system prompts for Full Name before first checkout; email remains optional; no unapproved demographic fields are presented. |
| **AUTH-008** | The system shall maintain Buyer session continuity across app restarts and backgrounding until an explicit logout occurs, the session expires, or the account is suspended/disabled by Admin. | D-027; `01-BUYER-SPEC.md` §2; `02-SCOPE.md` §4 | Relaunching the app opens directly to the authenticated state without re-prompting for OTP; authenticated API requests continue to succeed without re-login. |
| **AUTH-009** | The system shall provide an explicit Logout action in the Buyer application that immediately terminates the active session, purges local credentials, and prevents subsequent authenticated actions until re-authenticated. | D-027; `01-BUYER-SPEC.md` §2 | Tapping "Logout" ends the active session on the client and server; navigating back or calling protected endpoints requires a new Phone + OTP verification flow. |
| **AUTH-010** | If an Admin suspends or disables a Buyer account, the system shall immediately terminate all active sessions for that Buyer and reject future login attempts with an explanatory notice directing them to Duggu Support. | D-043, D-068; `01-ADMIN-SPEC.md` §3; `01-BUYER-SPEC.md` §2 | An account set to `Suspended` or `Disabled` by Admin fails token validation on the next request; login attempts for that phone number return an account-suspended error with a link to Support. |
| **AUTH-011** | The system shall strictly protect Buyer phone numbers and personal identity from disclosure to Riders and Vendors across all application interfaces, notifications, and telemetry. | D-024, D-056, D-068; `01-BUYER-SPEC.md` §3; DEL-009, SUP-006 | Rider app, Vendor app, and operational notifications show only the Buyer's first name / initials and masked delivery context; raw phone numbers are never rendered or transmitted to Rider/Vendor clients. |
| **AUTH-012** | The system shall allow authenticated Buyers to update their Full Name and optional Email address, with validation preventing invalid email formats or duplicate email collisions where enforced. | D-027; `01-BUYER-SPEC.md` §2 | An authenticated Buyer can edit profile fields in the account screen; updates take effect immediately and are reflected in future order receipts and support tickets. |
| **AUTH-013** | The system shall ensure authentication requests are idempotent and resilient to network interruptions, preventing duplicate accounts or corrupted session state upon client retries. | D-045, D-060; `01-BUYER-SPEC.md` §2 | Retrying an OTP verification request after a network timeout succeeds safely without creating duplicate Buyer accounts or corrupting authentication audit logs. |
| **AUTH-014** | The system shall adapt the Enatega frontend auth screens (`screens/Login`, `screens/PhoneNumber`, `screens/Otp`) by removing social logins (Google, Apple, Facebook) and third-party password forms, presenting a clean 2-step Phone + SMS OTP flow. | D-004, D-009; `docs/audits/enatega/ENATEGA-REUSE-MATRIX.md` §2.1 | The Buyer mobile UI displays only the phone number input with India (+91) prefix and a 6-digit OTP verification screen with resend countdown; all third-party social auth SDKs and buttons are eliminated. |
| **AUTH-015** | The system shall record a permanent chronological audit log of all significant authentication events, including OTP requests, successful logins, failed attempts, lockouts, profile updates, and Admin suspensions with actor and timestamp. | D-045, D-062; `01-ADMIN-SPEC.md` §3; ORD-016 | Admin can inspect a filterable security audit trail showing authentication attempts, failure reasons, IP/device signatures where captured, and account state transitions without exposing raw OTPs. |

---

## 5. Business Rules and Negative Constraints

1. **Pure Phone-Based Identity:** Mobile phone number is the sole authentication credential for Buyers. Passwords, PINs, social OAuth logins, and magic links are prohibited for MVP (D-027, `docs/03-NON-GOALS.md` §6).
2. **Strict OTP Lifetime & Single-Use:** An OTP is single-use and invalidates immediately upon successful verification, upon entering the 5th incorrect attempt, or upon expiration after 5 minutes (AUTH-003, AUTH-006).
3. **No Duplicate Accounts per Phone Number:** One phone number maps to exactly one Buyer account record. Multiple accounts sharing a phone number are strictly prohibited.
4. **Minimal Data Collection:** Name is optional during initial onboarding but mandatory before order checkout. Gender, date of birth, government ID, and social profiles must not be collected from Buyers (AUTH-007).
5. **No Direct Calling or Number Exposure:** Buyer phone numbers must never be exposed to Riders or Vendors. All communication must route through Duggu support channels or masked workflows (D-056, SUP-006).
6. **Immediate Revocation on Suspension:** An Admin-initiated account suspension immediately revokes authentication tokens; background polling or active orders fail gracefully to an account-disabled state (AUTH-010).
7. **No Unauthenticated Order Placement:** A Buyer must be authenticated with a verified mobile number before initiating checkout or creating an operational order (ORD-001, PAY-001).

---

## 6. Edge Cases and Failure Handling

1. **SMS Gateway Timeout / Delivery Failure:** If the SMS provider fails to deliver the OTP, the Buyer can trigger "Resend OTP" after the 60-second cool-down expires. If delivery fails repeatedly across 3 consecutive requests, the UI displays an informative message advising the Buyer to verify cellular coverage or contact Duggu Support.
2. **Wrong OTP Entry & Lockout:** Entering an incorrect OTP displays "Invalid OTP. X attempts remaining." Upon the 5th failure, the system locks out the phone number for 15 minutes, invalidates the active OTP, and logs a security event.
3. **Expired OTP Submission:** Entering an OTP after 5 minutes returns "OTP has expired. Please request a new one." The input field is cleared, and the Buyer is prompted to tap Resend.
4. **App Killed / Backgrounded during OTP Entry:** If the Buyer switches apps to view SMS, the app retains the OTP entry screen state and active cool-down timer upon resume.
5. **Simultaneous Verification Requests:** Rapid double-tapping of the "Verify" button is handled idempotently; the first verification completes and the second is safely ignored without counting as a failed attempt.
6. **Suspended User Attempting Login:** A suspended user completing OTP verification receives an explicit `ACCOUNT_SUSPENDED` response with a direct button to open a Duggu Support ticket (SUP-001, D-068).
7. **Phone Number Change:** Buyer phone number changes are not self-service in MVP; changing a registered phone number requires contacting Duggu Support (D-024, D-044).

---

## 7. Traceability and Cross-Catalog Dependencies

| Requirement Group | Depends on / Hands off to | Non-Duplication Boundary |
|---|---|---|
| **AUTH-001 – AUTH-006** | Hands off verified identity to `SVC` and `CART` | Does not evaluate delivery serviceability or validate cart items. |
| **AUTH-007, AUTH-012** | Hands off customer name and receipt email to `ORD` and `PAY` | Does not calculate pricing, taxes, or invoice totals (D-048). |
| **AUTH-010** | Admin account management from `01-ADMIN-SPEC.md` | Does not define Admin RBAC permissions or staff role models (D-043). |
| **AUTH-011** | Enforces privacy rules for `DEL` (DEL-009) and `SUP` (SUP-006) | Does not manage delivery assignments or support ticket lifecycles. |
| **AUTH-014** | Adapts Stage 4 Enatega audit findings (`ENATEGA-REUSE-MATRIX.md`) | Does not modify `/enatega` source code directly prior to Stage 5. |
| **AUTH-015** | Integrates with centralized audit timeline (`ORD-016`, D-045) | Does not manage order lifecycle state machine transitions. |

---

## 8. QA Coverage Baseline

| Test Domain | Required Test Scenarios |
|---|---|
| **OTP Request & Validation** | 1. Request OTP with valid 10-digit Indian number (+91).<br>2. Reject invalid formats (<10 digits, >10 digits, alphanumeric).<br>3. Verify 60-second resend cool-down timer behavior.<br>4. Verify 5-minute expiration rejection. |
| **Account Resolution** | 1. New phone number generates new Buyer record in `Active` status.<br>2. Existing phone number logs into existing account preserving user profile.<br>3. Duplicate simultaneous registration attempts resolve idempotently to one account. |
| **Security & Abuse Limits** | 1. 5 consecutive incorrect OTP entries triggers 15-minute temporary lockout.<br>2. Verification during lockout window is rejected immediately.<br>3. Lockout expires automatically after 15 minutes and allows fresh OTP request. |
| **Session & Lifecycle** | 1. App restart maintains authenticated session without re-prompting OTP.<br>2. Explicit logout purges local session and invalidates server token.<br>3. Admin account suspension immediately invalidates active sessions and blocks re-login. |
| **Privacy Safeguards** | 1. Verify Buyer phone number is NOT rendered in Rider delivery views.<br>2. Verify Buyer phone number is NOT rendered in Vendor order management screens.<br>3. Verify notifications and telemetry do not leak raw phone numbers. |
| **Profile Management** | 1. Updating Full Name updates account record and persists across sessions.<br>2. Adding optional valid email succeeds; invalid email format is rejected. |

---

## 9. Unresolved Non-Blocking Parameters

The following parameters are deliberately deferred to Stage 5 Technical Architecture and do not block approval of this product requirement catalog:
1. **SMS Gateway Vendor Selection:** Final choice of SMS provider (Twilio, MSG91, Gupshup, AWS SNS, etc.) (D-042).
2. **Session Token Architecture:** JWT expiration duration, refresh token storage mechanism, and Redis cache integration.
3. **SMS OTP Format:** Standard 6-digit numeric vs 4-digit numeric (6-digit default adopted).
4. **Android Auto-Read SMS:** Android SMS Retriever API / SMS User Consent API integration details.

---

## 10. Requirement Acceptance Gate

This requirement catalog is **Complete, Authoritative, and Approved** for MVP planning. It satisfies all P0 Buyer authentication requirements, enforces strict privacy protections, aligns with Stage 4 Enatega audit classifications, and provides testable acceptance criteria for implementation in Stage 5.
