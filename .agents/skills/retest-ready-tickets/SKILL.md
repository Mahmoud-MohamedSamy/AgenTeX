---
name: retest-ready-tickets
description: Fetch the Plane tickets sitting in "Ready For Test" for a given assignee (default — me), group them by module, then priority and feature, review the retest plan with the user, then retest the approved ones (automation first, live browser otherwise) and — only after a second approval — comment on each ticket and move it to Done (pass) or Bug (fail). Use this whenever the user asks what is ready for test / ready for retest, wants to retest fixed bugs, says "what did the devs hand back to me", "pick up my RFT tickets", "retest Ahmed's tickets", "verify the fixes", "start the retest round", or names the Ready For Test column — even if they don't say "skill" or "Plane". For retesting one named ticket (e.g. "retest NDC-2205") with no list needed, selenium-test-automation alone is enough.
---

# Retest Ready-For-Test tickets

The developers move fixed tickets to **Ready For Test**. This skill turns that column into a retest
round with two gates where the user decides:

1. **Fetch & group** → show the list → **Gate 1: the user picks what to retest and confirms the plan.**
2. **Retest** the approved tickets → write a local HTML report with the annotated evidence.
3. Show results and a **Plane draft** (exactly what will be posted) → **Gate 2: the user approves** →
   comment + move state + attach evidence → clean up the test data once.

Never skip a gate. Retesting can create or change data on the test environment, and moving a ticket
to Done or back to Bug is visible to the whole team. The user wants to see and agree to both first.

## Step 1 — Resolve the inputs

Load the Plane tools with `ToolSearch` (`select:mcp__plane__workitem,mcp__plane__state,mcp__plane__member,mcp__plane__project`)
and resolve ids **before** querying — PQL and updates need UUIDs, not names.

- **Project**: default `NDC` (`project list` → match `identifier`). Ask only if the user names another.
- **Assignee**: "me", no name → `member me`. A name → `member list_project` (or `list_workspace`
  with `first_name` / `display_name`) and match. If more than one person matches, ask which.
- **States** (`state list` with the project id): look the ids up by name each run, don't hard-code them.
  Needed: `Ready For Test` (source), `Done` (pass), `Bug` (fail). Match names case-insensitively —
  the board spells it "Ready For Test".

## Step 2 — Fetch

One trimmed call. The full description is huge (HTML of the whole bug report), so don't pull it for the list:

```
workitem list
  project_id = <project id>
  pql        = state = "<Ready For Test id>" AND assignee = "<user id>"     (assignee = currentUser() for "me")
  fields     = id,sequence_id,name,priority,labels,min_module_name,parent,updated_at
  expand     = labels
  per_page   = 100
```

Follow `next_cursor` while `next_page_results` is true. Build the identifier as `<PROJECT>-<sequence_id>`.

**Module and feature**
- Module = `min_module_name` (Plane module: CRM, Desk, Omnichannel, Analytics, Vault, Mobile APP). Empty → "No module".
- Feature = the label names (e.g. Custom Views, Work Queue). No label → the prefix of the
  title before ` | ` (titles look like `Custom Views | …`), otherwise "—".

**Flag, don't silently drop**
- Epics or parent items (title starts with `[Epic]`, or other items have it as a `parent`): retest the children,
  not the epic. List the epic and say so.
- "Missing list" / gap tickets (e.g. "Workqueue Missings"): there are many items in one ticket.
  Plan item by item and expect a partial result.

## Step 3 — Group and present (Gate 1)

Group by **module first**, then by **priority** (urgent → high → medium → low → none), then
feature, then ticket number. The user reviews one module at a time because each module is a different app and login.
Show terminal markdown like this:

