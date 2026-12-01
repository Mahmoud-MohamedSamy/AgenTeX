# AR findings (Phase 1, 1 Dec 2026), NOT FILED. Needs a screenshot and the Desk check before filing.
**AR-F1 (Medium):** Assignment Rules | An imported lead is saved with no owner when the chosen assignment rule doesn't assign it
- **Steps:** Leads → Import. Choose a rule that won't assign the row: one that is inactive, one whose only channel is API, or one with "Leave unassigned" where no entry matches.
- **Actual:** the lead is created with an empty Owner. Seen 5 times: a9f05af2 (API-only rule), 35717b85 (leave unassigned), ff4b4ebf (inactive rule), 2a589d33 (import right after the rule was created), and the import while UI01b was off.
- **Expected:** the owner is the importer, the same as an import with no rule. The 18 Oct run (A-08) also gave the importer.
- **Related:** may be NDC-2714 coming back.
**Observations (not findings yet):**
- **Executions log:** `/workflow/executions` has no rows after 28 Nov 19:47 UTC, the same time as NDC-3388. Recheck.
- **Timing:** a rule that has just been created or switched on is applied late. The first API leads kept the creator as owner; a few minutes later it works.
- **Duplicate entry:** once, after interrupted screen attempts, the rule saved 2 identical entries. Not reproduced on a clean run.
- **Imports:** only the chosen rule is applied. The teammate rule "test" doesn't take imports that have no rule.
- **Access:** the owner briefly lost `workflow:rule:view` ("You don't have access to CRM") for about 1 minute.
- **Resume (1 Dec, about 12:00–12:25 UTC):**
  - AR-05 PASS. The screen blocks Save with no channel or entry ("Select at least one channel under "Applies to". · Create at least one rule entry.") and with an empty name ("Give the rule a name."). Screenshots: evidence/AR/ar-05-*.png.
  - AR-08 started: UI01b was saved again with no change, then lead "QA REG AR UI01b resave imp1" was imported (session b972b3bd). Then staging sign-in went back to 502, so the owner wasn't read and the lane stopped.
  - The screen also showed "You don't have access to CRM" twice for the owner during the resume.
- **Resume 2 (12:40–14:15 UTC):**
  - PASS: AR-08 (NDC-2714 fixed), 09, 14, 15 (operators, 14/14), 16 (reporting manager), 18 (round robin continues after edit), 21 (suspended user skipped, NDC-2411 fixed), 24, 25, 27 (Deals), 28 (Tasks), 29 (custom module), 30 (Timeline says "by Assignment Rule - <name>", NDC-2321 fixed).
  - INCONCLUSIVE:
    - AR-22: online status can't be set to offline.
    - AR-23: see below.
    - AR-31: see below.
    - AR-32: 200 leads, U 199 / A 199 across two imports, plus 3 leads with no owner to check.
  - NOT RUN: AR-12. Web form needs layout_id, and the retry was cut by the outage.
- **AR-F1 screenshot:** evidence/AR/ar-f1-lead-no-owner.png. Lead "QA REG AR P4 imp" shows Lead Owner "—". It's also seen with a **deleted** rule: import naming the deleted UI01 (lead "QA REG AR UI01 deleted imp") also has no owner.
- **AR-23, FAIL candidate (follow-up task not created):** the entry's follow-up task was saved on screen (`followUpTask {titleTemplate, descriptionTemplate, dueOffsetDays, dueAt}`). The lead was assigned, but no task appeared. Probably the same cause as WF's "only Field Update and Tags run since 28 Nov 19:47". A rerun import (ar-23b) was made but not read back.
- **AR-31, question for the team:** the tenant's **User** profile has `workflow:rule:manage`. So Mahmoud Samy (User) can see the page and create, change and delete assignment rules (API 201/200/204). That follows from the profile, so it's not a code bug. Should the default User profile have it?
- **Executions log recheck (13:5x UTC):** the newest row is now 1 Dec 13:15:33 (a WF row), the first since 28 Nov 19:47. Assignment runs still write no rows: none of the 1 Dec assignments has an execution row.
- **Server:** an assignment-rule condition with an unknown kind (`IsEmpty` / `Empty`) returns **500** instead of 400.
