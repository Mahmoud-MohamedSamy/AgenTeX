# Phase 3 Desk check: WF lane (2 Dec 2026, ~07:25–07:45 UTC, NDC-Staging)
Desk setup: department **QA RT19 WF Dept** (bc53682c, no agents), module desk_tickets (88e8ea44), layout Standard, rules "QA REG DK …" with the guard Subject starts with "QA REG DK <n> ". Read through the same `/workflow/...` endpoints with `x-app-key: desk`. All QA REG DK rules made by this lane are now inactive.

| # | Finding | CRM result | Desk result (API + evidence) | Scope |
|---|---|---|---|---|
| F-WF-1 | Only some actions run | Rule fires and Field Update + Add/Remove Tags work. Owner Assignment is logged "Succeeded" but the owner doesn't change. No dispatch is created for Task, Create Record, Email or Webhook. A scheduled Field Update has no dispatch. Date-time and On Delete rules never produce an execution. Re-checked 1 Dec 20:00 and 2 Dec. | "QA REG DK 1 actions2" (Field Update + Task + Create Record + Owner + Email) and "QA REG DK 1 tags+hook" (Field Update + Add Tags + Webhook + Owner) on tickets "QA REG DK 1 b" / "5 a": **only the Field Update ran** (qa_ndc_gl set). No tags on the ticket (GET /desk/tickets/{id}/tags → tags []), webhook.site received 0 requests, no desk_tasks record, no desk_contacts record, owner still empty. | **Both apps (service)**. Desk is even worse: Add Tags also fails there (dispatches Failed since 30 Nov 12:14; nothing at all now). |
| F-WF-2 | Execution log | **WITHDRAWN for CRM**: the screen and `?ruleId=&take=` show current rows. My earlier evidence used `limit=` (old set of 50) and `recordId=` (always [], the known Desk OB-03). | **Desk writes no execution rows**: none for any QA REG DK rule (`?ruleId=…&take=50` → []), and the newest Desk row with `take=200` is still **30 Nov 12:28:34 UTC**, although the rules ran (fields set). | **Desk only (service)**. New Desk finding: the Desk execution log has been empty since 30 Nov 12:28 (CRM logs fine). |
| F-WF-3 | Chaining | Rule A (On Edit) sets a field; rule B (On Edit, matches that field) doesn't run in the same save, only on the next edit. | "QA REG DK 3 chain A2" (On Edit, Priority = low → qa_ndc_gl = chainA) and "chain B" (qa_ndc_gl = chainA → qa_ndc_gl2 = chainB): after PATCH priority = low, gl = chainA but **gl2 empty**. | **Both apps (service)**. |
| F-WF-4 | Multi-condition duplicate check | Conditions "guard AND Lead Source = web" / "guard AND Lead Source = chat" refused (400 "condition 2 is part of another condition (condition 1)"); with the parts swapped, accepted. A saved multi-condition rule works at run time (first match wins). | Conditions "guard AND Priority = low" / "guard AND Priority = medium" refused, **and also refused with the parts swapped** (same 400). | **Both apps (service)**. Desk rejects both orders; CRM rejects only the guard-first order. |
| F-WF-5 | Rule list paging (API only, deferred) | `GET /workflow/rules` → 50; `page`/`limit`/`per_page` ignored; only `skip`/`take` work; no total. The screen lists all. | Same: default 50, `?page=2` returns the same first item, 56 rules via skip/take. The Desk regression already noted it as a trap ("take max 200, page with skip; no total_count"); not in Plane. | **Both apps (service)**, API only, deferred. |
| AR-23 | Follow-up task after assignment | Assignment rule follow-up task (AR lane): it uses the same task-creation dispatch that F-WF-1 shows never runs in CRM. | The Desk Task action also creates nothing (above). Desk assignment rules have no follow-up-task option to compare. | **Both apps (service)**, same root as F-WF-1. |

**Applies to:**
- F-WF-1: **Both** (CRM + Desk)
- F-WF-2: **Desk** (execution log). CRM withdrawn.
- F-WF-3: **Both**
- F-WF-4: **Both**
- F-WF-5: **Both** (API only)
- AR-23: **Both** (with F-WF-1)

**Keep working on Desk:** these Desk cases passed in the 22–23 Nov Desk WF regression and must pass again after the fix:
- **F-WF-1:**
  - Task: AC-18, SA-01, SA-02, RC-01, RC-04, RC-05, RC-07
  - Create Record: AC-22, SA-01, SA-02, RC-01, RC-04, RC-05
  - Webhook: TR-08, TD-02, TD-03, TD-08, AC-02, AC-19, AC-21, AM-08, API-05, TC-03
  - Add Tags: CO-67..CO-71, AC-13, AC-14, AM-02, CL-10
  - Owner: TF-02, AC-06, AC-08, AM-06
  - Email: TR-01, AC-11, AC-17, TE-04, RG-06
  - Scheduled: AM-03, AM-04, AC-26, L-08
- **F-WF-2 (Desk):** OB-04, OB-05, CF-10, TC-08, L-07, CL-11 (execution log cases)
- **F-WF-3:** TR-10 (chained field update)
- **F-WF-4:** CL-01, CL-05, CL-07, CL-08, CL-10, L-16, API-02 (condition cases)
- **Field Update** must keep working on both: AC-01, AM-07, AM-09, SA-03, MR-03, TD-13.

**Meant to differ between CRM and Desk** (don't "align" these):
- Desk rules belong to departments (`departmentIds`, rule names unique per department); CRM rules belong to a module/layout.
- On Desk, ticket "Resolution" is read-only for Field Update (422 "Field 'resolution' is read-only"); CRM has no such field.
- Desk tags are per department (`POST /desk/tags` needs department_id); CRM tags are per module (`/modules/{m}/tags`).
- Desk has ticket-only triggers and actions (Customer Reply, Agent Response, Happiness Rating, Approval Approved/Rejected; reply, comment, followers, spam). CRM has Record Note, Score value, Convert-related and portal access.
- The review process exists only in CRM.
- Assignment: CRM assignment rules run on create through Import / API / Web form channels with a follow-up task; Desk assigns by department (round robin, skills, shifts) with no follow-up task.

**Created by this check (all inactive):**
- Desk rules:
  - QA REG DK 0 control (97dfa20f)
  - QA REG DK 1 actions2 (606d6ae9; its id was found after a 409 caused by a client retry)
  - QA REG DK 1 tags+hook
  - QA REG DK 3 chain A (bdf2b375)
  - QA REG DK 3 chain A2 (92ac3391)
  - QA REG DK 3 chain B (33dff8d9)
- Desk tag "QA REG DK tag" (department QA RT19 WF Dept).
- Tickets "QA REG DK 0 a", "1 a", "1 b", "3 a", "3 b", "5 a" in QA RT19 WF Dept.
- Two webhook.site receivers.
- No desk_tasks or desk_contacts records were created (the actions didn't run).
- The F-WF-4 probes were refused, so nothing was saved.

**Not mine:** the Desk rule "QA REG DK 1 WF priority" (17e9aa73, department QA PA Dept 1, created 07:26 UTC) is **active** and belongs to another lane. I didn't touch it.

**F-WF-4 WITHDRAWN (2 Dec):** on screen the editor saves the two conditions; the API test had sent condition 1 twice. NDC-3404 cancelled with a comment. WF-17 → PASS.