```
## Ready For Test — Mahmoud Mohamed · NDC · 15 tickets (18 Oct 2026)

| Priority | CRM | Desk | … | Total |
|---|---|---|---|---|
| Urgent | 1 | 0 | | 1 |
| High   | 6 | 0 | | 6 |
…

### 🔴 Urgent
**CRM › Work Queue**
| # | Ticket | Title | Retest via | Note |
|---|---|---|---|---|
| 1 | NDC-1819 | Workqueue Missings | Browser | gap list — item by item |

### 🟠 High
**CRM › Custom Views**
| 2 | NDC-2095 | Date-time 'today/yesterday/tomorrow' use UTC… | Automation `-Dtags=NDC-2095` | |
…
```

Number the rows continuously so the user can answer "retest 1-6, skip 9".

Fill **Retest via** before showing the table, so the user approves a real plan:
- Run the inventory of the `selenium-test-automation` skill (or grep `automation/src/test` for the ticket id
  in `@Test(groups=…)` / feature-map.md). A tagged test exists → `Automation -Dtags=NDC-xxxx`.
- Otherwise → `Browser` (steps from the ticket), or `API` when the bug's steps are pure API calls.
- Add a **Note** when retesting would write data (creating views, deleting records, changing permissions),
  needs a second account or role, or needs seed data. These notes are what the user reviews at the gate.

Then ask, in one short message:
- Which tickets to retest (default: all except flagged epics).
- Confirm the environment and account (from the ticket's Environment section, usually staging).
- Whether writing data on staging is OK for the tickets marked as writing data.

Stop and wait. Don't start retesting in the same turn as the list.

## Step 4 — Retest

Work **one ticket at a time**, in the approved order (highest priority first). Logins are single-session —
a second sign-in revokes the first — so don't run browser sessions in parallel and never loop logins.

**Tooling.** Don't rebuild the helpers each round: copy `scripts/` from the most recent
`executions/execu_*_retest-*` folder. It has `login.js` (reads the Edge passwords CSV — no header row;
columns name, url, username, password — and never prints a secret), `relogin.sh`, `rc.js` + `prelude.js`
(run code in a playwright-cli session; redacts Bearer/JWT), `apirun.js` (standalone runner when a cli
session crashes), `annotate.js` (evidence image from a spec), `apicard.js` (API request/response card),
`make-report-html.js` and `make-plane-draft.js`. Never print passwords or tokens, and never log
`/iam/auth` traffic (refresh tokens).

For each ticket:
1. `workitem retrieve` with `fields=description_html,name` and read **Steps to Reproduce, Expected,
   Actual**. Expected is the pass bar. "Actual" is the old broken behaviour to look for. Then
   `workitem_comment list` and **verify the developer's comment before retesting**: developers often
   say what changed, limit the fix ("fixed for Leads only"), or claim "not a bug / config issue". Check
   that claim on the environment and say in the result whether it held.
2. **Automation exists** → follow the `selenium-test-automation` skill: run `./mvnw test -Dtags=NDC-xxxx`
   from `automation/`, read the TestNG/Allure result. A test that fails because of a locator or login problem
   doesn't mean the bug is back. Check by hand before calling it a fail.
3. **No automation** → reproduce the ticket's steps in a live browser (or by API calls for API bugs).
   Then, following the `selenium-test-automation` skill, save the test with the ticket id as a tag, so the
   next round can use it.
   **Test behaviour, not presence.** Seeing that a button or option exists is not a retest. Use it and
   check the result: sort really orders the rows, Hide really hides and survives a reload, a period
   filter returns the records the data says it should (compute the expected count from the API), a
   setting persists after reload and after a new login. The user caught a round where new features were
   only checked for existence — don't repeat it.

   **Edge checks the user expects without being asked** (for any list/grid/table work):
   - Open *every* column's header menu, including utility columns (⋮ row options, Add Note,
     select / Mark as completed). Every option offered must work; a no-op option is a defect.
   - Drag columns to their **minimum and maximum** width, in both Wrap and Clip modes. Text must stay
     readable (or show an ellipsis plus the full value on hover); header labels must not collide with
     icons; there should be a sensible maximum. Then Reset Column Size.
   - Hide a column from the header menu, then try to bring it back from Manage Columns (locked columns
     like Full Name/Phone were a trap). Check search, clear (×) and reset-to-default.
   - Persistence: reload, switch section and back, sign in again.
   - Data edge cases: imported records (e.g. text dates from Excel) and Completed records in "open" lists.
   Restore every setting you change.
