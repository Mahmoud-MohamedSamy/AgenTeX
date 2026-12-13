# CRM Automation regression: bug drafts v2, after the Desk check (NOT FILED)
2 Dec 2026, from findings-*.md, the 10 PM retest (1 Dec) and the Phase 3 Desk check (desk-check-*.md). Version 1 is kept as bug-drafts-v1.md. Nothing goes to Plane without the user's go.
**Format:** Plane descriptions are compact, labeled paragraphs only.
**What changed since v1:** at about 07:27 UTC on 2 Dec the shared workflow service processed a backlog that had stalled since 28 Nov 19:47 UTC. Approval requests, review requests, owner assignments and follow-up tasks that were missing now exist, back-dated to when they should have run. So:
- Missing review requests (old D2) and late follow-up tasks (old D5) are the same stall as NDC-3388. They move into one NDC-3388 comment instead of new tickets.
- Old D8 (CRM execution log) is withdrawn: the log works, and the earlier check read it the wrong way. A Desk-only log finding replaces it (D8).
- F-BP-4 is now a draft (D13).
- The approval and review cases that were blocked need a rerun once processing is live again.
**Scopes** come from the Desk check:
- Both: the fix is in the shared service, retest both apps.
- CRM only (screen)
- CRM only (service)
- Desk only

---

## D1 (High): Workflow Rules | Task, Create Record, Email, Webhook and scheduled actions are never run; only Field Update and Tags work
**Environment:** NDC-Staging, CRM Leads and Desk tickets. Seen 1 Dec, at the 10 PM retest, and on Desk on 2 Dec.
**Steps:**
1. Make a workflow rule On Create. Actions: Field Update, Task, Create Record, Email notification, Webhook (webhook.site), plus a Field Update scheduled 120 s later.
2. Activate it and create a matching lead (or ticket).
**Actual:**
- The Field Update runs at once.
- Task, Create Record, Email, Webhook and the scheduled Field Update never run. They aren't even listed in the rule's execution entry, so they are never started, not just failing.
- Date-time rules and On Delete rules never fire.
- Owner Assignment shows "Succeeded" in the log but is applied only hours later (see the NDC-3388 comment).
**Expected:** every action in the rule runs. Up to 28 Nov 19:47 UTC, Task and Create Record were logged as Succeeded.
**Cases:** WF-11, 12, 21, 24, 25, 27, 29 (blocked: WF-14, 20, 28, 31, 32).
**Applies to:** Both (shared workflow service). On Desk, Add Tags, Webhook (0 requests), Owner, Task and Create Record also did nothing on tickets "QA REG DK 1 b" and "5 a".
**Keep working on Desk** (passed 22–23 Nov; must pass again after the fix):
- Task: AC-18, SA-01, SA-02, RC-01, RC-04, RC-05, RC-07
- Create Record: AC-22
- Webhook: TR-08, TD-02, TD-03, TD-08, AC-02, AC-19, AC-21, AM-08, API-05, TC-03
- Add Tags: CO-67..71, AC-13, AC-14, AM-02, CL-10
- Owner: TF-02, AC-06, AC-08, AM-06
- Email: TR-01, AC-11, AC-17, TE-04, RG-06
- Scheduled: AM-03, AM-04, AC-26, L-08
- Field Update must keep working on both apps: AC-01, AM-07, AM-09, SA-03, MR-03, TD-13.
**Evidence:** CRM lead "QA REG WF R1 pm" and Desk tickets "QA REG DK 1 b" and "5 a". Take a fresh screenshot before filing.

