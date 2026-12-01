// Builds API cards (screenshots/raw/card-*.png) for r28 retest evidence.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = '30 Nov 2026';
const cards = {
 '3217': { title: 'NDC-3217 · formula fx_wf = qa_num * 2 after automation', host: 'staging-crm + staging-desk', rows: [
   ['CRM workflow', 'Rule "QA RT28 WF set num": on create, Field Update qa_num = 7\nPOST record "QA RT28 WF rec" qa_num 1', 'qa_num 7 · fx_wf 14', 'ok'],
   ['CRM blueprint', 'Blueprint "QA RT28 BP" Open→Closed, transition asks qa_num\nPOST …/blueprint-transitions/t1 {qa_num: 7}', '200 · qa_status Closed · qa_num 7 · fx_wf 14', 'ok'],
   ['Desk workflow', 'Same rule on QA RT28 FX Desk', 'qa_num 7 · fx_wf 14', 'ok'],
   ['Desk Tickets blueprint', 'Blueprint "QA RT28 BP Tickets" Open→On Hold asks Priority\nformula fx_rt28_hi = priority = "High"\nPOST /desk/tickets/{id}/blueprint-transitions/t1 {priority: High}', 'before: low / false\nafter: status On Hold · priority High · fx_rt28_hi true', 'ok']] },
 '3218': { title: 'NDC-3218 · delete a field used by a formula (QA K4 ← fx_k4 = qa_k4 + 1)', host: 'staging-crm + staging-desk', rows: [
   ['Usage check', 'GET /modules/{QA RT28 FX}/fields/{qa_k4}/usage', '200 · formula_fields: [{ field_name: fx_k4, label: "QA RT28 fx_k4" }]', 'ok'],
   ['Delete', 'DELETE /modules/{QA RT28 FX}/fields/{qa_k4}', '409 FIELD_IN_USE_BY_WORKFLOW "qa_k4" is used by formula field(s): QA RT28 fx_k4. Remove the field from those before deleting it.', 'ok'],
   ['After', 'GET fields', 'qa_k4 still active · fx_k4 = qa_k4 + 1 unchanged', 'ok'],
   ['Desk', 'Same on QA RT28 FX Desk', 'usage lists fx_k4 · DELETE 409 (same message)', 'ok']] },
 '3219': { title: 'NDC-3219 · existing records after the expression changes / a formula is added', host: 'staging-crm + staging-desk', rows: [
   ['Before', 'Record "QA RT28 full2" qa_num 4 · fx_dbl = qa_num * 2', 'fx_dbl 8', 'info'],
   ['Change expression', 'PUT field fx_dbl expression qa_num * 3 (07:41:50 UTC)', '200', 'info'],
   ['New formula', 'POST field fx_x5 = qa_num * 5', '201', 'info'],
   ['+20 s', 'GET record', 'fx_dbl 12 · fx_x5 20', 'ok'],
   ['+60 s', 'GET record', 'fx_dbl 12 · fx_x5 20', 'ok'],
   ['Desk', 'Same on QA RT28 FX Desk', '8 → 12, x5 = 20 within 20 s', 'ok']] },
 '3220': { title: 'NDC-3220 · lookup, user and department in a formula', host: 'staging-crm + staging-desk', rows: [
   ['Lookup', 'fx_lookup = concat(qa_account) · QA Account = QA RT28 Acc', '"QA RT28 Acc"', 'ok'],
   ['User', 'fx_user = concat(qa_user) · QA User = ndc-staging-owner', '"ndc-staging-owner"', 'ok'],
   ['Desk department', 'Tickets formula fx_rt28_dept = concat(department) · tickets #7740/#7741 in Customer Support', '"Customer Support"', 'ok'],
   ['Desk module', 'Same lookup + user formulas on QA RT28 FX Desk', '"QA RT28 Acc" · "ndc-staging-owner"', 'ok']] },
 '3221': { title: 'NDC-3221 · multi-select, multi-select lookup, address, location in a formula', host: 'staging-crm + staging-desk', rows: [
   ['Multi-select', 'concat(qa_msel) / len(qa_msel) · A, C', '"A; C" · 4', 'ok'],
   ['Multi-select lookup', 'concat(qa_accs) · [QA RT28 Acc]', '"QA RT28 Acc"', 'ok'],
   ['Address', 'concat(qa_address) · 1 Nile St, Cairo, Egypt', '"1 Nile St, Cairo, Egypt"', 'ok'],
   ['Location', 'concat(qa_loc) · 30.04, 31.23', '"30.04, 31.23"', 'ok'],
   ['Desk', 'Same five formulas on QA RT28 FX Desk', 'same values', 'ok']] },
 '3222': { title: 'NDC-3222 · return type enforced (API)', host: 'staging-crm + staging-desk', rows: [
   ['Number ← text', 'POST formula fx_num_text = upper(qa_text), return_kind number', "400 DATATYPE_FORMULA_RETURN_KIND_MISMATCH Formula for field 'fx_num_text' returns text, but its return type is 'number'.", 'ok'],
   ['Date ← number', 'fx_date_num = qa_num + 1, return_kind date · qa_num 4', '201 · value empty (null), not 5', 'ok'],
   ['Builder save', 'Formula saved from the layout builder with Return type = Text', 'field: expression concat(qa_text, " ", "High value") · return_kind "string"', 'ok'],
   ['Desk', 'Same on QA RT28 FX Desk', '400 mismatch · date formula empty', 'ok']] },
 '3223': { title: 'NDC-3223 · Created Time / Created By on create', host: 'staging-crm + staging-desk', rows: [
   ['Formulas', 'fx_cat = text(created_at) · fx_cby = concat(created_by)', '201', 'info'],
   ['Create record', 'POST "QA RT28 full2", read right after create (no edit)', 'fx_cat "30 Nov 2026 09:40" · fx_cby "ndc-staging-owner"', 'ok'],
   ['Desk', 'Same on QA RT28 FX Desk', '"30 Nov 2026 09:44" · "ndc-staging-owner"', 'ok']] },
 '3224': { title: 'NDC-3224 · text() of a date-time', host: 'staging-crm + staging-desk', rows: [
   ['Formula', 'fx_dt_text = text(qa_dt) · QA DT = 2026-11-30T21:30:00Z (23:30 Cairo)', '"30 Nov 2026 23:30"', 'ok'],
   ['Date (control)', 'fx_d_text = text(qa_date) · 2026-11-30', '"2026-11-30"', 'info'],
   ['Desk', 'Same on QA RT28 FX Desk', '"30 Nov 2026 23:30"', 'ok']] },
 '3225': { title: 'NDC-3225 · min() with an empty field', host: 'staging-crm + staging-desk', rows: [
   ['Inputs', 'QA Num 4 · QA Dec 2 · QA Num2 empty', '—', 'info'],
   ['min', 'min(qa_num, qa_num2)', '4 (blank skipped)', 'ok'],
   ['avg (control)', 'avg(qa_num, qa_dec, qa_num2)', '3', 'ok'],
   ['max', 'max(qa_num, qa_num2)', '4', 'ok'],
   ['Desk', 'Same on QA RT28 FX Desk', 'min 4 · avg 3', 'ok']] },
 '3273': { title: 'NDC-3273 · + on non-number fields (return type Number)', host: 'staging-crm + staging-desk', rows: [
   ['Save formulas', 'POST qa_pick + 1, qa_date + 1, qa_dt + 1, qa_auto + 1, qa_email + 1, qa_text + 1 (return_kind number)', 'all 201 — accepted, not refused', 'bad'],
   ['Filled record', 'Pick Green, Date 2026-11-30, DT, Auto RT-001, Email, Text "ab"', 'all empty (null) — text no longer joined', 'info'],
   ['Date + 1', 'qa_date + 1 with 2026-11-30', 'empty — no day added (expected: refused, or 2026-12-01)', 'bad'],
   ['Empty record', 'same formulas, inputs empty', '1 (blank counts as 0)', 'info'],
   ['Control', 'qa_num + 1 with 4', '5', 'ok']] },
 '3274': { title: 'NDC-3274 · User field filled by its default value', host: 'staging-crm + staging-desk', rows: [
   ['Default user', 'POST "QA RT28 default user" without qa_user → stored ndc-staging-owner', 'if(isblank) "set" · isblank false · len 17 · concat "ndc-staging-owner"', 'ok'],
   ['Picked user', 'POST "QA RT28 picked user2" with qa_user = owner', '"set" · false · 17', 'ok'],
   ['Desk', 'Same on QA RT28 FX Desk', '"set" · false · 17', 'ok']] },
 '3276': { title: 'NDC-3276 · import, Lookup column matched by account name', host: 'staging-crm', rows: [
   ['Accounts exist', 'Accounts: "Anyware Software" (87eaeea0…) · "QA RT28 Acc" (f7e48207…)', 'both found by API', 'info'],
   ['API import', 'QA RT28 FX: Name, QA Account → qa_account; rows Anyware Software / QA RT28 Acc / no-such', 'validate: 0 valid, 3 errors · status partially_completed · created 0', 'bad'],
   ['Errors', 'import session errors', "No existing record matches 'Anyware Software'. · No existing record matches 'QA RT28 Acc'.", 'bad'],
   ['UI import', 'QA FX Matrix: Name, In Lookup → In Lookup', 'Review: In Lookup · No matching record · 2 · Submit disabled', 'bad']] },
 '3136': { title: 'NDC-3136 · status type change on status "QA RT28 Dist" (3 tickets, SLA QA RT28 SLA 1 h / 4 h)', host: 'staging-desk', rows: [
   ['Start (Open type)', 'Ticket A (SLA), B + C owned by owner, channel phone', 'SLA running 3560 s / 14360 s · workload 7', 'info'],
   ['→ Closed +20 s', 'PUT /desk/ticket-statuses (type closed)', 'closed_at set on A and B · workload 5 · first response cancelled, resolution met', 'ok'],
   ['→ On Hold +20 s', 'type on_hold', 'SLA paused at once · closed_at cleared · workload 7', 'ok'],
   ['→ Open +30 s / +3 min', 'type open', 'running again: 3566 → 3398 s, 14193 → 14024 s', 'ok'],
   ['Control', 'Ticket moved by hand Open → Closed → On Hold → Open', 'same: met/cancelled → paused 3600 → running', 'ok'],
   ['Blocker', 'NDC-3202 (no SLA on new tickets)', 'SLA applied on create (08:12:30 UTC) — no longer blocks', 'ok']] },
 '3228': { title: 'NDC-3228 · Desk assignment rule with a formula condition', host: 'staging-desk', rows: [
   ['Save', 'POST /desk/assignment-rules · Subject starts with "QA RT28 I8" AND fx_rt28_hi = true', '201 (was 400 unknown_field)', 'ok'],
   ['Update', 'PUT rule · condition fx_rt28_med (priority = "Medium") = true', '200', 'ok'],
   ['Runs', 'Direct switch on briefly · ticket #7746 Medium / #7747 Low in Customer Support', '#7746 auto-assigned by "QA RT28 formula criteria" → owner · #7747 not assigned', 'ok'],
   ['Note', 'Formula created a minute earlier', 'first PUT 400 unknown_field; accepted ~1 min later', 'info']] },
 '3051': { title: 'NDC-3051 · expired backup', host: 'staging-desk', rows: [
   ['Backup', 'GET /desk/data/backups/01a1f83b…', 'status expired · expires_at 27 Nov 09:14 UTC · restorable false · restore_unavailable_reason BACKUP_EXPIRED', 'ok'],
   ['Page', 'Setup › Data Backup (/settings/data/backup)', 'row text: "Backup expired · Custom backup · System · 27/11/2026 11:14 AM … Expired" · no Restore button', 'ok']] },
 '3227': { title: 'NDC-3227 · stale layout save and pick-list rename', host: 'staging-crm', rows: [
   ['Tab 1 save', 'PUT layout rowVersion 2, description "tab 1"', '200 · rowVersion 3', 'ok'],
   ['Tab 2 save (stale)', 'PUT layout rowVersion 2, description "tab 2"', '409 LAYOUT_VERSION_CONFLICT This layout was changed by someone else since you opened it (current version 3).', 'ok'],
   ['Rename in builder', 'QA Pick option Navy → Teal (Edit Properties › Options), Save', 'stored values migrated (Navy record now Teal) · no warning', 'bad'],
   ['Formula after', 'fx_navy = qa_pick = "Navy"', 'expression still "Navy" · old record stale true · new Teal record false', 'bad']] },
 '3275': { title: 'NDC-3275 · edit a record whose layout has a Rollup Summary field', host: 'staging-crm + staging-desk', rows: [
   ['CRM', 'QA FX Matrix › "edge values" › Edit › In URL → http://qa-rt28.example › Save', 'PATCH 200 · toast "Record updated successfully" · value kept after reload', 'ok'],
   ['Body', 'PATCH body', 'still contains in_rollup_summary — server now ignores it', 'info'],
   ['Desk', 'QA FX Matrix Desk › same record › Edit › Save', 'PATCH 200 · value kept after reload; save took ~40 s → toast "Request timed out after 30s"', 'ok'],
   ['Restore', 'PATCH in_url = http://a.b (both)', '200', 'info']] },
 '3182': { title: 'NDC-3182 · automation items pointing to a deleted module (PRODUCTION, read-only)', host: 'ndc-crm.anyware.software (production, GET only)', rows: [
   ['Module', 'GET /modules/a26a20be-8b90-49cc-9af4-99dde65a4a54', '404 — module does not exist', 'info'],
   ['Workflow rule', 'GET /workflow/rules → "Send Email to Manager"', 'moduleId a26a20be… (missing) · isActive true', 'bad'],
   ['Assignment rule', 'GET /workflow/assignment-rules → "Assign New Lead"', 'moduleId a26a20be… · isActive true', 'bad'],
   ['Action', 'GET /workflow/actions → "Send Mail"', 'moduleId a26a20be… · isActive true', 'bad'],
   ['Approval process', 'GET /workflow/approval-processes → "Add New Company"', 'moduleId a26a20be… · isActive true', 'bad'],
   ['Review process', 'GET /workflow/review-processes → "Review Leads Info"', 'moduleId a26a20be… · isActive true', 'bad'],
   ['Screens', '5 list pages + 5 item pages opened (browser blocked every write request)', 'all 10 show the raw ID a26a20be-8b90-49cc-9af4-99dde65a4a54; no "deleted module" text', 'bad'],
   ['Staging', 'Same check on staging-crm', 'no items point to a missing module (the five items exist only on production)', 'info']] }
};
const BOX = {};
for (const [t, c] of Object.entries(cards)) {
  const f = path.join(__dirname, 'specs', 'card-' + t + '.json');
  fs.writeFileSync(f, JSON.stringify({ out: 'card-' + t + '.png', title: c.title, host: c.host, date: D, rows: c.rows }, null, 1));
  const o = execFileSync('node', [path.join(__dirname, 'apicard.js'), f]).toString(); const m = o.match(/\[\[.*\]\]/); BOX[t] = m ? JSON.parse(m[0]) : [];
}
fs.writeFileSync(path.join(__dirname, 'specs', 'card-boxes.json'), JSON.stringify(BOX)); console.log('cards', Object.keys(cards).length);
