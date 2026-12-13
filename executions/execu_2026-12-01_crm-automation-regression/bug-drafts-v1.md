# CRM Automation regression: Phase 1 bug drafts (NOT FILED)
Drafted 2 Dec 2026 from findings-*.md after the 10 PM retest of 1 Dec, which confirmed every one. Nothing goes to Plane without the user's go.
**Format:** Plane descriptions are compact, labeled paragraphs only.
**Desk check (Phase 3) is running.** The "Applies to" and "Keep working on Desk" lines read "pending Desk check" until it returns.
**Common cause:** on NDC-Staging, from 28 Nov 2026 19:47 UTC, the shared workflow service stopped creating approval requests (NDC-3388) and review requests, and stopped running every workflow action except Field Update and Tags. It also stopped writing the execution log. D1, D2, D5 and D7 probably share this cause with NDC-3388, so they should be linked as "relates to".

---

## D1 (High): Workflow Rules | Only Field Update and Tags actions run; Task, Create Record, Owner Assignment, Webhook, scheduled and date-time actions do nothing
**Environment:** NDC-Staging CRM (staging-crm.taviportal.com), Leads; first seen 1 Dec 2026, still failing at the 10 PM retest.
**Steps:**
1. Settings → Workflow Rules → New rule on Leads, On Create. Condition: Full Name starts with "QA REG WF". Actions: Field Update (Title), Task, Owner Assignment (a user), Create Record.
2. Activate the rule.
3. Create a lead named "QA REG WF R1".
**Actual:** only the Title field update is applied.
- The lead shows Activities (0), the owner is unchanged after 3 minutes, and no record is created.
- Webhook (webhook.site receives nothing), scheduled Field Update (120 s) and a date-time rule (date + 60 s) also never run.
**Expected:** every action in the rule runs. Task, Create Record and Owner Assignment are shown as Succeeded in the execution rows up to 28 Nov 19:47 UTC.
**Notes:** blueprint after-transition actions still work. Same start time as NDC-3388.
**Cases:** WF-11, 12, 21, 24, 25, 27, 29 (blocked: WF-14, 20, 28, 31, 32).
**Applies to:** pending Desk check. Desk "Add Tags" dispatches show Failed from 30 Nov 12:14, so this is probably Both.
**Keep working on Desk:** pending Desk check.
**Evidence:** lead "QA REG WF R1 pm", rule "QA REG WF R1 recheck", plus a screenshot of the lead's empty Activities. Attach a fresh screenshot before filing.

## D2 (High): Review Process | A record is held "Pending for Review" and locked, but no review request is created, so it can never be approved or rejected
**Environment:** NDC-Staging CRM, Leads and Deals; still failing at the 10 PM retest on 1 Dec.
**Steps:**
1. Make an active review process on Leads. Rule: Full Name starts with "QA REG RP". Channel: Manual. Fields: Email and Phone. Reviewer: Mahmoud Mohamed.
2. As a standard user, create the lead "QA REG RP 05 screen2".
3. As the reviewer, open My Reviews, then open the lead.
**Actual:**
- The lead shows "Pending for Review / Frozen while under review", and Edit and Convert are refused.
- My Reviews is empty, the review history and queue are empty, and the process shows 0 pending.
- The record has no Approve or Reject.
- The same happens with API create, with Excel import, and on Deals.
**Expected:** a review request is created and the reviewer can approve or reject it from My Reviews or the record.
**Cases:** RP-05, RP-30 (blocked: RP-07..10, 12, 14, 16..21, 29).
**Applies to:** CRM, because Desk has no review process. The review engine sits in the shared workflow service, so the fix must be retested together with NDC-3388 (pending Desk check confirmation).
**Keep working on Desk:** pending Desk check.
**Evidence:** evidence/RP/rp-05-record-reviewer.png, evidence/RP/rp-05-myreviews-A.png.

## D3 (High): Blueprint | Workflow rules don't run after any blueprint transition (regression of NDC-2420)
**Environment:** NDC-Staging CRM, Leads; still failing at the 10 PM retest on 1 Dec.
**Steps:**
1. Make a Leads blueprint with transitions chat → web (Email required) and web → referral (no required fields).
2. Make an active workflow rule On Edit (Recurring). Condition: First Name starts with "QA REG BP 19". Action: Field Update, Title = "QA REG BP19 WF ran".
3. Create a lead and move it chat → web, then web → referral.
4. As a control, edit another matching lead normally.
**Actual:** after both transitions, Title stays empty after 24 s. On the normal edit, Title is set within about 3 s.
**Expected:** a field change made by a blueprint transition triggers On Edit workflow rules, the same as a normal edit. This works in Zoho, and NDC-2420 fixed it for transitions with required fields.
**Notes:** NDC-2420 covered only transitions with required fields; now no transition triggers the rule. It's not the same as D1, because the same Field Update rule still runs on a normal edit.
**Cases:** BP-19 (blocked: BP-18 / NDC-2659).
**Applies to:** pending Desk check. **Keep working on Desk:** pending Desk check.
**Evidence:** leads "QA REG BP 19 rt2" and "QA REG BP 19 rt ctrl". Take a screenshot of the Title before and after before filing.

