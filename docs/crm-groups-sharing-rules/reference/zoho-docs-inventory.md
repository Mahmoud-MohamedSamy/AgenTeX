# Zoho CRM — Groups and Data Sharing: docs inventory

Built 29 Nov 2026 from official Zoho help and API v8 docs (no Zoho sign-in). `[inferred]` = not stated in a doc. `[undoc]` = Zoho docs say nothing; check live before using it as an expected result.

Source keys:
- GRP = help.zoho.com/portal/en/kb/crm/security-control/group-management/articles/create-groups
- GRP21 = …/kb/crm-v2-1/security-control/group-management/articles/crm-v2-create-groups
- DSR-NG = …/kb/crm-nextgen/security-control/manage-data-sharing/articles/nextgen-data-sharing-rules
- DSR = …/kb/crm/security-control/manage-data-sharing/articles/data-sharing-rules
- DSR-V2 = …/kb/crm-v2/security-control/manage-data-sharing/articles/crm-v2-data-sharing-rules
- SHR = …/kb/crm-nextgen/security-control/manage-data-sharing/articles/nextgen-share-records
- ROLE = …/kb/crm-nextgen/security-control/role-management/articles/nextgen-role-management-introduction
- FAQ = …/kb/crm-v2-1/faqs/roles-and-profiles/articles/crm-v2-exist-faqs-roles-and-profiles
- AUD = …/kb/crm-nextgen/security-control/audit-log/articles/nextgen-monitor-audit-log
- CMP = zoho.com/crm/comparison.html (read in Arabic locale; numbers translated)
- API/x = zoho.com/crm/developer/docs/api/v8/x.html

## Groups

### Configuration
| # | Behaviour | Source |
|---|---|---|
| G-01 | A group is a set of users used for sharing and choosing recipients. Records cannot be owned by or assigned to a group. | GRP |
| G-03 | Create Group → Name + Description → Add members (type dropdown: Users, Roles, Territories, Groups) → Save. | GRP |
| G-04 | UI doc says Name and Description are required; API makes only `name` and `sources` mandatory (contradiction X-1). | GRP21, API/create-user-group |
| G-05 | Name must be unique: "Group name already exists" (DUPLICATE_DATA). | API/create-user-group |
| G-06 | No name/description length limit documented. [undoc] | — |
| G-07 | Member screen shows live counts per type; a count opens "Selected Members". | GRP21 |
| G-09 | Edit (More › Edit): change name, description, add/remove members. Sections "Group Details" and "Group Source". | GRP, GRP21 |
| G-10/11 | Delete (More › Delete). Sharing rules are recalculated automatically after delete. | GRP |
| G-12 | No block/confirmation text documented for deleting a group in use. [undoc] | — |
| G-13 | Groups can be added/removed from the user's details page (Groups section). | GRP |
| G-14 | View Users lists every member, direct and indirect (through role, group, territory); "slight delay" after create. | GRP |

### Membership
| # | Behaviour | Source |
|---|---|---|
| G-15 | Member types: Users, Roles, Roles & Subordinates, Groups (nested), Territories. | GRP, API |
| G-16 | "Include subordinates" only for Roles and Territories. | GRP, API |
| G-17 | A user/role can be in several groups. | GRP |
| G-18 | Nested groups allowed; depth, circular and self-membership rules undocumented. [undoc] | — |
| G-19 | Role members are dynamic — users added to the role later become members. [inferred] | — |
| G-20 | Deactivated/deleted users stay counted (sources_count active/inactive/deleted). | API/get-sources-count |
| G-22 | Group members still need profile permission for the module. | GRP |

### Where groups are used
| # | Behaviour | Source |
|---|---|---|
| G-23 | Associations API types: data_sharing, workflow_rules, assignment_rules, approval_process, review_process, email_notification, calendar_bookings. | API/user-groups-associations |
| G-24 | Sharing rules: group as Shared From (owner-based) and Shared To. | DSR-NG |
| G-25 | Record share: up to 5 groups (+10 users, 5 roles). | SHR |
| G-26 | Email notification recipients: Roles/Groups/Territories send to all members (not with "single email"). | workflow-alerts help |
| G-27 | Approval approvers from groups with Anyone / Everyone. | community announcement |
| G-28/29 | @mention groups in feeds; feed notice on record share to groups. | FAQ Q31, SHR |
| G-30 | Custom view / report / dashboard folder sharing to groups. [inferred, verify live] | — |

