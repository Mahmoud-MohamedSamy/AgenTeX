# Plane draft: NOT FILED

**Title:** Lookup Fill | Fields are filled when the lookup is chosen on a form or imported, but not when it is set by mass update, a workflow, a blueprint or the API

**Priority:** Medium · **Project:** NDC · **Module:** CRM · **Label:** Modules & Fields · **Sprint:** 18 · **State:** Bug
**Environment:** NDC-Staging (staging-crm.taviportal.com), Edge, 30 Nov 2026, owner account
**Related:** NDC-3383 (two lookups filling the same field), NDC-3234 (lookup fill on import)

## Set up
1. Create a source module (here **QA LF Source**) with the fields Name, City, Code, Number, Email and Date. Add a record **QA LF Src One** with City Giza, Code C1 and Number 10.
2. Create a target module (here **QA LF Target**) with a lookup field **Lookup A** to QA LF Source, plus the fields T Name, T City, T Code, T Number, T Email and T Date.
3. Open **Lookup A → Edit Properties → Advanced → Fill fields from the chosen record** and map Name → T Name, City → T City, Code → T Code, Number → T Number, Email → T Email and Date → T Date.

## Control: this works
- **Create form:** choose QA LF Src One in Lookup A. All six fields fill: T Name = QA LF Src One, T City = Giza, T Code = C1, and so on.
- **Import:** a file with Lookup A = QA LF Src One fills the six fields too.

## Steps
1. **Workflow rule:** add an active workflow rule on QA LF Target that runs when a record is created, for names starting with "QA LF WF". Its action is Field Update: Lookup A = QA LF Src One. Create a record **QA LF WF screen** from the Create form and save it.
2. **Blueprint:** add a blueprint on QA LF Target with the transition **QA LF go** (New → Done). Its after-transition action sets Lookup A = QA LF Src One. Create a record **QA LF BP screen**, open it, click **QA LF go**, then **Execute**.
3. **Mass update:** in the QA LF Target list, tick 2 records and choose **⋯ → Mass Update**. Choose Lookup A = **QA LF Src Two**, then **Update records**.
4. **API:**
   - create a record with only Lookup A (`POST /modules/{target}/records`)
   - change Lookup A on an existing record through the API
5. Open each record.

## Actual
In every case Lookup A is saved, but none of the fields it should fill are filled:

| How Lookup A was set | Lookup A | T Name, T City, T Code, T Number, T Email, T Date |
|---|---|---|
| Workflow rule (record created on screen) | Src One | all empty |
| Blueprint transition (run on screen) | Src One, stage Done | all empty |
| Mass update (screen) | Src Two on both records | all empty |
| API create | Src One | all empty |
| API update | changed | all empty |

## Expected
Every way of setting the lookup applies the same fills as choosing it on the form or importing it. Records shouldn't end up with different data depending on how the lookup was set.

## Not checked
**Approval process (field update after the approval stage sets Lookup A):** blocked by a separate bug. Records enter "Pending approval", but no approval request is created, so nothing can be approved. That happens even with a process built on the settings screen; it's reported on its own. This case will be rechecked once approvals work.

## Evidence
- Records:
  - workflow: QA LF WF screen (2917e016)
  - blueprint: QA LF BP screen (aec64fb2)
  - mass update: the same two records, now Lookup A = Src Two
- Images:
  - u5-01.png: the Create form fills all six fields when Lookup A is chosen (control)
  - u7-wf.png: the workflow record, with Lookup A set and the fields empty
  - u8-bp-click.png: the blueprint Execute dialog
  - u14-value.png: the Mass Update dialog, Lookup A = QA LF Src Two
- API runs r1 and w1 (R-01, R-04, W-01) give the same result.