4. Verdict, one of:
   - **PASS** — Expected behaviour seen for every step and every data value in the ticket.
   - **NOT A BUG** — the developer's "not a defect" claim was verified. Moves to Done like a PASS.
   - **DECISION** — works as designed but the design differs from the ticket. Don't pick a side:
     put it in front of the user at Gate 2 with the options, then retest against what they decide.
   - **FAIL** — the bug, or part of it, is still there. Write which step and which value.
   - **PARTIAL** — some items or data values are fixed, others are not (common for gap lists). Treat as FAIL for the state change.
   - **BLOCKED** — couldn't test (environment down, missing access, needed data can't be made). Write why. Don't change the state.
5. Evidence: an **annotated screenshot for every retest, PASS or FAIL**. A retest is a sign-off, so the pass
   needs proof as much as the fail. The annotation shows: a header with the ticket id and verdict, numbered boxes
   on what was checked, and a table "Check | Expected (ticket) | Now | Result". For API bugs, screenshot the
   request/response. Where the original ticket compared against a reference product (Zoho), keep that side-by-side
   layout. Keep the unannotated originals too. Show the first annotated image to the user for approval before
   making the rest.
6. Keep a list of every record, view and setting you create or change (`QA RT …` prefix). Clean them all up
   **once, after the whole round is finished**, not after each ticket — later tickets often reuse the data.
   Report the cleanup (deleted / restored / failed) in report.md.

