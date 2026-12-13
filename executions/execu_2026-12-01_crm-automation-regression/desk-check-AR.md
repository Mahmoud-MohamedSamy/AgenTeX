# Phase 3 Desk check: AR findings (2 Dec 2026)
CRM and Desk use the same `/workflow/...` service for workflow rules. **Desk assignment rules are separate**: Desk has its own `/desk/assignment-rules` (direct and round robin, per department), its own validation, and no per-import rule picker. The CRM assignment rule API (`/workflow/assignment-rules`) is not used by the Desk screens. It does accept a Desk module when called with `x-app-key desk`.

| # | Finding | CRM result | Desk result (evidence) | Scope |
|---|---|---|---|---|
| 1 | **AR-F1**: an imported lead gets no owner when the chosen rule doesn't assign it | Leads stay with **no owner**. Re-read 2 Dec after the 07:27 catch-up: still empty (4edd9b64 P7 leave-unassigned, fe6a8f92 P3 inactive, a9f05af2, 35717b85, ff4b4ebf, ec83b357 deleted rule). The catch-up wrote "SkippedNoMatch" for P7 but set no owner | Desk import **always** keeps an owner: the importer. Tickets "QA REG DK a/b/c/d/e" (96006165, d0139e93, 0353f5f1, f9b99c17, bdedfaeb, and b2/d2) imported into QA AO Dept B with automation off and on, with an active "Mark as Unassigned" direct rule (QA REG DK c) and with no matching rule: all owner = ndc-staging-owner. Same as the 18 Nov import run (draft-import-owner.md: "A row with no owner is assigned to you") | **CRM only (service)**: the CRM import/assignment path clears the owner. Desk never reaches it. |
| 2 | **AR-23**: follow-up task on the rule entry | Task **is created, but hours late**: all 5 tasks at 1 Dec 21:22–21:23 UTC for imports made 12:57–20:08. Leads that got no owner got no task | Desk assignment rules have **no follow-up task option** (WF lane, F-WF-1). Desk workflow Task actions share the same delayed processing | **Both apps**: the delay is the shared workflow-service backlog (same root as NDC-3388 and F-WF-1). The CRM follow-up option itself works once processed |
| 3 | **AR 500**: unknown condition kind returns 500 instead of 400 | `POST /workflow/assignment-rules` with kind IsEmpty, or with value kind null → **500** | Same body with `x-app-key desk` on the Tickets module → **500**. Desk's own `/desk/assignment-rules` with an unknown operator → **400 "unknown"** (correct) | **Both apps (service)** for the shared API; Desk's own rule API is fine. API only, low priority |
| 4 | **AR-12**: web form / owner by assignment rule | Last night's "blank page" was my short wait. The CRM form share link renders and submits (evidence/AR/ar-12-crm-form-renders.png). But the lead (9aa21820, source web_form) got **no owner**, there's no execution row, and the page stayed on "Sending…" | Desk web forms ("Tech Webform") open on the same `staging-crm.taviportal.com/embed/feedback/f/<token>` link and load fine (ar-12-desk-form-renders.png). The same token on the **desk** host gives **nginx 404**. Both apps' public API answers on the **share token**, not on `embed_key` (embed_key → 404) | **AR-12: CRM only (service)**, the same no-owner result as F1. Share links point to the CRM host for Desk forms too; check with the web form owner (NDC-1488 / NDC-2751 area), not an AR finding |

**Applies to / Keep working on Desk:**
- **F1:**
  - Applies to: CRM.
  - Keep working on Desk: Desk import keeps the importer as owner (18 Nov run). Desk assignment cases that passed on 19–22 Nov must keep passing: D-01, D-02, D-03 (direct never overrides an owner), D-08, D-12, D-14 (import only with "Trigger automation"), A-09, A-11, I-03, I-04, E-08, E-16, F-16.
  - The fix must not make Desk tickets ownerless on import, unless the separate Zoho-parity draft (unowned rows → Unassigned) is accepted.
- **AR-23:**
  - Applies to: Both, through the shared processing backlog.
  - Keep working on Desk: workflow actions on tickets. D-15, D-16 and D-17 (direct plus a workflow in the same event) and G-07 (notify only the final owner) passed on 19 Nov.
- **AR 500:**
  - Applies to: Both (`/workflow/assignment-rules`).
  - Keep working on Desk: `/desk/assignment-rules` validation, which correctly returns 400. C-05 and the A-15 validation case passed on 19 Nov.
- **AR-12:**
  - Applies to: CRM.
  - Keep working on Desk: Desk web forms render and submit. D-14 passed on 18–19 Nov: a web form triggers direct rules when the form owner mode is unassigned.

**Meant to differ between CRM and Desk (don't make them the same):**
- **Picking a rule at import:** CRM picks one assignment rule per import, or per API create or web form. Desk applies its department's direct and round-robin rules, and on import only when "Trigger automation" is on.
- **Unowned records:** Desk tickets can legitimately stay unassigned (backlog, "Mark as Unassigned"). A CRM lead should always have an owner (Zoho CRM: the importer or default owner).
- **Desk-only options:** Desk rules have departments, teams, thresholds, backlog, skills and online-agent options that CRM doesn't have.
- **CRM-only options:** CRM entries have a follow-up task, "Users matching conditions" (Reporting Manager, Profile and others) and a referral-code target that Desk doesn't have.
- **Separate APIs:** each app has its own rule API with its own validation (`/workflow/assignment-rules` vs `/desk/assignment-rules`).

**Created in this check:**
- Desk direct rule "QA REG DK c" (Mark as Unassigned, QA AO Dept B): it was active during the import, switched **off** at the end (PUT 200), and read back as off.
- "QA REG DK b/d/b2/d2" were refused because the target user isn't a member of the department, so nothing was created.
- 7 Desk tickets "QA REG DK a/b/c/d/e/b2/d2" (owner = importer).
- CRM lead "QA REG AR UI01b web dk" (9aa21820) from the web form.
- **All QA REG AR rules are off:** the read-back active list is empty. UI01b was switched off after the AR-12 check.
