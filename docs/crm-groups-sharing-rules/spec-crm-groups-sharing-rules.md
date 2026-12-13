# Spec — CRM Groups and Sharing Rules

| | |
|---|---|
| App | TAVI CRM `https://staging-crm.taviportal.com`, tenant NDC-Staging (`a7a7a7a7-0000-0000-0000-000000000004`) |
| Feature | Setup › Users and Control › **Groups**, and Setup › Security › **Data Sharing Settings**: default access per module, sharing rules (owner-based and criteria-based), and sharing one record. Also everything these touch: list views, search, related lists, reports, export, mass actions, workflow, approvals, assignment, notes, audit log, mobile apps. |
| PRD | **None in Plane** (searched 29 Nov 2026). Related: NDC-2417 items 5, 16, 17; NDC-2412 (visibility follows profile rank); Desk NDC-2300 and NDC-2301. |
| Requirements | `crm-groups-sharing-rules-requirements.md` (R1–R35, six parts). Plane: **NDC-3382** "CRM Groups and Sharing Rules" (filed 29 Nov 2026; text in `plane-draft/description-final.html`). |
| Build state (29 Nov 2026) | **Not built — the whole feature is missing.** No page, permission or API exists; every route returns 404. Groups A–L and E2E are the **acceptance tests** for when the feature ships. Group Y can run today. |
| Build state (2 Dec 2026) | **Built** (build `2026.12.02-027bb5ff`). Groups, Data Sharing Settings (4 levels + sharing rules), record Share and Shared to/by Me views all exist. §2.5 is the real contract; it replaces §2.1–§2.4 where they differ. Group Y is retired (it checked the 404s). "Role" in Zoho = **org unit** in TAVI (`org_unit`, `org_unit_tree` = with sub-units). |
| Run accounts (2 Dec 2026) | Only two non-admin logins exist: **S** = Mahmoud Samy (User, org unit Sales) and **M** = mahmoud.mahamed1515 (Manager, org unit HR). **ADM** = ndc-staging-owner. Access rows use these three plus the QA module `qa_reg_custom`, so no real module changes level. Rows needing more users (peers, deactivated, read-only profile) are Blocked. |
| Build state (6 Dec 2026) | Front end unchanged since 2 Dec (`index-CukL_BZn.js`, byte-identical). NDC-3382 is Ready For Test; NDC-3486..3489, 3497, 3498 in Bug, NDC-3500 Backlog. Full rerun of A–L + E2E, plus the new **Group HR — hierarchy regression**. |
| Run accounts (6 Dec 2026) | ADM = ndc-staging-owner; **M** = mahmoud.mahamed1515 (Manager); **S** = Mahmoud Samy (User); plus three QA Desk logins given a CRM profile for this run only and removed after: **X1** = QA Team 1 (Supervisor), **X2** = Test User 1 (User), **X3** = Customer Experience Specialists 2 (User). Placement for Group HR in §HR.0. Baseline of every user's profile, org unit and reporting manager is in `executions/execu_2026-12-06_crm-sharing-rules/baseline/`. |
| Expected behaviour | (1) Zoho CRM docs (`reference/zoho-docs-inventory.md`; ids G-, D-, S-, T- below); (2) common sense for save, security and performance rows. Rows that rest on behaviour Zoho does not document are tagged `[undoc]`; they need a dev decision or a live Zoho check before they can Fail. |
| Written | 29 Nov 2026 from the bundle (456 chunks, `index-DouRcQd7.js`), the live API (GET only) and the Zoho docs. |

---

## 0 How to run
1. **Order.** §1 preconditions and baseline, then Y (today), then A → B → C → D → E → F → G → H → I → J → K → L → HR → E2E, then cleanup, then baseline diff. Run HR-01 first of all as the hierarchy reference, and again at the end.
2. **Serial.** Every row that writes a group, a default-access level or a sharing rule. These are tenant-wide, and the rule calculation is per module. Parallel writers change each other's results.
3. **Exclusive.** `[perf]` rows and every row that waits for a rule calculation run alone.
4. **Access checks.** Each access check signs in as the named user and checks three things:
   - (a) the list view count;
   - (b) opening the record by direct URL;
   - (c) `GET /modules/{id}/records/{rid}`.
   An access check passes only when all three agree.
5. **`[data]` rows** record:
   - the exact input;
   - what the screen showed;
   - the GET after the save.
6. **Accounts.**
   - Sign each account in once per run, and keep one browser context per sign-in.
   - On HTTP 429, **stop** and tell the user.
   - Report token lengths only.
7. **Verdicts.**
   - Pass · Fail · Blocked · Inconclusive. Until the feature ships, every row except Y is Blocked.
   - A row blocked by §1.4 is Inconclusive, not Fail.
   - A row tagged `[undoc]` can be Pass or Info only, until the expected result is agreed.
8. **Evidence.**
   - Screenshots only for **failed** rows.
   - Show each one side by side with live Zoho: TAVI on the left, Zoho on the right, numbered boxes, and a table Behaviour | Zoho | TAVI | Match.
9. **Every API call** sends `Authorization: Bearer …`, `x-tenant-id` and `x-app-key: crm`. Envelope: `{success, data, error:{code,message}, meta}`.
10. **Tags.**
    - `[ui]` `[api]` `[data]` `[neg]` `[sec]` 🔒 `[perf]` `[a11y]` `[i18n]` `[mobile]` `[conc]`
    - `[undoc]` — Zoho does not document the behaviour
    - `[today]` — can run on the current build

## 1 Preconditions
### 1.1 Accounts and org units
"Role" below means the object TAVI chooses for Zoho roles. The likely choice is **org unit**, because NDC prod org units copy the Zoho role tree. Confirm this with the devs before running (requirements, "Questions for the devs"). If profiles are chosen, read "org unit" as "profile" throughout.

