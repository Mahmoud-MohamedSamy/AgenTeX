# CRM Groups + Sharing Rules — build check vs NDC-3382 and live Zoho (2 Dec 2026)

Build `2026.12.02-027bb5ff` on NDC-Staging. Checked from the front-end code (routes, API client, screen text), the live API, and a test run (results in `executions/execu_2026-12-02_crm-groups-sharing/results.tsv`).

## NDC-3382 item by item
| # | Item | Built? | Notes |
|---|---|---|---|
| 1 | Groups page: list, create, edit, delete | Yes | Setup › Security › Groups; search, filters, ⋯ Edit / Delete |
| 2 | Users, org units, org units + sub-units, groups; ≥ 1 member; no loops | Yes | Loop message names the path (stricter than Zoho) |
| 3 | Name ≤ 200, unique ignoring case/spaces, no special characters; description optional ≤ 250 | Yes | All checked by API |
| 4 | View Users with "how they are in" | Yes | Users tab: direct / through org unit / through group |
| 5 | Live membership through org units | Yes | Stated on the form; resolved at use time |
| 6 | Groups on the user's details page | Yes | Groups section; last member can't be removed there |
| 7 | Group in use can't be deleted; list where it is used | Yes | Blocking: other group, sharing rule, workflow, approval, review, assignment. Not blocking (share just ends): record / report / dashboard / folder / view shares, app placement |
| 8 | Group changes in the audit log | Check | See run |
| 9 | Group as workflow email recipient | Yes (code) | `usergroup` recipient in workflow actions; not run |
| 10 | Group as approver (Anyone / Everyone) | Yes (code) | Not run |
| 11 | Group in review processes and assignment rules | Yes (code) | Not run |
| 12 | Views, reports, dashboards shared with a group | Partly | List views and reports/dashboards: yes. **Kanban view sharing offers users only** ("Selected users") |
| 13 | @mention a group in a note | Yes (code) | Not run |
| 14 | Data Sharing page, two tabs | Yes | Tabs "Default access" and "Sharing Rules" (names differ from Zoho) |
| 15 | Four levels | Yes | Private, Public Read Only, Public Read/Write, Public Read/Write/Delete, plus a legacy "Public (older setting)" |
| 16 | Activities / notes follow the parent | Check | Tasks, Calls, Meetings have their **own** level and rules |
| 17 | Rule list per module with columns, search, filters; Tasks/Meetings/Calls | Yes | Filters: status, access, rule type |
| 18 | Owner rule: org unit, org unit + subs, group → same + all users | Yes | |
| 19 | Criteria rule with AND/OR pattern | Yes | Up to 25 conditions; own fields only; fixed values only (no relative dates, no "current user", no formula / related fields) |
| 20 | Read Only / Read/Write / Read/Write/Delete | Yes | |
| 21 | Superiors Allowed | Yes | Effect not shown with the available users |
| 22 | Name unique ignoring case; edit, clone, on/off, delete; never removed on its own | Yes | Rule name max **120** characters |
| 23 | Rules only add; no effect at Public R/W and R/W/D | Yes | "Rules are kept but have no effect while the default access is …" |
| 24 | Background recalculation, lock, Rerun | Yes | Button is "Recalculate"; create and change are refused while it runs |
| 25 | 25 active / 10 criteria; off rules don't count; switching on over the limit refused | Yes | |
| 26 | Audit of rules and default access | Check | See run |
| 27 | Share button: users, org units, groups, all users; Read only / Read and write / Full access | Yes | Max 50 per record; only while the module is Private or Public Read Only |
| 28 | Share related lists with the record | **No** | Nothing in the code or screen text |
| 29 | Manage Sharing: change, remove one, remove all | Yes | |
| 30 | Shared to Me / Shared by Me, timeline, notification | Yes | System views "{Module} Shared to Me / Shared by Me"; "Notify the people I share with" |
| 31 | Share permission | Yes | Owner (or view-all user) with the Share permission |

Items 8 and 26 (audit) were checked in the run: **Yes**. Group, sharing rule, record share and default-access changes are all logged with actor and old → new values.

## Missing list (what NDC-3382 asks for and the build does not have)
1. **Share a record's related lists with it (item 28).** Nothing in the code or on the Share dialog.
2. **Filter the Sharing Rules list by module** (user-reported, Zoho has a module picker). The tab stacks every module; filters are status, rule type and access level only.
3. **Recalculate all modules at once** (user-reported). Only a per-module "Recalculate access for {module}" exists, in the screen and the API.

Correction (2 Dec, part 2): Kanban views **can** be shared with a group. The API stores it, the member sees the view, and the code shows "Selected users and groups" for every CRM view type. The earlier "users only" reading was the label used outside CRM. The NDC-3382 comment posted earlier lists this wrongly.

