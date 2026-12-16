---
name: plane
description: Work with Plane project management directly — find, read, create, update, triage and organise work items, epics, cycles, modules, states, labels, comments and attachments. Use whenever the user mentions Plane, a work item / issue / ticket / epic, a Plane identifier like ENG-42, a sprint or cycle, a module, a backlog, or asks what is assigned to them, what is overdue, what is in the current cycle, or asks to create, update, assign, prioritise, label, comment on, link, move or close Plane items. Also use for bulk triage and for querying with PQL. For turning a Jam recording into a bug report, use report-bugs instead — this skill is the general-purpose Plane skill.
---

# Plane

Plane is reached through **deferred MCP tools** — they are not loaded until you search for them, and you cannot call a tool whose schema you have not loaded. Load them with `ToolSearch` before use:

```
ToolSearch("select:mcp__claude_ai_Plane__workitem,mcp__claude_ai_Plane__project")
```

Search again for each new resource. Loading reveals the exact parameter names — **never guess them**.

> **The tool names are resource-shaped, not verb-shaped.** There is no `list_projects`, `create_work_item`, `get_project_members` or `manage_cycle_work_items`. Each resource is one tool taking an `action`. If you have seen those verb-shaped names elsewhere, they are out of date.

## The resources

| Tool | `action` values you will actually use |
|---|---|
| `project` | `list`, `retrieve`, `create`, `update`, `get_features` |
| `workitem` | `list`, `retrieve`, `retrieve_by_identifier`, `search`, `count`, `create`, `update`, `delete`, `archive`, `manage_assignee`, `manage_label` |
| `workitem_type` | `resolve`, `list` |
| `workitem_comment` | `list`, `create`, `update`, `delete` |
| `workitem_link` | `list`, `create`, `update`, `delete` |
| `workitem_attachment` | `list`, `read`, `upload_from_url`, `download_url`, `delete` |
| `state` | `list`, `create`, `update` |
| `label` | `list`, `create` |
| `member` | `me`, `list_workspace`, `list_project` |
| `cycle` | `list`, `list_workitems`, `manage_workitems`, `create`, `complete`, `transfer_workitems` |
| `module` | `list`, `list_workitems`, `manage_workitems`, `create` |
| `get_pql_reference` | `read` |

## Always start by resolving ids

Nearly every call needs a project UUID, and UUID fields (`assignees`, `labels`, `state`, `parent`, `type_id`, `cycle_id`, `module_id`) reject names. So:

1. `project list` with `fields="id,name,identifier"` → match on `identifier` (the short prefix, e.g. `ENG`) or `name`, keep the `id`.
2. Resolve anything else you need — `state list`, `label list`, `member list_project` — before the write, not during it.

Two shortcuts worth knowing:

- `workitem retrieve_by_identifier(workitem_identifier="ENG-42")` goes straight from the human identifier to the item — no project lookup needed.
- `member me` gives the authenticated user, for "assigned to me" questions.

## Querying: prefer PQL over fetching and filtering

`workitem list`, `list_archived` and `count` take a `pql` filter, evaluated server-side. Omit `project_id` on `list` to search the **whole workspace**.

**Call `get_pql_reference(detail="full")` before composing anything non-trivial.** The syntax has real corners, and a wrong filter silently returns the wrong set rather than erroring.

```
workitem list  pql='assignee = currentUser() AND stateGroup IN openStates()'
workitem list  pql='priority = "urgent" AND isOverdue()'
workitem count pql='stateGroup IN openStates()'  group_by='assignee'
```

PQL's UUID fields need UUIDs, not names — resolve first (`LSS` → `project list`, match `identifier`, take `id`).

Use `count` rather than listing everything when the question is "how many". Use `fields` to trim the payload when you only need a few columns.

## Epics

There is no epic tool. **An epic is a work item whose type is named "Epic."**

1. `workitem_type resolve(project_id, name="Epic")` → `id` is your `type_id`. Prefer `resolve` over `create`: it finds or creates, matches exactly, and never duplicates.
2. `workitem create(project_id, name, type_id=<that id>)`.
3. Nest children by setting `parent=<epic work item id>` on them.
4. List an epic's children: `workitem list` with `pql='childOf("ENG-12")'`, using the epic's human identifier.

## Writing

### Descriptions and comments are HTML — emit them compactly

`description_html` (work items) and `comment_html` (comments) go through Plane's rich-text editor, and **whitespace between block tags becomes empty list items and stray blank lines.** A pretty-printed `<ol>` renders as `1.` (blank), `2.` (your first item), `3.` (blank)…

```
WRONG (blank rows)                RIGHT
<ol>                              <ol><li>First</li><li>Second</li></ol>
  <li>First</li>
  <li>Second</li>
</ol>
```

Emit one continuous string, no newlines between tags. Tags that render reliably: `h2`, `p`, `ul`/`ol`/`li`, `strong`, `em`, `a`.

### Array vs string parameters — the most common call error

- `workitem create/update`: `assignees` and `labels` are **arrays**.
- `cycle manage_workitems` and `module manage_workitems`: `add_ids` / `remove_ids` are **strings**.
- `workitem manage_assignee` / `manage_label`: `add_user_id` / `add_label_id` / `remove_*` are **strings**, and they **merge** rather than replace — removals apply first. Use these for incremental edits; use `workitem update` when you mean to set the whole list.

### Membership

`cycle manage_workitems` and `module manage_workitems` return **nothing**. Read back with `list_workitems` if you need to confirm.

## Gotchas

- **Writes may need approval.** A mutation can come back `No approval received`. That is not a failure — re-run the same call once the user approves. Don't spam it.
- **The default state is often wrong.** A newly created item lands in the project's *default* state, which can be a terminal one like "Cancelled." Always read the state back, surface it, and let the user choose from `state list`.
- **Completed cycles reject new items** — `HTTP 400: The Cycle has already been completed`. Offer the cycle whose date range covers today (`cycle list status="current"`).
- **`transfer_workitems` only moves unfinished items**, and the source cycle must have ended — `complete` it first or the call is rejected.
- **Only completed or cancelled items can be archived.**
- **`state` at workspace scope** (no `project_id`) requires `group`; `sequence` and `default` apply to a project's states only. Triage is reserved — Plane owns it, you cannot create or list it.
- **`workitem_attachment upload_from_url` fetches server-side**, so the URL must be publicly reachable and must not resolve to a private address. To attach a link rather than a file, use `workitem_link` — note it takes **only a URL, no display title**, so the panel shows the raw URL. Put a named `<a>` in the description if you want a label.
- **Confirm before destructive actions.** `delete` on a work item, project, state or label is not reversible from here. Say what will be deleted and get a yes.

## Working style

Resolve ids, then read, then write. When the user's request is ambiguous about *which* project, cycle or assignee, fetch the real options and present them with a recommendation rather than asking them to supply a UUID blind. After a write, read the item back and report what it actually looks like — Plane applies defaults you did not ask for.