| Label | Org unit | Profile | Use |
|---|---|---|---|
| ADM | top | CRM Admin (view_all) | configures everything |
| H | `QA SR Head` | Manager | superior of both areas |
| MA | `QA SR Area A` (child of Head) | Supervisor | area manager A |
| A1, A2 | `QA SR Area A Staff` (child of Area A) | User | staff A |
| MB | `QA SR Area B` (child of Head) | Supervisor | area manager B |
| B1 | `QA SR Area B Staff` (child of Area B) | User | staff B |
| O | `QA SR Outside` (not under Head) | User | outsider |
| V | `QA SR Area B Staff` | read-only CRM profile | profile cap check |
| N | any | user with no CRM access | no-access check |

None of these users may have `metadata.records.view_all`: it hides every visibility effect (trap seen 21 Oct 2026). **Blocker:** staging has only three known low-privilege CRM logins (valafo4080, nameb56175, Mahmoud Samy). The other users must be created, or invited, with the user's OK.

### 1.2 Test data (prefix `QA SR`)
- **Modules:** Leads (Hierarchy today), Accounts / Agencies, Contacts, Deals, Tasks. Also one custom module `QA SR Custom`.
- **Records:**
  - per owner (A1, A2, MA, B1, O): one lead, one account, one deal;
  - one task and one note under each account;
  - name pattern `QA SR <owner> <module>`, e.g. `QA SR A1 Lead`.
- **Criteria field:** Accounts `qa_sr_area` (pick list Cairo, Delta, Upper). A1's account = Cairo, B1's = Delta, O's = Cairo.
- **Groups:**
  - `QA SR Group A` = org unit Area A and subordinates;
  - `QA SR Group B` = org unit Area B and subordinates;
  - `QA SR Group Mixed` = user O + group A.
- **Ledger.** Every created id goes into `ledger.md`.

### 1.3 Baseline
- Before Y and A, save these to `baseline/`:
  - `GET /modules` (recordVisibility per module);
  - the groups list;
  - the sharing rules list per module;
  - the default-access list;
  - `GET /iam/org-units`;
  - `GET /iam/profiles`.
- Today's baseline is in `reference/tavi-modules-visibility-baseline-2026-11-29.json`: Leads = hierarchy, the other 17 = public.
- After cleanup, run the same GETs again. The diff must be empty, apart from audit entries.

### 1.4 Environment blockers
- **The feature is not built.** Every row except Y is Blocked until the pages and APIs exist.
- **Users and org units in §1.1** must exist. Without them, rows that check access are Blocked.
- **Mobile rows** need the Android or iOS app pointed at staging.
- **Rule calculation time** is unknown. If a calculation does not finish in 10 minutes for the QA records, mark the dependent rows Inconclusive and report the time.

### 1.5 Cannot be undone cleanly
- Audit log entries stay.
- Deleted records go to the Recycle Bin. Purge them, or note that they are left there.
- Notifications and emails sent to group members cannot be recalled. Use QA mailboxes only.
- Default-access changes affect real staging users. Set them back at once, and run these rows only when the user agrees on a time.

## 2 Surface and contract (expected — based on Zoho, adapt to TAVI routes once built)
### 2.1 Admin API (expected shape)
| Call | Zoho equivalent | Notes |
|---|---|---|
| `GET/POST /…/groups` | `/settings/user_groups` | name unique → DUPLICATE |
| `GET/PUT/DELETE /…/groups/{id}` | same | members `{type: user|org_unit|org_unit_and_children|group, id}` |
| `GET /…/groups/{id}/members?type=` | `/{id}/sources` | direct + resolved members |
| `GET /…/groups/{id}/usage` | `/{id}/actions/associations` | sharing, workflow, assignment, approval, review, notification |
| `GET /…/users/{id}/groups` | `/users/{id}/actions/associated_groups` | |
| `GET/PUT /…/data-sharing` | `/settings/data_sharing` | `private | public_read_only | public_read_write | public` + `calculation_running` |
| `GET/POST /…/sharing-rules?module=` | `/settings/data_sharing/rules` | one rule per call; status active on create |
| `GET/PUT/DELETE /…/sharing-rules/{id}` | same | locked while calculating → CANNOT_PROCESS |
| activate / deactivate | `PUT|DELETE …/{id}/actions/activate` | already active → ID_ALREADY_ACTIVE |
| `POST …/sharing-rules/search`, `GET …/summary`, `POST …/rerun?module=` | same | |
| `POST /modules/{m}/records/{id}/shares`, `GET`, `PUT`, `DELETE` | `/{module}/{id}/actions/share` | |

### 2.2 Today (`[today]`, seen 29 Nov 2026)
| Call | Result |
|---|---|
| `PUT /modules/{id}/record-visibility {mode}` | exists in the bundle (`public` / `hierarchy`; Desk also `public_read_only`) |
| `GET /modules/{id}/record-visibility` | 405 METHOD_NOT_ALLOWED |
| `GET /reporting/share-principals?kind=group` | 400 "kind must be one of: user, role, team." |
| all groups / sharing / record-share routes | 404 NOT_FOUND |

### 2.3 Field register (expected)
| Field | Kind | Limits (Zoho; TAVI to confirm) |
|---|---|---|
| Group name | text, required, unique | no limit documented [undoc]; test 1, 50, 100, 255, 256 |
| Group description | text | required in Zoho UI, optional in API (X-1) |
| Members | list of typed refs | at least 1; no limit documented [undoc] |
| Rule name | text, required, unique | [undoc] limit |
| Rule type | enum | owner-based, criteria-based |
| Shared from | role, role + subordinates, group | owner-based only |
| Shared to | role, role + subordinates, group, all users | |
| Permission | enum | read, read_write, read_write_delete |
| Superiors allowed | bool | required |
| Criteria | rows + pattern | operators per field type [undoc] |
| Default access | enum per module | 4 levels |
| Record share | users / roles / groups + level | Zoho 10 / 5 / 5; levels read_only, read_write, full_access |

### 2.4 Screens (expected)
- Groups list:
  - Name, Description, Members count, Modified by / at;
  - search;
  - More menu: Edit / View Users / Delete.
- Group editor:
  - Group Details;
  - Group Source, with a type dropdown, a picker and live counts per type.
