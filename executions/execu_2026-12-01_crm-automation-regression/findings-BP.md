# Blueprint (BP) lane: findings, 1 Dec 2026 (stopped again: staging 502 on sign-in at about 14:00 UTC)
**Progress:** 27 of 36 cases recorded. **PASS (25):** BP-01, 02, 03, 05, 06, 07, 08, 09, 10, 11, 13, 14, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30, 32, 34. **FAIL (2):** BP-04, BP-19. **Not run (9):** BP-12, 15, 16, 17, 18, 26, 31, 33, 35, 36.
**Still active (couldn't switch off because of the outage), switch off first when staging is back:**
- QA REG blueprints: BP 01 Leads screen, BP 05 Leads runtime, BP 19, BP 20, BP 23 parallel, BP 24 automatic, BP 25 sla, BP 27 first, BP 27 second, BP 28 Deals stage, BP 29 Tasks priority, BP 30 Custom stage
- Workflow rules: "QA REG BP 19 WF title" and "QA REG BP 20 WF send back" (Leads, On Edit, guarded by "QA REG BP 19/20")
- IDs are in out/state-BP.json. The last script (bp-b16: reg_fx formula field, validation rule, BP 12 blueprint on QA REG Custom) failed at sign-in, so probably nothing from it was created. Check.
## Findings
**F-BP-1: Blueprint | Workflow rules don't run after any blueprint transition (BP-19; regression of NDC-2420). Proposed High.**
- Set-up: Leads blueprint "QA REG BP 19" (chat → web needs Email; web → referral needs nothing), and an active workflow rule On Edit (Recurring), criteria First Name starts with "QA REG BP 19", action Field Update Title = "QA REG BP19 WF ran".
- Control: editing the lead normally fires the rule; Title is set within about 3 s.
- Actual: after the chat → web transition (Email filled) the Title stays empty after 15 s. Re-run on a new lead: chat → web (required field) gives no Title, and web → referral (no required fields) gives no Title after 24 s either.
- NDC-2420 said workflows didn't run after transitions with required fields. Now they don't run after any transition.
- Not caused by the wider 28 Nov background failure: the same Field Update workflow runs on a normal edit. The executions log is empty in every case.
- Expected (Zoho): a field change made by a blueprint transition triggers On Edit workflow rules, the same as a normal edit.
- Leads: 2nd run on QA REG BP 19 b; IDs in out/state-BP.json (l19, l19b). **Shared service:** check the same on a Desk ticket blueprint before filing (§4).
**F-BP-2: Blueprint | Deleting a blueprint that still has records fails without any message, and the dialog promises something else (BP-04). Proposed Medium.**
- Settings → Blueprint, row ⋮ → Delete on a blueprint with 1 lead in progress. The dialog says "Records keep their current stage but stop being governed. This cannot be undone."
- Clicking Delete closes the dialog with no message, and the blueprint stays. The server answers 409 BLUEPRINT_IN_PROGRESS: "has 1 record(s) in progress, so it cannot be deleted. Revoke those records first."
- Expected: show the server's reason (or block in the dialog) and don't promise that records will be released. Seen twice on screen.
- Evidence: evidence/ui/BP/bp-04-delete-dialog.png, bp-04-after-delete2.png. Minor extra: after deleting a blueprint with no records (204), the list still showed it until reload.
**F-BP-3: Blueprint designer | The "Ask Tia" button covers the Publish button (BP-C2, confirmed). Proposed Low.**
- In the designer, the floating "Ask Tia" button sits over the middle of Publish at 1366×768, 1600×900 and 1920×1080 (document.elementFromPoint at Publish's centre = "Ask Tia"). A normal click on Publish lands on Tia.
- Evidence: evidence/ui/BP/bp-c2-*.png.
**Notes (not bugs, or not confirmed):**
- BP-C1: reopening an existing blueprint sometimes shows an empty "New blueprint" designer. 1 of 6 opens after staging came back (2 before the first outage). Probably tied to the instability; not filed.
- BP-C3: after Execute, the record page kept the old state for over 8 s once. In a second check it updated within 10 s. Slow, not confirmed as a bug.
- Publish doesn't switch a blueprint on; the list switch does that (TAVI behaviour, written down in BP-02).
- API-only: a blueprint with an unnamed transition is accepted by POST (the screen blocks it). Per the user's rule this is a note, not a bug.
- Switching a blueprint off keeps the records already in it governed (BP-34, written down).
- Phase 0 baseline: the blueprint list needs `?includeInactive=true`; the baseline missed inactive blueprints.
## Wider workflow failure (lead's note) vs blueprint
Blueprint After actions run at transition time and work: Field Update, Create Task (owner = record owner), notification. SLA escalation (field update + notification) and automatic timed transitions also work. So the 28 Nov background failure doesn't affect them. Email and webhook delivery couldn't be seen (no inbox/log access): BP-15 and BP-17 not run.
