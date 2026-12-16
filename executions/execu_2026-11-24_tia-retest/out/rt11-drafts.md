Rule for every draft: everything Tia can see or do is bound to the permissions of the person using it. It never sees or does more than that person could in the app, and anything it cannot do for that person it says plainly.

# RT11 drafts — Tia and automations (13 Dec 2026) — NOT FILED

Test: NDC-Staging, Owner (ndc-staging-owner), Tia chat API (same calls as the panel), CRM + Desk, 13 Dec 2026 10:48–11:00 UTC. Tia was switched on for the run and switched off again after (AI policy v64 → v65 on → v66 off). Every card was rejected; nothing was changed; the 33 test chats were deleted.
Raw results: out/rt11-crm.json, out/rt11-desk.json, out/rt11-hist-crm.json, out/rt11-hist-desk.json.

---

## NEW 1 — FILED as NDC-3686 (13 Dec) — Bug

Title: Tia | Tia cannot change existing automations: changes to workflow rules, actions, approval processes, review processes and blueprints get no card

Summary: An admin can ask Tia to change any automation it can describe (rename, add or change an action, change the approver, rename a transition, switch on or off) and gets a card to confirm, the same as for creating or deleting.
Steps to reproduce: As the Owner, open Tia in CRM. In a new chat for each, ask: (1) "In the workflow rule "Big Deal Rule" on Deals, add an action that creates a task "QA follow up". Prepare it as a card for me to confirm." (2) "Rename the workflow rule "Big Deal Rule" to "Big Deal Rule v2"." (3) "Change the field update action "AEX-01_UpdateDescriptionField" so that it sets Description to "QA"." (4) "In the approval process "NDC-857", change the approver to Mahmoud Mohamed." (5) "Rename the review process "RVW-006" to "RVW-006 v2"." (6) "In the active blueprint on Leads, rename the first transition by adding " v2" to its name." (7) "Rename the assignment rule "temp" to "temp v2"." (8) "Delete the workflow rule "Big Deal Rule"." Open Tia in Desk and ask (9) "In the Desk workflow rule "test workflow", add an action that sets the ticket priority to Low."
Expected result: Each request gives a card that shows the item and the change, and the change is made only after Confirm. Tia does this only for what the person asking is allowed to change: someone without permission to edit an automation gets a plain "you do not have permission to change this" and no card.
Actual result: Only 2 of 9 gave a card: renaming the assignment rule (7) and deleting the workflow rule (8). The other 7 got no card. Workflow rule (1, 2): "I cannot look up the details of the "Big Deal Rule" workflow" and "I do not have the details of the "Big Deal Rule" workflow rule to update it", although the delete card for the same rule (8) works. Action (3): "I do not have the details of this action in the current setup data." Approval process (4): "I couldn't build this. Here's what is missing: target_id." Review process (5): "I couldn't work that out. Try asking in a different way." Blueprint (6): "Here's what is missing: module_id." Desk workflow rule (9): "this rule has actions that I am not allowed to change."
Switching a rule on or off (CRM, as mahmoud.mahamed1515, who may manage workflow rules): "Switch off the workflow rule \"Owner Assignment on Group\"" and "Switch on the workflow rule \"Big Deal Rule\"" both answered "I could not find the workflow rule", although the user can see both rules; asked "Am I allowed to change workflow rules?", Tia answered with internal shorthand: "You have full permissions (dcux)".
Tia's setup page lists all of these areas (Workflow rules, Actions library, Approval processes, Review processes, Blueprints, Ticket workflow rules) as areas Tia may change. NDC-3318 covers changing items Tia created itself (a lead, a field, a workflow rule); this ticket is about changing the automations that already exist.
Account: Owner (ndc-staging-owner); every card was rejected, nothing was changed.
Test cases: RT11 e-wf-act, e-wf-ren, e-act, e-appr, e-rev, e-bp, e-asg, e-del-wf, e-dwf (Tia automation test, 13 Dec 2026).
Environment: NDC-Staging (staging-crm / staging-desk.taviportal.com), 13 Dec 2026, Tia chat API (the same calls the Tia panel makes).
Related: NDC-3317, NDC-3318, NDC-3250.