### Limits, permission, API, audit
| # | Behaviour | Source |
|---|---|---|
| G-32 | Groups per edition: Free –, Standard 20, Professional 30, Enterprise 50, Ultimate 250. | CMP |
| G-34 | Permission "User Management" (help) / "Manage Groups" (API) — X-3. | GRP, API |
| G-35..44 | API: `GET/POST /settings/user_groups`, `GET/PUT/DELETE /settings/user_groups/{id}` (remove member with `_delete:true`), `…/{id}/actions/associations`, `…/actions/associated_users_count`, `…/{id}/sources?type=&user_type=`, `…/{id}/actions/sources_count`, `GET /users/{id}/actions/associated_groups`. Page size max 200. Delete documents only INVALID_DATA. | API pages |
| G-46/47 | Audit log records group Create/Edit/Delete; filters entity, user, action, time. | AUD |

## Default organization permissions
| # | Behaviour | Source |
|---|---|---|
| D-01 | Setup › Security Control › Data Sharing Settings › Default Organization Permissions, per module. Permission "Manage Data Sharing". | DSR-NG |
| D-02 | Private (owner + owner's superiors) · Public Read Only · Public Read/Write (no delete) · Public Read/Write/Delete. | DSR-NG |
| D-03 | API values `private`, `public_read_only`, `public_read_write`, `public`. | API/retrieve-data-sharing-settings |
| D-04 | Default Private for all modules (API sample shows exceptions — X-6). | DSR |
| D-05 | Under Public R/W or R/W/D, hierarchy and sharing rules are not applied. | DSR-NG |
| D-06 | Sharing rules only extend access, never restrict. | DSR-V2 |
| D-07/08 | Forecasts always private; Notes, Reports, Dashboards outside the model. | DSR |
| D-09 | Attachments, Notes, Competitors follow the parent record. | DSR |
| D-11 | Activities (Tasks, Calls, Meetings) follow their parent; cannot be shared alone. | SHR |
| D-12 | No "Grant access using hierarchy" checkbox — hierarchy always applies under Private. | DSR-NG, ROLE |
| D-13 | Modules: Leads, Accounts, Contacts, Deals, Campaigns, Tasks, Cases, Meetings, Calls, Solutions, Products, Vendors, Price Books, Quotes, SO, PO, Invoices, custom modules. | API/update-data-sharing-settings |
| D-17/18 | `GET /settings/data_sharing` (share_type, rule_computation_running); `PUT /settings/data_sharing` {data_sharing:[{share_type, module}]}. | API |
| D-19..21 | "Share Data with Peers" per role; takes precedence over rules; hidden in Reporting hierarchy mode. | ROLE, FAQ |
| D-23 | CEO role sees all; Administrator profile sees all. | ROLE, FAQ |

## Sharing rules
| # | Behaviour | Source |
|---|---|---|
| S-01 | Sharing Rules tab › module › New rule: Name, Sharing Type, Source, Records Shared To, Permission, Superiors Allowed. | DSR-NG |
| S-02 | Type: Based on Record Owner / Based on Criteria (`Record_Owner_Based`, `Criteria_Based`). | DSR-NG, API |
| S-03 | Shared From (owner-based): Roles, Roles and Subordinates, Groups. | DSR-NG |
| S-04 | Shared To: Roles, Roles and Subordinates, Groups, All Users. | DSR-NG, API |
| S-05 | Permission: Read Only, Read/Write, Read/Write/Delete. | DSR-NG |
| S-06 | Superiors Allowed: superiors of the target also get access. | DSR-NG, FAQ |
| S-07 | Rule name unique: "A sharing rule with the same name already exists". | API/create-data-sharing-rules |
| S-09 | Same source and target / own role: no validation documented. [undoc] | — |
| S-10 | Criteria: rows with +, click AND/OR, Edit Pattern e.g. (1 and 2) or 3. | DSR-NG |
| S-11 | Criteria rule has no Shared From. | API |
| S-12 | Comparators/field types/max conditions not documented. [undoc] | — |
| S-14 | Criteria rules per module: Enterprise 10, Ultimate 15. | CMP |
| S-15 | Module with 4M+ records and ≥60 % match: existing matches not shared on save (`match_limit_exceeded`). | DSR-NG |
| S-16..18 | List by module: Shared From, Shared To, Permission, Last Modified, Status; search by name; filters Module, From, To, Superiors, Status. | DSR-NG |
| S-19 | Rule cannot be edited until computation finishes — CANNOT_PROCESS "Sharing rule computation is in process. Please try after sometime." | DSR-V2, API |
| S-21 | Active toggle; inactive rule stops applying to new records (effect on existing undocumented). | DSR-NG |
| S-22 | Clone within the same module. | DSR-NG |
| S-25 | Rules per module: Enterprise 25, Ultimate 100; none in Free/Standard/Professional. | CMP |
| S-26..28 | Async computation; `rule_computation_running`; rerun `POST /settings/data_sharing/rules/actions/run?module=` → SCHEDULED. | API |
| S-31..38 | API: list/get `GET /settings/data_sharing/rules[/{id}]`; create `POST …?module=` (one rule per call, status set active); update `PUT`; delete `DELETE` ("Sharing Rule deleted"); activate `PUT …/{id}/actions/activate`; deactivate `DELETE …/{id}/actions/activate`; search `POST …/rules/search`; summary `GET …/rules/actions/summary`. Errors: DUPLICATE_DATA, INVALID_DATA, NOT_ALLOWED (status key), ID_ALREADY_ACTIVE / ID_ALREADY_DEACTIVATED, CANNOT_PROCESS, NO_PERMISSION. | API pages |

## Record-level sharing
| # | Behaviour | Source |
|---|---|---|
| S-40 | Enterprise and Ultimate only. | SHR |
| S-41 | Needs profile "Share" permission + Full Access to the record; shared-with-you records can't be re-shared; only when module default is Private or Public Read Only. | SHR |
| S-42/43 | Record › … › Share. Private: up to 10 users, 5 roles, 5 groups, each with own access; Public: everyone, one access level, no related lists. | SHR |
| S-44 | Read Only · Read/Write (no owner change, no delete) · Full Access. | SHR |
| S-45/46 | Related lists can be shared with their own level; some lists are never shared (products, campaigns, contact roles…). | SHR |
| S-47 | Activities can't be shared directly. | SHR |
| S-48 | Profile permission caps shared access; highest access from all paths wins. | SHR |
| S-49 | Manage Sharing: add, change, revoke one, Revoke Sharing (all direct). | SHR |
| S-50 | Feed notice only for new private shares. | SHR |
| S-51 | "Shared to Me" / "Shared by Me" views per module; share events in Timeline; person/globe icons. | SHR |
| S-52/53 | `POST /{module}/{id}/actions/share` {share:[{shared_with{type,id}, permission, type, share_related_records, notify_shared_members}]}; recipient must be active, have module access and not already have access. | API/share-record |

## Commonly tested (evidence level)
- T-1 Duplicate names blocked for groups and rules (case sensitivity undoc).
- T-2 A role can't be deleted without moving its users; effect on rules/groups that use it is undoc.
- T-3 Deleting a group in use is not documented as blocked; sharing is recalculated.
- T-4/T-6 Same source and target, or own role: undoc.
- T-5 Circular or self-nested groups: undoc.
- T-7 Deactivated user stays a member.
- T-9 Sharing a record with someone who already has access is refused.

## Contradictions
X-1 description required (UI) vs optional (API) · X-2 territories missing from one members list · X-3 permission name · X-6 default Private vs API sample · X-8 manual vs automatic recalculation · X-9 "Manage Data Sharing" vs "Modules Customization" · X-11 audit of sharing rules unclear.
