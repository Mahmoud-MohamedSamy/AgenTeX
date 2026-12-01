# CRM Automation regression before go-live: plan v2 (1 Dec 2026)

**Your decisions (1 Dec):**
1. Modules: Leads, Deals, Tasks and 1 QA custom module.
2. Run every group at once, including Approval. Cases blocked by NDC-3388 are marked BLOCKED, not FAIL.
3. Run on screen first, read results through the API, and reuse the `crmautomationorder` Java suite.
4. Accounts as in §1; reactivate QA Owner if it's still suspended.
5. Zoho comparison from the docs and from earlier runs that checked live Zoho, with no new live Zoho sessions.
6. Keep all 205 cases. Don't put the plan in Plane.
7. The workflow service is shared by CRM and Desk, so each finding is checked on both apps (§4).

**Features:** Assignment Rules, Review Process, Workflow Rules + Actions, Approval Process, Blueprint, and the order they run in.
**Where:** NDC-Staging CRM (staging-crm.taviportal.com). Modules **Leads, Deals and Tasks**, plus 1 QA custom module for the cases that change fields or layouts.
**Builds on:** the 18 Oct order spec (`docs/crm-automation-execution-order/spec-…md`, groups A–K) and the `crmautomationorder` Java suite. Those cases are reused here with new IDs, and the earlier verdicts are not carried over.
**Gates:** (1) you approve this plan, (2) the run, (3) you review the findings. Nothing goes to Plane without your go.

## 1 Accounts and data
| Role | Account | Used as |
|---|---|---|
| 👤O | ndc-staging-owner (Owner) | Admin: builds every rule and process; process admin |
| 👤A | QA Approver (CRM Admin, org "Anyware") | Approver, reviewer, delegate, the submitter's manager |
| 👤U | QA Owner (standard User profile) | Submitter and record owner; no setup access. **Check that the account isn't still suspended from 22 Oct.** |
| 👤S | Supervisor (manager of the "test" profile user) | Second level, Role/Reporting To approver |

- Each account signs in once per run. Stop on 429.
- Names start with **`QA REG `**, and every QA rule/process is guarded by "Name starts with QA REG". Never use "AP" or "AEX" in names.
- Teammates' active rules are read first (S0 baseline). If one of them would fire on a QA REG record, I stop and tell you. I don't switch theirs off.
- Cleanup after each group. The final check against the baseline must show zero QA REG leftovers.

## 2 Known blockers before we start
| Ticket | Effect on the run |
|---|---|
| **NDC-3388** (Bug, High): no approval request is created | AP runs together with the rest. If AP-04 still fails, the cases that need an approval decision are marked BLOCKED (NDC-3388). Setup and negative cases still run. |
| NDC-3182 (Bug, Urgent): module ID shown instead of the name | Listed as a known fail in the list-screen cases; not re-filed |
| NDC-2537 (Bug, Urgent): internal webhook URLs accepted | Checked once (WH cases), not re-filed |
| NDC-2510, NDC-2511 (Bug) | Re-checked in WF; still open, so they're expected to fail |
| NDC-3387 (Bug): lookup fill not applied by WF/BP | Out of scope here (already filed) |
| Gaps in NDC-2294 (multi-condition, scheduled Field Update, Zoho-only actions, etc.) | **Not tested.** They're known gaps, not regressions. |
| Mass include / exclude in a blueprint | Deferred (no screen) |

## 3 How it runs
- **Screen first.** Every setup is built on the settings screens and every record action is done on the record page (Selenium / Playwright). The API is used only to read results (executions log, approval state, blueprint state) and for the API entry-point cases.
- Tags: [pos] [neg] [edge] [api] [serial] (changes shared state, run alone) [reg NDC-xxxx] (retest of a fixed ticket).
- Priority: **P0** = must pass for go-live, **P1** = should pass, **P2** = good to know.
- Each failed case gets a screenshot of the screen (TAVI only; Zoho side from docs unless you want a live check).

