# Plane draft — Jam 6ba9a457 (30 Nov 2026) — FILED 30 Nov as NDC-3383 (CRM module, Sprint 18, Bug, labels Modules & Fields + Import & Export, 3 images)

Project NDC · Module CRM · Environment NDC-Staging (staging-crm.taviportal.com) · Edge 158, Windows 10
Jam: https://jam.dev/c/6ba9a457-4102-45c1-ae56-f68ea07001fc
Related: NDC-3234 (Data Import | Apply the lookup's "Fill fields from the chosen record" to imported records)

---

## Draft — Medium

**Title:** Import | Two lookups that fill the same fields save a record with data from two different agencies

**Set up**
1. Open **Settings → Modules and Fields → Tasks → Standard layout**.
2. The layout has two lookup fields to the **Agency** module: **Related To** and **Agency**.
3. Open **Edit Properties → Advanced → Fill fields from the chosen record** on each one. Both fill the same five Task fields:

| Task field | Related To fills it from | Agency fills it from |
|---|---|---|
| Agency Name | Name | Name |
| Visit area | City Agency | City Agency |
| Contact Person | Company Owner | Contact Person Name |
| Phone | Phone Number | Phone Number |
| Country | Country | Country |

   The editor accepts this and saves it. Nothing warns that a field is already filled by the other lookup.

**Steps**
1. Go to **Tasks → Import Tasks** and upload a file with the columns Subject, Related To and Agency.
2. In one row, set **Related To** to one agency and **Agency** to a different agency. In the Jam, row "Test 10" has Related To = agency **123456** (Mahmoud Mohamed, Cairo) and Agency = agency **1234560** (Ahmed Hegazy, Tanta).
3. Map the columns, then click **Submit**.
4. Open the imported task.

**Actual:** The task mixes the two agencies:
- **Agency** = 1234560 and **Agency Code** = 1234560. Both belong to Ahmed Hegazy.
- **Agency Name** = Mahmoud Mohamed and **Visit area** = Cairo. Both belong to the other agency.

The Related To fill overwrote the Agency fill for every shared field. Nothing in the import tells the user this happened.

**Expected:**
The layout editor doesn't let a field be chosen as a fill target when another lookup in the same layout already fills it, and shows a clear message instead. Layouts that already have overlapping fill targets, like the Tasks Standard layout here, are flagged so they can be corrected.

**Evidence**
- Jam 0:06–0:20: both lookups' Fill fields lists, then the layout is saved. The save is `PUT /modules/{tasks}/layouts/{standard}` → 200.
- Jam 1:57: the import is run (`/import/{session}/execute` → 202).
- Jam 2:49–3:05: task "Test 10" shows Agency 1234560 with Agency Name Mahmoud Mohamed.
- Staging read on 30 Nov: task 51e09f57 has `agency` = d0821578 (Ahmed Hegazy, 1234560, Tanta) and `related_to` = 6d321183 (Mahmoud Mohamed, 123456, Cairo). Its saved values are `agency_name` = Mahmoud Mohamed, `visit_area` = Cairo, `agency_code` = 1234560 and `branch` = Tahrir.
- No console errors.

**Note:** The Agency lookup also lists the system field **Created Time** as a fill target. The imported task kept its own creation time, so this fill seems to be ignored. That is not confirmed, and it is not part of this bug.

**Images:** evidence/1-related-to-fill-fields.jpg, evidence/2-agency-fill-fields.jpg, evidence/3-test10-mixed-agencies.jpg (Jam frames 0:09, 0:18, 2:55)