## D4 (Medium): Assignment Rules | An imported lead is saved with no owner when the chosen assignment rule doesn't assign it
**Environment:** NDC-Staging CRM, Leads import; still failing at the 10 PM retest on 1 Dec.
**Steps:** Leads → Import. Choose an assignment rule that won't assign the row: an inactive rule, a rule whose only channel is API, a deleted rule, a rule with "Leave unassigned" where no entry matches, or a rule switched on less than about 90 s before. Import one lead.
**Actual:** the lead is created with Lead Owner "—" (seen 7 times across these variants).
**Expected:** the owner falls back to the user who imported, the same as an import with no rule. This also worked in the 18 Oct run (A-08).
**Cases:** AR-20, AR-26.
**Applies to:** pending Desk check. **Keep working on Desk:** pending Desk check.
**Evidence:** evidence/AR/ar-f1-lead-no-owner.png.

## D5 (Medium): Assignment Rules | The follow-up task set on a rule entry is not created when the entry assigns the record
**Environment:** NDC-Staging CRM, Leads; still failing at the 10 PM retest on 1 Dec.
**Steps:**
1. In an assignment rule entry, set a follow-up task (title, description, due in 1 day).
2. Import or create a lead that the entry assigns.
**Actual:** the lead is assigned to the right user, but no task is created, checked after 3 minutes (seen in 3 runs).
**Expected:** a follow-up task is created for the assigned owner.
**Notes:** probably the same cause as D1 (task actions stopped on 28 Nov 19:47). Retest after D1 is fixed.
**Cases:** AR-23.
**Applies to:** pending Desk check. **Keep working on Desk:** pending Desk check.
**Evidence:** take a screenshot of the lead's empty Activities before filing.

## D6 (Medium): Review Process | Editing a lead so it matches the review criteria puts it under review and locks it
**Environment:** NDC-Staging CRM, Leads; still failing at the 10 PM retest on 1 Dec.
**Steps:**
1. With an active review process (Full Name starts with "QA REG RP"), create the lead "QA REG XQ 13 plain". It isn't held.
2. Edit its Full Name to "QA REG RP 13 renamed" and save.
**Actual:** the lead becomes "Pending for Review" and locked. The same happens to a lead created while the process was off and edited later.
**Expected:** review runs only when the record is created (Zoho; agreed on 19 Oct). Editing an existing record never sends it to review.
**Cases:** RP-13.
**Applies to:** CRM only (Desk has no review process; pending Desk check confirmation). **Keep working on Desk:** none.
**Evidence:** records 5a5a52e0 and f4fa5c6e. Take before and after screenshots before filing.

## D7 (Medium): Review Process | Switching a review process off doesn't release the records it is holding; they stay locked
**Environment:** NDC-Staging CRM, Leads and Deals; found at the 10 PM retest on 1 Dec.
**Steps:**
1. Have a record held "Pending for Review" by a review process (see D2).
2. Switch the review process off in Settings.
3. Open the record and try to edit or convert it.
**Actual:** the record stays "Pending for Review" and locked. Edit and Convert are still refused, so the record is stuck for good.
**Expected:** switching the process off releases the records it holds, or asks the admin what to do with them, like the Release/Keep choice shown on deactivate.
**Cases:** found during the RP-05 retest.
**Applies to:** CRM only (pending Desk check confirmation). **Keep working on Desk:** none.
**Evidence:** leads e04ba5a9 and eb8c7f79, deal c55e24a2. Take a screenshot before filing.

## D8 (Medium): Workflow Rules | Execution History has had no rows since 28 Nov 19:47 UTC although rules still run
**Environment:** NDC-Staging CRM; still failing at the 10 PM retest on 1 Dec.
**Steps:** activate a Field Update rule and create a matching lead. The field is updated. Then open Execution History for the rule, or filter by the record.
**Actual:** no row. In the whole tenant there is one row after 28 Nov 19:47 UTC, from 1 Dec 13:15. Assignment runs and review holds write no rows either.
**Expected:** every rule run writes a row with its actions and their status.
**Notes:** probably part of the same 28 Nov stop as D1.
**Cases:** WF-42.
**Applies to:** pending Desk check. Desk wrote rows until 30 Nov 12:28. **Keep working on Desk:** pending Desk check.
**Evidence:** take a screenshot of the empty Execution History before filing.

