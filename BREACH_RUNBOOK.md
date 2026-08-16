# Personal Data Breach Incident Response Runbook (DPDP Act 2023)

## 1. Overview & Statutory Scope

This Runbook governs the detection, containment, investigation, reporting, and remediation of any **Personal Data Breach** within the **radio.agent** ecosystem, in strict compliance with **Section 8(6) of the Digital Personal Data Protection Act, 2023 (DPDP Act, India)**.

> **Statutory Definition (Section 2(u) DPDP Act 2023):**
> *"personal data breach" means any unauthorised processing of personal data or accidental disclosure, acquisition, sharing, use, alteration, destruction of or loss of access to personal data, that compromises the confidentiality, integrity or availability of personal data.*

Under **Section 8(6)**, in the event of a personal data breach, the Data Fiduciary is mandated to give the **Data Protection Board of India (DPBI)** and **each affected Data Principal** intimation of such breach in the prescribed form and manner.

---

## 2. Incident Response Team & Escalation Directory

| Role | Name / Title | Contact Email | Emergency Phone |
| :--- | :--- | :--- | :--- |
| **Grievance Redressal Officer (GRO / DPO)** | Sudheendra Sripada | `privacy@radio.agent` / `choppasreepada@gmail.com` | Internal Directory |
| **Technical Lead & Security Commander** | Security Lead | `security@radio.agent` | Internal Directory |
| **Legal Counsel (DPDP Specialist)** | Legal Counsel *[Pending Review]* | `legal@radio.agent` | Internal Directory |
| **Cloud Infrastructure Lead** | DevOps Lead | `ops@radio.agent` | Internal Directory |

---

## 3. Incident Severity Classification Matrix

| Severity Level | Criteria | Statutory Notification Requirement | Target Containment SLA |
| :--- | :--- | :--- | :--- |
| **P1 - Critical** | Exposure of authentication credentials, bulk Google OAuth tokens, or database dump affecting >100 users. | **Mandatory DPBI + All Affected Users (<72h)** | < 2 Hours |
| **P2 - High** | Unauthorized access to Google Cloud Storage bucket containing user-generated broadcasts and metadata. | **Mandatory DPBI + Affected Users (<72h)** | < 6 Hours |
| **P3 - Medium** | Local IndexedDB tampering or client-side XSS vulnerability without verified external exfiltration. | Evaluate impact; DPBI notification if data integrity compromised | < 12 Hours |
| **P4 - Low** | Isolated non-PII log leak or transient non-sensitive server error without personal data exposure. | Internal logging & remediation | < 24 Hours |

---

## 4. 5-Phase Breach Response Workflow

```mermaid
graph TD
    A[Phase 1: Detection & Triage - T+0h to 4h] --> B[Phase 2: Containment & Isolation - T+4h to 12h]
    B --> C[Phase 3: Forensic Analysis & Impact Assessment - T+12h to 24h]
    C --> D[Phase 4: Statutory Notice to DPBI & Users - Within 72 Hours]
    D --> E[Phase 5: Eradication, Recovery & Post-Mortem - T+24h to 7 days]
```

### Phase 1: Detection & Triage (0 – 4 Hours)
1. **Report Ingestion:** Any developer, user, or monitor reporting an unauthorized access must immediately page the Security Commander via `security@radio.agent`.
2. **Declaration of Incident:** The Security Commander and Grievance Officer determine preliminary severity (P1–P4).
3. **Log Freezing:** Preserve all active server logs (`server.ts`), Google Cloud Logging records, GCS access audit logs, and Firebase Auth access streams. **DO NOT rotate or wipe log files.**

### Phase 2: Containment & Isolation (4 – 12 Hours)
1. **Secret Revocation:** If API keys or service accounts are compromised:
   - Rotate `GEMINI_API_KEY` immediately in production environment variables.
   - Invalidate and rotate Firebase Admin service account keys.
   - Rotate GCS signed URL private signing keys.
2. **Network Isolation:** Terminate compromised server containers and revoke active OAuth refresh tokens for compromised sessions.
3. **GCS Bucket Lockdown:** Set GCS bucket permissions to private and disable public proxy endpoints temporarily if bucket compromise is suspected.

### Phase 3: Impact Assessment & Forensic Analysis (12 – 24 Hours)
1. **Determine Nature of Data:** Quantify the categories of personal data involved (e.g., Email addresses, full names, prompt inputs, attached documents, audio files).
2. **Determine Count of Affected Data Principals:** Identify unique user hashes / emails exposed.
3. **Assess Risk of Harm:** Evaluate potential reputational, financial, or identity harms to Data Principals.