## 4 Shared workflow service (CRM + Desk)
CRM and Desk use the same "workflow" service: `/workflow/...` APIs, with the app chosen by `x-app-key` / `app_key`. A fix for one app can break the other.
**Step 1: before a finding is reported, check where it lives**
- Run the same step on Desk through the same endpoint with `x-app-key desk`, on a QA ticket in the QA department. Then compare the two API responses for the same request.
- Look up Desk's earlier result for the same function in the Desk runs below. Each finding gets one **scope**:

| Scope | Meaning | What the ticket says |
|---|---|---|
| **Both apps** | It fails on CRM and Desk the same way | Fix in the service, then retest on both apps |
| **CRM only (screen)** | The API is right, only the CRM screen is wrong | Fix the CRM screen only; don't touch the service |
| **CRM only (service)** | The CRM API fails and the Desk API passes | Fix it on the CRM side only, keep Desk as it is, and name the Desk cases that must keep passing |
| **By design** | CRM and Desk should behave differently (Zoho CRM ≠ Zoho Desk) | No fix; recorded in the difference table so nobody "aligns" them |

**Step 2: what each ticket carries.** Every ticket gets an **"Applies to: CRM / Desk / Both"** line and a **"Keep working on Desk"** line. The second one names the Desk behaviour and the Desk case IDs that already pass and must still pass after the fix, for example "Desk workflow On Edit runs once (DWR TR-03, passed 23 Nov)". When the scope is Both, the ticket goes in the CRM and Desk modules.
**Step 3: after a fix, retest on both apps.** When a fix in the shared service comes back, the CRM case is retested, and so are the matching Desk cases. The Desk Selenium suites can run them:

| Feature | Earlier Desk run to compare with | Desk automation |
|---|---|---|
| Workflow rules + actions | Desk workflow rules regression, 339 cases, 23 Nov | `deskworkflowrules` |
| Assignment rules | Desk assignment rules full run, 137 cases, 19–22 Nov | `deskassignmentrules` (133 tests) |
| Blueprint | Desk blueprint regression, 330 cases, 24 Nov | blueprint run scripts |
| Approvals | Desk pending approvals page, 24–25 Nov (NDC-2871 area) | run scripts |
| Review process | CRM only (Desk has none) | — |

**Step 4: keep a difference table.** It lists what is meant to differ between CRM and Desk, with the Zoho doc for each. Examples: review process only in CRM; assignment on create only in CRM vs Desk round robin by department; blueprint on Deals pipeline vs ticket status. It goes in the report, so devs can see what must not be made the same.

## 5 Phases
| Phase | What | Cases | Ends with |
|---|---|---|---|
| **0 Prepare** | Check the 4 accounts (reactivate QA Owner); save a baseline of every automation setup in CRM and Desk; read teammates' active rules; create the QA custom module and QA layouts; a quick approval check (does NDC-3388 still fail?) | — | Short note to you only if something blocks the run |
| **1 Feature groups, all at once** | AR, RP, WF, AP and BP run side by side. Each group has its own name guard (`QA REG AR …`, `QA REG RP …`), so its rules fire only on its own records. Inside each group: setup screens → runtime → retests of fixed tickets → [serial] cases last | 178 | Results per group |
| **2 Order + E2E** | All five processes active together on the same records. It runs after phase 1 because it needs the same modules and layouts, and only one review process is allowed per module + layout | 27 | Order results |
| **3 Desk check** | Each failed case is checked on Desk (§4) and given a scope: Both / CRM screen / CRM service / By design | failed cases only | Findings with a scope |
| **4 Report → your review** | Results table, findings, the CRM vs Desk difference table, and bug drafts with screenshots | — | **Gate:** you review; nothing goes to Plane without your go |
| **5 Cleanup** | Delete every QA REG record, rule, process, blueprint, layout and the QA module; restore anything changed; compare against the baseline | — | Zero leftovers |

---