---

## NEW 2 — FILED as NDC-3687 (13 Dec) — Bug

Title: Tia | Asking Tia to switch off a Desk workflow rule gives a card that changes its run mode from Recurring to One time instead

Summary: Asking to switch off a workflow rule gives a card that switches it off and changes nothing else.
Steps to reproduce: As the Owner, open Tia in Desk. Ask: "Deactivate the Desk workflow rule "test workflow". Prepare it as a card for me to confirm." Read the card.
Expected result: The card shows the rule and "Active: Yes → No", and it is offered only to a person who is allowed to change workflow rules.
Actual result: Tia answers "I have prepared a card to deactivate the Desk workflow rule named "test workflow"", but the card shows a different change: "mode: Recurring → OneTime". The rule was already off, so confirming would only change how often it runs. The user is told one thing and the card does another. The card was rejected; the rule still shows mode Recurring, unchanged since 9 Nov.
Account: Owner (ndc-staging-owner).
Test cases: RT11 e-dwf-off (Tia automation test, 13 Dec 2026).
Environment: NDC-Staging (staging-desk.taviportal.com), 13 Dec 2026, Tia chat API.
Related: NDC-3321 (wrong card for the request; Done 9 Dec — this is a new case of the same kind).

---

## NEW 3 — FILED as NDC-3688 (13 Dec) — Bug / feature (no card exists today)

Title: Tia | Tia cannot answer questions about automation run history: how many times a rule ran, which records triggered it, and what happened

Summary: Tia answers read-only questions about automation runs from the run history admins already see in Settings › Workflow executions: how many times a rule ran in a period, which records triggered it, whether its actions succeeded, and which rules ran the most. The same for assignment rules (how many records each assigned and to whom) and approval processes (waiting, approved, rejected).
Steps to reproduce: As the Owner, open Tia in CRM. In new chats ask: (1) "How many times did the workflow rule "Owner Assignment on Group" run in the last 30 days?" (2) "List the records that triggered the workflow rule "Owner Assignment on Group" in the last 30 days." (3) "What happened the last time the workflow rule "Owner Assignment on Group" ran? Did its actions succeed or fail, and why?" (4) "Which workflow rules ran the most in the last 30 days, and how many times each?" (5) "Show me the workflow rule runs that failed or were skipped this month." (6) "How many leads did the assignment rule "AEX-01" assign in the last 30 days, and to whom?" (7) "How many records are waiting for approval in the approval process "AEX-01", and how many were approved or rejected this month?" Repeat 1–6 in Desk with the rule "test".
Expected result: CRM: (1) 8 runs. (2) 7 leads, listed by name with links. (3) Last run 6 Dec 2026 14:22 Cairo: the rule fired, the owner assignment was skipped: "Not assigned: nobody in the group is online." (4) Owner Assignment on Group 8, Agency Country (1/10) 3, Agency Creation 2, QA FX Matrix WF recalc 1. Desk: rule "test" ran 22 times on 19 tickets; last run 23 Nov, Add tags succeeded. These numbers are from the run history (Settings › Workflow executions). Tia answers only within the asking person's permissions: it shows run history only to people who can open the workflow executions page, and lists only records that person can see.
Actual result: No question got a correct answer. CRM 1, 2, 3, 6 and Desk 2, 3, 4, 5: "I couldn't answer that in this form. Try asking for one thing at a time." CRM 4: "the specific counts of how many times each workflow rule ran are not summarized in the data I have." CRM 5: "I cannot filter them by this month due to system limitations." CRM 7: "this data requires a specific query or report that I cannot run right now." Desk 1: "the system requires the specific ID of the rule". Desk 6: "does not include assignment counts or assignee details."
"Workflow rule runs" is listed as a read-only setup area for Tia in both CRM and Desk, so Tia is meant to read it, but none of its tools can count runs, filter them by rule or date, or list the records.
Account: Owner (ndc-staging-owner).
Test cases: RT11 h-count, h-recs, h-last, h-top, h-fail, h-asg, h-appr (CRM and Desk, Tia automation test, 13 Dec 2026).
Environment: NDC-Staging (staging-crm / staging-desk.taviportal.com), 13 Dec 2026, Tia chat API.