Save everything under `executions/execu_<YYYY-MM-DD>_retest-<assignee-slug>/`:
`screenshots/raw/` (originals), `screenshots/annotated/NDC-xxxx-retest-<VERDICT>.png`, `scripts/`
(specs and cards for the images), and **`report.html`** — self-contained (images embedded), built by
`scripts/make-report-html.js`: summary counts, results table with the proposed Plane action, one card per
ticket (developer's note, what was checked, evidence), observations, cleanup ledger, security notes.
Open it for the user (`Start-Process <path>`) when asked; keep it updated as tickets are added.

## Step 5 — Results and Plane updates (Gate 2)

Show the results grouped the same way as the list (priority → module → feature):

```
| # | Ticket | Title | Verdict | Proof | Plane action |
|---|---|---|---|---|---|
| 2 | NDC-2095 | … | ✅ PASS | today = Cairo day, 3 checks | → Done + comment |
| 3 | NDC-2096 | … | ❌ FAIL | step 3 still 200 | → Bug + comment + 2 images |
| 9 | NDC-1819 | … | ⚠️ PARTIAL 4/7 | items 2,5,6 open | → Bug + comment |
| 12 | NDC-1234 | … | ⏸ BLOCKED | no 2nd approver | no change |
```

The user decides per ticket (e.g. "2098 → Bug with this expectation, 2104 → keep as designed and
retest"). Retest anything whose expectation changed before drafting.

**Draft first.** Build `plane-draft.html` + `plane-draft.json` (`scripts/make-plane-draft.js`): for each
ticket the state change, the comment exactly as it will be posted (results table generated from the same
specs as the images), and the images to attach; plus the cleanup plan. Open it for the user and wait.
Post only what is in the approved draft — if the user adds findings, update the draft and re-open it.

Only after a yes:

- `workitem_comment create` on each ticket — comment template below.
- `workitem update state=<Done id>` for PASS / NOT A BUG, `<Bug id>` for FAIL/PARTIAL. BLOCKED → comment only.
  Move only tickets the user explicitly approved; auto mode blocks unapproved moves anyway.
- Attach the annotated evidence to **every** ticket (pass or fail) and name the files in the comment.
- Don't change assignees, priority or labels — that is the team lead's call.

**Attaching evidence — private only.** `workitem_attachment upload_from_url` needs a public URL; never use a
public file host (litterbox/catbox etc.): the user does not want staging data on the internet, and auto mode
blocks it as exfiltration. Use Plane's own API with the bundled script:
1. Ask the user for a Plane API token as the CSV export from Plane (Profile settings → API tokens). Read it
   by column name ("Secret key") without printing it; never ask them to paste the token into the chat, and
   don't put it in a repo `.env` (not git-ignored here).
2. Workspace slug: `workspace retrieve` (NDC → `ahmed-hegazy`).
3. Write a map `{ "dir": "<run>/screenshots/annotated", "files": { "<file>.png": "<work item uuid>" } }` and run
   `node .agents/skills/retest-ready-tickets/scripts/plane-attach.js <csv> <slug> <projectId> <map.json> --one`,
   check the attachment with `workitem_attachment list`, then run again without `--one` (minus the first file).
4. Remind the user to delete the token in Plane and the CSV afterwards.

Read each ticket back after writing and report: n moved to Done, n to Bug, n commented only, plus any failed write.

### Comment template

```
Retest <PASS|FAIL|PARTIAL|BLOCKED> — <DD Mon YYYY>
Environment: <url>, <tenant>, <browser>; account: <role>
Method: <Automation (NDC-xxxx tag, run id) | Manual browser | API>

Checked:
- <step / data value> → <what happened>
…
<FAIL/PARTIAL only>
Still failing:
- Step <n>: expected <…>, actual <…>
Evidence: <file names>
```

Keep it factual and short. Developers read it to find what is still broken.

## Cleanup (once, after the Plane updates)

Inventory first (read-only), then delete, then verify everything is at zero. Patterns that worked on
staging-crm (API `/api/v1`, Bearer from the session):
- Views: `DELETE /modules/{module}/views/{id}` → 204. Other users' private views are invisible to the owner:
  sign in as that user (`relogin.sh`) and delete them there.
- Records: `DELETE /modules/{module}/records/{id}` → 204.
- Approval process: `DELETE /workflow/approval-processes/{id}` → 204 (there is no /deactivate).
- Recycle Bin: list `GET /audit/recycle-bin/items?app_key=crm&app_key=iam&app_key=files&app_key=reporting&app_key=workflow&app_key=mail&limit=200`
  (follow `meta.next_cursor`), filter `record_label` starting `QA RT `, purge with
  `POST /audit/recycle-bin/delete {"ids": [...]}` in batches of 25.
- List preferences: back them up before testing; restore with `PUT /modules/{module}/list-preferences
  {prefs, version}`, dropping references to deleted views (`lastListViewId`, `openListViewIds`, `viewColumns`).
- Work Queue filters live in the Tasks module's prefs `workqueueFilters`; re-apply through the UI.
- Settings the user said to keep (e.g. company time zone Africa/Cairo) stay.
Finally close the browser sessions and delete saved sign-in state files (they hold session tokens).

## Edge cases

- **Zero tickets** → say so, and show the count in other open states for that user (`workitem count
  group_by=state_id`). The tickets may still be In Progress.
- **Tickets assigned to many people** (QA + devs): the assignee filter still matches. Retesting is the QA person's job.
- **Ticket moved out of Ready For Test during the round** (someone else retested or reopened it) — re-read the
  state before writing at Gate 2, skip it if it changed, and say so.
- **Session expired mid-round** (401) → log in once more and continue. Don't redo tickets already done.
  The shared owner account gets revoked when other people sign in — expect it.
- **Browser tab crashes** on heavy pages (Settings → Approval Processes, Work Queue) → finish by API with `apirun.js`.
- **The user asks "did you test X?"** — answer honestly (presence vs behaviour), then test it properly and add it
  to the evidence and the draft.
