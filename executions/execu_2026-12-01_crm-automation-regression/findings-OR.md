# Phase 2 execution order (OR): findings

## Deals/Tasks lane (2 Dec 2026)
- **No new product problems found.** Every stopped step is the known processor stall (NDC-3388).
  - Records are locked straight away with __review_state__ pending_for_review, or approval_status pending_approval, and get a request ID.
  - The request itself is never created: GET /workflow/reviews/{id} → 404, the approval state is "none", and nothing shows in the reviewer's My Reviews.
- **Order checks that don't need a decision all PASS:**
  - Workflow on create runs before blueprint entry, and the blueprint uses the workflow's value (OR-12).
  - Workflow runs before approval, and approval matches on the workflow's value (OR-20).
  - A record pending approval is not governed by the blueprint (OR-20).
  - A deal pending review gets no workflow marker, no approval and no blueprint (OR-19, E2E-4).
- Workflow-on-create (Field Update) still runs during the stall: within about 3 to 10 s on Tasks.
- Screen note (not a bug): on the CRM Create form, the first Save of a Task stayed on "Saving…" and created nothing. The second try created it at once. Seen once; staging was slow.
- Setup used:
  - Deals: QA REG Layout OR (11c36b40) with its own Standard pipeline (d7c21180).
  - Tasks: QA REG Layout OR (e75960e2).
  - The Deals review process and blueprint match Deal Name starting "QA REG OR". The approval matches Description "WF OR qualified", which the workflow marker writes.

## Leads lane (2 Dec 2026, Phase 2): written by main from the lane's reply (the harness blocked the lane's write)
Result: 11 PASS, 1 INCONCLUSIVE (OR-21), 11 BLOCKED (processor stall, NDC-3388), 0 FAIL.
What happens immediately on create (each checked against a control):
- immediate: review hold, workflow field update, approval hold, blueprint entry, assignment rule on import
- not immediate: assignment rule on API create (needs the processor)
- not created: review and approval requests (stall)
- **OR-F1 (Low, API only, not filed):** a criteria condition with `"negate": true` returns 200 but is saved as `negate: null`, which reverses its meaning ("doesn't contain" becomes "contains").
  - Seen on PATCH /workflow/approval-processes/{id} and PATCH /workflow/rules/{id} (shared service, so Desk too).
  - NotContains and DoesNotContain are refused (422); only {kind:"Logical",operator:"Not"} works.
  - Expected: honour negate or refuse it with 400. The screen path was not checked.
- **OR-F2 (note):** the assignment rule sets the owner straight away on import but not on API create. Recheck once the processor runs.
- **E2E-5:** releasing a review mid-flight leaves the record held, which matches NDC-3400.
Created (all off): QA REG OR AR 3c51e8cb, RP 18b49c48, WF marker 983e798f, AP d8196e1f, BP 60ab33f3 on layout 912edf70; 23 QA REG OR leads (state-OR-leads.json), some permanently locked; imports e310c867 and 01a7099d.
### Deals/Tasks lane: 2 Dec rerun (processor live since ~09:40 UTC)
- **OR-19, OR-20, E2E-4: PASS.** Review and approval requests now appear in My Reviews and My Approvals. The order holds: review → workflow → approval → blueprint, each step once. Approve legs reach Closed Won (Deals) and "high" (Tasks); reject legs never enter the blueprint.
- No new problems. Rerun records were created through the API, because the CRM screens timed out (page loads over 150 s) at about 10:50 UTC. Screen creation of the same flows already worked at 09:13 and 09:20.

## Leads lane rerun2 (2 Dec, 11:06–11:29 UTC, processor live): written by main
11 of 12 PASS. OR-03 FAIL.
- **OR-F3 (Medium):** Approval Process | An approver set to "record owner" gets the API caller instead of the owner the assignment rule sets.
  - The assignment rule on API create runs about 15 s later through the background processor, while approval runs at create.
  - Repeats B-05 from the 19 Oct run. Evidence: R2-03 and R2-03b in out/state-OR-leads.json.
- **OR-F2 update:** with the processor live, assignment on API create sets the owner after about 15 s.