### Phase 4: Statutory Reporting (Within 72 Hours)
1. **Notice to the Data Protection Board of India (DPBI):** Submit formal notification using [Template 1](#template-1-statutory-notice-to-the-data-protection-board-of-india-dpbi).
2. **Notice to Affected Data Principals:** Dispatch clear, direct notices via registered email to all affected users using [Template 2](#template-2-notice-to-affected-data-principals-users).

### Phase 5: Eradication, Recovery & Post-Mortem (24 Hours – 7 Days)
1. **Vulnerability Patching:** Patch root-cause vulnerabilities in codebase or infrastructure.
2. **System Verification:** Verify integrity of IndexedDB schemas, Firebase configurations, and GCS buckets.
3. **Post-Mortem Documentation:** Draft an exhaustive Root Cause Analysis (RCA) report and retain for 5 years for DPBI compliance review.

---

## 5. Breach Notification Templates

### Template 1: Statutory Notice to the Data Protection Board of India (DPBI)
*To be submitted electronically via the DPBI official portal / designated email within 72 hours of becoming aware of the breach.*

```text
FORM FOR INTIMATION OF PERSONAL DATA BREACH TO THE DATA PROTECTION BOARD OF INDIA
[Pursuant to Section 8(6) of the Digital Personal Data Protection Act, 2023]

Date of Intimation: [DD/MM/YYYY, HH:MM IST]
Data Fiduciary Name: radio.agent
Registration / Identification: Web Platform (https://radio.agent)
Grievance Redressal Officer: Sudheendra Sripada (privacy@radio.agent)
Physical Address: Bangalore, Karnataka, India

1. NATURE AND DESCRIPTION OF THE PERSONAL DATA BREACH:
   - Date & Time of Occurrence: [DD/MM/YYYY, HH:MM IST]
   - Date & Time of Detection: [DD/MM/YYYY, HH:MM IST]
   - Cause of Breach: [e.g., Unauthorized access to cloud storage / API Key exposure / System vulnerability]
   - Description of Event: [Detailed factual narrative of the incident]

2. CATEGORIES OF PERSONAL DATA AND DATA PRINCIPALS AFFECTED:
   - Categories of Personal Data: [e.g., Google OAuth profile data (Name, Email), User Broadcast Prompts, Attached Source Documents, Audio Transcripts]
   - Estimated Number of Affected Data Principals: [Exact or estimated count]
   - Geographic Scope: [e.g., India / Global]

3. POTENTIAL CONSEQUENCES AND RISKS:
   - Assessment of potential harm/impact on affected Data Principals: [e.g., Privacy exposure, potential phishing risk]

4. REMEDIAL AND MITIGATING MEASURES TAKEN / PROPOSED:
   - Containment Steps Implemented: [e.g., Revoked compromised API keys, isolated affected containers, rotated credentials]
   - Technical Security Enhancements: [e.g., Enforced stricter signed URL timeouts, enabled additional WAF rules]
   - Notice to Data Principals: [Notices dispatched on DD/MM/YYYY via registered email]

5. CONTACT POINT FOR FURTHER INQUIRIES:
   - Name: Sudheendra Sripada
   - Designation: Data Protection & Grievance Redressal Officer
   - Email: privacy@radio.agent / choppasreepada@gmail.com
```

---

### Template 2: Notice to Affected Data Principals (Users)
*To be transmitted via direct registered email to affected Data Principals in simple, accessible language.*

```text
Subject: Important Notice Regarding Your Personal Data - radio.agent

Dear [User Name / Data Principal],

We are writing to inform you of a data security incident that may have involved your personal data on the radio.agent platform, in compliance with Section 8(6) of the Digital Personal Data Protection Act, 2023.

1. WHAT HAPPENED?
On [DD/MM/YYYY], our security monitoring detected an unauthorized event involving [brief description of event, e.g., an unauthorized attempt to access our cloud broadcast storage]. We immediately contained the issue within [X] hours.

2. WHAT INFORMATION WAS INVOLVED?
The data involved may have included:
- Your registered Name and Email address associated with your Google sign-in.
- Prompts, show topics, or transcripts generated during your sessions.
[Note: Passwords and payment financial data were NOT involved, as we do not collect or store financial credentials].

3. WHAT MEASURES HAVE WE TAKEN?
- We immediately secured our infrastructure and revoked all affected access tokens.
- We have enhanced access controls and monitoring around all storage endpoints.
- We have formally notified the Data Protection Board of India (DPBI) as required by law.

4. WHAT CAN YOU DO?
- While your account passwords are secure via Google OAuth and were not compromised, we advise remaining vigilant against any unsolicited emails claiming to be from radio.agent.
- You may exercise your right to access, correct, or erase your stored data at any time via our Data Principal Rights Portal: https://radio.agent/?open_data_rights=true

5. FOR MORE INFORMATION & ASSISTANCE:
If you have any questions or wish to exercise your rights under the DPDP Act, please contact our designated Grievance Officer:
- Grievance Officer: Sudheendra Sripada
- Email: privacy@radio.agent / choppasreepada@gmail.com
- Response SLA: Within 30 days

Sincerely,
The radio.agent Data Protection & Security Team
```

---

## 6. Audit & Review Cycle
This runbook must be reviewed and tested through tabletop simulations semi-annually. All updates must be logged with the Grievance Redressal Officer.