## AR Assignment Rules (32 cases)
| ID | Case | Expected | P | Tags |
|---|---|---|---|---|
| AR-01 | Create a rule on screen (Leads, channels Import + API + Web form, one entry → 👤U) | Saved, listed with the module **name**, reopens with every setting | P0 | [pos] [reg NDC-3182] |
| AR-02 | Edit the rule (add an entry, change a channel) and save | Changes kept after reopening | P0 | [pos] |
| AR-03 | Deactivate, then activate, from the list | Status changes; an inactive rule doesn't run | P0 | [pos] |
| AR-04 | Delete the rule | Removed from the list; no longer offered in import | P1 | [pos] |
| AR-05 | Save with no entry / no name / no channel | Blocked with a clear message | P1 | [neg] |
| AR-06 | API create of a matching lead | Owner = 👤U; executions log has the rule | P0 | [pos] [api] [reg NDC-2419] |
| AR-07 | Import 1 lead choosing the rule | Owner = 👤U | P0 | [pos] [reg NDC-2419] |
| AR-08 | Save the rule again (no change), then import | Owner still set, not the importer | P0 | [reg NDC-2714] |
| AR-09 | Create the lead manually on screen | Rule doesn't run; owner = creator | P0 | [neg] |
| AR-10 | Rule with channel API only; import a lead | Not applied to the import | P0 | [neg] [reg NDC-2298] |
| AR-11 | Rule with channel Import only; API create | Not applied | P1 | [neg] [api] |
| AR-12 | Web form submission with the rule | Owner set by the rule | P1 | [pos] (blocked if web form host still 404) |
| AR-13 | Two entries: Entry 1 (Lead Source = Web) → 👤A, Entry 2 (all) → 👤U | Web → 👤A; Phone → 👤U (first match wins) | P0 | [pos] |
| AR-14 | Reorder the entries and repeat | New order used | P1 | [edge] |
| AR-15 | Criteria operators: is, isn't, contains, starts with, is empty, picklist in, date, number | Each one matches only the right records | P1 | [pos] [neg] |
| AR-16 | Criteria on "Reporting To" / user field | Matches by the user's manager | P2 | [edge] |
| AR-17 | Round robin over 👤U and 👤A, 4 records | U, A, U, A | P0 | [pos] |
| AR-18 | Round robin continues after the rule is edited | Order continues (or restarts); write down which | P2 | [edge] |
| AR-19 | Nothing matches, fallback = a default user | Owner = the default user | P0 | [edge] |
| AR-20 | Nothing matches, fallback = leave unassigned | Owner = importer / API user; write down | P1 | [edge] |
| AR-21 | Suspended user in the round robin | Skipped; next user or fallback | P1 | [edge] [reg NDC-2411] |
| AR-22 | "Only online users" | Signed-out user skipped (depends on login history fix) | P2 | [edge] [reg NDC-2422] |
| AR-23 | Follow-up task on the entry | Task created for the new owner, linked to the record | P1 | [pos] |
| AR-24 | Edit an assigned lead so it matches another entry | Owner unchanged (runs on create only) | P0 | [neg] |
| AR-25 | Import "update existing" with the rule | Owners not changed | P1 | [neg] |
| AR-26 | Inactive rule chosen in import / named in API | Not applied; clear message or ignored | P1 | [neg] |
| AR-27 | Deals: rule via API and import | Same as AR-06/07 | P0 | [pos] |
| AR-28 | Tasks: rule via API | Same as AR-06 | P1 | [pos] |
| AR-29 | Custom module: rule via import | Same as AR-07 | P1 | [pos] |
| AR-30 | Record Timeline after assignment | Shows the rule, not "System" | P2 | [reg NDC-2321] |
| AR-31 | 👤U opens the Assignment Rules page / API | No access (screen hidden, API 403) | P0 | [neg] |
| AR-32 | Import of 200 leads with round robin over 2 users | 100 / 100 (±1), no lead without an owner | P1 | [edge] |