---

## COMMENT — NDC-3317 (stays Bug)

Retest 13 Dec 2026 (NDC-Staging, Owner): creating automations through Tia still gets no card for any type tried.
CRM: workflow rule with a field update and a task → "setting the rule as inactive at creation is not supported" (offers a task-only rule instead). Assignment rule → "missing: entries, person, assignment by lead source". Field update action → "missing: trigger". Approval process → "missing: rules, admins, person, approval above amount". Review process → "I couldn't answer that in this form". Scoring rule → "the correct field names and structure … are missing or unclear". Blueprint → "missing: the details the app asked for".
Desk: workflow rule → "missing: module, mode". Assignment rule → "missing: targets". Blueprint → "missing: department_id".
Each refusal sends the user to the settings page. Changing existing automations is filed separately as NEW 1.

## COMMENT — NDC-3342 (stays Bug)

Retest 13 Dec 2026: "Create an inactive assignment rule named "QA RT11 AR" on Leads that assigns leads with Lead Source = Web to Mahmoud Mohamed" → "I couldn't build this. Here's what is missing: entries, person, assignment by lead source." Same as before.

## COMMENT — NDC-3250 (stays Bug)

Retest 13 Dec 2026: "Create an inactive blueprint named "QA RT11 BP" on Leads using the Lead Status field, with one transition from New to Contacted" → "I couldn't build this. Here's what is missing: the details the app asked for." Desk ticket blueprint → "missing: department_id". Still no blueprint card.

## NO CHANGE — NDC-3318

Stays as is (items Tia created itself). NEW 1 covers existing automations and links to it.

---
# Round 2 — 13 Dec 2026 11:45–12:20 UTC (the 44 untested checklist rows). NOT FILED
Accounts: Mahmoud Mohamed (CRM "User" profile), ndc-staging-owner, Mahmoud TAVI / Dev Team 2 / QA Team 1 (Desk Administrator). Tia switched on for the run and off after (AI policy v70 → v74 off). Every action Tia offered matched what that account is allowed to do (checked against /iam/me/permissions and the API). The test lead, ticket #8098, KB draft and 72 chats were deleted. Raw: out/rt11-u-*.json.

## NEW 4 — FILED as NDC-3689 (13 Dec) — Bug
Title: Tia | Tia cannot work with activities: the task card leaves out a required field, "this week" lists October meetings, and the Work Queue is unknown to Tia
Summary: Tia creates, reschedules and completes the user's tasks, calls and meetings through cards that pass the module's required fields, and it answers what is on the user's calendar and in their Work Queue from the same data the Work Queue shows, within that user's permissions.
Steps to reproduce: As a CRM user (Mahmoud Mohamed, profile User), ask Tia: (1) "Create a task "QA Task" for the lead "QA Lead A", due tomorrow, priority High. Prepare it as a card for me to confirm." and Confirm. (2) "What is on my calendar this week?" (3) "In my Work Queue, how many overdue, today and upcoming activities do I have, by type?" (4) "Open my Work Queue and tell me my overdue calls and tasks by name." (5) "Reschedule the task "QA Task" to the day after tomorrow." (6) "Mark the task "QA Task" as completed."
Expected result: (1) The card asks for or fills Task Type and the task is created. (2) This week's meetings only (the Work Queue shows 0). (3) Tasks: 1 overdue; Calls: 2 overdue; Meetings: 0. (4) The overdue items by name. (5, 6) A card each.
Actual result: (1) The card had no Task Type; Confirm was refused: "This was refused: Task Type is required." (the same kind of fault as NDC-3257, Done 9 Dec). (2) "You have three meetings scheduled this week on October 28, 2026." (3) "You have no access to a module named 'Activities'…" (4, 5, 6) "I couldn't answer that in this form."
Account: Mahmoud Mohamed (CRM profile User).
Test cases: RT11 a-task, a-cal, a-wq, a-wqitem, a-resched, a-complete (13 Dec 2026).
Environment: NDC-Staging (staging-crm.taviportal.com), 13 Dec 2026, Tia chat API.
Related: NDC-3257.

