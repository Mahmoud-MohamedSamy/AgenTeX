# Lookup "Fill fields from the chosen record": test run findings (30 Nov 2026), NOT FILED

**Where:** NDC-Staging CRM (staging-crm.taviportal.com), signed in as the owner account. Every test used two new modules, so no shared module was changed:
- **QA LF Source:** fields Name, Src Code, Src City, Src Number, Src Date, Src Pick, Src Multi, Src Email and Src Secret.
- **QA LF Target:** two lookups to QA LF Source (**Lookup A** and **Lookup B**) and the fields T Name, T City, T Code, T Number, T Text, T Pick, T Email, T Date, T Secret and T Auto.

**Fill settings used:**
- Lookup A fills Name→T Name, City→T City, Code→T Code, Number→T Number, Email→T Email, Date→T Date and Secret→T Secret.
- Lookup B fills Name→T Name and City→T City. These two overlap with Lookup A, which is the NDC-3383 case.

**Zoho:** Zoho CRM has no built-in lookup fill; it needs a client script or a Deluge function. The feature is a TAVI extra, so the expected results below are based on TAVI behaving the same way everywhere, not on Zoho.

Already filed: **NDC-3383**, two lookups filling the same field mix data from two records.

---

## Draft 1: Medium

**Title:** Lookup Fill | Choosing a record with empty fields keeps the previous record's values on the form

**Steps**
1. Open **QA LF Target → Create**.
2. In **Lookup A**, choose **QA LF Src Two** (City Tanta, Code C2, Number 20). The fields fill correctly.
3. Change **Lookup A** to **QA LF Src Empty**, a record whose City, Code, Number, Email and Date are all empty.

**Actual:** T Name changes to "QA LF Src Empty", but T City, T Code, T Number, T Email and T Date keep the values from Src Two (Tanta, C2, 20, two@…, 2026-12-02). If the form is saved, the record shows one source's name next to another source's details.

**Expected:** When the newly chosen record's field is empty, the filled field is cleared. Import already does this: importing the same lookup value leaves those fields empty (case I-05).

**Evidence:** Screen run u6, step U-03. Values read from the form after each pick:
- After choosing Src Two: Tanta, C2, 20.
- After choosing Src Empty: still Tanta, C2, 20.

---

## Draft 2: Medium

**Title:** Lookup Fill | Fields are filled when the lookup is chosen on a form or imported, but not when it is set by mass update, a workflow, a blueprint or the API

**Set up:** In QA LF Target, Lookup A (to QA LF Source) fills T Name, T City, T Code, T Number, T Email and T Date from the chosen record.

**Steps (on screen)**
1. **Workflow:** an active workflow rule sets Lookup A = *QA LF Src One Renamed* when a record whose name starts with "QA LF WF" is created. Create **QA LF WF screen** from the Create form and save it.
2. **Blueprint:** blueprint *QA LF BP set lookup* has the transition **QA LF go** (New → Done), whose after-transition action sets Lookup A = *QA LF Src One Renamed*. Create **QA LF BP screen**, open it, click **QA LF go**, then **Execute**.
3. **Mass update:** in the QA LF Target list, tick those 2 records, then choose **⋯ → Mass Update → Lookup A = QA LF Src Two → Update records**.
4. Open the records.

**Actual**
- After step 1, Lookup A = Src One Renamed, and T Name, T City, T Code, T Number, T Email and T Date are all empty.
- After step 2, the stage is Done and Lookup A = Src One Renamed, and all filled fields are empty.
- After step 3, Lookup A = Src Two on both records, and all filled fields are still empty.

Choosing the same record in Lookup A on the Create form fills all six fields, and importing it fills them too.

**Expected:** Every way of setting the lookup applies the same fills, so a record's data doesn't depend on how the lookup was set.

**Also through the API, the same result:**
- `POST /modules/{target}/records` with only Lookup A leaves the fields empty (R-01).
- Changing Lookup A through the API also leaves them empty (R-04).
- The API mass update leaves them empty (W-01).