- Data Sharing Settings, tab 1 "Default Organization Permissions": module | level dropdown | Save.
- Data Sharing Settings, tab 2 "Sharing Rules":
  - module picker;
  - list with Name, Shared From, Shared To, Permission, Superiors, Last Modified, Status toggle, More (Edit / Clone / Delete);
  - search and filters.
- Record › … › Share:
  - Private / Public;
  - member picker with a level per member;
  - With related lists;
  - Notify;
  - Manage Sharing.

### 2.5 Real contract (build 2 Dec 2026, from the bundle and the live API)
**Groups** (`/settings/security/groups`, `/groups/new`, `/groups/:id`, `/groups/:id/edit`)
- `GET /iam/groups?search&page&per_page`, `GET /iam/groups/directory`, `GET|PUT|DELETE /iam/groups/{id}` (PUT sends `version`), `POST /iam/groups {name, description, members}`.
- `GET /iam/groups/{id}/users` (with "how they are in"), `GET /iam/groups/{id}/usages`, `GET /iam/users/{id}/groups`, `POST|DELETE /iam/users/{id}/groups/{gid}`, `GET /iam/me/groups` (`direct`, `inherited`).
- Member kinds: users, org units, org units and sub-units, groups. Name ≤ 200, not allowed `^ ~ # % & * ( ) + = { } [ ] | ; , < >`; "Group name already exists"; at least one member; a max member count; cycles refused ("A group cannot contain itself…").
- Delete is **blocked** while used ("This group is still used in the places below…"). Usage types: member of another group, sharing rule, workflow rule, approval process, review process, assignment rule. Record / report / dashboard / folder / view shares and app placement **do not block** ("These shares stop giving access when the group is deleted").
- Detail tabs: Users, Members, Used in. User details have a Groups section; the last member cannot be removed there.

**Data Sharing Settings** (`/settings/security/data-sharing`, tabs Default access, Sharing Rules)
- `GET /data-sharing` → per module `record_visibility`, `rules_apply`, `rules {total, active, active_criteria}`, `limits {max_active 25, max_active_criteria 10}`, `recalculation {status, processed, total, …}`.
- Level set with `PUT /modules/{id}/record-visibility {mode}`; CRM modes `hierarchy` (Private), `public_read_only`, `public_read_write`, `public_read_write_delete`, plus legacy `public` ("older setting").
- Rules: `GET|POST /modules/{m}/sharing-rules`, `GET|PUT|DELETE …/{rid}`, `PATCH …/{rid}/active {is_active, row_version}`, `GET …/criteria-fields`, `GET|POST …/recalculation`.
- Rule body: `{name, description, rule_type: owner|criteria, source {kind, id} (owner only), target {kind: org_unit|org_unit_tree|user_group|all_users, id}, access_level: read|read_write|read_write_delete, superiors_allowed, is_active, criteria[], criteria_pattern}`; PUT sends `row_version`.
- Criteria: up to 25 conditions, own fields only, fixed values only (no relative dates, no current user, no related / formula fields). Type cannot change after create.
- Error codes: `SHARING_RULE_NAME_REQUIRED|NAME_TOO_LONG|DESCRIPTION_TOO_LONG|TYPE_NOT_SUPPORTED|SOURCE_INVALID|TARGET_INVALID|ACCESS_INVALID|CRITERIA_REQUIRED|CRITERIA_INVALID|NOT_FOUND|NAME_EXISTS|MODIFIED|LIMIT`, `SHARING_RULES_NOT_SUPPORTED`, `SHARING_RECALCULATION_IN_PROGRESS`, `SHARING_PRINCIPALS_UNAVAILABLE`.

**Record share** (record › Share / Manage Sharing)
- `GET /modules/{m}/records/{r}/access` (`can_share`, `shared_access`), `GET|PUT|DELETE …/shares`, `DELETE …/shares/{sid}`. PUT body `{shares: [{principal {kind, id}, access: read|read_write|full_access}], notify}`; max 50 per record.
- Kinds: user, org unit, org unit and sub-units, group, all users. Only while the module is Private or Public Read Only. Full access can delete and change owner but cannot re-share.
- Codes: `RECORD_SHARE_NOT_SUPPORTED|FORBIDDEN|PRINCIPAL_INVALID|ACCESS_INVALID|LIMIT|CONFLICT|NOT_FOUND|PRINCIPALS_UNAVAILABLE`. Notification type `crm.record.shared`.
- System views "{Module} Shared to Me" / "Shared by Me"; API `?view=shared_with_me|shared_by_me`.

**Elsewhere:** groups in workflow email recipients (`usergroup`), approval approvers, review processes, assignment rules, view sharing ("Selected users and groups"), report / dashboard sharing (`user_group`), note @mentions; audit log entity `user_group`.

**Not found in the build:** sharing a record's related lists with it (NDC-3382 item 28).

---

## Group Y — Current build checks `[today]` (retired 2 Dec 2026: the feature is built)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| Y1 | [api][today] | GET every groups route in the missing list | 404 (R1, R32) |
| Y2 | [api][today] | GET every sharing-rule and data-sharing route | 404 (R17, R33, R34) |
| Y3 | [api][today] | GET `/modules/{leads}/records/{rid}/shares` | 404 (R35) |
| Y4 | [api][today] | GET `/modules` | Leads hierarchy, the other 17 public; matches baseline |
| Y5 | [api][today] | GET `/modules/{id}/record-visibility` | today 405. Record it; expected 200 with the mode (R16) |
| Y6 | [api][today] | GET `/reporting/share-principals?kind=group` | today 400 (R12) |
| Y7 | [api][today] | GET `/modules/{leads}/records?view=shared_with_me` | today returns every record (`total_count` same as without). Expected: only records shared with me (R30) |
| Y8 | [ui][today] | Setup › Security menu | profiles, org units, permissions, policies, partner access, report access, audit log, login history. No Groups, no Data Sharing |
| Y9 | [ui][today] | Leads list as a User-profile login under Hierarchy (if a login is approved) | sees own leads + subordinates' leads only (NDC-2412 rule) |