## D3 (High): Blueprint | Workflow rules don't run after any blueprint transition (regression of NDC-2420)
**Environment:** NDC-Staging, CRM Leads and Desk tickets. Still failing at the 10 PM retest and on Desk on 2 Dec.
**Steps:**
1. Make a blueprint with two transitions: chat → web (Email required) and web → referral (no required fields).
2. Make an active workflow rule On Edit. Condition: First Name starts with "QA REG BP 19". Action: Field Update, Title = "QA REG BP19 WF ran".
3. Move a lead through both transitions.
4. As a control, edit another matching lead normally.
**Actual:** after both transitions Title stays empty, checked at 24 s. On the normal edit Title is set within about 3 s. On Desk, the ticket priority rule also doesn't run after a transition but runs on a plain edit.
**Expected:** a field change made by a transition triggers On Edit workflow rules, the same as a normal edit. This matches Zoho and the NDC-2420 fix.
**Cases:** BP-19 (blocked: BP-18 / NDC-2659).
**Applies to:** Both. The fix must keep IN-01 working: a workflow can't move a governed status.
**Keep working on Desk:** TF-01..TF-05, IN-05, IN-08 (passed 24 Nov).
**Evidence:** leads "QA REG BP 19 rt2" and "QA REG BP 19 rt ctrl", plus the Desk blueprint "QA REG DK 1". Take screenshots before filing.

## D4 (Medium): Assignment Rules | An imported or web-form lead is saved with no owner when the assignment rule doesn't assign it
**Environment:** NDC-Staging CRM, Leads import and web form. Still failing on 2 Dec, after the 07:27 catch-up.
**Steps:** Leads → Import, choosing an assignment rule that won't assign the row. Seen with each of these:
- an inactive rule
- a rule whose only channel is API
- a deleted rule
- a rule with "Leave unassigned" and no matching entry
- a rule switched on less than about 90 s before
The same happens when a lead comes in through a web form whose owner comes from an assignment rule.
**Actual:** the lead is created with Lead Owner "—". This was seen 7 times on import. The web form lead 9aa21820 also has no owner, and the form page stays on "Sending…".
**Expected:** the owner falls back to the user who imported, the same as an import with no rule. This also worked on 18 Oct (A-08).
**Cases:** AR-20, AR-26, AR-12.
**Applies to:** CRM only (service). Desk keeps the importer as owner in every variant, and Desk assignment uses its own /desk/assignment-rules.
**Keep working on Desk:** D-01, D-02, D-03, D-08, D-12, D-14, A-09, A-11, I-03, I-04, E-08, E-16, F-16 (passed 19–22 Nov).
**Evidence:** evidence/AR/ar-f1-lead-no-owner.png.

## D6 (Medium): Review Process | Editing a lead so it matches the review criteria puts it under review and locks it
**Environment:** NDC-Staging CRM, Leads. Still failing at the 10 PM retest.
**Steps:**
1. With an active review process (Full Name starts with "QA REG RP"), create the lead "QA REG XQ 13 plain". It isn't held.
2. Edit its Full Name to "QA REG RP 13 renamed" and save.
**Actual:** the lead becomes "Pending for Review" and locked.
**Expected:** review runs only when the record is created. That's how Zoho works, and it was agreed on 19 Oct.
**Cases:** RP-13.
**Applies to:** CRM only (service). Desk has no review process. Keep Desk's workflow On Edit behaviour unchanged.
**Evidence:** records 5a5a52e0 and f4fa5c6e. Take before and after screenshots before filing.

## D7 (Medium): Review Process | Switching a review process off doesn't release the records it is holding
**Environment:** NDC-Staging CRM, Leads and Deals. Found at the 10 PM retest.
**Steps:** have a record held "Pending for Review", switch its review process off, then try to edit or convert the record.
**Actual:** the record stays "Pending for Review" and locked, so it can't be edited, converted or reviewed.
**Expected:** switching the process off releases the records it holds, or asks the admin what to do with them, like the Release/Keep choice on deactivate.
**Cases:** found during the RP-05 retest.
**Applies to:** CRM only (service). There's nothing to keep working on Desk.
**Evidence:** leads e04ba5a9 and eb8c7f79, deal c55e24a2. Recheck after the catch-up, because a review request now exists for them, and take a screenshot before filing.

## D8 (Medium): Workflow Rules (Desk) | Desk Execution History has had no rows since 30 Nov 12:28 UTC, although Desk rules still run
**Environment:** NDC-Staging Desk, tickets. Seen on 2 Dec.
**Steps:**
1. Activate a Desk workflow rule with a Field Update, then create a matching ticket. The field is updated.
2. Open Execution History for the rule.
**Actual:** no row. The newest Desk row is 30 Nov 12:28 UTC.
**Expected:** each run writes a row with its actions and their status. CRM does this correctly.
**Applies to:** Desk only (service).
**Keep working on Desk:** OB-04, OB-05, CF-10, TC-08, L-07, CL-11 (passed 22–23 Nov). Keep the CRM Execution History as it is.

