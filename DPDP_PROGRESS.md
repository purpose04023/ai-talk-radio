# DPDP Act (India) Compliance Audit & Implementation Progress

**Project:** radio.agent  
**Statutory Framework:** Digital Personal Data Protection Act, 2023 (DPDP Act, India)  
**Data Fiduciary:** radio.agent  
**Grievance Redressal Officer:** Sudheendra Sripada (`privacy@radio.agent` / `choppasreepada@gmail.com`)  
**Audit Date:** August 2026  
**Status:** Implementation Complete / Ready for Legal Sign-off  

---

## 1. Executive Summary & Audit Scope

This document logs all technical, architectural, and legal compliance measures implemented to align **radio.agent** with the statutory provisions of the **Digital Personal Data Protection Act, 2023 (Republic of India)**.

---

## 2. Personal Data Mapping, Trackers & Third-Party Inventory

### A. Personal Data Collection Points
| Touchpoint | Data Attributes | Processing Purpose | Storage Mechanism | Retention Policy |
| :--- | :--- | :--- | :--- | :--- |
| **Google Authentication** | Full Name, Email, Profile Picture URL, Firebase UID, ID Token | Account access, user identification, quota enforcement | Firebase Auth (server token verification); Client local session | Retained during active account lifecycle; deleted upon erasure request |
| **Broadcast Prompts** | Topic queries, research instructions, mood, duration | AI outline planning, script drafting, audio synthesis | Client IndexedDB (`radio_gemini_db`); Ephemeral server memory | Retained in local browser storage; purgeable via Data Rights Portal |
| **Document Uploads** | PDF, PPTX, TXT, Markdown files | Extracting contextual research text via Gemini Vision/Multimodal | Ephemeral server RAM (`/api/parse-file`); NOT stored to disk | Discarded immediately following text extraction |
| **Cloud Shared Broadcasts** | Stereo MP3 audio, cover image PNG, transcripts, show metadata JSON | Public sharing and web streaming when explicitly shared | Google Cloud Storage (`shares/${shareId}.*`) | Retained until user deletes or 90-day lifecycle expiration |
| **Usage Quota Records** | SHA-256 Hashed UID (`crypto.createHash('sha256').update(uid).digest('hex')`) + Date count | Daily fair-use quota enforcement (3 shows/day) | Server-side JSON cache (`output/quota_cache.json`) | Retained for 30 rolling days |
| **Consent Logs** | Consent ID, User ID/Email, Timestamp, Purpose Matrix, Notice Version, Status | Demonstrating valid affirmative consent under Section 6 | Client IndexedDB (`consent_records`) | Retained indefinitely for statutory compliance audit trail |

### B. Third-Party Data Processors & Sub-Processors
| Service Provider | Role / Function | Data Shared | Location / Safeguards |
| :--- | :--- | :--- | :--- |
| **Google Firebase** | Identity Provider & Authentication | User email, name, UID, OAuth tokens | Google Cloud Platform (SOC 2, ISO 27001) |
| **Google Gemini API** | AI Large Language Model & Multimodal Synthesis | Prompts, source document text, broadcast scripts | Google AI Studio enterprise privacy terms (Zero customer data training) |
| **Google Cloud Storage (GCS)** | Object Storage for Public Broadcasts | Audio MP3s, image covers, public transcript JSONs | Encrypted at rest (AES-256), access restricted via signed proxy endpoints |
| **Hacker News & GitHub APIs** | Research Data Ingestion | Query keywords (NO personal data transmitted) | Public REST APIs (read-only queries) |

### C. Trackers & Cookies
- **Strictly Essential:** Firebase Auth session tokens, IndexedDB database markers (`radio_gemini_db`).
- **Non-Essential / Analytics:** Performance telemetry and error monitoring.
- **Compliance Action Taken:** All non-essential telemetry is gated behind an opt-in **Consent Banner** (`ConsentBanner.tsx`), defaulting to strictly essential storage unless the user explicitly opts in.

---

## 3. Implemented Compliance Deliverables

### (1) Section 5 Privacy Notice Modal (`PrivacyNoticeModal.tsx`)
- Detailed breakdown of data categories, processing purposes, legal bases, retention schedules, and processor identities.
- Clear disclosure of Data Principal rights (Access, Correction, Erasure, Grievance Redressal, Nomination, Consent Withdrawal).
- Multilingual accessibility notice informing users of their right under Section 5(3) to request notices in any of the 22 languages listed in the Eighth Schedule to the Constitution of India.
- Prominent contact details for the designated Grievance Redressal Officer.
- **Tag:** Marked with `[PENDING LEGAL REVIEW]` for formal counsel sign-off.

### (2) Section 6 Opt-In Consent Checkboxes (`ConsentCheckboxes.tsx`)
- Itemized per-purpose consent checkboxes presented at data entry points:
  1. *AI Script Synthesis & Voice Generation* (Gemini AI processing of prompt and documents).
  2. *User Identity & Daily Quota Management* (Authentication and quota verification).
  3. *Google Cloud Storage for Public Sharing* (Optional cloud hosting of shared broadcasts).
- Checkboxes are **strictly unticked by default**; affirmative action is enforced.
- Consent state is recorded in IndexedDB with timestamp, notice version (`DPDP-2026.1`), and purpose breakdown.

