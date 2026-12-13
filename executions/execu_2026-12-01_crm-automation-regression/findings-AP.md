# AP (Approval Process): findings, 1 Dec 2026
**No new bug drafts.** The only failure is NDC-3388 (already filed). It matches the workflow background-processing outage the other lanes see from 28 Nov 19:47 UTC: the record gets approval_status pending_approval and an `__approval_instance_id__`, but the instance returns 404 and the state is "none". Rechecked at the start and end of the run (1 Dec); the newest queue item is still 28 Nov 19:47 UTC.
Results: PASS 10 (AP-01, 02, 03, 10, 11, 13, 23, 24, 33 + AP-23 partial), FAIL 1 (AP-04 = NDC-3388), BLOCKED 24 (all decision, notification, takeover and Deals/Tasks decision cases). Several cases have earlier lines in out/results.jsonl from before the pause; the last line per case is the verdict.
**Notes (not bugs):**
- There's no reorder control on the Approval Processes list (only Edit / Delete and the status switch). Priority exists only in the API, so "first matching process wins" can't be arranged from the screen. Possible gap; compare with the Zoho docs in Phase 3.
- The Leads Create form's "Full Name" box saves into **first_name** (Standard layout). A rule on Last Name therefore never matches a lead typed on screen. Expected product behaviour, but a trap for test setups.
- The process editor resets the operator to "equals" and clears the value when the field is changed. That's normal.
- The save-time check names a missing process admin first. With no approver and no admin, only the admin message shows.
- /my-approvals rendered blank in one headless run. Not confirmed; recheck once NDC-3388 is fixed.
**Desk mirror check (Phase 3):** `/workflow/approval-processes` returns the same list with the desk and crm app keys, so this is shared-service data. NDC-3388 is very likely "Both apps". Check Desk approvals (the NDC-2871 area) for new requests after 28 Nov.
## 10 PM retest (1 Dec 2026, staging up from 20:00 UTC)
- **Live NDC-3388 check:** switched on QA REG AP L1 (Leads, Create & Edit). Mahmoud Samy created two matching leads:
  - **QA REG AP 04 10pm** through the API (b8 id in state-AP.json `ap04_10pm`).
  - **QA REG AP 04 screen 10pm** on screen (c13b57af).
  - Both got approval_status pending_approval and the screen shows "Pending approval / Locked while awaiting approval".
  - Their `__approval_instance_id__` values (371171af… and the screen one) return 404. The state is "none" with no approvers.
  - Neither appears in the approval queue or in Mahmoud Mohamed's My Approvals. The newest queue item is still **28 Nov 2026 19:47 UTC**.
  - The process was switched off again right after.
- **Verdicts:** AP-04 FAIL (NDC-3388 still). AP-05..09, 12, 14..22, 25..32 and 34 BLOCKED ("10 PM retest: NDC-3388 still, no approval request").
- No new findings. All QA REG AP processes (L1, DEALS, TASKS) are inactive.
## 2 Dec rerun (10:00–11:15 UTC, processor live again)
**NDC-3388 retest: DELAYED / intermittent (keep open).**
- 10:04:04 UTC: screen lead "QA REG AP 04 screen 2dec" (f8017866). The request was on the record after 14 s, in the queue after 17 s and in Mahmoud Mohamed's My Approvals after 18 s. The record showed "Waiting for your response · Respond" (evidence/plane/retest-NDC-3388-record-approver.png).
- **Stalled again about 10:18–10:35 UTC.** Leads created at 10:18 and 10:20 stayed "Pending approval" with no request for about 15 minutes. No workflow execution was logged from 10:12:50 to 10:39. The requests arrived at 10:35 (approver bell 10:35:25).
- Note: approvals done during that window (10:15 screen approve, 10:35 delegate and takeover) ran their Field Update final action, but the final **Task** action was never created. Approvals outside the window created the task. Possible lost async actions; recheck when stable.
- Results: 18 PASS, 2 FAIL (AP-04 intermittent, AP-14), 3 INCONCLUSIVE (AP-09, AP-28, AP-34; the staging screens stopped loading from about 10:45 UTC).

### F-AP1 (Medium, draft, NOT FILED)
**Title:** Approval Process | A user whose profile can't approve can be chosen as an approver, and the record then waits at that level forever
**Set up:** QA REG AP L1 on Leads, Level 1 = Mahmoud Mohamed (CRM Admin), Level 2 = mahmoud.mahamed1515 (Manager profile). Saved without any warning.
**Steps:** 1. Mahmoud Samy creates "QA REG AP 14 two levels". 2. Mahmoud Mohamed approves Level 1. 3. mahmoud.mahamed1515 opens the record and approves.
**Actual:**
- After Level 1 the record moves to Level 2 with mahmoud.mahamed1515 as the current approver (isCurrentApprover true).
- But canApprove is false, with blocked reason "missing_permission", and approving returns 403 "Missing required permission 'workflow:approval:act'".
- The record waits at Level 2 until a process admin takes it over.
- The same happens for a User-profile approver (Mahmoud Samy as approver: canApprove false, missing_permission).
**Expected:** The approver picker offers only users who can approve, or saving warns. Or, when the resolved approver can't act, the request goes to the process admins as the fallback, as the settings text promises ("fallback approvers when a level resolves to nobody").
**Evidence:** record 24e92b52 (history submitted → stage_approved@1 → final_approved by admin takeover).
**Applies to:** CRM approval processes (shared workflow service; Desk doesn't use approval processes).

### Notes (not drafted)
- AP-09: a CRM Admin approver can approve a record they submitted (no block). In Oct (D-06) this was treated as allowed for approval-admin profiles. It needs your decision; it can't be tested with a non-admin because the User profile can't act on approvals at all.
- AP-22: after a status reset, approval_status is not_submitted, but the old instance still reads state "approved".
- AP-19: the approval webhook has no signature header (review webhooks were signed by NDC-2538). Retries not tested.
- Work Queue for the approver: no approvals section in view, `/my-approvals` blank, and once "Couldn't load the work queue" (then it loaded). Recheck when the screens load again.
