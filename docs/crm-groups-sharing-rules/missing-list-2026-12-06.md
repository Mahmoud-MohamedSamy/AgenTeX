# CRM Groups + Sharing Rules: missing list and findings (6 Dec 2026)

Build: front end byte-identical to 2 Dec (`index-CukL_BZn.js`); backend and locale files changed since. NDC-Staging, compared with NDC-3382 and Zoho CRM (docs inventory + live findings L1–L23 from 29 Nov; the Zoho trial orgs have ended, so no new live Zoho check). Run results: `executions/execu_2026-12-06_crm-sharing-rules/results.tsv` (140 rows: 116 Pass, 6 Fail, 14 Info, 2 Blocked, 1 Not rerun, plus 1 Check folded in).

## Missing (NDC-3382 / Zoho has it, the build does not)
1. **Share a record's related lists with it** (NDC-3382 item 28). Still no option in the Share dialog or the API.
2. **Filter the Sharing Rules tab by module** (Zoho has a module picker). The tab still stacks every module.
3. **Recalculate all modules at once.** Still only "Recalculate access for {module}".
4. **Share data with peers** per org unit (Zoho per role, D-19..D-21; already NDC-2417 item 5). Users with the same profile in one org unit cannot see each other's records. Workaround that works today: a rule from org unit X to the same org unit X (HR-06).

## Hierarchy: no regression
Sharing never takes hierarchy access away or widens it (Group HR, 20 rows, all Pass). This held through owner and criteria rules, Superiors Allowed, group targets, record shares and Revoke all, Recalculate, level changes (Private → Public Read Only → back), owner change, promotion, org-unit moves, Reporting mode and back. The matrix at the end of the run equals the one at the start.

How the hierarchy works today (Role mode, module Private):
- A user sees records of users with a **lower profile** in the **same org unit or any org unit below it** (HR Manager/Supervisor see a User in Team 1 and Team 2).
- Sibling units are never visible (HR does not see Sales).
- Peers with the same profile do not see each other.
- A superior gets full rights on a subordinate's record (edit, delete, change owner).
- The old NDC-2412 behaviour (visibility by profile rank across the whole tenant) is gone.
- **Decision needed:** Zoho uses only the role tree (no profile-rank condition), and the 27 Oct note said "never across org units". Today's behaviour sits between the two.

## Retest of filed bugs
| Ticket | Result |
|---|---|
| NDC-3486 report shared with a group | **Fixed** — share 200, the member opens the report |
| NDC-3487 rule name limit not shown | **Fixed** — "Up to 120 characters." under Name |
| NDC-3488 turning off an off rule says success | Still fails (off → off 200, on → on 200) |
| NDC-3489 share with the record's own owner | Still fails (200) |
| NDC-3497 shared records missing from reports | Still fails (report returns no rows; list view shows them) |
| NDC-3498 Criteria blanks the page on slow locale files | Still fails |
| NDC-3500 legacy "older setting" | Not changed (out of run scope) |

## New findings (drafts, not filed)
- **Record share accepts a user with no CRM access** (Low). A Desk-only user is accepted and stored; groups refuse the same user with `no_app_access`.
- **Hidden record and missing record answer differently** (Low). Hidden: 403 PERMISSION_DENIED; non-existent: 404, so a valid id can be confirmed. Ids are random UUIDs, so the risk is low; it is a records-API behaviour, not only sharing.
  - Zoho live check (6 Dec, org946877290 Free, test agent 2 set to Standard for the check, then back to Administrator): **reading** a hidden lead and a made-up id gives the same answer (204, empty) and the same screen message, so Zoho does not reveal it on read. **Updating** does differ in Zoho too: 403 "record not accessible" vs 400 "invalid id". So TAVI differs from Zoho on read only.
- Record share with a user who has no CRM access: **could not be compared live**. The Zoho org is now Free, which has no record sharing (no Share action; the share API answers NO_PERMISSION). Zoho's API docs say the recipient must have module access.
- **Info, not bugs:**
  - API refuses a one-condition criteria rule with pattern "1" ("A pattern needs at least two criteria rows"); accepted on 2 Dec. The form sends null, so the screen is fine.
  - Switching the hierarchy preference to Reporting returned 500 once, although it saved; not repeated in 2 more tries.
  - Group names with a double space or a no-break space are accepted next to the normal name; case and leading/trailing spaces are refused. Zoho was checked live only for case and trailing spaces.
  - `/iam/me/subordinates` lists reporting-line reportees only, even in Role mode.

## Not run
- E2E-1 on Agencies: it would switch about 21k real records to Private. The same mechanics are proven on Leads.
- F8: no login for the needed setup.
- Groups in workflow, approval, assignment, review and mentions: passed on 2 Dec, not repeated today.

## Tenant
- Three Desk QA logins (QA Team 1, Test User 1, Customer Experience Specialists 2) got a CRM profile for the run; it was removed afterwards.
- S and X3 were moved for the run and put back.
- All QA SR records, rules and groups were deleted (records are in the Recycle Bin).
- Final diff equals the baseline. The hierarchy preference is "role", version 36 → 42 from my three switches and their reverts.
- The foreign rule "test" (Team 1 → Sales) on Leads was left as found.