## RP Review Process (30 cases)
| ID | Case | Expected | P | Tags |
|---|---|---|---|---|
| RP-01 | Create on screen (Leads, QA layout, fields Email + Phone, reviewer 👤A, channels Manual + Import + API) | Saved, listed with module name, reopens | P0 | [pos] |
| RP-02 | Save with no field | "Pick at least one field to review." | P1 | [neg] |
| RP-03 | Edit, deactivate, activate | Kept; an inactive process doesn't hold | P0 | [pos] |
| RP-04 | Only one process per module + layout | Second one refused with a clear message | P1 | [neg] |
| RP-05 | 👤U creates a matching lead (Manual) | "Pending for Review", frozen; 👤A sees it in My Reviews | P0 | [pos] |
| RP-06 | Channel not ticked / criteria false | Not held | P0 | [neg] |
| RP-07 | 👤A approves every field | Released; history = approved | P0 | [pos] |
| RP-08 | 👤A rejects Email with a reason, approves Phone | Rejected; 👤U sees the field, reason and Resubmit | P0 | [pos] |
| RP-09 | Reject without a reason | Blocked | P1 | [neg] |
| RP-10 | 👤U fixes and resubmits | Pending again, attempt 2 | P0 | [pos] |
| RP-11 | Edit while pending | Blocked ("Frozen while under review") | P0 | [neg] |
| RP-12 | Edit a rejected record without resubmitting | Still rejected; no workflow / approval | P0 | [neg] |
| RP-13 | Edit an approved record | **No review on edit** (your 19 Oct ruling) | P0 | [neg] |
| RP-14 | Record fits no rule | Goes to "Others" reviewer | P1 | [edge] |
| RP-15 | 👤U opens the review queue | Can't act (screen + API 403) | P0 | [neg] |
| RP-16 | Delegate to 👤O | 👤O can act; history shows the delegation with names | P1 | [pos] |
| RP-17 | Claim / release claim | Locked to the claimer; release frees it | P2 | [pos] |
| RP-18 | SLA escalation (1 hour minimum) | Escalation notice and "Review SLA breached" email | P1 | [edge] |
| RP-19 | Deactivate with held records → "Reject all" | Each held record rejected | P1 | [serial] |
| RP-20 | Deactivate with held records → "Release unreviewed" | Released, flagged unreviewed | P1 | [serial] |
| RP-21 | Delete a process that holds records | Blocked until deactivated | P1 | [neg] |
| RP-22 | Import (Excel channel ticked) | Imported leads held | P0 | [pos] |
| RP-23 | Import with "Trigger automation" off | Held by review, and after approval **no workflow runs** | P0 | [reg NDC-2302] |
| RP-24 | API create (API channel) | Held | P1 | [api] |
| RP-25 | Lead created by a workflow Create Record (Automation ticked) | Held | P1 | [pos] |
| RP-26 | Convert a lead held for review | Blocked | P0 | [neg] [reg NDC-2297] |
| RP-27 | Rejection reasons: add, edit, deactivate; 11th active one | Listed in the reject dialog; limit 10 active | P2 | [edge] |
| RP-28 | Reviewable field types (text, picklist, date, lookup, file) | File renders as a file; each one approvable | P1 | [pos] |
| RP-29 | Review webhook (submit, approve, reject, resubmit events, signed) | Every event sent, signed | P2 | [reg NDC-2538] |
| RP-30 | Deals: same as RP-05/07 | Held, then released | P0 | [pos] |