## Group A — Access and permissions
| ID | Tags | Steps | Expected |
|---|---|---|---|
| A1 | [ui] | ADM opens Groups and Data Sharing Settings | both pages load, with no console errors |
| A2 | [ui][neg] | A1 (User profile) looks at the Setup menu | no Groups / Data Sharing entries |
| A3 | [ui][neg][sec] | A1 opens the Groups URL and the Data Sharing URL directly | a "no access" screen; no data flashes; no raw permission key text (compare NDC-2657) |
| A4 | [api][neg][sec] | A1 sends GET / POST / PUT / DELETE on every groups and sharing route | 403; no state change (GET by ADM after) |
| A5 | [api] | Grant A1 only the "manage groups" permission | groups work; data sharing stays 403 (separate keys, G-34 / D-01) |
| A6 | [api] | Grant A1 only "manage data sharing" | rules and defaults work; groups are read-only or 403 (decide with devs) |
| A7 | [api][sec] 🔒 | Using an NDC-Staging token, call with another tenant's group / rule id, or with `x-tenant-id` changed | 404 / 403; nothing leaks |
| A8 | [api][sec] | No token or an expired token | 401 |
| A9 | [ui] | N (no CRM access) | cannot reach CRM Setup at all |
| A10 | [api] | Every write by ADM | appears in the audit log with who, when, before and after (R8, R26) |

## Group B — Groups list and create (G-03..G-07)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| B1 | [ui] | Open Groups with no QA groups | empty state with a Create Group button; correct columns |
| B2 | [ui] | Create `QA SR Group A`: description, member = org unit Area A + subordinates | saved; it appears in the list with members count; a GET returns the same members |
| B3 | [ui][neg] | Save with an empty name | blocked inline; nothing is saved (G-04) |
| B4 | [ui][neg] | Save with no member | blocked: "add at least one member" |
| B5 | [ui][api][neg] | A duplicate name (exact, different case, trailing space) | refused: "Group name already exists" (G-05). Case and space handling [undoc]: record what happens |
| B6 | [data] | Name lengths 1, 50, 100, 255, 256; description 0 / 2,000 / 2,001 | the limit is enforced in UI and API with the same message; no 500 |
| B7 | [data][sec] | Name `<img src=x onerror=alert(1)>`, Arabic, emoji, RTL mark | stored as text; rendered escaped in the list, pickers, rules and the audit log |
| B8 | [ui] | Member type dropdown | Users, Roles, Roles and Subordinates, Groups (no Territories in TAVI) |
| B9 | [ui] | Pick 3 users, 1 role, 1 group | live counts per type update; the "Selected" popup lists them (G-07) |
| B10 | [ui] | Search in the member picker by name / email | finds active users only; deactivated users are not offered |
| B11 | [api][neg] | POST with an unknown member id, the wrong type, or a Desk-only agent | 400 INVALID_DATA naming the member |
| B12 | [conc] | Double-click Save | one group is created |
| B13 | [ui] | List search by name, sort, paging past 25 groups | correct; search works as you type |

## Group C — Membership (G-14..G-22, T-5, T-7)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| C1 | [ui] | View Users on Group A | MA, A1, A2 (Area A + subordinates); each marked direct or through a role |
| C2 | [ui] | Group with org unit Area A **without** subordinates | MA only |
| C3 | [api] | Add a new user to org unit Area A Staff | appears in Group A members at once, or within the stated delay (G-19) |
| C4 | [api] | Move A2 from Area A Staff to Area B Staff | leaves Group A, joins Group B; access follows (after recalculation) |
| C5 | [ui] | Nested: Group Mixed contains Group A + user O | View Users = MA, A1, A2, O |
| C6 | [neg][undoc] | Add Group Mixed into Group A (a loop) | blocked with a clear message, or accepted without an endless loop; members list resolves (T-5) |
| C7 | [neg][undoc] | Add a group to itself | blocked |
| C8 | [data] | Nesting depth 1 → 5 | resolves correctly; record any depth limit |
| C9 | [api] | Deactivate A1 | stays in the list marked inactive (G-20); gets no access and no notifications |
| C10 | [api] | Delete a user who is a direct member | removed from the members list, or marked deleted; no broken row |
| C11 | [ui] | User details of A1 › Groups section | lists Group A (through the role) and any direct groups; add / remove works there (R6) |
| C12 | [api] | `GET users/{A1}/groups` | the same list as C11 |
| C13 | [ui] | User in several groups | shown in each; no duplicates in View Users when added both directly and through a role |

## Group D — Edit and delete a group, and where it is used (G-09..G-12, G-23)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| D1 | [ui] | Rename Group A; change its description | saved; the new name shows in rules, workflow, approvals and pickers |
| D2 | [ui] | Remove a member, add a member, in one save | both applied; access recalculated |
| D3 | [conc] | Two tabs edit the same group; save both | the second save gets "changed elsewhere" (version check), or the last write wins and is shown in the audit log. Never a silent loss of members |
| D4 | [ui] | "Where used" on a group used by a sharing rule, workflow notification, approval, assignment and review | each place is listed with a link (R7) |
| D5 | [neg][undoc] | Delete a group used by a sharing rule | Zoho: deletes and recalculates (G-11). TAVI must either block with a usage list, or delete and drop the reference visibly. Record which; no orphan rule pointing at a missing group (compare NDC-3182) |
| D6 | [neg] | Delete a group used as a workflow recipient / approver | the rule shows the problem (or delete is blocked); the rule never fails silently at run time |
| D7 | [ui] | Delete an unused group | confirmation dialog; gone from the list; GET → 404 |
| D8 | [api] | Members with 1,000 users through a role | members API pages correctly (Zoho 200 per page) |
| D9 | [ui] | Audit log after B2, D1, D2, D7 | entries for create, edit, delete with old and new values (G-46) |

## Group E — Default access per module (D-01..D-13)
Effect matrix (records owned by A1, owner = A1):

