# Phase 3 Desk check: approval + review findings (AP lane, 2 Dec 2026 07:20–07:40 UTC)

## ⚠ First: the backlog has been processed (affects AP and RP verdicts)
Checked at 07:27 UTC on 2 Dec:
- **Approval queue** (`/workflow/approvals/queue`) now holds requests for my QA REG AP records, with submittedAt set to the original create time:
  - 1 Dec 12:17–12:18 (Tasks, Leads), 20:01–20:02 (Leads, incl. the 10 PM screen lead c13b57af), 21:20 (Deals)
  - Every QA REG AP lead/deal/task created while broken now has an instance (state pending_approval). Examples: 3881a990 (the AP-04 lead that was 404), f81330f3, 371171af, ea59c292 (deal), 59240df8 (task).
- **Review queue** has items from 30 Nov 14:54 and 1 Dec 11:27–11:35.
- **Workflow executions** with trigger RecordCreated ran at 1 Dec 21:23 UTC (newest was 28 Nov 19:47 before).
- **Conclusion:** the workflow background processing stopped from 28 Nov 19:47 to about 1 Dec 20:00–21:20 UTC. It then caught up on the backlog. NDC-3388 and RP-F1 look like the **same outage**, now recovered: requests arrive late, not never.
- **The 10 PM verdicts are out of date:** my 10 PM check at about 20:02 UTC still saw state "none". AP-04..AP-34 and RP-F1 should be rerun now.
- Whether "the service stops for days with no alert or retry" is a bug of its own is a decision for the user and devs (suggest: comment on NDC-3388 instead of a new ticket).

## Desk facts
- `/workflow/approval-processes` with x-app-key desk returns the **same 24 processes** as CRM. None is on a Desk module. Same for `/workflow/review-processes`: 8 processes, all CRM modules. The endpoint ignores the app key.
- **Desk Setup has no Process Management section.** There's no Approval Processes or Review Process (evidence/ui/AP/dk-desk-settings-settings.png). `/settings/process-management/review-processes` and `/approval-processes` on the Desk host redirect to /hq.
- The Desk bundle (index-BW6k5UTc.js) has the shared API client for `/workflow/approval-processes`, `/workflow/review-processes` and `/workflow/reviews`, but no screen for them.
- **Desk approvals are a separate system** (`/desk/approvals`, `/desk/tickets/{t}/approvals`: manual ticket approval, blueprint approval step, web form hold).
  - It kept working during the outage: requests on 30 Nov 08:03–09:05 UTC, and 1 decided on 30 Nov 08:09.
- **Live check, 2 Dec 07:27 UTC:**
  - QA ticket **"QA REG DK approval check"** (#7772, dept QA PA Dept 1), manual approval request to Customer Experience Specialists 2 → 201.
  - It appeared at once in `/desk/approvals` all_pending and on the Desk Approvals page under "Requested by me" (Pending, Cancel request) (evidence/ui/AP/dk-desk-approvals-requested.png).
  - Then cancelled (status cancelled) and the ticket closed.

## Findings
| Finding | CRM result | Desk result (evidence) | Scope | Applies to | Keep working on Desk |
|---|---|---|---|---|---|
| **NDC-3388**: record goes "Pending approval" with no approval request | 28 Nov 19:47 → 1 Dec ~20:00 UTC: no request (AP-04 FAIL ×3, incl. 10 PM). On 2 Dec 07:27 the requests exist, back-dated to create time → backlog processed late | Desk has no approval processes. Desk ticket approvals use their own path and worked during the outage (30 Nov requests) and live today (#7772 request shown on the Approvals page at once) | **CRM only (service)**: the record approval-process engine in the shared workflow service; only CRM modules use it. The cause (background job stalled) is shared, so Desk features on the same processor (workflow rules on create) would stall too. | CRM (approval processes). Shared workflow background processor | Desk approvals 24–25 Nov passes must keep passing: manual request + list **A1, A2, A5–A15, B1, B2, B4, B6–B9, B11, B12, B14, B16, B18, B19**; decide/actions **E1, E2, E4–E6, E8–E11, E13–E16, E18–E21**; web form **G1–G7, G9–G12, G14, G17**; blueprint step **H2, H6, H8**; settings/escalation **K1, K3, K4, K5, K7**; notifications **N1–N5, N7, N10**; detail **D1, D2, D6–D9**; filters **C1, C3, C4, C6–C11**; **F1–F4, L1, L2, L5–L7, Z1–Z4** |
| **RP-F1**: record held "Pending for Review", no review request | No request from 28 Nov 19:47 into 1 Dec (RP lane, rechecked 10 PM). Review queue now shows items back-dated to 30 Nov and 1 Dec 11:27 → same backlog, likely recovered | Desk has no review process (API: 0 on Desk modules; no Setup entry; routes redirect to /hq) | **CRM only (service)**. The review engine sits in the shared workflow service; Desk doesn't use it | CRM | Same Desk approvals list as above (review shares the background processor, so a fix there affects Desk workflow/approval jobs) |
| **RP-F2**: editing a lead into the criteria puts it under review | Fails (several records, 10 PM too) | Not applicable (no review on Desk) | **CRM only (service)** (review engine, shared service) | CRM | No Desk review feature. Keep Desk workflow "On Edit" behaviour (Desk WF regression 23 Nov) unchanged |
| **RP-new**: switching a review process off doesn't unlock records it locked | Leads stay REVIEW_LOCKED after isActive false (RP lane, 10 PM) | Not applicable | **CRM only (service)** (review engine, shared service) | CRM | — |

## Meant to differ between CRM and Desk (not to be aligned)
- **Review process:** CRM only. Zoho Desk has no field-level review.
- **Approvals:** CRM uses rule-based **approval processes** (auto-submit on create/edit, levels, record lock). Desk uses **manual ticket approvals**, the blueprint approval step and the web form hold, on a separate `/desk/approvals` path. That mirrors Zoho CRM approval processes vs Zoho Desk ticket approvals.
- **Settings:** CRM Settings → Process Management (Blueprints, Approval Processes, Review Process). Desk Setup → Automation (Blueprints, no approval or review process).
- The `/workflow/approval-processes` and `/workflow/review-processes` lists ignore the app key (same list in both apps). That's harmless today because Desk has no screen for them, but worth noting for devs.

## Created and switched off
- Desk ticket **QA REG DK approval check** (#7772, id 2b22968e-9f13-4db1-a1c2-fbeb3ae07cd1), dept QA PA Dept 1 (existing QA dept, not created): **Closed**.
- Desk approval request **QA REG DK approval** (4954a873): **cancelled**.
- No department, process or rule created. No teammate item touched.
- The other pending blueprint approval in QA PA Dept 1 (57b2e0ad, 07:32 UTC) is not mine (another lane).
