# WF findings (Phase 1, 1 Dec 2026), NOT FILED
**F-WF-1 (High):** Workflow Rules | Only Field Update and Tags actions run; Task, Create Record, Owner Assignment, scheduled actions and date-time rules do nothing (since 28 Nov 19:47 UTC)
- **Works:** Field Update and Add/Remove Tags.
- **No effect:**
  - Task: the lead shows Activities (0).
  - Create Record: nothing created, including from an On Delete rule.
  - Owner Assignment to a user: owner unchanged at 10 s and at 3 min (seen 2×).
  - Scheduled Field Update with a 120 s delay: never runs.
  - Date-time rule at date + 60 s: never fires.
- **When it started:** the last CRM execution rows, 28 Nov 19:46–19:47, show Task and Create Record as Succeeded. The approval queue stopped at the same minute (NDC-3388), and the review requests are missing too (RP-F1).
- **Desk check (first look):** Desk executions are logged until 30 Nov 12:28. Desk Add Tags dispatches have shown Failed since 30 Nov 12:14. Scope is probably Both.
- **Cases:** WF-11, 12, 21, 24, 25, 29.

**F-WF-2 (Medium):** Workflow Rules | Execution History has had no rows since 28 Nov 19:47, although rules still run (field updates and tags are applied)
- Filtering by record or by rule returns nothing. Desk keeps logging. Case WF-42.

**F-WF-3 (Medium):** Workflow Rules | Rule chaining stopped: rule A (On Edit) makes rule B (On Edit) match, but B runs only on the next manual edit
- It chained on 20 Oct (Jam d4fdf053), and Zoho chains when the first rule is On Edit. Seen 2×.
- May be a side effect of F-WF-1; recheck after that fix. Case WF-35.

**Retests:**
- PASS: NDC-2391 (owner criteria), NDC-3052 (Create Record required field refused at save). NDC-3182 looks fixed on the WF list.
- Still open: NDC-2510.
- Can't check: NDC-2511 (date rules don't run).

**NDC-2294 gap list is out of date.** The editor now offers:
- the Record Note and Score triggers
- up to 10 conditions (first match wins)
- Meeting, Call, Function and Create Connected Record actions
- scheduled Field Update and Owner Assignment

**Timing:**
- WF-05: a rule saved about 1 s before a record was created wasn't applied.
- WF-44: the first Deals attempt didn't fire.

## Update after resume (1 Dec ~12:00–12:25 UTC)
**F-WF-1: confirmed after the outage.**
- Fresh rule "QA REG WF R1 recheck" (Field Update + Task + Owner Assignment + Create Record) on a new lead.
- Only the Field Update ran. The owner didn't change, no task or record was created, and there's no execution row.
- Webhook (WF-27) is affected too: webhook.site received nothing while the Field Update control ran.

**F-WF-4 (Low/Medium): Workflow Rules | Several conditions in one rule are refused as duplicates when they start with the same criteria (WF-17)**
- **Steps:** save a rule with condition 1 = (Name starts with "QA REG WF 17" AND Lead Source = web) and condition 2 = (Name starts with "QA REG WF 17" AND Lead Source = chat).
- **Actual:** 400 "The criteria of condition 2 is part of another condition (condition 1)". The same criteria with the parts swapped (Lead Source first, then the name check) save fine.
- **Expected:** both are accepted. Zoho refuses only truly duplicate criteria, and these don't overlap.
- **Shared service:** check the same save on Desk (with x-app-key desk), because the check is in the service.

**Decision for the user (WF-46):** in this tenant the standard "User" profile holds workflow:rule:manage, workflow:action:manage and workflow:rule:execute. So Mahmoud Samy (User) could create, edit, deactivate (the owner's rule) and delete workflow rules. This follows the profile's permissions. Is it intended for the User profile?

**Resumed results:**
- **PASS:**
  - WF-19 (formula recalculated, NDC-3217)
  - WF-34 (editing a saved action reaches the rules that use it)
  - WF-38 (mass update fires On Edit for each record)
  - WF-41 (import trigger on/off)
- **FAIL:** WF-17 (F-WF-4) and WF-27 (F-WF-1).
- **BLOCKED:** WF-20 and WF-28 (F-WF-1), and WF-39 (RP-F1).
- **INCONCLUSIVE:**
  - WF-01: the screen editor works up to the action row; Save not completed.
  - WF-37: the rule list API returns only 50, so the API reorder can't be built.
  - WF-46: see the decision above.
- **NOT RUN** (the outage returned at ~12:25): WF-02, 03, 40, 43.

**Still active:** all QA REG WF rules except "17 probe".
- The deactivate pass at ~12:27 got 403 on all 48 during the outage.
- They need deactivating once auth is back; the list is in out/state-WF.json.
- They only fire on records named "QA REG WF …".

## Final update (1 Dec, ~13:45 UTC)
**Results:** WF-01 PASS (rule built and saved on screen, and it fires), WF-02 PASS (with a minor note), WF-03 INCONCLUSIVE (Clone isn't offered), WF-37 PASS, WF-40 PASS (inline edit in the list fires On Edit), WF-43 PASS (Timeline names the workflow rule; NDC-2321 fixed). WF-46 stays an open decision.

**F-WF-5 (Low, API only): Workflow Rules | the rule list API returns only the first 50 rules and ignores page, limit and per_page**
- `GET /workflow/rules` returns 50 items whatever `page=`, `per_page=`, `limit=`, `page_size=`, `offset=` or `cursor=` are set to. With `moduleId=` it's also 50. The `meta` block is all null: no total and no "more records" flag.
- Only `skip=`/`take=` page through: `skip=50&take=100` returns the next 39. That's 89 rules in total, and 92 by the end of the run.
- **Screen:** Settings → Workflow Rules shows "All 89" and lists every rule ("1–89 of 89"), so users aren't affected.
- **Impact:** an API client that reads the list without knowing skip/take misses rules. For example, `PUT /workflow/rules/reorder` needs every rule id of the module ("ordered_rule_ids must list exactly the rule ids of the module"), so a caller that reads only the default page can't reorder (this happened in WF-37 until skip/take was used).
- Per the user's API-only rule, this may be deferred instead of filed.

**Minor (WF-02):** after Deactivate from the list menu, the row keeps showing "Active" until the page is reloaded. The API state is inactive.

**Final state:** all 48 QA REG WF rules are inactive (verified 13:45 UTC; still active: 0).

**WF-46 closed (user, 1 Dec):** each profile can be given workflow rule access by design; some companies want every profile to manage rules. Not a finding. WF-46 is PASS.
