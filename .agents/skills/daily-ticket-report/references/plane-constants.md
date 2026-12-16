# Plane constants, queries, and report config schema

## Project / workspace
- Project (NDC) id: `efce4d84-5876-4015-b472-2efca7ad73f3`
- Workspace id: `059e204e-cbad-4be7-b1a0-9532c96af065`

## State ids (re-confirm each run with `list_states`)
| State | id | In report? |
|---|---|---|
| Bug | `34a7f4b6-7207-4955-b927-0d8d1dd3c666` | yes |
| In Progress | `7450a972-d24f-47ed-9017-3d9511d0132c` | yes |
| Ready for Deployment | `4b292ae2-44a9-477d-8e3f-72937412c0db` | yes |
| Ready For Test | `f5299bf6-0dfc-4d40-9223-da9c1fab09b1` | yes |
| Done | `11f2d31f-9d01-4463-a1de-ce99521b97aa` | yes |
| Backlog | `34d8facd-e0c8-42ee-b397-f3afdc6a5a6f` | ignore |
| Todo | `508a727a-4eb2-4e7c-870a-cd40dce75c2c` | ignore |
| Cancelled | `d3fb0fa5-27da-45f1-8697-19ad8ae390df` | ignore |

## The queries (Plane MCP)
Counts per state:
```
count_work_items(group_by="state_id",
  pql='project = "efce4d84-5876-4015-b472-2efca7ad73f3"')
```
Created today (total raised today):
```
count_work_items(group_by="state_id",
  pql='project = "efce4d84-5876-4015-b472-2efca7ad73f3" AND createdAt >= startOfDay()')
```
Touched today (movement):
```
count_work_items(group_by="state_id",
  pql='project = "efce4d84-5876-4015-b472-2efca7ad73f3" AND updatedAt >= startOfDay()')
```
Current sprint:
```
list_cycles(status="current")   # -> name, start_date, end_date
```
List today's items in one state (for source sampling):
```
list_work_items(fields="id,sequence_id,state,created_at,updated_at",
  order_by="-updated_at", per_page=5,
  pql='project="..." AND updatedAt >= startOfDay() AND state = "<state id>"')
```
Per-ticket state history (to confirm a transition happened today and its source):
```
list_work_item_activities(project_id="...", work_item_id="<id>")
# look for field == "state" entries with created_at on today's date;
# old_value -> new_value gives the transition. PQL cannot do this — must be per item.
```

## Report config JSON schema (input to scripts/generate_report.py)
State keys: `bug`, `prog`, `rfd`, `rft`, `done`.

```json
{
  "date": "Monday, 10 August 2026",
  "file_date": "10-08-2026",
  "sprint": {"name": "Sprint 10", "range": "9–13 Aug 2026"},
  "counts": {"done": 299, "bug": 95, "rft": 54, "prog": 40, "rfd": 39},
  "bugs_raised_today": 53,
  "raised_breakdown": "now 20 in Bug, 30 moved to in progress, 2 to test, 1 to done",
  "retested": {"passed": 39, "failed": 10},
  "flows": [
    {"label": "New Bugs raised", "count": 53, "state": "bug", "tag": "created today", "hl": true},
    {"label": "Bug → In Progress", "count": 30, "state": "prog"},
    {"label": "Bug → Ready for Deployment", "count": 27, "state": "rfd"},
    {"label": "Bug & Ready for Deployment → Ready For Test", "count": 53, "state": "rft"},
    {"label": "Ready For Test → Done", "count": 39, "state": "done", "tag": "passed"},
    {"label": "Ready For Test → Bug", "count": 10, "state": "bug", "tag": "failed"}
  ]
}
```

Field notes:
- `counts` — current totals per state (from the counts query). Their sum = report total.
- `into_today` — optional and no longer displayed (the per-state "+N today" bar
  badges were removed). Safe to omit.
- `bugs_raised_today` — from the created-today query (all raised as bugs). NOT current-state Bug.
- `retested` — `passed` = Ready For Test → Done today; `failed` = Ready For Test → Bug today.
- `flows` — the six movement rows; `state` sets the row colour and dot; `tag`/`sub`/`hl` optional.
- `file_date` — optional (dd-mm-yyyy). Sets the output filename
  `TAVI Portal Status <file_date>.html`; if omitted it's derived from `date`.
- Use en-dash/arrow characters directly; the script HTML-escapes safely.