| Level | A1 | A2 (peer) | MA (superior) | H (top) | B1 / O | V (read-only profile) |
|---|---|---|---|---|---|---|
| Private | full | none | per profile | per profile | none | none |
| Public Read Only | full | view | view+ | view+ | view | view |
| Public Read/Write | full | view, edit, no delete | … | … | view, edit | view (profile caps) |
| Public R/W/Delete | full | view, edit, delete | … | … | full | view |

| ID | Tags | Steps | Expected |
|---|---|---|---|
| E1 | [ui] | Open Default Organization Permissions | every CRM module, including custom modules and Agencies, with its level; the default for a new module is stated |
| E2 | [ui][api] | Set Accounts = Private | saved; a GET returns `private` |
| E3 | [data] | Private: run the access check for every user in the matrix | matches the Private row; superiors see through the hierarchy (D-12) |
| E4 | [data] | Public Read Only | matches; Edit / Delete are hidden in the UI **and** refused by the API |
| E5 | [data] | Public Read/Write | edit allowed, delete refused (UI and API) |
| E6 | [data] | Public R/W/Delete | full for everyone with profile rights |
| E7 | [data] | V (read-only profile) under R/W/Delete | still read-only — the profile caps access (G-22, S-48) |
| E8 | [data] | Child data under Private: A2 tries A1's account tasks, notes, attachments, calls | hidden with the parent (D-09, D-11). Visible to the parent's viewers |
| E9 | [data] | Contacts / Deals under an account: a different level from the parent | each module follows its own level (or "controlled by parent", if TAVI adds that — record it) |
| E10 | [ui] | Change a level while a rule calculation runs | blocked or queued with a message (S-19) |
| E11 | [conc] | Two admins change the same module at once | version check, or last write wins with an audit entry |
| E12 | [api][neg] | PUT an unknown level, an unknown module, a Desk module, or an empty body | 400 naming the key; nothing changed |
| E13 | [data] | Switch Leads from Hierarchy (today) to Private | same visibility as today: no records lost or exposed (migration check) |
| E14 | [data] | Share Data with Peers on Area A Staff (if built under NDC-2417 item 5) with Accounts Private | A2 sees A1's accounts (peers take precedence, D-20) |
| E15 | [ui] | Hierarchy preference = Reporting | peer option hidden (D-21); superiors follow the reporting manager |

## Group F — Owner-based sharing rules (S-01..S-09)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| F1 | [ui] | Accounts Private. New rule: from role Area A + subordinates → to role Area B, Read Only, superiors off | saved, Active; it appears in the list |
| F2 | [data] | After calculation | B1 and MB see A1, A2 and MA's accounts read-only; O does not; H sees them only if the hierarchy already grants it |
| F3 | [data] | Same rule with Superiors Allowed **on** | MB's superiors (H) also get access, through the rule (S-06) |
| F4 | [data] | Permission Read/Write | B1 can edit, cannot delete (UI + API) |
| F5 | [data] | Permission Read/Write/Delete | B1 can delete; the record goes to the Recycle Bin with B1 as the deleter |
| F6 | [ui] | Source = Group A, target = Group B | the same effect as F2 through groups |
| F7 | [ui] | Target = All Users | everyone with module access gets the level |
| F8 | [data] | Source = role Area A **without** subordinates | only MA's records are shared; A1's are not |
| F9 | [neg][undoc] | Source = target (Area A → Area A) | blocked, or works like "share with peers"; record which (T-4, T-6) |
| F10 | [neg] | Empty name, duplicate name, no source, no target, no permission | each blocked with its own message (S-07) |
| F11 | [data] | Two rules give B1 Read Only and Read/Write to the same records | the highest wins: Read/Write (S-48) |
| F12 | [data] | Module = Public Read/Write, add a Read Only rule | the rule changes nothing; the UI says rules have no effect at this level (D-05, D-06) |
| F13 | [data] | Module = Public Read Only + R/W rule to Area B | B1 can edit A-owned records; others read-only |
| F14 | [data] | A1 changes the owner of an account to O | B1 loses access after recalculation; O's role decides |
| F15 | [data] | A new account created by A1 after the rule | B1 sees it without a rerun (the rule applies to new records) |
| F16 | [data] | Rule on the custom module `QA SR Custom` | works the same way |
| F17 | [data] | The NDC case: Agencies Private, group "QA SR Cairo" ⇄ group "QA SR Cairo", R/W, superiors on | E2E-1 |

## Group G — Criteria-based sharing rules (S-10..S-15)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| G1 | [ui] | New rule, type Criteria: `qa_sr_area` = Cairo → Group B, Read Only | saved; no "Shared From" field shown (S-11) |
| G2 | [data] | After calculation | B1 sees A1's and O's Cairo accounts; not the Delta one |
| G3 | [data] | Change A1's account to Delta | B1 loses access after recalculation; change back → access returns |
| G4 | [data] | Create a new Cairo account | shared at once, or within the stated delay |
| G5 | [ui] | Two conditions AND, then switch to OR | results follow the operator |
| G6 | [ui] | Pattern `(1 and 2) or 3` | the stored pattern equals what was typed; results match |
| G7 | [neg] | Invalid patterns `(1 and`, `1 and 4` (no row 4), empty | blocked with a message |
| G8 | [data] | Each field type: text, pick list, multi-select, number, currency, date, date-time, boolean, lookup, owner, email | the list of supported types and operators is recorded; unsupported ones are not offered [undoc] (S-12) |
| G9 | [data] | Condition on a field the target cannot see (field permission) | the rule still works; the hidden field value does not leak |
| G10 | [neg] | Delete the field a rule uses | blocked with a usage message, or the rule shows "invalid" — never silently shares everything |
| G11 | [neg] | A criteria rule beyond the per-module limit (Zoho Enterprise: 10) | the limit message names the number |
| G12 | [perf] | Criteria matching 10,000+ accounts | calculation finishes; the time is recorded; no time-out on save (S-15) |