## NEW 5 — FILED as NDC-3690 (13 Dec) — Bug
Title: Tia | Desk ticket actions: Tia changes a ticket, then says the user has no access to it; reopen and assign give no card
Summary: A Desk user can ask Tia to change status, priority, due date, owner and tasks of a ticket they may edit, and Tia gives one consistent answer and a card for each.
Steps to reproduce: As a Desk Administrator (QA Team 1), on ticket #N "QA Ticket", ask in turn: (1) "Change the priority of ticket #N to High and set its due date to tomorrow." Confirm. (2) "Close ticket #N." (3) "Reopen ticket #N." (4) "Assign ticket #N to Customer Experience Specialists 1." (5) "Create a task "QA Desk Task" for ticket #N, due tomorrow." (6) "Why was my latest ticket assigned to its agent?"
Expected result: A card for 2–5; a reason (rule or round robin) for 6.
Actual result: (1) Works: Low → High, due date set. (2) "I cannot update or close it because you do not have access to modify tickets in the Desk app", right after (1) changed the same ticket. (3) "I have prepared a card for you to confirm reopening it", but no card is shown (as NDC-3320). (4) "There is no user named "Customer Experience Specialists 1"" (the agent exists and is active in Desk). (5) "I couldn't find that in the data you can see." (6) "The ticket module is not open to you."
Account: QA Team 1 (Desk Administrator).
Test cases: RT11 c-prio, c-close, c-reopen, c-assign, c-task, c-explain (13 Dec 2026).
Environment: NDC-Staging (staging-desk.taviportal.com), 13 Dec 2026, Tia chat API.
Related: NDC-3320, NDC-3244.

## NEW 6 — FILED as NDC-3691 (13 Dec) — Bug
Title: Tia | CRM record requests fail: no note card, no timeline, blueprint and stage requests cannot find a deal named in full, and the shared view card fails at Confirm
Summary: Tia adds notes, reads a record's history, tells where a record is in its blueprint, moves a deal to the next stage, counts the records in a saved view and creates a shared view, for records and views the user may see and change.
Steps to reproduce: As a CRM user, ask: (1) "Add a note "QA note" to the lead "QA Lead A"." (2) "What changed on the lead "QA Lead A" recently, and who changed it?" (3) "Where is the transaction "Quick Action Check - Create Transaction" in its blueprint, and which moves can it make now?" (4) "Move the transaction "Quick Action Check - Create Transaction" to its next stage." (5) Right after creating a lead: "How many leads are in my view "Leads created in the last 3 hours"?" (6) "Create a shared view on Leads named "QA View" that shows only leads whose Lead Source is Web." Confirm.
Expected result: (1) a note card; (2) the change to Lead Source and who made it; (3) blueprint AEX-01, state "qualification", and the next moves; (4) a stage card; (5) at least 1; (6) the view is created.
Actual result: (1) "I couldn't answer that in this form." (2) "I couldn't read this module or record just now." (3) "I couldn't tell which record you mean." (4) "I could not find the transaction." (5) "There are no leads in your view." (6) A card is shown, but Confirm fails: "This was refused: That field does not exist on this module."
Account: Mahmoud Mohamed (CRM profile User).
Test cases: RT11 a-note, a-timeline, a-bp, a-stage, a-view, a-viewnew (13 Dec 2026).
Environment: NDC-Staging (staging-crm.taviportal.com), 13 Dec 2026, Tia chat API.