**Not checked: approval process.** A field update after the approval stage was set on the process, but no approval request was ever created:
- 5 records entered the process: 2 from the screen and 3 through the API. All show "Pending approval".
- None of them appears in **My Approvals**, and the record page has no Approve button.
- The record's approval state is "none".
- I tried two different approvers.

The process was built through the API. Its settings page shows "Please configure the criteria" for the rule even though the rule is saved. So this may be caused by how the process was set up rather than by a product bug. To test it properly, the process needs to be built on the settings screen.

**Evidence**
- Screen run on 30 Nov.
- Workflow record 2917e016, blueprint record aec64fb2.
- Screenshots: evidence/ui/u7-wf.png, u8-bp-click.png (the Execute dialog), u14-value.png (the Mass Update dialog), u5-01.png (the form fills on pick).
- API runs r1 and w1.

---

## Draft 3: Low

**Title:** Lookup Fill | Fill settings are saved without any check (same target twice, wrong field type, system fields, missing fields)

**Steps:** Save Lookup A's fill list through the field API (`PUT /modules/{target}/fields/{lookup}`) with each of these. Each one is saved with 200:

| # | Fill setting saved | Should be |
|---|---|---|
| E-01 | Name → T Name **and** Secret → T Name, in the same lookup | refused (same target twice) |
| E-03 | City (text) → T Number; Multi Select → T Pick; Pick (A,B,C) → T Pick (A,B) | refused or warned (types don't match) |
| E-04 | Created Time → Created Time; Created By → Modified By; Code → T Auto (auto number) | refused (system or read-only field) |
| E-05 | → `no_such_field`; `no_such_src` → T Text | refused (field doesn't exist) |
| E-06 | Name → Lookup B; Name → Lookup A (itself) | refused |

**Expected:** The server refuses fill settings that can never work, with a clear message.

**Note:** Import copes with the bad settings at run time:
- Mismatched types are skipped with a message, for example "Not filled from lk_b: 'C' is not one of the allowed picklist values" (I-09).
- System and auto-number fields are left unchanged.

So the problem is that the settings are accepted at all. I haven't yet checked whether the settings screen blocks these choices. That check is next, and the draft will be updated with its result.

---

## Draft 4: High, needs your decision first

**Title:** Lookups | Deleting a record also deletes every record that points to it through a custom lookup, and restoring it doesn't bring them back

**Steps**
1. Six QA LF Target records point to **QA LF Src Two** through Lookup A or Lookup B.
2. Delete **QA LF Src Two** (`DELETE /modules/{source}/records/{id}` → 204).
3. Open the target records.
4. Restore QA LF Src Two from the Recycle Bin.

**Actual**
- All 6 target records are gone. They return 404 and are in the Recycle Bin in the same deletion group as the source record.
- No warning says linked records will be deleted.
- After restoring only the source, the 6 target records stay in the Recycle Bin.

**Why it matters for NDC:** In Tasks, both "Agency" and "Related To" are custom lookups to Agency. If this applies to them, deleting one Agency would also delete all of its Tasks.

**Zoho:** Zoho's help says deleting a record deletes its child records, for example an account's contacts and deals. Zoho community answers say custom-module lookups don't always do this. So it isn't confirmed whether this is a bug or matches Zoho.

**Decision needed:** File it as a bug, or check live Zoho first? We could also ask for a warning before the delete, and for restoring the parent to bring its children back.

---

## Notes (no draft)

- **Which lookup wins differs between screen and import.** On screen the last lookup chosen wins: B then A gives A's values (U-07). On import Lookup A always wins (I-03). I'd add this to NDC-3383 as a comment.
- **Typing a value, then choosing the lookup, overwrites what was typed,** both on screen (U-05) and in import update mode (I-07). That's normal for this kind of feature; it's not a bug.
- **A value in the import file beats the fill** (I-04). With "Skip empty" off and an empty cell, the fill still writes the field (I-08). Both are reasonable.
- **Editing the source later doesn't change values already filled** (A-01). They're a snapshot, and that's consistent.
- **The 1,000-row import passed.** All 1,000 rows were filled correctly, and it took 9 min 15 s. While it ran, the import status showed "processing" with 0 created; the counters only change at the end.

## Results so far

| ID | Case | Result |
|---|---|---|
| E-01..E-06 | Fill settings validation (API) | FAIL: Draft 3 |
| E-02 | The same target in two lookups | FAIL: NDC-3383 |
| R-01..R-06 | API create and update | FAIL: Draft 2 |
| W-01 | Mass update (API and screen) | FAIL: Draft 2 |
| W-02 | Clone | NOT RUN: no clone endpoint found |
| W-03 | Workflow field update (record created on screen) | FAIL: Draft 2 |
| BP-01 | Blueprint transition run on screen | FAIL: Draft 2 |
| AP-01 | Approval process sets the lookup after approval | BLOCKED by Draft 5: no approval request is created, even with a process built on the settings screen |
| I-01, I-02, I-05, I-06, I-06b | Import: one lookup, same record twice, empty source, no match | PASS |
| I-03 | Import: two different records | FAIL: NDC-3383 |
| I-04, I-07, I-08 | Import: file value, update mode, Skip empty | PASS (see notes) |
| I-09 | Import: mismatched types and system fields | PASS: skipped with a message |
| I-10 | Import of 1,000 rows | PASS |
| U-01, U-02 | Screen: choose a record, then change it | PASS |
| U-03 | Screen: change to a record with empty fields | FAIL: Draft 1 |
| U-05, U-07 | Screen: typed value; which lookup wins | PASS (see notes) |
| A-01 | Source edited later | PASS (snapshot) |
| A-02 | Source deleted | FAIL?: Draft 4, decision needed |
| Still to run | Clearing the lookup with ×; saving with both lookups set; Quick Create; settings-screen checks | — |
| Not run | Mobile apps; permission cases (need a restricted profile) | — |

---

## Draft 5: High, NOT FILED (found while testing the approval case of Draft 2)

**Title:** Approval Process | A record goes to "Pending approval" but no approval request is created, so nobody can approve or reject it

**Set up (all on the settings screen):** In **Settings → Process Management → Approval Processes → New**, create the process "QA LF AP screen-built":
- Module **QA LF Target**, run on **Create**.
- Rule: **Name starts with "QA LF AP2"**.
- Approver Level 1: **Users → ndc-staging-owner**.
- Stage 1 action: **Update Fields → Lookup A = QA LF Src One Renamed**.
- Process admin: **ndc-staging-owner**.
- Click **Save**. The process is saved and active.

**Steps**
1. Create a QA LF Target record named **QA LF AP2 screen** from the Create form.
2. Open the record, then open **My Approvals**.

**Actual**
- The record shows **Pending approval**, but there's no Approve or Reject button on it.
- It isn't listed in **My Approvals**, and the module's "Approve QA LF Target" page is empty.
- The approval API for the record returns state "none", with no approval instance and canApprove false.
- So the record is stuck: it can't be approved or rejected, and the field update after approval never runs.
- The same happened with 6 earlier records: 2 created on screen and 4 through the API, under the earlier process I had built through the API. I tried two different approvers.

**Expected:** When a record enters the process, an approval request is created for the approver. It appears in My Approvals with Approve and Reject on the record.

**Note:** The newest request in the approval queue (`/workflow/approvals/queue`) was submitted on **28 Nov 2026, 19:47 UTC**. No request has been created since then, which suggests approvals may be broken for every module, not just this one. I haven't checked this on a standard module such as Leads, because that needs a test process on a shared module. Can I?

**Evidence**
- Record d86c1d2f (QA LF AP2 screen).
- Image: evidence/ap-stuck-pending.png (the record page with "Pending approval" and no Approve button).
- Process QA LF AP screen-built; API check run ap9.
