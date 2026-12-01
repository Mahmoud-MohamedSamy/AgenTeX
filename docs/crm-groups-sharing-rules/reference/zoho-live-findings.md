# Zoho CRM live check — Groups and Sharing Rules (29 Nov 2026)

**Org:** org946877290, Enterprise trial (ends 30 Nov 2026), signed in as the admin (row 1 of `Zoho Credentials 14-11-2026.csv`).

**What was changed:**
- Test data only, with the prefix `QA SR`: groups, sharing rules and one role.
- Everything was deleted afterwards: 0 rules in every module and 0 groups.
- Default access was never changed.
- Ledger: `executions/execu_2026-11-29_zoho-groups-sharing/ledger-zoho.md`.

**Limits of this check:**
- All 3 users are Administrators, so the effect of rules on what a normal user sees was **not** observed. That would need profile changes, which were not approved.

**Screenshots** are in the session scratchpad (`zoho/`):
- `g-list2.png`, `g-detail.png`, `g-create3.png`
- `ds.png`, `sr-list.png`
- `audit.png`

## Same as the docs
- **Paths and layout.**
  - Setup › Users › Groups tab.
  - Setup › Roles and Sharing › Data Sharing Settings, with the tabs Default Organization Permissions and Sharing Rules.
- **Create Group form.** Two steps:
  - step 1: Group Name and Description;
  - step 2: Add members, with the type Users / Roles / Groups. Roles has a Subordinates checkbox per role.
- **Duplicate group name** is refused: "Group Name already exists".
- **Default access levels:** Private, Public Read Only, Public Read/Write, Public Read/Write/Delete.
- **Rule form fields:** Module, Sharing Rule Name, Sharing Type (Based on Record Owner / Based on Criteria), Records Shared From, Records Shared To, Permission, Superiors Allowed.
  - Shared From: Groups, Roles, Roles and Subordinates.
  - Shared To: the same plus All Users.
  - Permission: Read/Write/Delete, Read/Write, Read Only.
- **Rule list:**
  - search, All Modules, filter;
  - rules grouped by module with a count;
  - columns Rule Name, Shared From ("Criteria" for criteria rules), Shared To, Permission, Last Modified, Superiors (Included / Excluded), Status toggle.
- **Limits:** criteria rules 10 per module (Enterprise): "Conditional based sharing rule limit exceeded for Leads". Rules per module 25.
- **Calculation lock:** a rule can't be edited while its module is calculating: "Sharing rule computation is in process. Please try after sometime." Calculation took 5–40 s on an empty org.
- **Turning a rule on or off:** "already deactivated" is returned on a second deactivate.
- **A rule on a Public Read Only module** (Products) is allowed.

## Different from the docs, or not in the docs
| # | What Zoho does live | What the docs say |
|---|---|---|
| L1 | Group **Description is optional** (create works without it). | UI doc says Name and Description are required. |
| L2 | Group **name max 200 characters**, **description max 250**. | No limits documented. |
| L3 | Duplicate group name check **ignores case and trailing spaces** ("qa sr g1", "QA SR G1 " refused). Rule names: also case-insensitive. | Not stated. |
| L4 | Group names with special characters are refused: "Don't use the special characters like ^ ~ ` # % & * () + = {} [] \| ; , <> \"". | Not stated. |
| L5 | A group must have at least one member ("required field not found" for members). | Not stated. |
| L6 | **Group loops and self-membership are accepted** by the API (G1 in G2, G2 in G1, G1 in G1). | Not stated. |
| L7 | **The Groups screen blocks deleting a group in use:** "\"QA SR G2\" group cannot be deleted. Before deletion, please disassociate this group from the following places. Data Sharing: …" and lists every rule. | Docs: delete and rules are recalculated automatically. |
| L8 | Through the API, deleting a group in use **succeeds and silently deletes every sharing rule that used it** (13 rules, including an inactive one). The group is also removed from other groups. | Docs: rules are recalculated. They do not say rules are deleted. |
| L9 | Deleting a **role** that a rule uses (with "transfer users to") **silently deletes the rule**. | Not documented. |
| L10 | The audit log records rule added / updated / deactivated and group / role added / deleted. It does **not** record the rules removed by L8 and L9. | The current audit article does not list sharing rules; a community post says they are captured. Live: captured, except the automatic deletions. |
| L11 | The 25 limit is on **active** rules ("Active sharing rule limit exceeded"). An inactive rule doesn't count, so a 26th can be created. The inactive one then can't be turned back on: "Sorry, your active rule limit is reached for Leads. Please deactivate any rule to activate". | Docs: "rules per module: 25". |
| L12 | While a module is calculating, **creating** a new rule there is also refused (not only edit / delete). | Docs mention edit, delete and toggle. |
| L13 | Turning a rule off starts a recalculation (26 s), so it seems to remove access already given, not only for new records. Not proven for a real user (all users are admins). | Docs: an inactive rule "will no longer apply to newly added records". |
| L14 | A rule with **the same From and To** is accepted (role Manager → Manager; group G2 → G2). | Not documented. |
| L15 | **Two rules with identical settings** (different names) are both accepted. | Not documented. |
| L16 | The **Rerun button** is on the screen, per module, in the rule list. | Newer docs mention only the API rerun. |
| L17 | Criteria rules accept many operators and field types: equal, not equal, contains, starts with, greater than (number), between (date), in (pick list), AND groups, and Owner / Created By. | Docs show only "equal". |
| L18 | Modules that allow rules: Leads, Accounts, Contacts, Deals, Campaigns, Tasks, Meetings, Calls, Cases, Solutions, Products, Vendors, Price Books, Quotes, Sales Orders, Purchase Orders, Invoices. **Tasks, Meetings and Calls get their own rules.** Visits: no rules. | Docs list modules; activities "follow the parent" for record sharing. |
| L19 | New org defaults: every module Private **except** Products = Public Read Only, and Emails and Visits = Public. | Docs: "all modules Private" (the API sample shows exceptions). |
| L20 | **The CEO role has "Share data with peers" ON by default**; Manager has it off. | Docs: off by default. |
| L21 | The New Rule form starts with **Permission = Read/Write/Delete** and From / To type = Groups. | Not stated. |
| L22 | The group's "…" menu has only **View Users** and **Delete Group**. Members are added with "Add members"; the group page has Users / Roles / Groups tabs with counts and an Active Users filter. | Docs: More › Edit / Delete. |
| L23 | API permission values are `read`, `read_write`, `read_write_delete`. `read_only` is refused. | Docs list `read` (match). |

## Not checked
- What a normal user sees under each level and rule (all users are admins).
- Record-level Share.
- Groups in workflow, approval and assignment.
- Group limit per edition (50).
