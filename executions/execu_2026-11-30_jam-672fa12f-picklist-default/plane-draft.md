# Plane draft — Jam 672fa12f (30 Nov 2026) — FILED 30 Nov as NDC-3385 (CRM, Sprint 18, Bug, Modules & Fields, 2 images, Jam link)

Project NDC · Module CRM · Environment NDC-Staging (staging-crm.taviportal.com) · Edge 158, Windows 10
Jam: https://jam.dev/c/672fa12f-d9da-4bc6-b520-7d56d372a55b
Related: NDC-2806 (Global Sets spec), NDC-2870 (Global Sets gaps; this one is not listed there). No duplicate found in Plane.

---

## Draft — Low

**Title:** Modules and Fields | A pick list that uses a global set has no option to set a default value

**Steps**
1. Open **Settings → Modules and Fields → Leads** and open a layout.
2. Drag in a **Pick List** field and type its own values, for example 1, 2 and 3.
3. Open **Edit Properties → Advanced**. Each value has a ☆ for setting it as the default. Set **2** as the default.
4. Drag in another **Pick List** field.
5. Open **Edit Properties → Advanced → Global Set** and choose **Colors**.
6. Look at the options list. Try to set **purple** as the default.

**Actual:** The values from the global set are listed without the ☆, so no value can be set as the default.
- The field is saved with no default (`POST /modules/{leads}/fields`: `pick_list_7` has no `default_value`, while `pick_list_6` has `default_value: "2"`).
- On **Create Lead**, Pick List 6 starts on "2" but the global-set field starts empty.

**Expected:** A pick list that uses a global set shows the ☆ on its values too, so the admin can choose a default.

The server already supports this. Creating the same field through the API with `global_set_id` = Colors and `default_value: "purple"` is saved (201), and new records start with "purple". So only the screen is missing the option.

**Evidence**
- Jam 0:36: Pick List 6 with its own values shows ☆ on each one.
- Jam 0:52: Pick List 7 with the Industry set shows no ☆.
- Jam 1:02: Pick List 7 with the Colors set shows no ☆.
- Jam 1:09: the request that creates the fields (bodies as above).
- Jam 1:31: the Create Lead form with Pick List 6 preselected on 2.
- Staging API check on 30 Nov, in test module QA LF Target: field `j2_gs_default` (Colors set, default "purple") returned 201, and a new record has `j2_gs_default` = purple.

**Images:** evidence/1-own-values-star-shown.jpg (Jam 0:36) and evidence/2-global-set-no-star.jpg (Jam 1:02).

---

## Not in this bug

The Jam's **Status 7** is a **Status** field, which comes with 16 ready-made values. It also has no ☆, but that is intended: the server refuses a default on Status fields with `400 DATATYPE_DEFAULT_VALUE_UNSUPPORTED`, "A default value is supported on text, pick list and checkbox fields, not on 'status'". Whether Status fields should allow a default is a question for the product owner.

Zoho was not checked live.

---

## Draft 2: Low, FILED 30 Nov as NDC-3386 (CRM + Desk modules, Sprint 18, 2 images, Jam link)

**Title:** Modules and Fields | Pick list fields created by the system (with ready-made values) have no option to set a default value, in CRM and Desk

**Environment:** NDC-Staging, both CRM and Desk, Settings → Modules and Fields. Recorded in CRM (Leads) in Jam https://jam.dev/c/672fa12f-d9da-4bc6-b520-7d56d372a55b.

**Applies to:** every pick list field that the system creates with its own ready-made values, in CRM and Desk. Examples:
- **CRM:** a **Status** field dragged in from New Fields, which comes with 16 values (No Answer, Busy, Switched Off, …).
- **Desk Tickets:** the system pick lists Status, Priority, Channel, Classification, Language, Category and Sub Category.

**Steps**
1. Open **Settings → Modules and Fields** and open a module and layout:
   - in CRM, for example Leads, then drag in a **Status** field
   - in Desk, for example Tickets, then open a system pick list such as **Priority** or **Status**
2. Open **Edit Properties → Advanced**.
3. Try to set one of its values as the default, for example **Busy** in CRM or **Medium** in Desk.

**Actual**
- The values are listed without the ☆ that a normal pick list has, so no value can be set as the default.
- On the Create form the field starts empty.
- The server also refuses it for the Status type. Creating a Status field through the API with `default_value: "Busy"` returns `400 DATATYPE_DEFAULT_VALUE_UNSUPPORTED`: "A default value is supported on text, pick list and checkbox fields, not on 'status'."

**Expected:** In both CRM and Desk, pick list fields created by the system can have a default value, like a pick list the admin creates: through the ☆ on its values, and through the API.

**Evidence**
- Jam 0:18: CRM Status 7, with its 16 ready-made values and no ☆.
- Jam 0:36: Pick List 6, the admin's own values, with the ☆ shown.
- Jam 1:09: field create request: `status_7` is saved with no `default_value`.
- Jam 1:31: on Create Lead, Status 7 is empty.
- Staging API check on 30 Nov: a Status field with a default was refused with the 400 above.
- Desk Tickets system pick lists (read from the fields API): status, priority, channel, classification, language, category, sub_category and others.

**Images:** evidence/3-status-field-no-star.jpg (Jam 0:18), evidence/1-own-values-star-shown.jpg (Jam 0:36).

**Note:** Related to NDC-3385, which covers global-set pick lists. Zoho CRM and Zoho Desk let admins set a default on their pick lists; Zoho was not checked live.
