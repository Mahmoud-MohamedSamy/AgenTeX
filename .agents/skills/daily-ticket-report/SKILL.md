---
name: daily-ticket-report
description: >-
  Generate the NDC daily ticket-status report for stakeholders from live Plane
  data. Use this whenever the user asks for the daily report, ticket status,
  "the report", ticket movement, how many bugs were raised today, how many were
  retested, or a state-by-state breakdown for the NDC project — even if they
  don't name the skill. Pulls counts per state, tickets raised today, and
  movement between states via the Plane MCP tools, then builds a single
  self-contained interactive HTML report. Always use this for the recurring
  NDC/Plane status report so the numbers and format stay consistent day to day.
---

# NDC Daily Ticket-Status Report

Produce a stakeholder-facing, interactive HTML report of the NDC project's ticket
states for **today**, from live Plane data. Reports only these five states and
ignores Backlog, Todo, and Cancelled:

**Bug · In Progress · Ready for Deployment · Ready For Test · Done**

The report always contains: KPI cards (total tickets, bugs raised today, retested
today), an interactive bar chart by state, a distribution donut, and a
"Today's movement" flow section. Do **not** show ticket titles, and do **not**
add a methodology/notes footer to the HTML.

Constants (project id, workspace, state ids, exact PQL queries) live in
`references/plane-constants.md`. Read it at the start of every run — re-confirm the
state ids with `list_states` in case they changed.

## Workflow

Follow these steps in order. Steps 1–3 are exact counts; step 4 is the movement
logic (the part that's easy to get wrong — read `references/methodology.md`).

### 1. Confirm state ids and current sprint
- `list_states` for the project → confirm the five state ids and names.
- `list_cycles(status=current)` → the sprint name and start/end dates.
- Determine **today's date** from the data: the `created_at`/`updated_at` on
  today's items is the source of truth for what the server calls "today", not the
  wall clock. If nothing was created/updated today, say so — the board may be
  frozen or it may be a brand-new day.

### 2. Counts per state (exact)
`count_work_items(group_by=state_id, pql='project="<id>"')`. Keep the five states.
Their sum is the report total.

### 3. Bugs raised today (exact — count by CREATION, not current state)
This is the number most easily gotten wrong. A ticket raised as a bug this morning
and then moved to In Progress / Ready For Test / Done is **still a bug raised
today** — but it no longer shows as "Bug" by current state.

- Total raised today: `count_work_items(pql='project="<id>" AND createdAt >= startOfDay()')`.
- In this project effectively **all** tickets are raised as bugs, so
  `bugs_raised_today = total created today`. Verify by opening one or two of
  today's items whose current state is *not* Bug (e.g. an In Progress one) and
  confirming their first state was Bug (`list_work_item_activities`, field=state:
  the earliest state entry / the `old_value` on the first state change is "Bug").
- **Never** report bugs-raised as "created today AND currently Bug" — that
  undercounts every bug picked up the same day. (This mistake once turned 53 into 20.)

### 4. Movement today (filter by updated_at = today)
`count_work_items(group_by=state_id, pql='project="<id>" AND updatedAt >= startOfDay()')`
returns every ticket touched today, grouped by its **current** state.

Per state, `moved_in_today = touched_today − created_today_in_that_state`.
Confirm the **source** of each state's arrivals by sampling a few tickets'
`list_work_item_activities` (field=state) for a state change dated today — because
**the workflow is bug-centric, not a linear pipeline**: bugs jump straight from Bug
to In Progress, to Ready for Deployment, or to Ready For Test. Don't assume
Bug→In Progress→Ready for Deployment→Ready For Test in order.

Build the six flow rows (the numbers are each stage's net arrivals today, with the
source confirmed by sampling):
- **New Bugs raised** = bugs raised today (step 3)
- **Bug → In Progress** = In Progress arrivals today
- **Bug → Ready for Deployment** = Ready for Deployment arrivals today
- **Bug & Ready for Deployment → Ready For Test** = Ready For Test arrivals today
- **Ready For Test → Done** (passed) = Done arrivals today
- **Ready For Test → Bug** (failed) = Bug arrivals-from-Ready-For-Test today
  (= Bug touched today − bugs still-in-Bug that were created today)

**Retested today = Ready-For-Test outflow = (Ready For Test → Done) + (Ready For Test → Bug).**
Include same-day bugs that were raised, fixed, and passed to Done. If the user says
"no retests today", set retested to 0 without computing.

On a **high-volume day** (roughly >60 tickets touched), don't fetch every ticket's
history — sample one item per timestamp cluster to classify that batch, then apply
it. On a normal day (~30), you can verify each. Tell the user, in chat only, which
figures are exact vs. sampled.

### 5. Validate with conservation
The board is closed (total project count is constant day to day). Use it to sanity
check: touched-today = created-today + moved-in; inflows and outflows of the five
states must balance; a state with 0 touched-today has 0 movement. See
`references/methodology.md` for the full check.

### 6. Generate the report
Fill a config JSON (schema in `references/plane-constants.md`) and run:

```bash
python3 scripts/generate_report.py <config.json>
```

The report is saved automatically as
`/mnt/user-data/outputs/TAVI Portal Status DD-MM-YYYY.html` — the date is derived
from the config `date` field (or set `file_date` as `dd-mm-yyyy` to override).
The template is fixed inside the script so the report looks identical every day —
don't hand-edit the HTML. Then present the file with `present_files`.

### 7. Summarize in chat
Give a short plain-language summary: the per-state totals, bugs raised today,
retested today, and the movement. State which movement figures are exact vs.
sampled. Never put this methodology/caveat text inside the HTML report.

## Colours (Plane state colours — keep stable)
Bug `#eb144c` · In Progress `#f59e0b` · Ready for Deployment `#0693e3` ·
Ready For Test `#9900ef` · Done `#46a758`.

## Gotchas learned the hard way
- **Bugs raised today = by creation, not current state.** (Step 3.)
- **Flow is bug-centric.** Ready for Deployment and Ready For Test are fed
  directly from Bug, not only through the "previous" stage. Verify sources; don't
  force a strict linear pipeline.
- **"Today" comes from the data**, via `startOfDay()` / the items' timestamps —
  not the wall clock. The same wall-clock day can be pulled twice with different
  numbers as work continues; a frozen board means identical numbers.
- **PQL can't query state-change history** — there's no "changed to X". Movement
  direction always needs `list_work_item_activities` sampling.
- **No ticket titles, no notes footer** in the HTML.
