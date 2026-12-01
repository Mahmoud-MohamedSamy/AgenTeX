# FILED 30 Nov as NDC-3388 (High, CRM, Sprint 18, Approval Process, image + Jam link)
**Title:** Approval Process | A record goes to "Pending approval" but no approval request is created, so nobody can approve or reject it
**Priority:** High · NDC · CRM module · label Approval Process · Sprint 18 · Bug
**Environment:** NDC-Staging CRM (staging-crm.taviportal.com), Edge, 30 Nov 2026, owner account. **Jam:** https://jam.dev/c/d6f87361-14f2-45bf-957a-14fb9d312fdd
**Set up:** An active approval process on Leads, for example **AEO-01**: Execute on Create & Edit, rule "First Name contains AEX-01", Level 1 approver Mahmoud Mohamed, process admin set. The same happens with a new process built on the settings screen for test module QA LF Target ("QA LF AP screen-built", rule Name starts with "QA LF AP2", approver and admin ndc-staging-owner).
**Steps:** 1. Create a lead named **AEX-01** and save it. 2. Open the lead. 3. As the owner, open **My Requests**. 4. Sign in as the approver and open **Work Queue → Approvals** and **My Approvals**.
**Actual:**
- The lead shows **Pending approval** and "Locked while awaiting approval", but there's no Approve or Reject.
- It isn't in the owner's My Requests, and it isn't in the approver's Work Queue → Approvals or My Approvals. The newest item there is from 28 Nov.
- The record is stuck: nobody can approve or reject it, and the after-approval actions never run.
- The create response stores an approval request ID on the record (`__approval_instance_id__`), but that request doesn't exist: `GET /workflow/approvals/{id}` returns 404, and `GET /workflow/approvals/records/{module}/{record}` returns state "none".
- The same happened with 7 records on the QA module, 3 created on screen and 4 through the API.
**Expected:** When a record enters an approval process, an approval request is created. It shows in the approver's Work Queue → Approvals and My Approvals and in the owner's My Requests, with Approve and Reject on the record.
**Note:** The newest request in the whole approval queue is from **28 Nov 2026, 19:47 UTC**, so approvals seem broken in every module since then.
**Evidence:**
- Jam lead 01a9f6fd (AEX-01): the create response has `__approval_instance_id__` 68a6ab2b…, and the approval state is now "none".
- QA record d86c1d2f (QA LF AP2 screen): its approval request a0d8b0f3… returns 404.
- Image attached: ap-stuck-pending.png (the record with Pending approval and no Approve).
