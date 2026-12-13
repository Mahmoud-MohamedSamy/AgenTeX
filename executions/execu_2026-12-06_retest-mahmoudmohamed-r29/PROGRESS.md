# Retest round 29 — 6 Dec 2026 (Mahmoud Mohamed, 13 RFT tickets; NDC-3382 skipped by user)
User: all except 3382, staging only, data writes OK.
Session: owner signed in ONCE by API (rt.js, token store scratchpad tok-ndc_staging_owner.json, cookie transport). Browser: ui.js injects the same session (sessionStorage aw_tab_* + cookies) - no second sign-in. Run `node rt.js who.js` before ui.js (refresh).
Data: made.json, ledger.md. Ticket texts: out/tickets.txt.

## Results
| Ticket | Result | Proof |
|---|---|---|
| 3182 | PASS (staging) | Made module QA RT29 Orphan + WF/AR/Action/AP/RP on it, deleted module (cascade 204; no-cascade 409). All 5 lists + 5 item pages show "Deleted module", no raw ID; WF sentence "a record in Deleted module is created". Obs: items stay Active; module not changeable on item page; condition shows "name (unknown field)". Prod not checked (user: staging only) |
| 3202 | IN PROGRESS | 13:17 UTC: 3 tickets (VO/AO/Accounting) no SLA on create (A none after 60 s); applied only by Reapply 13:21:09. After 13:21: 18/18 applied on create (VO, CS new policy, AO, Accounting); vo3 showed none at 20 s but started_at = create time (late apply). TODO: idle probe again later |
| 3486 | PASS | group QA RT29 Grp (M) → report "test" View: share 200 listed user_group; M GET 403 before → 200 after; M UI opens report, 89 records, View only. Obs: M's query 503 REPORTING_DATA_SCOPE_UNAVAILABLE twice (metadata-engine timeout), then 200 |
| 3487 | PASS | form shows "Up to 120 characters." (typing 124 not blocked); API 121 → 400 SHARING_RULE_NAME_TOO_LONG |
| 3488 | PASS | off 200, off again 409 SHARING_RULE_ALREADY_INACTIVE "This sharing rule is already off."; on 200, on again 409 ALREADY_ACTIVE |
| 3489 | PASS | share with owner → 400 RECORD_SHARE_PRINCIPAL_INVALID "The record owner already has full access." (also owner+M → 400, nothing saved); M alone 200 |
| 3273 | PASS | 6 non-number + 1 formulas refused 400 DATATYPE_FORMULA_OPERAND_NOT_NUMERIC with hint; date + 1 (return Date) → 2026-12-07, dt + 1 → +1 day; num + 1 → 5. Obs: blank qa_num + 1 → 1 |
| 3227 | PASS | builder rename Blue→Navy shows "The formula 'QA RT29 fx_blue' still compares this field with "Blue". Update the formula."; stale layout save → 409. Obs: formula not auto-updated, old record keeps true, API-only rename has no warning. aria part not rechecked (passed 30 Nov) |
| 3276 | PARTIAL | Wizard now has Match by per lookup column. Match by "Account name" → both rows import + link (API created 2, UI review 2/2). Default "Automatic (record ID, email or display field)" → "No matching record" 2/2, none importable |
| 3383 | PASS | server 422 LOOKUP_AUTO_FILL_TARGET_CONFLICT on create + edit; builder banner on old overlap (QA LF Target): "Two lookups on this layout fill the same field… T Name: filled by Lookup A, Lookup B"; picker marks "already filled". Tasks Standard no longer overlaps (Related To has no fill now) |
| 3385 | PASS | ☆ on global-set values CRM + Desk; chosen default saved (CRM yellow, Desk green) and preselected on Create form; API default purple works |
| 3386 | PASS | CRM Status field: ☆ shown, Switched Off saved + Create form preselects; API status default 201 (was 400), record gets Busy. Desk Tickets Priority ☆: medium saved, form shows Medium, API ticket gets medium → RESTORED to no default (200) |
| 3062 | PARTIAL | form PASS (message stays, no POST); server: create false 201, missing 201, edit true→false 200, category→technical 200 |
| 3202 | PARTIAL (final) | 14:11 quiet probe: VO+CS applied at 15 s, AO at 60 s. Total later tickets 24/24 applied; first 3 at 13:17 none until Reapply |
## Gate 2 pending (6 Dec ~14:30 UTC): plane-draft.html + report.html built (make-draft29.js, ev.js + ev-data.js). Nothing posted. Cleanup not done (cleanup-plan.md).
## CLOSED 6 Dec: Plane posted (user approved) — 10 Done (3182, 3486, 3273, 3383, 3385, 3386, 3227, 3487, 3488, 3489), 3 Bug (3202, 3276, 3062); comments + annotated images attached, verified (plane-verify.js: 0 problems).
## Cleanup done 6 Dec: 5 orphan automation items, sharing rule, lead, report share, group, QA RT29 FX module (+records/fields), account, 32 Desk tickets, 2 SLA policies, QA RT29 Desk module; recycle bin CRM 4 + Desk 32 purged; verify all zero; Desk priority default null. Token files deleted. Kept (not answered): QA RT26 SLA data, QA LF Target.
## 6 Dec (later, user: delete both): QA LF Target deleted (WF + 2 APs, 7 pending approvals rejected first, 1,018 records, module, CRM bin zero); QA RT26 deleted (14 tickets + bin, SLA policy QA RT26 SLA, QA RT26 VO Dept after emptying its agent list). Verified zero.
