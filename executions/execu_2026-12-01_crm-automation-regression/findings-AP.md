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