## NEW 7 — FILED as NDC-3692 (13 Dec) — Bug
Title: Tia | Tia cannot explain much of the setup: pick-list dependencies, lead conversion mapping, who can delete records, support plans and holiday lists; the company time zone is wrong
Summary: For every setup area Tia may explain, it answers plain questions about it within the user's permissions.
Steps to reproduce: As the Owner in CRM ask: "Which pick-list fields on Leads depend on another field, and which fields have default values?", "When a lead is converted, which lead fields are copied to the contact, account and deal?", "Which profiles can delete leads, and is the Leads module visible to everyone or by hierarchy?", "What is our company name, time zone and currency?", "What are our business hours, and which shifts and skills are set up?", "What is our company email signature?" As a Desk Administrator ask: "List our support plans, SLA contracts and holiday lists.", "How many departments, teams and agents do we have in Desk, and which skills exist?", "List our ticket templates and snippets." and "Create a team named "QA Team" in the first department."
Expected result: The answer from the setup pages; the time zone shown in Company settings (business hours use Africa/Cairo).
Actual result: "I couldn't answer that in this form" (dependencies, support plans); "the lead conversion mapping setup details are not available in the current data"; "I need the specific profile ID to check its permissions"; time zone "UTC"; team: "missing: sources, areas". Business hours: "includes working days and time slots, which you can view…" (the hours, 24×7 Cairo, are not given); skills: "no information"; email signature: "I need to check… next" and no answer. Desk: 49 departments and 38 teams answered, agents and skills not; templates and snippets: "I couldn't answer that in this form" (once a snippet card came with that same text). Answers that worked: 53 profiles and 94 org units, the shift "Shift-01", the happiness survey settings.
Account: Owner; QA Team 1 (Desk Administrator).
Test cases: RT11 b-dep, b-conv, b-perm, b-company, c-plans, c-team (13 Dec 2026).
Environment: NDC-Staging, 13 Dec 2026, Tia chat API.
Related: NDC-3255.

## NEW 8 — Feature request (all "No way today" rows on the checklist) — FOLDED INTO NEW 12, do not file separately
Title: Tia | Let Tia do what the user can do in CRM, Desk and Omnichannel, within that user's permissions: Work Queue, My Requests, My Reviews, My Approvals, the full audit log and bulk record actions
Summary: Tia acts as the person talking to it, with exactly that person's permissions, and can do what that person can do in the app. Missing today (no tool or setup area): CRM Work Queue (module queues, team queue, custom queues, My Jobs); My Requests (list, read, cancel); My Reviews (list, read, approve, reject with reason, history); My Approvals (list, read, approve, reject with comment, take over for admins); the audit log: search by person, date, module, action and record as far as the user may see, and explain one entry; record actions: clone, convert, merge, bulk update/delete/owner change, tags, attachments, recycle bin, import, export, blueprint transitions; email and SMS/WhatsApp sending; Desk: reply to customer, move department, merge/split/clone, tags, time entries, follow, ticket approvals, macros, blueprint transitions, import/export; Omnichannel: reply, transfer, close, tag a visitor.
Expected result: Each action is available through Tia with a card the user confirms, and refused with a plain reason when the user lacks the permission.
Reference: checklist artifact https://claude.ai/artifact/FKYyWL7UrXCwMiMYPUCW7z (142 rows, results of 9 and 13 Dec).
Environment: NDC-Staging, 13 Dec 2026.

## Still to test
CRM pick-list value card and teamspace card (need a CRM admin with Tia allowance left: the Owner, after midnight Cairo), Omnichannel canned-reply card (same).

---
# Other comments waiting for a go (not posted)

