# CRM Groups and Sharing Rules — feature requirements (based on Zoho CRM)

**Checked:** 29 Nov 2026 on staging-crm.taviportal.com (NDC-Staging), as the owner account. Read only: nothing was changed.

**PRD:** none in Plane. Related items:
- NDC-2417 items 16–17 (one line each) and item 5 (Share Data with Peers).
- NDC-2412.
- Desk-only sharing bugs NDC-2300 and NDC-2301.

**Reference:** `reference/zoho-docs-inventory.md` (Zoho's documentation; no live Zoho screens yet).

## Current state
CRM has **no Groups feature and no data sharing feature**. There is no page, no menu entry, no permission and no API for either:
- Setup › Security has only profiles, org units, permissions, policies, partner access, report access, audit log and login history.
- Every groups, data-sharing, sharing-rules and record-share route returns 404.

The only related controls today:
- **Record visibility per module** — Public or Hierarchy. Leads = Hierarchy; the other 17 modules = Public.
  - It is set with `PUT /modules/{id}/record-visibility`.
  - It can't be read back: GET returns 405.
- **Custom views** — share with Only me, Everyone or Selected.
- **Reports and dashboards** — share with users, roles or teams.
- **Approvals** — approvers can be users, roles, teams or a profile.

## Why NDC needs it
NDC's live Zoho sets Agencies and Tasks to Private, then opens them up with sharing rules:
- 15 owner-based Agency rules built on groups (for example group "Cairo" to group "Cairo");
- 6 Tasks rules.

TAVI production has Agencies Public, so area managers can't be limited to their own area's agencies.

## What to build

### Part 1 — Groups
1. A Groups page in Setup to list, create, edit and delete groups.
2. Group members of four kinds: users, roles (org units), roles and subordinates, other groups.
3. Name required and unique ("Group name already exists"), plus a description.
4. View Users on a group: every member, whether added directly or through a role or another group.
5. Membership follows the role: a user added to a role in the group becomes a member at once.
6. A Groups section on the user's details, to add or remove the user's groups there.
7. Before a group is deleted, show where it is used. After a delete, recalculate sharing.
8. Audit log entries for group create, edit and delete.

### Part 2 — Use groups across CRM
9. Group as a recipient of workflow email notifications (every member gets the email).
10. Group as an approver in approval processes (Anyone / Everyone).
11. Group in review processes and assignment rules.
12. Share custom views, reports and dashboards with a group.
13. Mention a group in notes, so every member is notified.

### Part 3 — Default access per module
14. A Data Sharing Settings page with two tabs: Default Organization Permissions and Sharing Rules.
15. Four levels per module:
    - Private: owner and the owner's superiors;
    - Public Read Only;
    - Public Read/Write (no delete);
    - Public Read/Write/Delete.
    This replaces today's Public / Hierarchy choice.
16. Child data follows the parent record: tasks, calls, meetings, notes and attachments.

### Part 4 — Sharing rules
17. A Sharing Rules list per module with Name, Shared From, Shared To, Permission, Last modified and Status, plus search by name and filters.
18. Owner-based rules: records owned by a role, a role and its subordinates, or a group are shared to a role, a role and its subordinates, a group, or All Users.
19. Criteria-based rules: field conditions with AND / OR and a pattern such as (1 and 2) or 3, shared to the same targets.
20. An access level on each rule: Read Only, Read/Write, or Read/Write/Delete.
21. A "Superiors Allowed" option, so the target's superiors also get access.
22. Rule name required and unique. Rules can be edited, cloned (within the same module), activated / deactivated, and deleted.
23. Rules only add access:
    - they never remove what the default level gives;
    - they do nothing when the module is Public Read/Write or Public Read/Write/Delete.
24. Calculation runs in the background:
    - a "calculation in progress" status;
    - the rule is locked while it runs;
    - a Rerun action.
25. A limit on rules per module (Zoho Enterprise: 25 rules, 10 of them criteria-based).
26. Audit log entries for changes to sharing rules and default access.

### Part 5 — Share one record
27. A Share button on the record:
    - Private: chosen users, roles and groups (Zoho allows up to 10 / 5 / 5);
    - Public: everyone;
    - each share gets Read Only, Read/Write or Full Access.
28. Related lists can be shared with the record, each with its own access level.
29. Manage Sharing on the record: change access, revoke one share, or revoke all.
30. "Shared to Me" and "Shared by Me" views in every module. Share events appear in the record timeline, and the people a record is shared with get a notification.
31. A "Share" permission on profiles.

### Part 6 — API
32. Groups API:
    - list, get, create, update members, delete;
    - members by type and member counts;
    - where a group is used;
    - a user's groups.
33. Default access API: read and set the level for every module.
34. Sharing rules API: list, get, create, update, delete, activate, deactivate, search, summary per module, rerun.
35. Record share API: share, list shares, change, revoke.

## Where the new access must be applied
Every place that shows records must respect the access, the same way on all channels:
- list views, custom views, Kanban
- global search, lookups, related lists
- reports, dashboards, export
- mass update / delete / transfer, merge, import update
- the records API
- notes and timeline, email from a record
- the Tia assistant
- the Recycle Bin
- the Android and iOS apps

## Questions for the devs
- Which TAVI object stands for a Zoho "Role" — org units, profiles, or both?
  - Org units look right: NDC prod org units copy the Zoho role tree.
  - But role-mode visibility today follows profile rank (NDC-2412).
- Is "Hierarchy" kept as the name for Private, or replaced?
  - Leads uses Hierarchy today and must keep the same visibility after the change.

## Out of scope
- Territories as group members (TAVI has no territories).
- Forecast privacy.
- Zoho's per-edition limits.
- Share Data with Peers (already NDC-2417 item 5).

## Notes
- Possible bug to check separately: `GET /modules/{id}/record-visibility` returns 405, so the mode can only be read from `GET /modules`.
- Acceptance tests: `docs/crm-groups-sharing-rules/spec-crm-groups-sharing-rules.md`.