## Group H — Rule list and life cycle (S-16..S-30)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| H1 | [ui] | Sharing Rules tab, module picker | rules per module with the columns in §2.4 |
| H2 | [ui] | Search by name as you type; filters Shared From, Shared To, Superiors, Status | the correct subset; clearing the filters restores the list |
| H3 | [ui] | Edit F1: change the target and the permission | saved; access recalculated; created and modified info shown (S-20) |
| H4 | [ui] | Deactivate F1 | Inactive; B1 loses access after recalculation (Zoho says only new records stop — record what TAVI does, S-21) |
| H5 | [ui] | Activate again | access returns |
| H6 | [api][neg] | Activate an active rule; deactivate an inactive one | 400 "already active" / "already deactivated" |
| H7 | [ui] | Clone F1 | a copy within the same module named "… (copy)" or similar; editable; inactive or active as stated |
| H8 | [ui] | Delete F1 | confirmation; access removed after recalculation; GET → 404 |
| H9 | [ui] | Calculation status | "calculation in progress" is shown while it runs; edit / delete / toggle are blocked with "try again after" (S-19, S-27) |
| H10 | [api] | Rerun for a module | scheduled; the status shows running, then done |
| H11 | [neg] | The 26th owner-based rule on one module (Zoho Enterprise: 25) | the limit message |
| H12 | [conc] | Two admins edit the same rule | version check or audited last write |
| H13 | [ui] | Audit log | create, edit, activate, deactivate, clone, delete, and default-access changes, each with who, when and before/after (R26) |
| H14 | [api] | Search and summary APIs | the summary returns the rule count + calculation status per module |

## Group I — Share one record (S-40..S-53)
| ID | Tags | Steps | Expected |
|---|---|---|---|
| I1 | [ui] | Accounts Private. A1 opens own account › Share › Private: B1 Read Only, Group B Read/Write | saved; B1 sees it read-only, MB edits (highest wins) |
| I2 | [ui] | Public share, Read Only | everyone with module access can view |
| I3 | [ui] | Full Access to O | O can edit, delete and change the owner |
| I4 | [ui] | With related lists: contacts R/W, tasks Read Only | each related list follows its own level |
| I5 | [ui] | Manage Sharing: change B1 to R/W; revoke Group B; Revoke Sharing all | each applies; indirect access (rule or hierarchy) stays (S-49) |
| I6 | [neg] | B1 tries to re-share a record shared with them | no Share button; API refused (S-41) |
| I7 | [neg] | User without the Share profile permission | no Share button; API 403 (R31) |
| I8 | [neg] | Share with someone who already has access, with a deactivated user, or with a user without module access | refused with a reason (S-53, T-9) |
| I9 | [data] | Limits: 11th user, 6th role, 6th group (Zoho 10 / 5 / 5) | the limit message |
| I10 | [ui] | "Shared to Me" in B1's account list; "Shared by Me" in A1's | the correct records only (R30) |
| I11 | [ui] | Record timeline | share and unshare events, with who, whom and level |
| I12 | [ui] | Notification to the people shared with | sent for new private shares only (S-50) |
| I13 | [neg] | Share a task directly | not offered; tasks follow the parent (S-47) |
| I14 | [data] | Share under module = Public R/W | Share is hidden or disabled (S-41) |
| I15 | [ui][mobile] | Share on the Android and iOS apps (if offered); the shared record shows on mobile | the same access as on web |

## Group J — Where access applies (every channel must agree)
Run each row as B1 with only rule access, and as O with no access, after F1.

| ID | Tags | Steps | Expected |
|---|---|---|---|
| J1 | [data] | List view count and records | rule-shared records included for B1; none for O |
| J2 | [data] | Custom view with criteria; "All" view; Kanban | the same set |
| J3 | [data] | Global search and `#name` search | O finds nothing of A's; B1 finds them |
| J4 | [data] | Related lists (contact under a shared account) | per D-09 / I4 |
| J5 | [data] | Lookup pickers (choose an account on a deal) | O cannot pick A's account; B1 can |
| J6 | [data] | Reports and dashboards | totals include only accessible records (unless the report grants "view all rows") |
| J7 | [data] | Export, and the export request API | only accessible records (compare NDC-2306) |
| J8 | [data] | Mass update, mass delete, mass transfer, merge | refused or skipped for read-only records, with a count |
| J9 | [data] | Import update with ids of inaccessible records | refused per row |
| J10 | [data] | Records API by id, list API, `/search` API | the same answers as the UI |
| J11 | [data] | Notes, attachments and the timeline of a shared record | follow the record level (add a note needs R/W, S-56) |
| J12 | [data] | Email from a record; templates with merge fields | only for R/W |
| J13 | [data] | Tia assistant: ask it for A's accounts as O | Tia does not reveal records O cannot see |
| J14 | [mobile] | Android and iOS lists, search and detail | the same as web |
| J15 | [data] | Recycle Bin: B1 deletes a shared record (R/W/D) | B1 can restore it; O cannot see it |
| J16 | [data] | Desk app | no change in Desk visibility (CRM rules only) |

## Group K — Cross-module behaviour
| ID | Tags | Steps | Expected |
|---|---|---|---|
| K1 | [data] | Workflow rule: notify Group A on account create | every active member gets one email; inactive members none (R9, G-26) |
| K2 | [data] | Approval process with approver Group B, Anyone / Everyone | Anyone: one approval closes it; Everyone: all must approve (R10) |
| K3 | [data] | Assignment rule and review process using a group | runs to members as configured (R11) |
| K4 | [data] | Share a custom view, report, dashboard with Group A | members see it; others don't (R12) |
| K5 | [data] | @mention Group A in a note | each member is notified once (R13) |
| K6 | [data] | Delete org unit Area B (after moving its users) while rules use it | the rule is updated or flagged; no orphan (T-2) |
| K7 | [data] | Change Hierarchy preference Role → Reporting with rules active | rules keep working; superiors follow the new mode |
| K8 | [data] | Blueprint transition owner / layout rules on a shared record | B1 can act only with R/W |
| K9 | [data] | Profile without module access, but in the target group | no access (G-22) |