## D9 (Medium): Workflow Rules | A rule whose update makes a second rule match doesn't trigger the second rule (chaining stopped)
**Environment:** NDC-Staging CRM, Leads; still failing at the 10 PM retest on 1 Dec.
**Steps:**
1. Rule A, On Edit: Field Update sets Lead Source = web.
2. Rule B, On Edit: condition Lead Source = web, Field Update sets Title.
3. Edit a lead so that rule A matches.
**Actual:** A sets Lead Source, but B doesn't run until the next manual edit.
**Expected:** B runs after A's update in the same save. It did on 20 Oct (Jam d4fdf053), and Zoho chains when the first rule is On Edit.
**Notes:** may be a side effect of D1. Retest after D1 is fixed.
**Cases:** WF-35.
**Applies to:** pending Desk check. **Keep working on Desk:** pending Desk check.

## D10 (Medium): Blueprint | Deleting a blueprint that still has records fails with no message, and the dialog promises the records will be released
**Environment:** NDC-Staging CRM, Settings → Blueprint; still failing at the 10 PM retest on 1 Dec.
**Steps:** Settings → Blueprint → on a blueprint with a lead in progress, open the row ⋮ menu → Delete → Delete.
**Actual:**
- The dialog says "Records keep their current stage but stop being governed. This cannot be undone."
- Delete closes the dialog with no message, and the blueprint and its lead stay as they were.
- The server refuses with 409 BLUEPRINT_IN_PROGRESS ("has 1 record(s) in progress… Revoke those records first"), but the screen never shows it.
**Expected:** the screen shows the reason (or blocks Delete in the dialog), and the dialog text matches what really happens.
**Cases:** BP-04.
**Applies to:** pending Desk check. **Keep working on Desk:** pending Desk check.
**Evidence:** evidence/ui/BP/bp-04-rt-dialog.png, evidence/ui/BP/bp-04-rt-after-1s.png.

## D11 (Low): Workflow Rules | Two conditions that start with the same criteria are refused as duplicates although they don't overlap
**Environment:** NDC-Staging CRM, Leads; still failing at the 10 PM retest on 1 Dec.
**Steps:** add two conditions to a rule and save:
- condition 1 = Full Name starts with "QA REG WF 17" AND Lead Source = web
- condition 2 = Full Name starts with "QA REG WF 17" AND Lead Source = chat
**Actual:** the save is refused with "The criteria of condition 2 is part of another condition (condition 1)". The same criteria with the parts swapped (Lead Source first) save fine and work correctly at run time.
**Expected:** both orders are accepted; only true duplicates are refused.
**Cases:** WF-17.
**Applies to:** pending Desk check (the check is in the shared service). **Keep working on Desk:** pending Desk check.
**Evidence:** take a screenshot of the error before filing.

## D12 (Low): Blueprint | The "Ask Tia" button covers the Publish button in the blueprint designer
**Environment:** NDC-Staging CRM, Settings → Blueprint designer, at 1366×768, 1600×900 and 1920×1080.
**Steps:** open a blueprint in the designer and click Publish.
**Actual:** the floating "Ask Tia" button sits over the middle of Publish, so the click opens Tia.
**Expected:** Publish is fully visible and clickable.
**Cases:** BP-C2.
**Applies to:** pending Desk check (Desk designer). **Keep working on Desk:** none.
**Evidence:** evidence/ui/BP/bp-c2-1366x768.png, bp-c2-1600x900.png, bp-c2-1920x1080.png.

---

## Updates to existing tickets (comment drafts, not posted)
**NDC-3388 (Approval Process, High):** "Retested 1 Dec 2026 at 20:00 UTC on NDC-Staging: still failing. Two new matching leads (one through the API, one on screen) go to Pending approval with an approval instance id that returns 404. Neither appears in the queue or My Approvals, and the newest queue item is still 28 Nov 19:47 UTC. Since that same minute, review requests aren't created, workflow actions other than Field Update and Tags don't run, and no execution rows are written. Likely one cause in the workflow service: see the drafts above. 24 approval regression cases are blocked by it." Desk scope comes from the Phase 3 check.
**NDC-2510 (workflow Task action with an invalid status):** "Retested 1 Dec 2026: still open. A Task action with status 'Bogus Status' is still accepted at save (WF-22)."

## Not drafted as bugs (decisions or deferred)
- **F-WF-5:** the rules list API returns 50 and ignores page and limit. It's API only and the screen lists every rule, so it's deferred under the user's API-only rule.
- **AR conditions:** an unknown or null condition kind returns 500 instead of 400. API only, so deferred.
- **F-BP-4:** question for the devs. A CRM User-profile account (Mahmoud Samy) can manage CRM blueprints, probably through a Desk permission (desk:blueprints:manage). Confirm with a CRM-only account first. The Desk check is looking at the permission keys.
- **AR-12:** the web form share link (`/embed/feedback/f/...`) opens a blank page and the public form API returns 404. Check with the web form owner first (NDC-1488 area).
- **Minor (WF-02):** after Deactivate from the list menu, the row shows "Active" until reload. Can be added to D1's area or dropped.
- **WF-46 / AR-31:** closed by the user as by design (profile access).