## D9 (Medium): Workflow Rules | A rule whose update makes a second rule match doesn't trigger the second rule
**Environment:** NDC-Staging, CRM Leads and Desk tickets. Still failing at the 10 PM retest and on Desk.
**Steps:**
1. Rule A (On Edit) sets Lead Source = web.
2. Rule B (On Edit) has the condition Lead Source = web and sets Title.
3. Edit a lead so that rule A matches.
**Actual:** A runs, but B runs only on the next manual edit. The same happens on Desk.
**Expected:** B runs after A's update in the same save. It did on 20 Oct (Jam d4fdf053), and Zoho chains when the first rule is On Edit.
**Cases:** WF-35.
**Applies to:** Both.
**Keep working on Desk:** TR-10. Retest after D1 is fixed.

## D10 (Medium): Blueprint | Deleting a blueprint that still has records fails with no message, and the dialog promises the records will be released
**Environment:** NDC-Staging CRM, Settings → Blueprint. Still failing at the 10 PM retest.
**Steps:** on a blueprint with a lead in progress, open the row ⋮ menu → Delete → Delete.
**Actual:**
- The dialog says "Records keep their current stage but stop being governed".
- Clicking Delete closes the dialog with no message, and the blueprint stays.
- The server answers 409 BLUEPRINT_IN_PROGRESS ("Revoke those records first").
**Expected:** do it the way Desk does. Desk shows "Can't delete … 1 ticket is in progress… Revoke it before deleting" with a Revoke tickets button.
**Cases:** BP-04.
**Applies to:** CRM only (screen). The server's answer is correct, so fix only the CRM dialog and its error handling.
**Keep working on Desk:** LS-08, LS-09, LS-12.
**Evidence:** evidence/ui/BP/bp-04-rt-dialog.png, bp-04-rt-after-1s.png.

## D11 (Low): Workflow Rules | Conditions that share criteria are refused as duplicates although they don't overlap
**Environment:** NDC-Staging, CRM Leads and Desk tickets. Still failing at the 10 PM retest and on Desk.
**Steps:** in one rule, set:
- condition 1 = Full Name starts with "QA REG WF 17" AND Lead Source = web
- condition 2 = Full Name starts with "QA REG WF 17" AND Lead Source = chat
Then save.
**Actual:** "The criteria of condition 2 is part of another condition (condition 1)". On CRM the same criteria in the other order save, and they work at run time. On Desk both orders are refused.
**Expected:** only truly duplicate conditions are refused.
**Cases:** WF-17.
**Applies to:** Both.
**Keep working on Desk:** CL-01, CL-05, CL-07, CL-08, CL-10, L-16, API-02.
**Evidence:** take a screenshot of the error before filing.

## D12 (Low): Blueprint | The "Ask Tia" button covers the Publish button in the blueprint designer
**Environment:** NDC-Staging CRM, blueprint designer, at 1366×768, 1600×900 and 1920×1080.
**Steps:** open a blueprint in the designer and click Publish.
**Actual:** the floating "Ask Tia" button sits over the middle of Publish, so the click opens Tia.
**Expected:** Publish is fully visible and clickable. On Desk, Save Draft and Save and Publish are in the top bar, clear of Tia.
**Cases:** BP-C2.
**Applies to:** CRM only (screen).
**Keep working on Desk:** LS-01.
**Evidence:** evidence/ui/BP/bp-c2-1366x768.png, bp-c2-1600x900.png, bp-c2-1920x1080.png.