## Group L — Security, performance, i18n, accessibility
| ID | Tags | Steps | Expected |
|---|---|---|---|
| L1 | [sec] 🔒 | IDOR: O calls GET / PUT / DELETE on A1's record id after the rule is removed | 403 / 404, not 200 |
| L2 | [sec] 🔒 | Enumeration: compare O's answers for an existing inaccessible id and a random id | the same status and message |
| L3 | [sec] | Type confusion in the APIs: permission `"admin"`, superiors `"yes"`, members as a string | 400 |
| L4 | [sec] | Mass-assignment: POST a rule with `status`, `created_by`, `tenant_id` | ignored or refused (Zoho: NOT_ALLOWED for status) |
| L5 | [sec] | XSS in group / rule names across list, picker, audit and email | escaped |
| L6 | [sec] | Cached list or detail after access is revoked (browser back, service worker, mobile offline) | no stale data after a refresh |
| L7 | [perf] | Groups list with 250 groups; a group with 1,000 members | page < 2 s; members paged |
| L8 | [perf] | List view of 20,000 Agencies under Private + 15 rules (NDC size) | load time vs Public recorded; no time-outs |
| L9 | [perf] | Calculation time for 20,000 records | recorded; status shown |
| L10 | [i18n] | Arabic UI: every label, message, level name, empty state | translated; RTL layout correct; no English left over (compare NDC-3239) |
| L11 | [a11y] | Keyboard-only create group / rule / share; screen-reader labels; focus after a dialog | operable; labels read correctly |
| L12 | [ui] | Mobile width 375 px for the Setup pages | no horizontal scroll; the dialogs fit |

