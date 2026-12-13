# CRM automation regression: progress
Plan: docs/crm-automation-regression/plan-crm-automation-regression.md (v2). Runner: `node scripts/run.js out/<x>.js` (CRM via the desk host, x-app-key crm). State: out/state.json. Ledger: ledger.md.

## Phase 0: DONE 1 Dec 2026
- **Accounts:**
  - 👤O = ndc-staging-owner (Owner)
  - 👤A = Mahmoud Mohamed (CRM Admin)
  - 👤S = mahmoud.mahamed1515 (Manager)
  - 👤U = **Mahmoud Samy (User profile)**, because the old QA Owner (test user 1) has no password in the credentials file
  - All four signed in once. Nobody has a reporting manager set.
- **Baselines:** out/baseline-crm.json and out/baseline-desk.json (modules, assignment, review, approval, workflow rules, actions, blueprints).
  - Assignment, review and approval lists are the same with the desk and crm app keys.
  - Workflow rules (CRM 41 / Desk 50), actions and blueprints are separate per app.
- **Teammates' active items that could touch QA REG records:**
  - Leads assignment rules:
    - "AssignmentRule-Leads-Approval" (API + Import, First Name contains B04, otherwise leave unassigned)
    - "test" (Import, **no condition** → test user 1, fallback Mahmoud Mohamed)
    - "AEX-01" (Import, AEX-01)
  - Deals:
    - approval "AEX-01" (Amount ≥ 10000, create + edit)
    - approval "test blueprint + approval" (edit, Type = New Business)
    - workflow "Big Deal Rule" (Amount ≥ 1000 and Probability = 100)
    - **blueprint "AEX-01" on Stage, Standard layout, no entry criteria**, which governs every Standard-layout deal
  - Leads: approval AEO-01 and blueprint AEO-01 (AEX-01); approval Assignment-RecordOwner (B04)
  - Tasks: "uae visits audit" (date rule, Completed)
  - **Run rules:** QA deals use the QA REG layouts and keep Amount < 1000 and Type ≠ New Business. Never put B04, AEX or AP in names. Before each import, check whether the teammate "test" rule is applied automatically (AR group).
- **QA setup made:**
  - Layouts QA REG Layout RP and OR on Leads (a600034b, 912edf70) and Deals (377a91b1, 11c36b40; each with its own Standard pipeline 770eb094 / d7c21180)
  - QA REG Layout OR on Tasks (e75960e2)
  - Module **QA REG Custom** (fields reg_stage pick New/Working/Done, reg_city, reg_amount, reg_due, reg_email, reg_note; layout Default 76f8e845)