## D13 (Medium): Blueprint | A user without the CRM blueprint permission can create and switch off CRM blueprints
**Environment:** NDC-Staging CRM. Account: Mahmoud Samy, who has the CRM "User" profile plus a Desk role.
**Steps:** sign in as Mahmoud Samy → Settings → Blueprint → New blueprint, save it, then switch another blueprint off.
**Actual:**
- Mahmoud Samy can do both (API 201 and 200).
- The CRM permission for this is metadata.blueprint.manage, and only the CRM Admin profile has it. His only blueprint permissions are the Desk ones: desk:blueprints:manage and desk:ticket:blueprint_revoke.
- A Desk-only admin is correctly refused on CRM ("You do not have access to the crm application").
**Expected:** CRM blueprint changes require metadata.blueprint.manage.
**Note:** before filing, confirm with a CRM user who has no Desk role. That shows whether the Desk key is accepted or no key is checked at all.
**Cases:** BP-36.
**Applies to:** Both (shared permission check). The fix must not make Desk require a CRM key.
**Keep working on Desk:** AC-01..AC-05, AC-07..AC-09.
**Evidence:** evidence/ui/BP/bp-36-user-settings.png.

---

## Comments on existing tickets (drafts, not posted)
**NDC-3388 (Approval Process, High):**
> Retested 1 Dec 2026 at 20:00 UTC on NDC-Staging: still failing. Two new leads went to Pending approval with an approval id that returned 404.
> At about 07:27 UTC on 2 Dec the requests appeared, back-dated to when each record was created. The same backlog also held up:
> - review requests (records locked "Pending for Review" with no request)
> - Owner Assignment workflow actions
> - follow-up tasks on assignment rule entries
>
> All of these were missing from 28 Nov 19:47 UTC and were created late by the 2 Dec catch-up. So the background processor of the workflow service stalled for about 3 days without any error.
> Desk ticket approvals use their own path and worked throughout.
> [Fill after the 2 Dec check: whether processing is live now or still delayed.]
> Asks:
> - find why the processor stalled
> - add monitoring or an alert for it
> - confirm the late jobs ran only once
**Scope:** CRM only (service), with the processor shared. **Keep working on Desk:** TU-26, TU-27, TU-28, IN-05 and the Desk approvals cases from 24–25 Nov.

**NDC-2510 (workflow Task action with an invalid status):**
> Retested 1 Dec 2026: still open. A Task action with status "Bogus Status" is still accepted at save (WF-22).

## Withdrawn or merged since v1
- **Old D2 (no review request):** merged into the NDC-3388 comment, because the review requests appeared in the 2 Dec catch-up. Rerun RP-05..RP-30 before deciding finally.
- **Old D5 (follow-up task missing):** the tasks were created late (1 Dec 21:22–21:23). Merged into the NDC-3388 comment. Desk assignment rules have no follow-up task.
- **Old D8 (CRM execution log empty):** withdrawn. The CRM log works; the earlier check used `limit=`, which returns an old set, and `recordId=`, which always comes back empty. WF-42 is PASS. Replaced by the Desk-only D8.

## Not drafted (deferred or for a decision)
- **F-WF-5:** the rules list API returns 50 and ignores page and limit. Both apps; API only, so deferred.
- **AR conditions:** an unknown condition kind gives 500 instead of 400 on the shared /workflow/assignment-rules. Both apps; API only, so deferred. Desk's own /desk/assignment-rules correctly returns 400.
- **Web form share links:** they point at the CRM host even for Desk forms, and the same link on the Desk host gives an nginx 404. Question for the web form owner.
- **Minor (WF-02):** after Deactivate from the list menu, the row shows "Active" until reload.
- **WF-46 / AR-31:** closed by the user as by design (profile access).

## Meant to differ between CRM and Desk (don't "align" these)
- The review process exists only in CRM.
- CRM uses rule-based approval processes. Desk uses manual ticket approvals, the blueprint approval step and the web form hold.
- Desk assignment uses its own /desk/assignment-rules (departments, teams, round robin, skills), and a ticket may stay unassigned. A CRM lead should always have an owner, and CRM rule entries have a follow-up task and "users matching conditions".
- Desk workflow rules belong to departments, Desk tags are per department, and Desk "Resolution" is read-only. Each app has its own triggers.
- Blueprints: department vs module and layout, ticket status vs any pick list, approval inside a transition vs a separate approval process, and different designer buttons.
- The approval and review process lists ignore the app key. That's harmless while Desk has no screen for them, but worth telling the devs.