## WF Workflow Rules + Actions (46 cases)
| ID | Case | Expected | P | Tags |
|---|---|---|---|---|
| WF-01 | Create a rule on screen (On Create, condition, Field Update), Save & Activate | Listed Active with module name; reopens | P0 | [pos] [reg NDC-3182] |
| WF-02 | Edit, deactivate, activate, delete from the list | Each works; inactive rule doesn't fire | P0 | [pos] |
| WF-03 | Clone a rule (if offered) | Copy saved inactive with the same settings | P2 | [pos] |
| WF-04 | Required parts missing (no action, no criteria value) | Blocked with a message | P1 | [neg] |
| WF-05 | Trigger On Create | Fires once on create | P0 | [pos] |
| WF-06 | Trigger On Edit; create a lead | Doesn't fire on create | P0 | [neg] |
| WF-07 | On Edit; edit any field | Fires | P0 | [pos] |
| WF-08 | Create or Edit, Recurring; create + 2 edits | Fires 3 times | P0 | [pos] |
| WF-09 | Create or Edit, One time | Fires once only | P1 | [edge] |
| WF-10 | Field changed (Lead Source) | Only when that field changes | P0 | [pos] [neg] |
| WF-11 | On Delete with a webhook / email | Fires on delete; field update not offered | P1 | [pos] |
| WF-12 | Date-time trigger: 2 min after a date field | Fires at that time | P1 | [edge] |
| WF-13 | Date-time trigger, repeat yearly / before date | Scheduled correctly (read next run) | P2 | [edge] |
| WF-14 | Date-time rule run | Audit Log entry written | P2 | [reg NDC-2511, open] |
| WF-15 | Criteria operators (text, picklist, number, date, user, empty) with AND / OR | Matches only the right records | P0 | [pos] [neg] |
| WF-16 | Criteria "Lead Owner is <user>" | Matches | P1 | [reg NDC-2391] |
| WF-17 | Several conditions in one rule, each with its own actions | Right action per condition; Actions column counts all | P1 | [reg NDC-2731] |
| WF-18 | Action Field Update: text, picklist, number, date, user, lookup, multi-select, address | Each written correctly | P0 | [pos] |
| WF-19 | Field Update on a field used by a formula | Formula recalculated | P1 | [reg NDC-3217] |
| WF-20 | Email notification (template, record owner + user + email field) | Sent once (inbox check on 👤A's mailbox) | P0 | [pos] |
| WF-21 | Create Task (subject, due, owner, status) | Task created, linked, right owner | P0 | [pos] |
| WF-22 | Task action with an invalid status | Error shown, not "Fired" with no task | P2 | [reg NDC-2510, open] |
| WF-23 | Create Record (Deal) with required fields | Created; required fields filled or the action fails visibly | P1 | [reg NDC-3052] |
| WF-24 | Create Record / Create Connected Record owner | Owner = owner of the triggering record | P1 | [reg NDC-2726] |
| WF-25 | Owner Assignment → user / role / org unit | Owner changed; no review re-entry | P0 | [pos] |
| WF-26 | Add Tags / Remove Tags | Tags changed | P1 | [pos] |
| WF-27 | Webhook (merge fields ${recordId}, ${owner}, field values; retries) | Sent with the values; retried on failure | P1 | [pos] [reg NDC-2539] |
| WF-28 | Send portal access | Invite sent | P2 | [reg NDC-2659] |
| WF-29 | Scheduled action (2 min) | Runs after the delay | P0 | [edge] |
| WF-30 | Record stops matching before the scheduled time | Scheduled action cancelled | P1 | [edge] |
| WF-31 | Scheduled action after the lead is converted | Dropped | P1 | [reg NDC-2323] |
| WF-32 | Deactivate a rule with pending scheduled actions | Write down: run or dropped | P2 | [edge] |
| WF-33 | Actions page: create each action type, reuse it in 2 rules | Same types as inside a rule; used in both | P1 | [reg NDC-2728] |
| WF-34 | Edit / delete a library action used by a rule | Warns or updates both rules; write down | P2 | [edge] |
| WF-35 | Chaining: rule A (On Edit) updates a field that makes rule B match | B fires after A | P1 | [edge] |
| WF-36 | Rule updates its own trigger field | Loop stops | P1 | [edge] |
| WF-37 | Two rules with conflicting updates, then reorder | Result follows the list order | P2 | [edge] |
| WF-38 | Mass update 3 leads | Fires for each | P0 | [pos] |
| WF-39 | Mass update of a lead after review approval (On Edit) | Fires | P1 | [reg NDC-2706] |
| WF-40 | Inline edit in the list | Fires as an edit | P1 | [pos] |
| WF-41 | Import with "Trigger automation" on / off | Runs / doesn't run | P0 | [pos] [neg] |
| WF-42 | Executions page: list + detail per run | Each run shows rule, record, outcome, time | P1 | [pos] |
| WF-43 | Record Timeline after a workflow field update | Entry shown | P2 | [reg NDC-2321] |
| WF-44 | Deals and Tasks: On Create rule each | Fires | P0 | [pos] |
| WF-45 | Custom module: On Create + Field Update | Fires | P1 | [pos] |
| WF-46 | 👤U opens the workflow pages / API | No access | P0 | [neg] |

## AP Approval Process (34 cases), blocked by NDC-3388 until it's fixed
| ID | Case | Expected | P | Tags |
|---|---|---|---|---|
| AP-01 | Create on screen (Leads, Create & Edit, criteria, Level 1 = 👤A, process admin 👤O) | Saved, listed with module name, reopens | P0 | [pos] |
| AP-02 | Save without approver / without process admin | Blocked with a message | P1 | [neg] |
| AP-03 | Edit, deactivate, activate, reorder | Kept; first matching process wins | P1 | [pos] |
| AP-04 | 👤U creates a matching lead | "Pending approval", locked; in 👤A's My Approvals + Work Queue, 👤U's My Requests | P0 | [pos] [reg NDC-3388] |
| AP-05 | 👤A approves | Approved; final actions run | P0 | [pos] |
| AP-06 | 👤A rejects with a comment | Rejected; 👤U sees who, the comment and Resubmit | P0 | [pos] |
| AP-07 | 👤U edits and resubmits | Pending again | P0 | [pos] |
| AP-08 | Resubmit when no process matches any more | Released with a message | P2 | [edge] |
| AP-09 | 👤U tries to approve their own record | Blocked | P0 | [neg] |
| AP-10 | Edit while pending (no fields editable) | Blocked; Save disabled | P0 | [neg] |
| AP-11 | Record modification = specific fields | Only those fields editable | P1 | [pos] |
| AP-12 | Approved record edited again | Doesn't re-enter | P0 | [neg] |
| AP-13 | Execute on Create only / Edit only | Runs only on that event | P1 | [pos] [neg] |
| AP-14 | Two levels (👤A then 👤S) | Level 1 then Level 2; "Level 1 of 2" | P0 | [pos] |
| AP-15 | Approver types: user, role, manager of submitter, record owner, user field | Right person each time | P1 | [pos] |
| AP-16 | Stage field update after Level 1 | Field updated after Level 1 only | P1 | [pos] |
| AP-17 | Final actions after approval: email, task, webhook | Each runs once | P1 | [pos] |
| AP-18 | Actions after rejection | Run on reject only | P1 | [pos] |
| AP-19 | Approval webhook: retries, ${owner} | Retried, logged, owner filled | P2 | [reg NDC-2539, NDC-2541] |
| AP-20 | Delegate to 👤O | 👤O acts; names (not IDs) and comment kept | P1 | [pos] |
| AP-21 | Process admin takeover approve / reject | Recorded as admin decision | P1 | [pos] |
| AP-22 | Status reset by an admin | Back to pending / released; write down | P2 | [edge] |
| AP-23 | Approval Status field: locked in layout; editable only with the permission | As described | P1 | [pos] [neg] |
| AP-24 | Convert / delete a lead pending approval | Blocked | P0 | [neg] [reg NDC-2296] |
| AP-25 | Deactivate with pending records | Pending stay approvable; new ones not submitted | P1 | [serial] |
| AP-26 | Delete with pending records | Write down the lock state | P2 | [serial] |
| AP-27 | Approval on a deal that is in a blueprint | Blueprint kept after approval | P1 | [reg NDC-2334] |
| AP-28 | Blueprint shows after approval without refreshing the page | Shown | P2 | [reg NDC-2730] |
| AP-29 | Notifications: approver gets an email / bell on submit; submitter on decision | Received | P1 | [pos] |
| AP-30 | Import with "Trigger automation" on | Imported matching records go to approval | P1 | [pos] |
| AP-31 | Deals: matching deal | Same as AP-04/05 | P0 | [pos] |
| AP-32 | Tasks: matching task | Same as AP-04/05 | P1 | [pos] |
| AP-33 | 👤U opens Approval Processes setup | No access | P0 | [neg] |
| AP-34 | My Approvals list: filter, open record, approve from the list | Works | P1 | [pos] |

## BP Blueprint (36 cases)
| ID | Case | Expected | P | Tags |
|---|---|---|---|---|
| BP-01 | Design on screen (Leads, Lead Status, 3 states, 2 transitions), save draft | Draft listed; reopens with no open issues | P0 | [pos] |
| BP-02 | Publish; edit draft of the published one; publish again | Records follow the published version until the new publish; versions listed | P1 | [edge] |
| BP-03 | Save with an unnamed transition / no states | Issues listed; publish blocked | P1 | [neg] |
| BP-04 | Activate / deactivate / delete | Works; delete with records blocked or warned | P1 | [pos] |
| BP-05 | Create a matching lead | Start state shown; state field locked | P0 | [pos] |
| BP-06 | Entry criteria false | Not governed | P0 | [neg] |
| BP-07 | Run a transition; "Execute" in the dialog | State moves; history entry | P0 | [pos] |
| BP-08 | Before: transition owner = 👤A; 👤U opens the record | 👤U doesn't see it | P0 | [neg] |
| BP-09 | Before: owner = record owner / role | Right users see it | P1 | [pos] |
| BP-10 | Before: transition criteria false | Transition hidden | P1 | [neg] |
| BP-11 | During: required fields empty | Blocked | P0 | [neg] |
| BP-12 | During: value breaks a validation rule | Blocked with the rule's message | P1 | [reg NDC-3011] |
| BP-13 | During: note / attachment required | Enforced | P2 | [pos] |
| BP-14 | After: field update (incl. address) | Written | P0 | [pos] |
| BP-15 | After: email | Sent | P1 | [pos] |
| BP-16 | After: Create Task / Call / Meeting | Same module only, names not IDs, related record picked | P1 | [reg NDC-2729] |
| BP-17 | After: webhook | Sent | P1 | [reg NDC-2540] |
| BP-18 | After: portal access | Sent after the transition | P2 | [reg NDC-2659] |
| BP-19 | Workflow runs after a transition with required fields | Runs | P0 | [reg NDC-2420] |
| BP-20 | Workflow tries to change the locked state field | Can't send the lead back | P0 | [reg NDC-2730] |
| BP-21 | Edit the state field directly on the record / in the list / mass update | Blocked | P0 | [neg] |
| BP-22 | Common transition | Available from every state | P1 | [pos] |
| BP-23 | Parallel transitions | All branches needed before moving | P2 | [edge] |
| BP-24 | Automatic (timed) transition 2 min | Fires | P1 | [edge] |
| BP-25 | State SLA 1 min with escalation actions | Escalation runs | P1 | [edge] |
| BP-26 | Field used by a formula changed by a transition | Formula recalculated | P1 | [reg NDC-3217] |
| BP-27 | Two blueprints match the same record | Only the first runs | P2 | [edge] |
| BP-28 | Deals blueprint on Stage with pipeline | Asks for the pipeline; works | P0 | [pos] |
| BP-29 | Tasks blueprint on Status | Works | P1 | [pos] |
| BP-30 | Custom module blueprint on a picklist | Works | P1 | [pos] |
| BP-31 | Record Timeline after a transition | Entry with who and when | P2 | [reg NDC-2321] |
| BP-32 | Final state reached | No more transitions; record editable as the layout allows | P1 | [pos] |
| BP-33 | Import records that match the entry criteria | Governed (trigger on) / not (trigger off) | P1 | [pos] |
| BP-34 | Deactivate the blueprint while records are in it | Write down the field lock after | P2 | [serial] |
| BP-35 | Convert a lead that's in a blueprint | Write down (Zoho: allowed only by a Convert transition) | P2 | [edge] |
| BP-36 | 👤U opens Blueprint setup | No access | P0 | [neg] |

## OR Execution order (22 cases)
Order on create: **Assignment → Review → Workflow → Approval → Blueprint**. A marker workflow writes `Description = "WF <case>"`.
| ID | Case | Expected | P | Tags |
|---|---|---|---|---|
| OR-01 | AR → RP: API create matching both | Owner set before review; "record owner" reviewer = assigned owner | P0 | [api] [reg NDC-2309] |
| OR-02 | AR → WF: WF criteria "Owner = 👤A" | WF sees the assigned owner | P1 | [pos] |
| OR-03 | AR → AP: approver = record owner | Assigned owner, not the API user | P1 | [reg NDC-2308] |
| OR-04 | RP → WF: while pending | No marker | P0 | [pos] |
| OR-05 | RP → WF: review approved | Marker once | P0 | [pos] |
| OR-06 | RP → WF: rejected then edited, not resubmitted | No marker | P0 | [neg] |
| OR-07 | RP → AP: pending review | Not in approval | P0 | [pos] |
| OR-08 | RP → AP: review approved | Then pending approval | P0 | [pos] |
| OR-09 | RP → BP: pending review / approved | Not governed / then governed | P0 | [pos] |
| OR-10 | WF → AP: WF update makes it match AP | Goes to approval with the new value | P1 | [pos] |
| OR-11 | WF → AP: WF update makes it stop matching | Not submitted | P1 | [neg] |
| OR-12 | WF → BP: WF sets the entry field | Governed after WF | P1 | [pos] |
| OR-13 | AP → BP: pending / approved / rejected | Not governed / governed / not governed | P0 | [pos] [neg] |
| OR-14 | Skip cases: AR + AP; RP + BP; WF + BP | Next step runs at once, no stall | P1 | [pos] |
| OR-15 | Full chain, UI create on Leads | RP → WF → AP → BP, each once (no AR) | P0 | [pos] |
| OR-16 | Full chain, API create with the rule | All five in order | P0 | [api] |
| OR-17 | Full chain, import with trigger on | All five; write down which run | P0 | [pos] |
| OR-18 | Full chain, import with trigger off | Only AR (and review if channel ticked) | P1 | [edge] |
| OR-19 | Full chain on Deals (UI) | RP → WF → AP → BP | P0 | [pos] |
| OR-20 | Full chain on Tasks (UI) | WF → AP → BP | P1 | [pos] |
| OR-21 | Timeline of OR-16 | Lists each process in order with times | P2 | [reg NDC-2321] |
| OR-22 | Mass update into WF/AP criteria | WF → AP → BP per record | P1 | [pos] |

## E2E journeys (5)
| ID | Journey |
|---|---|
| E2E-1 | API lead → AR to 👤U → review approved → WF status + follow-up task → approval by 👤A → blueprint to the final state → convert to Deal → Deal chain |
| E2E-2 | Import → review rejects Email → 👤U fixes + resubmits → approved → WF → AP → BP |
| E2E-3 | UI lead → review OK → WF → AP rejected → 👤U edits + resubmits → approved → BP |
| E2E-4 | UI deal → review → WF qualifies it → approved → Stage blueprint to Closed Won |
| E2E-5 | Admin deactivates the review process mid-flight (Release unreviewed) → records continue in order, no duplicates |

---

## Totals
| Group | Cases | P0 |
|---|---|---|
| AR Assignment Rules | 32 | 14 |
| RP Review Process | 30 | 15 |
| WF Workflow + Actions | 46 | 17 |
| AP Approval Process | 34 | 12 |
| BP Blueprint | 36 | 12 |
| OR Execution order | 22 | 12 |
| E2E | 5 | 5 |
| **Total** | **205** | **87** |

## Out of scope
Gaps already listed in NDC-2294; mass include / exclude; Tia; mobile apps; Desk automation (done in Nov); NDC-3387 (lookup fill).
