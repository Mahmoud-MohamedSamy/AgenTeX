# Blueprint (BP) lane: findings, 1 Dec 2026 (DONE)
**Result:** all 36 cases run.
- PASS (30): BP-01, 02, 03, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 16, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35 (BP-34 and BP-35 record observed behaviour)
- FAIL (2): BP-04, BP-19
- INCONCLUSIVE (3): BP-15 email, BP-17 webhook, BP-36 access
- BLOCKED (1): BP-18, by F-BP-1
**Everything is off:**
- All 15 QA REG BP blueprints are inactive (Leads, Deals, Tasks, QA REG Custom), including "QA REG BP 36 by user", which the standard user created in BP-36.
- Both QA REG BP workflow rules are off.
**Left for cleanup:**
- Records named QA REG BP… / QA REG BX 06.
- Conversion targets from BP-35: a contact and a subscription (IDs in out/state-BP.json, convTargets).
- QA REG Custom: field reg_fx and active validation rule "QA REG BP 12 VR amount" (de851192). They only affect the QA module.
- Blueprint "QA REG BP 03 api" was deleted during BP-04.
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
**F-BP-4 (question for devs, BP-36): a user on the CRM "User" profile can manage CRM blueprints.**
- Mahmoud Samy can open Settings → Blueprint and the screen offers "New blueprint" and the switches.
- Through the API he created a blueprint (201) and switched another off (200).
- His effective permissions include desk:blueprints:manage, workflow:rule:manage and workflow:action:manage, probably from a Desk role.
- If the CRM blueprint gate accepts the Desk permission, that's a cross-app permission leak in the shared service. To confirm, repeat with an account that has only the CRM User profile.
**BP-18 (NDC-2659):** blocked by F-BP-1. The portal-access follow-up depends on a workflow running after the transition.
**More notes:**
- Timeline is complete (entered, each transition with who and when, exited). After a lead exits and its Lead Source is edited back to the start value, it enters the blueprint again (Timeline shows a second "Entered Blueprint").
- NDC-3011 is fixed: a validation rule now blocks a value typed in the transition form.
- NDC-3217 is fixed for blueprints: a formula is recalculated after a transition.
- NDC-2729 checks hold. NDC-2730 is fixed: a workflow can't send a governed lead back.
## Wider workflow failure (lead's note) vs blueprint
Blueprint After actions run at transition time and work: Field Update, Create Task (owner = record owner), notification. SLA escalation (field update + notification) and automatic timed transitions also work. So the 28 Nov background failure doesn't affect them. Email and webhook delivery couldn't be seen (no inbox/log access): BP-15 and BP-17 not run.
## 10 PM retest (1 Dec 2026, ~22:00 local)
- **BP-19 / F-BP-1: still open (FAIL).** With the BP 19 blueprint and its workflow switched on, the workflow didn't fire after the required-field transition or after the plain transition (24 s wait each). The plain-edit control on another lead fired within seconds. Leads: QA REG BP 19 rt2 (transitions) and QA REG BP 19 rt ctrl (control).
- **BP-18: still BLOCKED** by F-BP-1.
- **BP-04 / F-BP-2: still open (FAIL).** Same dialog text. Delete closes the dialog with no message, the blueprint stays, and the lead stays governed. Evidence: evidence/ui/BP/bp-04-rt-dialog.png, bp-04-rt-after-1s.png.
- Nothing is FIXED. No new findings.
- After the retest, every QA REG BP blueprint and both QA REG BP workflow rules are off (checked through the API).
## 2 Dec rerun (processor live)
- **BP-19 / NDC-3397: PARTIAL.** Desk is FIXED: the workflow fires right after a ticket transition (QA REG DK 7). CRM still FAILS: no workflow after either transition, while the plain-edit control fires.
- **BP-17: PASS.** The blueprint After webhook is delivered (fresh receiver, body with transitionId, record). It needs draft + publish to change a published URL.
- **BP-04 / NDC-3403: PARTIAL.** The CRM list now shows the server reason as a toast after Delete. The confirm dialog still says "Records keep their current stage but stop being governed", and there's no Revoke option.
- **NDC-3405: STILL FAILS.** "Ask Tia" is still the element at Publish's centre at 1366, 1600 and 1920 widths.
- **BP-36 / NDC-3406: STILL FAILS.** The User-profile account created a CRM blueprint (201). The CRM profiles still grant no blueprint permission. Effective permissions now include metadata.blueprint.manage for all test accounts, probably from their Desk roles. No Desk-free CRM user is available.
- **BP-15:** INCONCLUSIVE (no inbox). **BP-18:** BLOCKED (NDC-3397 on CRM).