## Possible issues found in the run (not confirmed bugs)
- **Group delete while the workflow check is unavailable.** The "Used in" check often reports the Workflow service as unavailable (3 times in this run). Once, a group was deleted while that was so, but the screen text says the group should not be deleted then ("We could not check every place…"). The check is made again at delete time, so this may be timing. Check again before filing.
- **Rule name limit is 120 characters** (group names allow 200). The form does not say so. Zoho's limit was not checked.
- **Turning off a rule that is already off** returns success. Zoho answers "already deactivated". Minor.
- **Sharing a record with its own owner** is accepted. Harmless, but it adds a useless row.
- **19 of 21 modules show "Public Read/Write/Delete (older setting)".** This is the legacy value, kept until an admin picks a level. Devs may want to migrate it.

## Same as Zoho live (L-findings 29 Nov)
Rule with the same source and target, and two rules with identical settings, are accepted, as in Zoho (L14, L15). The 25-rule limit counts only active rules, and switching a rule on over the limit is refused, as in Zoho (L11). Differences that make TAVI stricter than Zoho, as the ticket asks: group loops are refused; deleting a group in use is refused in the API too (Zoho's API deletes the rules silently, L8).

## Run on NDC-Staging, 2 Dec 2026 (API + UI)
- Accounts: owner, **S** = Mahmoud Samy (User, Sales, no Share permission), **M** = mahmoud.mahamed1515 (Manager, HR, has manage modules). QA module `qa_reg_custom` only.
- **About 100 checks: all passed** after rerunning the ones my own test setup had broken (results.tsv lists them as "re-judged").
  - groups (validation, loops, live membership, stale edit, used-in, blocked delete);
  - four default levels;
  - owner, group, all-users and criteria rules (access appears and disappears; highest access wins);
  - limits 25 / 10;
  - recalculation lock and Recalculate;
  - record share (user, group, org unit, all users; Read / Read and write / Full access; remove one / all; re-share refused);
  - Shared to Me view;
  - permissions (S gets 403 everywhere, no token gets 401);
  - audit.
- **Not run:**
  - groups in workflow emails, approvals, review, assignment and note mentions (items 9–13);
  - where access applies (search, reports, export, related lists, mobile, Tia);
  - moving users between org units;
  - performance and Arabic;
  - the Superiors Allowed effect (no suitable users).
- Cleanup: all QA SR groups, rules, shares and records deleted (records are in the Recycle Bin); `qa_reg_custom` back to its baseline level; data-sharing state equals the baseline.

## Part 2 run, 2 Dec 2026 (afternoon)
The QA module `qa_reg_custom` was deleted at 13:47 by another session's "QA REG" cleanup (audit: module deleted via API). Part 2 ran on Leads (already Private), with QA SR items only, all removed afterwards.
- **Workflow (item 9): Pass.** Email action with a group as recipient is saved, fires on create, and the email dispatch to the group succeeded.
- **Approval (item 10): Pass.** A group as approver expands to its members. "Anyone": one member's approval completes it. "Everyone (parallel)": one of two approvals leaves it pending. The User and Manager test profiles lack workflow:approval:act, so this was run with a group holding the owner.
- **Assignment rule (item 11): Pass.** Group round robin gave leads to M, S, M, S.
- **Review process (item 11): Pass.** A group as reviewer is saved, records enter review, and a group member can approve. The test profiles lack workflow:review:act.
- **Group in use (item 7): Pass.** "Used in" lists workflow rule, approval process, assignment rule and review process, and delete is refused (409, "used in 4 places").
- **Views (item 12): Pass** for list and Kanban (member sees it in Shared with me; non-member does not).
- **Dashboards (item 12): Pass**, shared with a group.
- **Reports (item 12): Fail.** Sharing a report with a group is refused: "principal_type must be one of: user, role, team." The share screen code offers groups.
- **Mentions (item 13): Partly.** A group mention is saved in the note. No in-app mention notification arrives even for a plain user mention, so the group notification could not be judged.
- **Live access: Pass.** Removing a member from the group removes access at once, and adding them back restores it. Changing the record owner out of the source org unit removes access, and changing it back restores it.
- **Superiors Allowed: Pass.** Rule Sales → Team 2: an HR user (above Team 2) has no access with it off, and has access with it on.
- **Search: Inconclusive.** The new lead was not found by search even for the admin. The list view does show it to the shared user.
- **Seen once:** one approved lead kept Approval Status "pending approval" and cannot be deleted (QA SR AP3 a Reg, left on Leads). A control rerun with user and group approvers did not repeat it.
- **Not run:** Screen walkthrough of every form (create, edit and delete through the UI), export, related lists, mobile, Tia, Arabic, and performance.

## Part 3: screens, Arabic, phone (2 Dec 2026, evening)
- **Groups through the screens: Pass.**
  - Create: empty save shows "Enter a group name." and "Add at least one member."; "#" gives "The name cannot contain these characters: #"; a duplicate gives "Group name already exists".
  - Edit: "Group saved.".
  - Delete: "Delete the group … This cannot be undone.".
- **Sharing rule through the screens: Pass.**
  - Empty save shows "Enter a name.", "Choose whose records to share." and "Choose who to share with.".
  - Create works, and the row shows a "No effect" note on modules that are still on the older public setting.
  - Row switch turns the rule off and on; the ⋯ menu has Edit, Clone ("Copy of …") and Delete ("The access it gives ends at once.").
- **Share dialog: Pass.**
  - Kinds offered: User, Org unit, Org unit and sub-units, Group, All users. Access: Read only, Read and write, Full access.
  - "Sharing saved.", and the dialog lists who shared it and when.
  - Notify is on by default, and the user is notified. Once, the first share sent from the dialog did not notify; it did not repeat.
  - No option to include related lists (item 28).
- **Arabic text: Pass.** No missing translations for Groups (120 strings), Data Sharing (182), Record Share (78) or view sharing (32). The right-to-left screen itself was not opened: the account language could not be switched from the test browser.
- **Phone size (390 × 844): Pass.** No page is wider than the screen, and the filters stack.
- **Small issue:** at 1600 × 900 the round Tia button covers the Save button at the bottom right of New Group, so a click on Save opens Tia.
- **Not run:** export, related lists and lookups, Tia answers about shared records, and performance with many records.

## Part 4: where access applies (3 Dec 2026)
Leads (Private). Five leads owned by the admin: one shared with M (Read), one shared with a group holding M, one matched by a criteria rule shared with that group, one not shared, and one created by M.
- **Export: Pass.** M's CSV export has only the leads M can open. S, who has no access, gets an empty file.
- **List view: Pass.** M sees the shared, group-shared, rule-shared and own leads, and not the hidden one.
- **Reports: Fail.** A Leads report run as M returns only the lead M owns. The three leads shared with M (directly, through a group, and through a sharing rule) are missing, although M can open them and sees them in the list view. The answer carries the warning "rows_filtered_by_access". The admin sees all of them. Repeated over about 15 minutes. Report numbers are therefore too low for anyone who relies on sharing.
- **Related lists: Pass.** On a deal linked to all four admin leads, the admin sees 4 and M sees 3; the hidden one is left out.
- **Notes: Pass.** Notes follow the lead: M reads the shared lead's note and gets 403 on the hidden lead's notes.
- **Lookups: Pass.** The lookup search lists only leads M can open, and resolving the hidden lead's id gives M nothing.
- **Tia: Pass.** Asked as M, Tia lists the 4 leads M can open and says the hidden lead is not in the records M can access. Once, as admin, Tia answered "Sorry, I couldn't answer that just now" (not related to sharing).
- **Not checked:** dashboard widgets (likely the same report engine), global search, the Arabic right-to-left screen, performance, moving a user between org units.
- Cleanup: all QA SR EX leads, the rule, the group, the deal and the Tia chats deleted.

## Part 5: the remaining checks (3 Dec 2026)
- **Dashboards: Fail, same cause as reports.** A dashboard widget query run as M includes the lead shared by an owner-based rule but leaves out a lead shared directly with M.
- **Reports, narrowed down:** owner-based rules (records owned by an org unit) work in reports. Record shares (to a user or a group) and criteria rules do not.
- **Global search: Pass for access.** All 21 results M got were records M can open. Side note: leads created 10+ minutes earlier were not found even by the admin, though older records were. That is an indexing delay, not sharing.
- **Moving a user between org units: Pass.** With a rule Sales → HR, M (in HR) opens a Sales user's lead. Moved to Team 2, M loses it at once. Moved back to HR, M gets it back at once.
- **Same org unit, higher profile (by design):** with no rule, M (Manager) placed in Sales opens S's (User) lead, while S cannot open M's. Inside one org unit, the higher profile sees the lower one's records, like a manager role in Zoho.
- **Speed: Pass.** The Leads recalculation went through 12,724 records in 30 seconds and the lock cleared. Saving an owner rule needs no record pass.
- **Arabic screens: Pass.** Groups, New Group, both Data Sharing tabs and the New Sharing Rule dialog show right to left in Arabic with nothing off screen. English remains only in user data (group and module names) and in two Setup menu items outside this feature ("Partner Access", "Your Partner"). Small point: the Groups list shows user counts in Latin digits and dates in Arabic digits.
- M was moved back to HR (checked). All QA SR GS leads and the rule deleted.