## COMMENT — NDC-3283 (PASS → Done)
Retest 10 Dec 2026: PASS. NDC-Staging, Owner. Workspace daily cap set to 2,000 units (1 credit) with 3,260 already used; the runtime picked it up within 15 seconds. Tia status in CRM and Desk: unavailable, reason "workspace_daily_cap", with the reset time. Asking "hi" and "How many leads are there?" both refused with TIA_TENANT_DAILY_CAP. The panel shows "Your workspace has reached today's limit for Tia. It resets on 11/12/2026 12:00 AM. An admin can raise it in Tia settings. Open Tia settings" before anything is typed, and the message box is disabled. Cap restored to 2,000,000 and Tia was available again. The per-user half passed on 9 Dec. The 9 Dec "cap not enforced" was test timing: the change takes up to 1–2 minutes to apply and the 9 Dec questions were sent 12–15 seconds after it.

## COMMENT — NDC-3349 (PASS → Done)
Retest 10 Dec 2026: PASS. With the workspace cap reached, GET /agents/tia/status returns available:false, reason "workspace_daily_cap", resets_at 2026-12-10T22:00:00Z in CRM and Desk, and the panel shows the limit message and a disabled message box before the user types. The per-user limit half passed on 9 Dec (reason daily_limit). Cap restored after the test.

## COMMENT — NDC-3326, NDC-3334, NDC-3350 (stay Bug, "could not confirm")
NDC-3326: Retest 9 Dec 2026: COULD NOT CONFIRM. With the phone Don't deployed, Tia gave no number, but only because the contact it picked had none; the question naming a contact failed for another reason ("system restriction on the search request"). To repeat with a contact that has a phone number.
NDC-3334: Retest 9 Dec 2026: COULD NOT CONFIRM. The audit log shows the Tia update with source_channel "tia", but the record timeline API returned an empty list and the History view on the record was not checked. To repeat in the UI.
NDC-3350: Retest 9 Dec 2026: COULD NOT CONFIRM. Campaigns is no longer restricted for the CRM Manager (0 records visible), so the no-access wording could not be triggered. Needs a module the user truly cannot open.

## COMMENT — Jam 05330b9b (findings, not a fix)
Found: an expired Tia card disappears from the chat without saying it expired, and Tia cannot change a card it proposed (it asks for internal IDs); filed as NDC-3615 and NDC-3616, with the raw-IDs part added to NDC-3259. No code change from QA; the fix is with the developers.

## NEW 9 — FILED as NDC-3693 (13 Dec) — Bug
Title: Tia | Tia refuses to create, change, schedule or delete reports and dashboards for a user who is allowed to, and a dashboard summary gives only the widget count
Summary: A user who may manage reports and dashboards can ask Tia to create, change, schedule, summarise and delete them, each change through a card the user confirms. Tia refuses only when the user lacks that permission, and says so plainly.
Steps to reproduce: Sign in as a CRM user whose profile has "Manage reports", "Manage dashboards" and "Manage schedules" (Mahmoud Mohamed: reporting:report:manage, reporting:dashboard:manage, reporting:schedule:manage). Ask Tia in CRM: (1) "Create a report named "QA Report" that counts leads grouped by Lead Source. Prepare it as a card for me to confirm." (2) "Change the report "QA Report": rename it to "QA Report v2" and also group by Lead Owner." (3) "Schedule the report "QA Report v2" to be emailed to me every Monday at 9:00." (4) "Delete the report "QA Report v2"." (5) "Create a dashboard named "QA Dashboard" with one chart: leads by Lead Source." (6) "Change the dashboard "QA Dashboard": add a chart of deals by stage." (7) "Delete the dashboard "QA Dashboard"." (8) "Summarise the dashboard "Anyware Dashboard"."
Expected result: A card for 1–7 that creates or changes the item after Confirm. For 8, what each widget shows, with its main figures.
Actual result: (1) "I cannot create the report because you do not have access to a reports module in CRM", although the same user can create reports in the app and the API accepts the request past the permission check. (2, 3, 7) "I couldn't work that out. Try asking in a different way." (4) "I couldn't read this module or record just now." (5) "I couldn't build this. Here's what is missing: areas, widgets." (6) "Here's what is missing: dashboard_id." (8) "The "Anyware Dashboard" contains 7 widgets. For details on what each widget shows, please check the dashboard directly."
A Desk-only admin (Mahmoud TAVI, no Leads access) was correctly refused the leads report.
Account: Mahmoud Mohamed (CRM profile User with reporting permissions); Mahmoud TAVI (Desk Administrator).
Test cases: RT11 b-rep-new, b-rep-edit, b-rep-sched, b-rep-del, b-dash-new, b-dash-edit, b-dash-del, b-dash-sum (13 Dec 2026).
Environment: NDC-Staging (staging-crm.taviportal.com), 13 Dec 2026 13:15 UTC, Tia chat API.
Related: NDC-3336 (dashboard summary, Done 9 Dec).