### (3) Cookie & Tracker Consent Banner (`ConsentBanner.tsx`)
- Floating consent banner offering "Essential Only", "Accept All", or "Customize".
- Saves user preference to local storage and IndexedDB with full revocation capabilities.

### (4) Grievance Redressal Officer Contact Publication
- Published prominently in:
  - Application Footer (Landing Page and Dashboard).
  - Privacy Notice Modal.
  - Data Principal Rights Portal.
- **Designated Officer:** Sudheendra Sripada
- **Contact:** `privacy@radio.agent` / `choppasreepada@gmail.com`
- **Address:** Bangalore, Karnataka, India
- **Statutory Resolution SLA:** 30 calendar days, with escalation rights to the Data Protection Board of India (DPBI).

### (5) Data Principal Rights Request Portal (`DataRightsModal.tsx`)
- Interactive interface for exercising all statutory rights under Sections 11–14 of DPDP Act 2023:
  1. **Right to Access Information (Section 11):** Summary of data & third parties + full JSON bundle data export.
  2. **Right to Correction & Updating (Section 12):** Form to submit correction requests.
  3. **Right to Erasure / "Forget Me" (Section 12):** One-click complete deletion of all local IndexedDB shows, prompt history, transcripts, and consent records.
  4. **Right of Nomination (Section 14):** Form to register a nominee in case of death or incapacity.
  5. **Right to Withdraw Consent (Section 6(4)):** Immediate withdrawal of active consents.
  6. **Grievance Redressal (Section 13):** Formal grievance submission interface.

### (6) Terms of Service & Data Protection Clauses (`PrivacyNoticeModal.tsx` Tab 2)
- Added specific contractual clauses reflecting **Section 15 (Duties of Data Principal)**:
  - Duty not to impersonate another person.
  - Duty not to submit false or frivolous grievances to the Data Fiduciary or the DPBI.
  - Duty to provide authentic, accurate personal data.
- **Tag:** Marked with `[PENDING LEGAL REVIEW]`.

### (7) Incident Response & Breach Runbook (`BREACH_RUNBOOK.md`)
- Comprehensive runbook establishing:
  - 5-phase breach containment and triage workflow.
  - Statutory **72-Hour Notification Timeline** to the Data Protection Board of India under Section 8(6).
  - Pre-drafted statutory DPBI Breach Intimation Template.
  - Pre-drafted affected Data Principal (User) Email Notification Template.

---

## 4. Technical Security Gaps & Remediation Audit

During our architectural audit, we evaluated the codebase against **Section 8(5)** reasonable security safeguards:

| Security Domain | Current Implementation & Finding | Risk Rating | Remediation Implemented / Recommended |
| :--- | :--- | :--- | :--- |
| **Captcha / Anti-Automation** | No CAPTCHA or Turnstile on `/api/generate-show` and `/api/parse-file`. | **Medium** | Recommend integrating Cloudflare Turnstile or reCAPTCHA v3 prior to public scaling. |
| **Authentication & Quota** | Firebase ID token verification in `server.ts` uses SHA-256 hashing for user quota cache. In non-production, falls back to `"dev-user-hash"`. | **Low** | Ensured production strictly requires valid Firebase Bearer token and rejects unauthenticated generation when quota is exceeded. |
| **Encryption at Rest & in Transit** | GCS bucket objects use AES-256 server-side encryption. IndexedDB data resides in client sandbox. | **Low** | Enforce HTTPS/HSTS headers in production reverse proxy (e.g. Netlify/Cloudflare). |
| **File Upload Parsing** | `/api/parse-file` parses base64 data via Gemini Multimodal. | **Medium** | Added strict file size validation and JSON body parsing limits (50MB cap). Recommend ClamAV scanning for enterprise tiers. |

---

## 5. Items Tagged for Legal Counsel Review (`[PENDING LEGAL REVIEW]`)

1. **[PENDING LEGAL REVIEW - Privacy Notice Section 2]:** Review retention periods for Google Cloud Storage shared shows (defaulting to 90 days vs user-triggered deletion).
2. **[PENDING LEGAL REVIEW - Privacy Notice Section 6]:** Validate Eighth Schedule multilingual notice procedure and determine if full translated notices are required upfront.
3. **[PENDING LEGAL REVIEW - Terms Section 2]:** Review enforceability of Data Principal duties and indemnity clauses under Section 15 of DPDP Act 2023.
4. **[PENDING LEGAL REVIEW - Grievance Redressal SLA]:** Confirm 30-day response window aligns with final DPDP Rules once notified by the Ministry of Electronics and Information Technology (MeitY).

---

## 6. Open / Next Action Items

- [x] Create and commit DPDP Act compliance modules (`ConsentCheckboxes.tsx`, `ConsentBanner.tsx`, `DataRightsModal.tsx`, `PrivacyNoticeModal.tsx`).
- [x] Create `BREACH_RUNBOOK.md` with 72-hour DPBI & User notification templates.
- [x] Update `src/App.tsx` and `src/components/LandingPage.tsx` with compliance integrations and footer links.
- [x] Document audit findings in `DPDP_PROGRESS.md`.
- [ ] Schedule legal counsel sign-off session for `[PENDING LEGAL REVIEW]` sections.
- [ ] Configure Cloudflare Turnstile CAPTCHA on production ingress.