- **NDC-3388 still fails (1 Dec):** a new QA LF AP2 record has approval state "none", and the newest queue item is still 28 Nov 19:47 UTC.
- **Leftovers from earlier runs found:** QA AEO SG G-12 AR/appr/WF/BP/RP (Deals); QA AEO Layout SG/SH/V7 layouts; action "QA AEO V7 WH-07"; and all the QA LF items. Added to the final cleanup list (needs the user's OK).
- 👤U (User profile) gets 200 on GET /workflow/rules. Whether that's only a read is checked in AR-31 and WF-46.

## Phase 1: STARTED 1 Dec 2026 (5 parallel agents: AR, RP, WF, AP, BP)
- Mahmoud Samy's reporting manager set to Mahmoud Mohamed (`PATCH /iam/users/{id}/reporting-manager {reporting_manager_id}` → 204). Restore it to none at cleanup.
- run.js now shares tokens across processes: it re-reads the store and refreshes under a lock.
- Results go to out/results.jsonl (one line per case: id, verdict PASS/FAIL/BLOCKED/INCONCLUSIVE/NOT RUN, note). Evidence goes to evidence/<GRP>/. Each group writes its own findings to findings-<GRP>.md.
- 1 Dec: user limited parallel lanes to 3. AP and BP paused at a safe point (pause-AP.md / pause-BP.md); resume them when AR, RP or WF finishes.
- **RP lane ended at 11:50 UTC because of a sign-in outage:**
  - Results: 12 PASS, 2 FAIL (findings-RP.md), 1 INCONCLUSIVE, 15 BLOCKED.
  - RP-F1: no review request is created, the same pattern as NDC-3388.
  - Still active: review process "QA REG RP Leads main" ededb349 and workflow rule e74e15a9 "QA REG RP WF create child".
  - Locked leads can't be released until reviews work.
- **AP lane paused:**
  - AP-01 PASS, AP-04 FAIL (NDC-3388), AP-03 partly done.
  - Process QA REG AP L1 b423d58e is still active on Leads.
- **BP lane paused** with 0 cases; nothing created.
- **11:54 UTC:** /iam/auth/refresh returns 502 (sign-in service down). AR and WF were told not to retry sign-ins.
- **AR lane stopped about 13:55 local because staging was down (auth 502, API 500):**
  - Results: 10 PASS, 2 FAIL (AR-F1, no owner on import), 20 NOT RUN.
  - Still active: QA REG AR P1 to P7 and UI01b, guarded by "QA REG AR".
- **WF lane stopped about 12:00 UTC (outage):**
  - Results: 17 PASS, 9 FAIL, 4 BLOCKED, 3 INCONCLUSIVE, about 15 NOT RUN.
  - Main finding F-WF-1: only Field Update and Tags run in CRM since 28 Nov 19:47. It shares a likely cause with NDC-3388 and RP-F1.
  - Still active: 42 QA REG WF rules (deactivate at cleanup).
  - run.js now retries a refresh 5xx 12× (10 s apart) before falling back to sign-in.
- **Sign-ins:** 4 failed attempts during the outage (3 owner, 1 Mahmoud Samy), no 429.
- **Phase 1 is on hold until staging is back** (a background check is watching auth).
- 11:59 UTC: staging back (auth 401 on a bogus token, API 200). Resumed AP, BP and WF (3 lanes). Queued next: the rest of AR, then the rest of RP.
- 12:19 UTC: **AP lane DONE**: 10 PASS, 1 FAIL (NDC-3388), 23 BLOCKED, no new findings. Processes deactivated. Leads stuck in pending need a status reset before cleanup. Notes: the approval list has no reorder on screen; Full Name on the Leads form saves into First Name. AR lane resumed (slot freed).
- **~12:25 UTC: outage back** (auth 502; at 12:30 the API times out).
  - **BP lane:** only BP-01 PASS. Possible findings BP-C1 (an existing blueprint sometimes opens as an empty "New blueprint") and BP-C2 (the assistant button covers Publish). Blueprint "QA REG BP 01 Leads screen" 33060a93 is inactive.
  - **Baseline gap:** the blueprints API needs ?includeInactive=true, so retake the blueprint baseline before cleanup.
  - **WF lane:** F-WF-1 confirmed after the first outage, and also affects webhooks. New F-WF-4: duplicate-condition check depends on order. WF-46 needs a user decision (User profile holds workflow:rule:manage). WF-02, 03, 40 and 43 not run. About 48 QA REG WF rules still active (deactivate got 403).
  - The WF lane cleared saved editor drafts from the shared browser session file.
- 12:39 UTC: staging back. Every QA REG rule is now off: WF 48 + RP WF 1, AR 8, RP process 1; AP processes were already off. Note: GET /workflow/rules ignores page= and returns only the first 50. Waiting for the user before resuming Phase 1.
- 13:42 UTC: the session restarted at about 13:18 and the lanes stopped (BP had BP-05,07–11,14,21,32 PASS by then). Staging up. Resumed BP, AR and WF.
- 13:49 UTC: **WF lane DONE**: 26 PASS, 10 FAIL, 6 BLOCKED, 4 INCONCLUSIVE; all rules off. New F-WF-5 (rules list API returns 50 and pages only with skip/take; screen fine; API-only, may defer). NDC-2321 fixed for WF field updates. RP lane resumed for RP-06, 25, 27, 28, 30 plus rechecks of F1 and F2.
- WF-46 → PASS (user: workflow access is per profile by design).
- **RP lane DONE:**
  - RP-06 PASS, RP-25 BLOCKED (Create Record action = F-WF-1), RP-27 INCONCLUSIVE, RP-28 PASS (setup), RP-29 BLOCKED, RP-30 FAIL (RP-F1 also on Deals). F1 and F2 rechecked: still fail.
  - Gaps 2.7 and 2.8 look built: per-process rejection reasons, and review event functions on screen.
  - The lane's "everything on create stopped" claim is too broad: WF-01 and WF-05 Field Updates on create ran today. What stopped is the execution log, plus Task, Create Record, Owner and Webhook actions, plus approval and review requests.
- **14:18 UTC: staging hangs again.** The QA REG RP processes ("Leads main", "Deals") may still be on; a background job switches them off when staging is back.
- **BP lane stopped about 14:00 UTC (outage):**
  - 25 PASS, 2 FAIL (BP-04 → F-BP-2, BP-19 → F-BP-1), 9 NOT RUN (12, 15, 16, 17, 18, 26, 31, 33, 35, 36).
  - F-BP-1 (High): no workflow runs after any transition, a regression of NDC-2420. F-BP-3: Tia button covers Publish.
  - Blueprint After actions, the 1-minute SLA and the timed transition work, so blueprints aren't hit by the 28 Nov break.
  - Still active: 12 QA REG BP blueprints and 2 BP workflow rules. off4.js is queued to switch them off when staging is back.
- **AR lane stopped about 14:15 UTC (outage):**
  - 25 PASS (incl. AR-31 by user decision), 2 FAIL (F1, no owner on import), 4 INCONCLUSIVE (22, 23 FAIL candidate follow-up task, 32), AR-12 NOT RUN (web form needs a layout).
  - Retests fixed: NDC-2419, 2714, 2298, 2411, 2321.
  - "UI01b" may still be on (off5.js queued). Test user 1 was suspended and reactivated.
  - Executions log has a row 1 Dec 13:15 UTC, the first since 28 Nov. Recheck F-WF-2 in Phase 3.
- 14:41 UTC: API fully back. All leftovers switched off (RP 2, BP 12 + 2 WF, AR UI01b). Resumed BP (10 cases) and AR (12, 23, 32, 15).
- 14:53 UTC: **AR lane DONE**: 25 PASS (incl. AR-31 by decision), 3 FAIL (F1 ×2, AR-23 follow-up task not created), 3 INCONCLUSIVE, AR-12 BLOCKED (hosted web form 404). Rules all off; web form 4129a5c2 to clean up.

## Phase 1: DONE 1 Dec 2026 (about 15:20 UTC)
| Group | PASS | FAIL | BLOCKED | INCONCL. | Total |
|---|---|---|---|---|---|
| AR | 27 | 3 | 1 | 1 | 32 |
| RP | 11 | 3 | 14 | 2 | 30 |
| WF | 25 | 10 | 7 | 4 | 46 |
| AP | 9 | 1 | 24 | 0 | 34 |
| BP | 30 | 2 | 1 | 3 | 36 |
| **All** | **102** | **19** | **47** | **10** | **178** |
(RP-05-recheck and RP-13-recheck rows in results.jsonl are extras, not counted.)
**Findings so far (not filed):**
- **High:**
  - F-WF-1: only Field Update and Tags actions run since 28 Nov 19:47.
  - RP-F1: no review request is created (Leads and Deals).
  - F-BP-1: no workflow runs after a transition, a regression of NDC-2420.
  - NDC-3388 (already filed): no approval request.
- **Medium:**
  - AR-F1: import leaves no owner.
  - AR-23: follow-up task not created (likely F-WF-1).
  - RP-F2: review runs on edit.
  - F-WF-2: no execution log since 28 Nov (one row on 1 Dec 13:15).
  - F-WF-3: chaining stopped.
  - F-BP-2: delete blueprint with records fails silently.
- **Low:**
  - F-WF-4: duplicate-condition check depends on order.
  - F-WF-5: rules list API returns 50 (API only, defer).
  - F-BP-3: Tia button covers Publish.
  - AR 500-instead-of-400 note.
- **Question:** F-BP-4, whether the CRM blueprint check accepts a Desk permission.
**Gap list NDC-2294 is out of date.** These now look built:
- WF triggers Note and Score, 10 conditions, Meeting, Call, Function and Create Connected Record, scheduled Field Update and Owner
- review event functions and per-process rejection reasons
**Retests fixed:** NDC-2419, 2714, 2298, 2411, 2321 (AR + WF), 2296, 2297, 2391, 3052, 3217, 3011, 2729, 2730. Still open: NDC-2510.
**Cleanup notes:**
- Validation rule "QA REG BP 12 VR amount" and formula reg_fx on QA REG Custom.
- Web form 4129a5c2.
- Contact and subscription from the BP-35 convert.
- Records locked by review or approval need a reset first.
- Report (Phase 1) published: https://claude.ai/artifact/AyM3TsWP6GbCabp4v5VDJx, built by scripts/make-report.js from out/results.jsonl. Totals from the log: 102 PASS, 19 FAIL, 47 BLOCKED, 10 INCONCLUSIVE.
- User asked: retest every FAIL and BLOCKED case at 10 PM local (20:00 UTC) and update the report. Session cron aa40fbe6 is set for 1 Dec 21:59 local; it only fires if this Claude session is still open.

## 10 PM retest (started 20:00 UTC, 1 Dec)
- Staging UP. Probe: newest approval request still 28 Nov 19:47; newest executions row still 1 Dec 13:15.
- 66 cases to retest: AP 25, RP 17, WF 17, AR 4, BP 3. WF, RP and AP lanes resumed (3 at once); AR and BP are queued until a slot frees up.
**10 PM retest DONE (about 20:45 UTC).** All 66 retested, nothing fixed, no new regressions: AP 1 fail + 24 blocked (NDC-3388), RP 3 fail + 14 blocked (RP-F1, RP-F2), WF 10 fail + 7 blocked (F-WF-1/2/3, NDC-2510), AR 3 fail + 1 blocked (AR-F1, AR-23), BP 2 fail + 1 blocked (F-BP-1, F-BP-2). Totals unchanged 102/19/47/10.
- New details: switching a review process off does not unlock REVIEW_LOCKED records (cleanup needs a server-side release); AR-12 web form share link opens blank (possible finding, check with the web form owner).
- New leftovers: ~12 QA REG WF leads + inactive rule "QA REG WF 22 pm probe"; new RP/AP/AR/BP retest records (IDs in state-*.json).
- All QA REG items verified off through the API. Report v2 republished with a "10 PM retest" section (same link). Nothing to Plane.

## Phase 3 Desk check (started 2 Dec)
User: "run the Desk check first, then phase 2". Lanes: WF (F-WF-1..5, AR-23), BP (F-BP-1..4), AP (NDC-3388 + review scope); AR (AR-F1, AR 500, AR-12) queued. Output: desk-check-<GROUP>.md per lane, scope per finding (Both / CRM screen / CRM service / By design) + Keep-working-on-Desk case IDs. Guard prefix "QA REG DK ".
- 2 Dec: user asked to draft the Phase 1 bugs → bug-drafts.md (12 drafts D1–D12 + comment drafts for NDC-3388 and NDC-2510; deferred F-WF-5, AR 500; questions F-BP-4, AR-12). Not filed. Desk scope lines filled in after Phase 3.
- Bug drafts page published: https://claude.ai/artifact/6qorod8j2BEcRuFoUyfhiK (scripts/make-drafts-page.js builds bug-drafts.html from bug-drafts.md; republish same path after Desk scopes are filled).
- 2 Dec ~07:30 UTC Desk check results so far:
  - AP lane (desk-check-AP.md): at about 07:27 UTC the workflow service caught up. Approval requests, review items and executions from 28 Nov to 1 Dec now exist, back-dated. NDC-3388 and RP-F1 look like a processing stall, not lost work, so the AP and RP blocked cases need a rerun. Desk has no approval or review processes (scope CRM only (service)); Desk ticket approvals worked throughout.
  - WF lane (desk-check-WF.md): F-WF-1 Both (Desk Add Tags, Webhook, Owner, Task and Create Record don't run either); F-WF-3 Both; F-WF-4 Both (Desk refuses both orders); F-WF-5 Both (API, deferred); AR-23 Both. **F-WF-2 withdrawn for CRM**: `limit=` returns an old set and `recordId=` is always empty; use `ruleId=&take=`. WF-42 → PASS. NEW: Desk writes no execution rows since 30 Nov 12:28 (Desk only).
  - My probe: lead "R1 pm" (20:05 last night) now has owner A, with the row dated 20:01:58. Lead "R1 am" (07:36 today): field update immediate; owner change and row not yet. Rechecking in 30 min (lead a419d94d, rule R1 recheck is off).
  - Unknown active Desk rule "QA REG DK 1 WF priority" (QA PA Dept 1, 07:26). Probably the BP lane; confirm it is off at the end.
- BP lane Desk check done (desk-check-BP.md):
  - F-BP-1: Both apps.
  - F-BP-2: CRM only (screen). Desk shows "Can't delete… Revoke tickets".
  - F-BP-3: CRM only (screen).
  - F-BP-4: Both apps (shared permission check). CRM perm metadata.blueprint.manage is held only by CRM Admin, yet Mahmoud Samy (desk:blueprints:manage only) can manage CRM blueprints; still needs a CRM-only user to prove it.
  - NDC-3388: CRM only (service).
  - "QA REG DK 1 WF priority" was the BP lane's rule; it is now off.
- Leftovers on Desk (QA PA Dept 1): blueprints QA REG DK 1 and 5 (inactive; tickets in progress, revoke before delete); 3 tickets; "QA REG DK 5 approval" has a pending approval (Test User 1).
- The BP lane also ran the WF lane's out/dk-2.js once by mistake: an extra Desk rule 606d6ae9 plus test tickets (rules switched off). Add them to cleanup.
- **Phase 3 Desk check DONE (2 Dec, about 07:50 UTC).** AR lane (desk-check-AR.md): AR-F1 is CRM only (service), still no owner after the catch-up, and the web-form lead has no owner either (AR-12 → FAIL); AR-23 tasks were created late at 21:22, Both through the backlog; AR 500 Both (API, deferred); Desk assignment uses its own /desk/assignment-rules.
- Bug drafts v2 (bug-drafts.md; v1 kept as bug-drafts-v1.md):
  - D1, D3, D4, D6, D7, D8 (Desk-only log), D9, D10, D11, D12, D13 (F-BP-4).
  - Old D2 and D5 merged into the NDC-3388 comment; old CRM D8 withdrawn.
  - Page republished (v2).
- Waiting on the R1 am recheck (~08:07) to say whether processing is live now. Then rerun the AP and RP blocked cases, then Phase 2.
- Desk leftovers from the AR lane: rule "QA REG DK c" (off, QA AO Dept B); 7 tickets QA REG DK a/b/c/d/e/b2/d2; CRM lead 9aa21820.
- **Filed 2 Dec ~07:55 UTC (user: "file the 11 failed cases"):** all Bug, Sprint 18, three assignees as NDC-3388.
  - D1 → NDC-3396 (High, CRM + Desk)
  - D3 → NDC-3397 (High, CRM + Desk)
  - D4 → NDC-3398 (Medium, CRM)
  - D6 → NDC-3399 (Medium, CRM)
  - D7 → NDC-3400 (Medium, CRM)
  - D8 → NDC-3401 (Medium, Desk)
  - D9 → NDC-3402 (Medium, CRM + Desk)
  - D10 → NDC-3403 (Medium, CRM)
  - D11 → NDC-3404 (Low, CRM + Desk)
  - D12 → NDC-3405 (Low, CRM)
  - D13 → NDC-3406 (Medium, CRM + Desk)
  - Relates-to links: 3396↔3388, 3396↔3402, 3397↔2420, 3400↔3399.
  - No screenshots attached: the Plane API key expired 1 Dec.
  - Comments for NDC-3388 and NDC-2510 not posted.
- **2 Dec 08:08 UTC: processing has stalled again.** Lead R1 am (a419d94d, created 07:36) still has no owner change and no execution row after 32 min. The newest execution row in the tenant is 1 Dec 21:23 and the newest approval request 1 Dec 21:20. The 07:27 catch-up cleared the old backlog only.
- Comments posted 2 Dec:
  - NDC-2510 (comment b863d67a, retest still failing)
  - NDC-3388 (comment 450b6e0d: stall, catch-up, stalled again, asks)
  - Both comments say "(attached)" for images that aren't uploaded yet. The Plane API key expired; waiting for a new key from the user.
- Evidence images ready in evidence/plane/. scripts/evidence-card.js renders annotated screenshots and table cards.
- NDC-3400 premise changed after the catch-up: the records now have requests with Approve/Reject. The RP lane is running RP-19/RP-20 (switch off with Release / Reject all) to decide whether to reword or cancel it.
- 2 Dec ~08:30 UTC RP lane results:
  - RP-20 (Release unreviewed): FAIL. Requests are marked unreviewed, but the records stay Pending for Review / Frozen and edit returns 422.
  - RP-19 (Reject all): BLOCKED, no live requests.
  - RP-05 re-marked FAIL: new leads at 08:08 still have no review request.
  - NDC-3400 reworded to the Release failure (title + description updated 08:29).
  - Screenshots NDC-3400-*.png and NDC-3399-*.png ready.
  - Still locked: the 13 released leads plus 005860a6 and 38a7b872.
- 2 Dec ~08:45 UTC: new Plane key (secret-key-1796199397678.csv, expires 2 Mar 2027). scripts/plane-attach.js now picks the newest key.
  - 28 screenshots attached to NDC-2510, 3388, 3396, 3397, 3398, 3399, 3400, 3401, 3402, 3403, 3405, 3406 (list in out/attached.txt).
- Ticket updates:
  - NDC-3396 and 3402: fields named correctly ("WF" / "Action").
  - NDC-3401: retitled. CRM Execution History has also stopped since 1 Dec 21:23, probably the NDC-3388 stall. Added to the CRM module.
- **NDC-3404 is WRONG** (WF lane, 2 Dec): the editor saves the two conditions fine. The API test had sent condition 1 twice, so the refusal was correct; the Desk refusal was the same mistake. Only a minor gap is left (the swapped-order duplicate is not caught). Waiting for the user's decision to cancel or rewrite it. F-WF-4 in findings-WF.md and desk-check-WF.md still to correct.
- New leftovers from the WF lane: CRM leads "QA REG WF R1 shot" and "35 shot"; Desk rule "QA REG DK 0 control2" (inactive); tickets "QA REG DK 0 shot/shot2/vis" (#7800).
- NDC-3404 cancelled with a comment (2 Dec 08:49); WF-17 → PASS in results.jsonl; F-WF-4 withdrawn in findings-WF.md and desk-check-WF.md.

## Phase 2 Order + E2E (started 2 Dec 09:08 UTC)
User: "start phase 2". Processor still stalled at 09:06 (newest exec 1 Dec 21:23). Two lanes:
- RP lane = Leads: OR-01..11, 13..18, 21, 22, E2E-1/2/3/5 (state-OR-leads.json)
- BP lane = Deals/Tasks: OR-12, 19, 20, E2E-4 (state-OR-dt.json)
Steps needing a request or decision → BLOCKED "processor stall (NDC-3388)". Findings → findings-OR.md.
- **Phase 2 DONE (2 Dec ~09:45 UTC).** 27 cases: 12 PASS, 1 INCONCLUSIVE, 14 BLOCKED (processor stall), 0 FAIL.
  - PASS: OR-04, 07, 09 (pending half), 10, 11, 12, 13 (pending half), 14, 15, 16, 18, 22.
  - INCONCLUSIVE: OR-21.
  - BLOCKED: OR-01, 02, 03, 05, 06, 08, 17, 19, 20, E2E-1..5.
  - New: OR-F1, API-only negate dropped (not filed); OR-F2 note.
  - All QA REG OR items off. Processor still stalled at 09:27.
- **2 Dec ~09:50 UTC: processor LIVE again.**
  - Execution rows at 09:37–09:49 and approval requests at 09:39 (Phase 2 records, processed late).
  - Live test 09:53 on lead 5169b96c: owner assigned in 26 s, and the execution shows FieldUpdate, OwnerAssignment, Task and CreateRecord all Succeeded. The task exists and custom record 7ee2eedf was created.
  - So NDC-3396 (Task / Create Record never run) may be FIXED by a deploy at about 09:40. The 07:36 and 08:01 runs dispatched only FieldUpdate + Owner.
  - Next: rerun the blocked cases and retest the filed tickets.

## Rerun after processor recovery (started 2 Dec ~10:00 UTC)
User: "go ahead rerun the blocked cases and retest the tickets". Lanes:
- WF: WF non-pass + NDC-3396, 3401, 3402, 2510
- AP: all AP non-pass + NDC-3388
- RP: RP non-pass + NDC-3399, 3400 + Leads OR/E2E blocked
Queued: BP (BP-04, 15, 17, 18, 19, 36 + OR-19, OR-20, E2E-4 + NDC-3397, 3403, 3405, 3406); AR (AR-12, 20, 22, 23, 26 + NDC-3398).
- WF lane rerun done (~10:20 UTC): 14 of 19 PASS.
  - FAIL: WF-14 (no audit entry, NDC-2511), WF-35 (chaining).
  - BLOCKED: WF-28 (no portal), WF-39 (needs review).
  - INCONCLUSIVE: WF-03 (no Clone).
  - Tickets:
    - NDC-3396 PARTIAL: CRM all actions run; Desk Add Tags logs Succeeded but the ticket has Tags (0).
    - NDC-3401 FIXED.
    - NDC-3402 STILL FAILS (CRM + Desk).
    - NDC-2510 PARTIAL: run time now fails with a clear 422 and no task; save still accepts the invalid status.
  - NEW F-WF-6 (Medium): a workflow-created task (and AR follow-up task) doesn't show in the record's Activities (0); there is no related_record_id.
  - Cleanup: WF-31 convert made a contact, account and deal; Desk task and contact.
- BP lane started.
- RP lane rerun done (~10:28 UTC):
  - Processor live 09:40–10:13, then stalled again (newest execution 10:12:50).
  - 14 RP PASS (05, 07, 08, 09, 10, 12, 14, 16, 18, 20, 21, 25, 27, 30).
  - FAIL: RP-13 (NDC-3399 still).
  - INCONCLUSIVE: RP-17 (no claim endpoint), RP-24 (API create not held).
  - BLOCKED: RP-19, RP-29 (no webhook receiver), OR-01/02/03/05/06/08/17, E2E-1/2/3/5 (new stall). OR-21 not rerun.
  - **NDC-3400 FIXED:** Release unlocks the records, and yesterday's 13 can be edited now. NDC-3399 STILL FAILS.
  - Locked leads 6fbf5b4f and 64dda75e have no request. Deals RP switched off with Release.
- AR lane started. Watcher for a processor restart is running.
- AR lane rerun done (10:32–10:39 UTC; the processor was running then, so it is intermittent):
  - PASS: AR-12 (web form owner set), AR-23 (follow-up task in 13 s, shown in Activities).
  - FAIL: AR-20, AR-26 (import no owner).
  - INCONCLUSIVE: AR-22.
  - NDC-3398 PARTIAL: web form fixed, import variants still have no owner.
  - F-WF-6 does NOT apply to AR follow-up tasks (Activities (1)), so it is workflow Task action only.
- AP lane rerun done (~11:20 UTC):
  - 18 PASS. FAIL: AP-04 (intermittent stall), AP-14 (level-2 Manager approver 403). INCONCLUSIVE: AP-09, AP-28, AP-34.
  - NDC-3388: works in 14–18 s while the processor runs; stalled again 10:18–10:35. Still open (intermittent). Screenshot: retest-NDC-3388-record-approver.png.
  - NEW F-AP1 (Medium): a user whose profile can't approve can be chosen as approver; the record then waits forever (403, no fallback to the admins).
  - Notes: the final Task action was not created for approvals made during the stall; the old request still reads approved after a status reset.
- BP lane rerun done (~11:40 UTC):
  - Cases:
    - PASS: BP-17, OR-19, OR-20, E2E-4.
    - FAIL: BP-19, BP-04, BP-36.
    - BLOCKED: BP-18.
    - INCONCLUSIVE: BP-15.
  - Tickets:
    - NDC-3397 PARTIAL: fixed on Desk, still fails on CRM.
    - NDC-3403 PARTIAL: the reason is now shown, but the dialog text is wrong and there is no Revoke.
    - NDC-3405 STILL FAILS.
    - NDC-3406 STILL FAILS.
  - CRM screens slow from ~10:50 (loads over 150 s).
  - "QA REG OR BP" is still active (the RP lane's Leads journeys are running); check it is off at the end.
- **RERUN DONE (2 Dec ~11:45 UTC).** All 205 cases: 182 PASS, 11 FAIL, 8 INCONCLUSIVE, 4 BLOCKED. All QA REG items are off (AR, RP, AP, WF CRM + Desk, BP), checked by the API.
  - FAIL: AP-04, AP-14, RP-13, WF-14, WF-35, AR-20, AR-26, BP-04, BP-19, BP-36, OR-03.
  - INCONCLUSIVE: AP-09, AP-28, AP-34, RP-17, RP-24, WF-03, AR-22, BP-15.
  - BLOCKED: RP-29, WF-28, WF-39, BP-18.
  - Tickets:
    - FIXED: 3400, 3401.
    - PARTIAL: 3396 (Desk Add Tags), 3397 (CRM still fails), 3398 (import still fails), 3403 (dialog), 2510 (save).
    - STILL FAILS: 3399, 3402, 3405, 3406.
    - 3388: intermittent.
  - New findings (not filed): F-WF-6 (workflow task not in Activities), F-AP1 (approver without permission waits forever), OR-F3 (record-owner approver gets the API caller; repeat of B-05 from 19 Oct).
  - Decision for the user: AP-09 (an admin approving their own submission).
- **Phase 3 COMPLETE (2 Dec ~12:30 UTC):** new findings F-AP1, OR-F3 and F-WF-6 are all CRM only (service); details in desk-check-new.md. Desk side notes (not drafted): the blueprint approval step accepts an approver outside the department (24 Nov related); a ticket closes while its approval is pending (NDC-3287 area).
- **Phase 4:** report rebuilt by scripts/make-report.js (v1 kept as make-report-v1.js). It covers all 205 cases, the ticket retest table, the drafts, decisions, the CRM vs Desk differences and the stall timeline. Republished to the same artifact.
- **Filed 2 Dec ~12:27 UTC:** F-AP1 → NDC-3444, OR-F3 → NDC-3445, F-WF-6 → NDC-3446. All Medium, Bug, Sprint 18, CRM module, three assignees, evidence attached. Links: 3445↔3388, 3446↔3396.

## Soak test + Phase 5 cleanup (started 2 Dec ~13:05 UTC)
- **Soak:** CRM rule "QA REG WF SOAK" (ead778b2; first name starts with "QA REG WF SOAK" → Field Update + Owner Assignment to Mahmoud Mohamed) is ACTIVE.
  - Background loop (task bdk38dbuk) runs out/soak-probe.js every 15 min, 96 probes: create a lead, time the owner change (stall if none within 180 s), delete the lead. Log: out/soak.jsonl. Stops after 3 failed creates in a row (no sign-in retries).
  - First probe at 13:01: owner set in 12 s.
  - It runs only while this session stays open. Delete the rule after the soak ends.
- **Cleanup lanes:** RP lane = CRM (records, then config, restore Samy's manager, baseline compare; log out/cleanup-crm.log). WF lane = Desk (log out/cleanup-desk.log). Soak items are excluded.
- **Phase 5 cleanup DONE (2 Dec ~14:00 UTC).**
  - Desk (out/cleanup-desk.log): 0 QA REG DK left. Deleted: 32 tickets, 10 WF rules, 4 blueprints, 1 assignment rule, 1 contact, 2 tasks, 1 tag; 1 approval cancelled.
  - CRM (out/cleanup-crm.log), deleted:
    - records: 700 leads, 23 deals, 37 tasks, 4 contacts, 4 subscriptions, 9 custom
    - config: 61 WF rules, 1 action, 16 AR, 4 RP, 6 AP, 22 blueprints, the web form, the VR, the reg_fx field, the QA REG Custom module, 4 of 5 layouts
    - unlocked first: 38 locked records
    - Samy's reporting manager restored to none
  - Left over:
    - layout "QA REG Layout OR" on Leads (912edf70): refused, "1 record still uses this layout", probably a record in the Recycle Bin
    - 2 Standard Deals pipelines (770eb094, d7c21180): cannot be deleted
    - Recycle Bin: CRM 870 QA REG items, Desk 49; not purged
  - Baseline: non-QA matches on both apps. New non-QA items "Quick Action(s) Check" (someone else's).
  - Kept: the soak rule.
  - Older leftovers listed only (QA AEO, QA LF, QA FX Matrix modules).
- **Soak test DONE (2 Dec 13:01 → 3 Dec 13:02 UTC):** 98 probes, 95 OK, 3 STALL (3 Dec 12:31, 12:46, 13:02).
  - Owner time when OK: median 11 s, p90 22 s, max 81 s (twice).
  - The processor stalled again from about 12:17 UTC on 3 Dec (newest execution 12:17:13).
  - The soak rule ead778b2 was deactivated and deleted, and all probe leads deleted. NDC-3388 still intermittent: the go-live blocker.