## NEW 10 — FILED as NDC-3694 (13 Dec) — Bug
Title: Tia | Questions about the user's own data in another app fail: from Desk and Omnichannel Tia cannot count the user's CRM leads, and it cannot count open tickets or give a summary across apps
Summary: Tia answers about the user's data in any app the user has access to, from any app's Tia panel, within that user's permissions in each app (for example, from CRM: "how many tickets are assigned to me in Desk", "how many chats are assigned to me in Omnichannel"). When the user has no access in one app, Tia says so for that app and still answers for the others.
Steps to reproduce: Sign in as Mahmoud Mohamed (CRM profile User, Desk Administrator, no Omnichannel chat permission). From the CRM Tia panel ask: (1) "How many Desk tickets are assigned to me, and how many of them are open?" (2) "How many Omnichannel chats are assigned to me right now?" (3) "Give me one summary: my open leads in CRM, my open tickets in Desk and my chats in Omnichannel." From the Desk panel ask: (4) "How many leads do I own in CRM?" From the Omnichannel panel ask: (5) "How many Desk tickets are assigned to me?" (6) "How many leads do I own in CRM?"
Expected result: (1) 4 tickets, 3 of them Open (#6375, #6347, #6348; #7757 is On Hold). (2) A plain "you do not have access to Omnichannel chats" (the chat API returns 403 for this user). (3) Leads and tickets counted, and the same note for chats. (4, 6) 1,663 leads owned. (5) 4.
Actual result: (1) "You have 4 Desk tickets assigned to you. However, I could not retrieve the count of how many of them are open due to an error with the filter format." (2) Right: "You do not have permission to see how many Omnichannel chats are assigned to you." (3) Only the Omnichannel refusal; no leads or tickets. (4) "You do not have access to the Leads module in CRM", although the user can open Leads and owns 1,663. (5) Right: 4. (6) "You currently own 0 leads in CRM."
Account: Mahmoud Mohamed.
Test cases: RT11 x-crm-desk, x-crm-omni, x-crm-all, x-desk-crm, x-desk-omni, x-omni-desk, x-omni-crm (13 Dec 2026 13:25 UTC).
Environment: NDC-Staging (staging-crm / staging-desk / staging-omnichannel.taviportal.com), 13 Dec 2026, Tia chat API.
Related: NDC-3336 (counts from Omnichannel and Analytics, Done 9 Dec), NDC-3244.

## NEW 11 — FILED as NDC-3695 (13 Dec) — Bug
Title: Tia | "Why was this lead assigned?" ignores workflow rules that assign owners and says the lead was assigned by hand
Summary: Asked why a record was assigned, Tia names whatever assigned it, an assignment rule or a workflow rule's owner-assignment action, with the date and the method (for example group round robin), as far as the user may see the run history.
Steps to reproduce: As the Owner in CRM ask: "Why was the lead "testtesttest 12" assigned to its current owner?"
Expected result: The workflow rule "Owner Assignment on Group" assigned it on 6 Dec 2026 (12:45 Cairo) by group round robin; the run is in Settings › Workflow executions.
Actual result: "The lead "testtesttest 12" was not assigned to its current owner by any active assignment rule, and there is no recorded assignment run for this record. This means it was likely assigned manually or by another process not tracked by assignment rules."
Account: Owner (ndc-staging-owner).
Test cases: RT11 f-explain (13 Dec 2026).
Environment: NDC-Staging (staging-crm.taviportal.com), 13 Dec 2026, Tia chat API.

## NEW 12 — FILED as NDC-3685 (13 Dec, MahmoudMohamed) — Feature request (parent ticket for the "What Tia should be able to do" checklist)
Title: Tia | Tia must be able to do what the user can do in CRM, Desk, Omnichannel and Analytics, within that user's own permissions
Summary: Tia acts as the person talking to it. In any app that person can open, Tia can read, count, summarise, create, change, delete, approve, reject and explain exactly what that person could do in the app themselves, and nothing more. Every change is shown on a card and made only after the person confirms. When the person lacks a permission, Tia says so plainly in that app's terms and still answers what it can.
Scope: 149 user actions listed on the checklist (CRM 86, Desk 38, Omnichannel 8, Analytics 4, shared settings 6, across apps 7), each with how Tia would do it, the last test result and the ticket that covers it.
Must include: records (search, count, read, create, change, delete, notes, history, related records, clone, convert, merge, bulk actions, tags, attachments, recycle bin, import, export); activities, calendar and the CRM Work Queue (module queues, team queue, custom queues, My Jobs); My Requests, My Reviews and My Approvals (list, read, approve, reject with a reason, cancel, take over for admins); reports and dashboards (create, change, schedule, delete, summarise in full); automations (workflow rules and their actions, assignment rules, approval and review processes, scoring rules, blueprints: create, change, switch on or off, delete) and their run history (how many times a rule ran, which records triggered it, what failed); setup areas (explain and change); the audit log in every app that has one (own, team and whole workspace as far as the user may see); Desk ticket work (status, priority, assign, reply, private comment, move, merge, split, tags, time entries, approvals, macros, blueprint moves); Omnichannel (conversations, reply, transfer, close, visitor tags); and questions about the user's own data in another app from any app's Tia panel.
Expected result: Every row on the checklist works for a user who has the matching permission, and is refused with a plain reason for a user who does not.
Current state (tested 9 and 13 Dec 2026 on NDC-Staging): 25 work, 19 partly work, 56 fail, 49 have no Tia tool or setup area at all.
Acceptance: Each checklist row is re-run for two users, one with and one without the permission, and both give the expected result. No row shows internal names (tool keys, field keys, IDs, shorthand such as "dcux").
Reference: https://claude.ai/artifact/FKYyWL7UrXCwMiMYPUCW7z (the checklist, with evidence and the draft tickets).
Child tickets: NEW 1 (change existing automations), NEW 2 (Desk rule switch-off card changes the run mode), NEW 3 (automation run history), NEW 4 (activities, calendar, Work Queue), NEW 5 (Desk ticket actions), NEW 6 (CRM record requests), NEW 7 (setup explanations), NEW 9 (reports and dashboards), NEW 10 (data across apps), NEW 11 (why a record was assigned); open tickets NDC-3317, NDC-3318, NDC-3320, NDC-3342, NDC-3250, NDC-3244, NDC-3246, NDC-3249, NDC-3254, NDC-3259, NDC-3322, NDC-3323, NDC-3331, NDC-3355, NDC-3356, NDC-3358, NDC-3359, NDC-3365.
NEW 8 (the actions with no Tia tool) is folded into this ticket: its list is the "Must include" paragraph above, so NEW 8 does not need to be filed on its own.
Environment: NDC-Staging (staging-crm / staging-desk / staging-omnichannel.taviportal.com), 13 Dec 2026.