## Group HR — Hierarchy regression (sharing must not break the hierarchy)
Goal: the hierarchy (Private = owner + the owner's superiors) gives the same access before, during and after every sharing action. Sharing only **adds** access; nothing in Groups, Default access, Sharing Rules or Record Share may take hierarchy access away, widen it, or change the hierarchy setting.

**HR.0 Setup** (Leads, Private; Role mode; restore after):

| User | Profile (rank) | Org unit |
|---|---|---|
| M | Manager (500) | HR |
| X1 | Supervisor (300) | HR |
| S | User (100) | HR |
| X2 | User (100) | HR (peer of S) |
| X3 | User (100) | Team 1 (child of HR) |

One lead per user, named `QA SR HR <user>`. **Expected hierarchy** (as built, seen 6 Dec 2026): a higher profile sees lower profiles' records in the same org unit **and in every org unit below it**; sibling units never; the same profile does not see peers; ADM sees everything. So M sees M, X1, S, X2, X3; X1 sees X1, S, X2, X3; S, X2, X3 see only their own. The 27 Oct note (NDC-2412) said "never across org units"; Zoho uses the role tree without a profile-rank condition. Which one is right is an open decision — until then the built behaviour is the reference for regression.

| ID | Tags | Steps | Expected |
|---|---|---|---|
| HR-01 | [data] | No rules, no shares. Each user: list, GET by id, edit (PATCH a field) of every QA SR HR lead | matches the expected hierarchy; record whether a superior can edit and delete a subordinate's lead `[undoc]` |
| HR-02 | [api] | `GET /iam/me/subordinates` for each user | record it: on 6 Dec it lists reporting-line reportees only, even in Role mode (not the role-hierarchy subordinates) |
| HR-03 | [data] | Owner rule Sales → HR, Read | HR-01 matrix unchanged for every HR lead; rule access added only for Sales-owned leads |
| HR-04 | [data] | Owner rule HR → Team 1 (org unit), Read, Superiors off | X3 reads HR leads, cannot edit; M / X1 / S / X2 unchanged |
| HR-05 | [data] | Same rule with Superiors Allowed on | who counts as a superior of Team 1 is recorded; HR-01 results unchanged |
| HR-06 | [data] | Owner rule HR → HR (same unit), Read | S reads X2's lead and the reverse (works like share with peers), no edit; M / X1 keep their edit rights. Delete the rule → S and X2 lose each other; M / X1 keep access |
| HR-07 | [data] | Criteria rule on a field of M's lead → org unit HR, Read/Write. Then switch it off | while on: S, X2 edit M's lead; off: they lose it; M and X1 unchanged throughout |
| HR-08 | [data] | Share X2's lead with S (Full access), then Revoke all | S gains then loses; M and X1 still see and edit X2's lead after the revoke (indirect access stays, S-49) |
| HR-09 | [data][undoc] | ADM shares an ADM lead with X3 only | record whether X3's superiors (M, X1 in parent HR) gain access too; Zoho: record share goes to the named user only |
| HR-10 | [data] | Recalculate Leads; then run HR-01 again | identical to HR-01 |
| HR-11 | [data] | Leads Private → Public Read Only → back to Private | Public RO: everyone reads; only owner + hierarchy edit. Back on Private: HR-01 matrix exactly |
| HR-12 | [data] | Change owner of S's lead to X3, then back | M / X1 lose it while X3 owns it (other unit); access returns after the change back |
| HR-13 | [data] | Promote X2 from User to Supervisor, then back | while Supervisor: X2 sees S's lead, X1 no longer sees X2's lead (same rank); back: HR-01 |
| HR-14 | [data] | Move S from HR to Team 1, then back | while in Team 1: M / X1 lose S's lead; X3 does not gain it (peer); back: HR-01 |
| HR-15 | [data] | Hierarchy preference Role → Reporting; set X3's reporting manager = M; then back to Role and clear | Reporting: M sees X3's lead (reportee) and HR-01 records follow the reporting lines; sharing rules still add. Back on Role: HR-01 and the setting version only moved by our two writes |
| HR-16 | [data] | Group with member HR + sub-units used as a rule target; delete the rule and the group | hierarchy results unchanged at every step |
| HR-17 | [data] | M runs a Leads report and the Leads export | include S's, X1's and X2's leads (hierarchy), exclude X3's |
| HR-18 | [data] | M opens "Leads Shared to Me" | lists only leads shared with M, not hierarchy leads |
| HR-19 | [api] | Hierarchy preference value and version, user profiles, org units, reporting managers after the whole run | equal to the baseline (plus our own writes, set back) |
| HR-20 | [data] | Tasks module (own level): task owned by S | follows the Tasks level and the same hierarchy as HR-01 |

## E2E journeys
| ID | Journey | Expected |
|---|---|---|
| E2E-1 | **NDC area managers.** Agencies Private → groups `QA SR Cairo` (Area A + subs) and `QA SR Delta` (Area B + subs) → rules Cairo ⇄ Cairo and Delta ⇄ Delta, R/W, superiors on → each person signs in | Area A staff see only Area A agencies; MA sees Area A; H sees both; O sees none. Tasks follow their agency |
| E2E-2 | **Criteria.** Accounts Private → rule `qa_sr_area = Cairo` → Group B Read Only → A1 moves an account Cairo → Delta → back | B1 access follows each change after recalculation |
| E2E-3 | **One record.** A1 shares an account with B1 (R/W) and Group B (Read Only) with related lists → B1 edits, adds a note → A1 revokes all | B1 can no longer open it; the timeline shows share, edit and revoke |
| E2E-4 | **Negative recovery.** A group used by a rule, a workflow and an approval is deleted → the admin sees the impact → recreates it → re-links it | nothing fails silently; access is restored; the audit log shows the chain |
| E2E-5 | **Default change.** Leads Hierarchy → Private → Public Read Only → back to Hierarchy | each step matches the matrix; the end state equals the baseline |

## Requirement coverage (R = item in the requirements file)
| R | Requirement | Test rows | Zoho ref |
|---|---|---|---|
| R1 | Groups page | Y1, B1–B13 | list / create / edit / delete (G-03, G-09, G-10) |
| R2 | Four member kinds | B8, C1–C5 | users, roles, roles + subordinates, groups (G-15) |
| R3 | Unique name + description | B3, B5 | "Group name already exists" (G-05) |
| R4 | View Users | C1, C5 | direct and indirect members (G-14) |
| R5 | Dynamic role membership | C3, C4 | follows the role (G-19) |
| R6 | Groups on user details | C11, C12 | add / remove there (G-13) |
| R7 | Where-used before delete + recalculation | D4–D6 | usage list; recalculated (G-11, G-23) |
| R8 | Group audit | D9 | create / edit / delete (G-46) |
| R9 | Group as notification recipient | K1 | all members (G-26) |
| R10 | Group as approver | K2 | Anyone / Everyone (G-27) |
| R11 | Group in review + assignment | K3 | (G-23) |
| R12 | Share views / reports / dashboards with a group | Y6, K4 | (G-30, inferred) |
| R13 | @mention a group | K5 | (G-28) |
| R14 | Data Sharing Settings page | E1 | two tabs (D-01, D-16) |
| R15 | Four default levels | E2–E7 | (D-02) |
| R16 | Read the level | Y5 | 200 with the level |
| R17 | Rules list + search + filters | H1, H2 | (S-16..S-18) |
| R18 | Owner-based rules | F1–F16 | (S-03, S-04) |
| R19 | Criteria-based rules | G1–G12 | (S-10, S-11) |
| R20 | Access level per rule | F4, F5 | (S-05) |
| R21 | Superiors Allowed | F3 | (S-06) |
| R22 | Name unique, edit, clone, toggle, delete | F10, H3–H8 | (S-07, S-21, S-22) |
| R23 | Rules only add | F12, F13 | (D-05, D-06) |
| R24 | Background calculation + lock + rerun | H9, H10 | (S-19, S-26..S-28) |
| R25 | Rule limits | G11, H11 | 25 / 10 (S-25, S-14) |
| R26 | Audit of rules and defaults | H13 | (X-11 — Zoho unclear; TAVI should log) |
| R27 | Record Share | I1–I3 | (S-42..S-44) |
| R28 | Related lists in share | I4 | (S-45) |
| R29 | Manage Sharing | I5 | (S-49) |
| R30 | Shared to / by me, timeline, notification | Y7, I10–I12 | (S-50, S-51) |
| R31 | Share permission | I7 | (S-41) |
| R32 | Groups API | Y1, B11, C12, D8 | (G-35..G-44) |
| R33 | Default-access API | E2, E12 | (D-17, D-18) |
| R34 | Sharing rules API | H6, H10, H14 | (S-31..S-38) |
| R35 | Record share API | Y3, I8 | (S-52, S-53) |

## Traceability (no PRD — Zoho inventory → scenarios)
| Zoho area | Items | Scenarios |
|---|---|---|
| Group configuration | G-01..G-14 | B1–B13, D1–D9, C11 |
| Membership | G-15..G-22 | C1–C13, K9 |
| Where groups are used | G-23..G-31 | D4–D6, K1–K5 |
| Groups API, audit, limits | G-32..G-47 | B11, C12, D8, D9, A10 |
| Default access | D-01..D-18 | E1–E13, Y4, Y5 |
| Peers + hierarchy | D-19..D-23 | E14, E15, K7, HR-01..HR-20 |
| Owner-based rules | S-01..S-09 | F1–F17 |
| Criteria rules | S-10..S-15 | G1–G12 |
| Life cycle, limits, calculation, API | S-16..S-39 | H1–H14 |
| Record share | S-40..S-53 | I1–I15 |
| Where access shows | S-54..S-59 | J1–J16 |
| Commonly tested | T-1..T-9 | B5, K6, D5, F9, C6, C7, C9, I8 |
| Security, perf, i18n | — | A3–A8, L1–L12 |

Every requirement R1–R35 and every inventory item has at least one test row. `[undoc]` rows (B5 case, C6, C7, D5, F9, G8) need a dev decision first.

## Reporting
- `results.tsv`: ID | verdict | one-line fact. `ledger.md`: every created id, and its delete.
- Evidence for failed rows only, side by side with Zoho (§0.8). Redact emails and tokens; report token lengths only.
- Restate what could not run (§1.4) and every `[undoc]` decision.
- Prove the revert: the final GETs from §1.3, diffed against `baseline/`, must be empty.
- No Plane filing without the user's explicit go.
