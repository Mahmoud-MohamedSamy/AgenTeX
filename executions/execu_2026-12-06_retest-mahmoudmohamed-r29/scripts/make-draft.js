// Builds plane-draft.json, plane-draft.html and report.html for retest round r28 (30 Nov 2026).
const fs = require('fs'), path = require('path'); const R = path.join(__dirname, '..');
const ENVC = 'Environment: staging-crm.taviportal.com, tenant NDC-Staging, Microsoft Edge (Chromium) + API; account: ndc-staging-owner (owner)';
const ENVD = 'Environment: staging-desk.taviportal.com, tenant NDC-Staging, Microsoft Edge (Chromium) + API; account: ndc-staging-owner (owner)';
const ENVB = 'Environment: staging-crm.taviportal.com and staging-desk.taviportal.com, tenant NDC-Staging, Microsoft Edge (Chromium) + API; account: ndc-staging-owner (owner)';
const li = a => a.map(x => `<li>${x}</li>`).join('');
const FX = 'Test modules: QA RT28 FX (CRM) and QA RT28 FX Desk (Desk), made for this retest.';
const items = [
 { n: 1, ticket: 'NDC-3182', id: '121adfcd-630b-4f39-8bc1-cd6f2b4504f4', priority: 'Urgent', module: 'CRM', title: 'CRM Automation | items show a module ID instead of the module name', verdict: 'FAIL', to: 'Bug', env: 'Environment: ndc-crm.anyware.software (production), owner account, read-only (API GET only; browser with every write request blocked), Microsoft Edge (Chromium)', method: 'API (GET) + manual browser, read-only',
   checked: ['Staging (staging-crm, NDC-Staging): no automation item points to a missing module; the five items exist only on production.',
             'Production: module a26a20be-8b90-49cc-9af4-99dde65a4a54 → 404.'],
   still: ['All five items still point to a26a20be… and are still Active: workflow rule "Send Email to Manager", assignment rule "Assign New Lead", action "Send Mail", approval process "Add New Company", review process "Review Leads Info".',
           'Expected a module name, or a clear "Deleted module" with the item not running; actual: all 5 list pages and all 5 item pages show the raw ID a26a20be-8b90-49cc-9af4-99dde65a4a54, and the workflow rule reads "This rule will be executed when a record in a26a20be-… is created or edited."',
           'If the fix is not deployed to production yet, please say so in the ticket; nothing was changed on production.'] },
 { n: 2, ticket: 'NDC-3216', id: 'deff5542-9e6c-44ce-b799-35fed131f342', priority: 'High', module: 'CRM', title: 'Formula field | Typing in the Expression box removes every space', verdict: 'PASS', to: 'Done', env: ENVC, method: 'Manual browser (layout builder, typed key by key) + API',
   checked: ['Typed concat(qa_text, " ", "High value") in the Expression box → kept exactly, with every space.',
             'Saved the layout → field definition stores concat(qa_text, " ", "High value").',
             'Record with QA Text "ab" → "ab High value".'] },
 { n: 3, ticket: 'NDC-3217', id: 'ddcc27a0-d23f-4240-b615-bb61d782a395', priority: 'High', module: 'CRM', title: 'Formula field | Formulas are not recalculated after a workflow rule or blueprint transition', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['CRM workflow rule (on create, Field Update qa_num = 7), record created with 1 → qa_num 7, Double 14.',
             'CRM blueprint transition Open → Closed asking QA Num, run with 7 → Closed, qa_num 7, Double 14 (the part not retested on 24 Nov).',
             'Desk workflow on QA RT28 FX Desk → 7 / 14.',
             'Desk Tickets blueprint Open → On Hold asking Priority, formula priority = "High": before low / false, after On Hold, High, <strong>true</strong>.'] },
 { n: 4, ticket: 'NDC-3218', id: '30ddbf7f-6a00-422b-92ae-0fa63f6e2f68', priority: 'High', module: 'CRM', title: 'Formula field | A field used in a formula can be deleted without warning', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['Number field QA K4 and formula fx_k4 = qa_k4 + 1 (record 5 → 6).',
             'Usage check of QA K4 → lists formula_fields: fx_k4 "QA RT28 fx_k4".',
             'Delete QA K4 → <strong>409 FIELD_IN_USE_BY_WORKFLOW</strong> "\"qa_k4\" is used by formula field(s): QA RT28 fx_k4. Remove the field from those before deleting it." Field and formula unchanged.',
             'Same on Desk.'] },
 { n: 5, ticket: 'NDC-3275', id: 'd1bffafc-f9f9-4858-a014-d61dd5583f77', priority: 'High', module: 'CRM', title: 'Modules and Fields | A record cannot be edited when its layout has a Rollup Summary field', verdict: 'PASS', to: 'Done', env: ENVB, method: 'Manual browser (Edit form) with network capture',
   checked: ['CRM QA FX Matrix, record "QA FX matrix - edge values" (same as the ticket): Edit → change In URL → Save → PATCH 200, "Record updated successfully", value kept after reload. No rollup error.',
             'Desk QA FX Matrix Desk, same record: PATCH 200, value kept after reload. No rollup error.',
             'The form still sends in_rollup_summary in the PATCH body; the server now ignores it.',
             'In URL restored to http://a.b on both records.'],
   observation: 'Desk: the save of this record (about 600 formula fields) took about 40 s, so the screen showed "Request timed out after 30s. Please try again." although the record was saved. Not part of this ticket.' },
 { n: 6, ticket: 'NDC-3219', id: 'f3c68b87-63a6-4569-bdf8-79143d867c75', priority: 'Medium', module: 'CRM', title: 'Formula field | Existing records keep the old result after the expression changes', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['Record QA Num 4, Double = qa_num * 2 → 8.', 'Expression changed to qa_num * 3 → existing record <strong>12 within 20 s</strong> (still 12 at 60 s), no edit of the record.',
             'New formula Times5 = qa_num * 5 added → existing record 20.', 'Same on Desk.'] },
 { n: 7, ticket: 'NDC-3220', id: '8819c8bc-5fb4-46d4-8cde-c95808c00b15', priority: 'Medium', module: 'CRM', title: 'Formula field | Lookup, user and department fields give the id instead of the name', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['concat(qa_account) → "QA RT28 Acc".', 'concat(qa_user) → "ndc-staging-owner".', 'Desk Tickets concat(department) → "Customer Support".', 'Same lookup and user results on Desk.'] },
 { n: 8, ticket: 'NDC-3221', id: '10f9c10c-aa3b-4a9a-9411-507fcd506049', priority: 'Medium', module: 'CRM', title: 'Formula field | Multi-select, multi-select lookup, address and location read as empty', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['concat(qa_msel) with A, C → "A; C"; len → 4.', 'concat(qa_accs) → "QA RT28 Acc".', 'concat(qa_address) → "1 Nile St, Cairo, Egypt".', 'concat(qa_loc) → "30.04, 31.23".', 'Same on Desk.'],
   notChecked: 'Map, File Upload, Image Upload and Camera (added in the 24 Nov comment) were not part of this check.' },
 { n: 9, ticket: 'NDC-3222', id: '65cb9157-cf39-4f72-9b5d-cf4ef69990c1', priority: 'Medium', module: 'CRM', title: 'Formula field | The return type is not enforced, and the builder does not save one', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API + manual browser (layout builder)',
   checked: ['Return type number with upper(qa_text) → <strong>refused 400 DATATYPE_FORMULA_RETURN_KIND_MISMATCH</strong>.',
             'Return type date with qa_num + 1 → value empty (not 5).',
             'Layout builder › Formula › Advanced now has RETURN TYPE (Not set / Text / Number / True-false / Date); a formula saved with Text stores return_kind "string".', 'Same API results on Desk.'] },
 { n: 10, ticket: 'NDC-3223', id: '4295ce3f-0342-4afd-980d-3d476975bb0e', priority: 'Medium', module: 'CRM', title: 'Formula field | Created Time and Created By are blank on create', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['text(created_at) → "30 Nov 2026 09:40" right after create.', 'concat(created_by) → "ndc-staging-owner" right after create.', 'Same on Desk.'] },
 { n: 11, ticket: 'NDC-3273', id: '75945abf-fa00-4be9-8a42-52fdd6b10aef', priority: 'Medium', module: 'CRM', title: 'Formula field | The + operator joins text instead of adding numbers', verdict: 'FAIL', to: 'Bug', env: ENVB, method: 'API',
   checked: ['Formulas with return type Number: pick list + 1, date + 1, date-time + 1, auto number + 1, email + 1, text + 1.',
             'Filled record → all now <strong>empty</strong> (text is no longer joined, e.g. no more "2026-11-241").', 'Control qa_num + 1 → 5.'],
   still: ['Step 1 (save): expected the formula to be refused because the field is not a number (as Zoho does), actual <strong>201 — all six formulas are accepted</strong>.',
           'Date + 1 with 2026-11-30: expected refused or 2026-12-01, actual empty.',
           'On a record where those fields are empty the same formulas give 1.'] },
 { n: 12, ticket: 'NDC-3274', id: 'd74497ad-c0fc-4acb-a044-d1df0c66b7e6', priority: 'Medium', module: 'CRM', title: 'Formula field | A User field filled by its default value is read as empty', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['Record created without QA User (filled with ndc-staging-owner by default) → if(isblank) "set", isblank false, len 17, concat "ndc-staging-owner".', 'User picked by hand → same.', 'Desk → same.'] },
 { n: 13, ticket: 'NDC-3276', id: 'ca2c2882-1d3f-4921-95b1-1daea2bc49d2', priority: 'Medium', module: 'CRM', title: 'Import | A Lookup column cannot be matched by the record name', verdict: 'FAIL', to: 'Bug', env: ENVC, method: 'API + manual browser (import wizard)',
   checked: ['Accounts "Anyware Software" and "QA RT28 Acc" both exist.'],
   still: ['API import into QA RT28 FX (Name, QA Account → lookup): 0 valid rows, created 0, "No existing record matches \'Anyware Software\'." and "No existing record matches \'QA RT28 Acc\'."',
           'Import wizard into QA FX Matrix (Name, In Lookup → In Lookup): Review shows "In Lookup — No matching record — 2", "None of the rows can be imported", Submit disabled.'] },
 { n: 14, ticket: 'NDC-3228', id: 'e5a68c1d-7deb-4722-a71a-f7ddb737742e', priority: 'Medium', module: 'Desk', title: 'Formula field | Desk assignment rules do not accept formula fields in conditions', verdict: 'PASS', to: 'Done', env: ENVD, method: 'API + manual browser (rule editor)',
   checked: ['Direct rule with Subject starts with "QA RT28 I8" AND QA RT28 fx_rt28_hi = true → <strong>saved (201)</strong>.',
             'Rule editor: the field picker lists the ticket formulas; the condition shows "QA RT28 fx_rt28_med is Yes".',
             'Direct switch turned on for the test (then off again): Medium ticket #7746 → auto-assigned by "QA RT28 formula criteria"; Low ticket #7747 → not assigned.'],
   observation: 'A formula created a moment before was refused with unknown_field for about a minute, then accepted.' },
 { n: 15, ticket: 'NDC-3136', id: '76736d0c-8398-4462-9426-313a0338b2a3', priority: 'Medium', module: 'Desk', title: 'Ticket Statuses | Changing a status type does not update the SLA', verdict: 'PASS', to: 'Done', env: ENVD, method: 'API',
   checked: ['NDC-3202 no longer blocks: SLA "QA RT28 SLA" (Customer Support, response 1 h, resolution 4 h) applied on create.',
             'Status "QA RT28 Dist" (type Open) with 3 tickets: A with a running SLA, B and C owned by the owner.',
             '→ Closed: closed time set on A and B, workload 7 → 5, SLA stops at once (resolution met, first response cancelled).',
             '→ On Hold: SLA paused at once, closed time cleared, workload back to 7.',
             '→ Open: SLA runs again from the paused time (3566 → 3398 s over 3 min).',
             'Control ticket moved by hand Open → Closed → On Hold → Open: same SLA results.'] },
 { n: 16, ticket: 'NDC-3224', id: 'c2e0ae8d-448e-415b-b71b-855f29c7c5ac', priority: 'Low', module: 'CRM', title: 'Formula field | text() of a date-time shows UTC', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['QA DT = 30 Nov 2026 23:30 Cairo → text() "30 Nov 2026 23:30" (organisation time, readable).', 'text() of a date still "2026-11-30" (not part of this ticket).', 'Same on Desk.'] },
 { n: 17, ticket: 'NDC-3225', id: '3cff4e8d-abcb-4579-8f32-692c48467568', priority: 'Low', module: 'CRM', title: 'Formula field | min() treats an empty field as 0', verdict: 'PASS', to: 'Done', env: ENVB, method: 'API',
   checked: ['QA Num 4, QA Dec 2, QA Num2 empty → min(qa_num, qa_num2) = 4, avg = 3, max = 4.', 'Same on Desk.'] },
 { n: 18, ticket: 'NDC-3226', id: 'f8297c64-21a8-4268-999b-ffb3161de20a', priority: 'Low', module: 'CRM', title: 'Formula field | Layout builder shows raw server messages and names only the first', verdict: 'PASS', to: 'Done', env: ENVC, method: 'Manual browser (layout builder)',
   checked: ['Empty expression → "A formula field needs an expression before the layout can be saved." under the box; Save → "Cannot save. Fix these formulas first: Formula 2 needs an expression".',
             'Two broken formulas → "Cannot save. Fix these formulas first: Formula 2: Missing a closing ")".; Formula: Unexpected character \'#\' at position 7." (both named).',
             'concat(,"a") → marked invalid while typing: "Missing argument before \',\' at position 7."'] },
 { n: 19, ticket: 'NDC-3227', id: 'c4486998-6e43-4387-a803-f91d9a3bfd63', priority: 'Low', module: 'CRM', title: 'Formula field | Pick-list rename breaks formulas; same-version layout saves both accepted', verdict: 'PARTIAL', to: 'Bug', env: ENVC, method: 'API + manual browser (layout builder)',
   checked: ['Same-version layout saves: first save 200, second save with the old version → <strong>409 LAYOUT_VERSION_CONFLICT</strong> ✓.',
             'Expression box in error → aria-describedby="formula-expression-error" pointing to the message ✓.'],
   still: ['Pick-list rename (Layout builder › QA Pick › Edit Properties › Options, Navy → Teal, Save): expected a warning or the formula updated, actual the formula still reads qa_pick = "Navy", no warning; stored values were renamed to Teal, so the old record keeps a stale true and a new Teal record gives false.'] },
 { n: 20, ticket: 'NDC-3051', id: '4cc288d6-9126-4bbb-9ef9-9e143964a755', priority: 'Low', module: 'Desk', title: 'Data Backup | An expired backup gives "not finished" as the reason', verdict: 'PASS', to: 'Done', env: ENVD, method: 'API + manual browser',
   checked: ['Backup 01a1f83b (expired 27 Nov 09:14 UTC) → status expired, restorable false, <strong>restore_unavailable_reason BACKUP_EXPIRED</strong>.',
             'Setup › Data Backup → the row shows "Backup expired … Expired" and no Restore button.'] }
];
items.forEach(it => it.imgs = [`${it.ticket}-retest-${it.verdict}.png`]);
const asList = x => Array.isArray(x) ? li(x) : `<li>${x}</li>`;
const comment = it => `<p><strong>Retest ${it.verdict} — 30 Nov 2026</strong>${it.to ? ' → moved to ' + it.to : ' (state not changed)'}<br>${it.env}<br>Method: ${it.method}${/Formula/.test(it.title) ? '<br>' + FX : ''}</p><p>Checked:</p><ul>${li(it.checked)}</ul>` +
  (it.still ? `<p>${it.verdict === 'BLOCKED' ? 'Why blocked:' : 'Still failing:'}</p><ul>${asList(it.still)}</ul>` : '') + (it.notChecked ? `<p>Not checked: ${it.notChecked}</p>` : '') + (it.observation ? `<p>Note: ${it.observation}</p>` : '') + `<p>Evidence: ${it.imgs.join(', ')} (attached)</p>`;
const cleanup = ['CRM module "QA RT28 FX" (fields, formulas, 10 records, workflow rule QA RT28 WF, blueprint QA RT28 BP, import sessions) → delete module',
  'Desk module "QA RT28 FX Desk" (records, workflow rule, blueprint) → delete module', 'CRM account "QA RT28 Acc" (and its Desk copy db200b67) → delete',
  'Desk Tickets: formula fields fx_rt28_hi, fx_rt28_dept, fx_rt28_med; assignment rule "QA RT28 formula criteria"; blueprint "QA RT28 BP Tickets" → delete',
  'Desk SLA policy "QA RT28 SLA" → delete', '17 Desk tickets "QA RT28 …" (#7740–#7747 and the SLA / status tickets) → delete',
  'Ticket status "QA RT28 Dist" → remove from the status list (after its tickets are deleted)', 'Recycle Bin: purge QA RT28 items',
  'Already restored: Desk Direct Assignment switch back OFF; QA FX Matrix "edge values" In URL back to http://a.b (CRM + Desk)'];
fs.writeFileSync(R + '/plane-draft.json', JSON.stringify({ round: 'r28', date: '2026-11-30', items: items.map(it => ({ ticket: it.ticket, workitem_id: it.id, verdict: it.verdict, state_to: it.to, comment_html: comment(it), attach: it.imgs })), cleanup }, null, 1));
const img = f => 'data:image/png;base64,' + fs.readFileSync(R + '/screenshots/annotated/' + f).toString('base64');
const color = v => v === 'PASS' ? '#1f7a4d' : v === 'BLOCKED' ? '#6b7280' : v === 'PARTIAL' ? '#b45309' : '#b42323';
const css = `body{font:15px/1.5 "Segoe UI",sans-serif;max-width:1180px;margin:24px auto;padding:0 16px;color:#111827}h1{font-size:24px}table{border-collapse:collapse;width:100%}td,th{border-top:1px solid #e5e7eb;padding:6px 8px;text-align:left;vertical-align:top}.card{border:1px solid #e5e7eb;border-radius:8px;padding:16px;margin:18px 0}.pill{color:#fff;border-radius:4px;padding:2px 8px;font-size:13px;font-weight:600}.cm{background:#f9fafb;border:1px solid #e5e7eb;border-radius:6px;padding:10px 14px}img{max-width:100%;border:1px solid #e5e7eb;margin-top:8px}`;
const counts = items.reduce((a, it) => (a[it.verdict] = (a[it.verdict] || 0) + 1, a), {});
const rows = items.map(it => `<tr><td>${it.n}</td><td>${it.ticket}</td><td>${it.priority}</td><td>${it.module}</td><td>${it.title}</td><td><span class="pill" style="background:${color(it.verdict)}">${it.verdict}</span></td><td>${it.to ? '→ ' + it.to + ' + comment + image' : 'comment + image only'}</td></tr>`).join('');
const cards = items.map(it => `<div class="card"><h2>${it.ticket} <span class="pill" style="background:${color(it.verdict)}">${it.verdict}</span></h2><p>${it.title}</p><p><b>State:</b> Ready For Test → <b>${it.to || 'no change'}</b> &nbsp; <b>Attach:</b> ${it.imgs.map(x => '<code>' + x + '</code>').join(', ')}</p><p><b>Comment as it will be posted:</b></p><div class="cm">${comment(it)}</div>${it.imgs.map(x => `<img src="${img(x)}">`).join('')}</div>`).join('');
const summary = `<table><tr><th>#</th><th>Ticket</th><th>Priority</th><th>Module</th><th>Title</th><th>Verdict</th><th>Plane action</th></tr>${rows}</table>`;
const head = `${counts.PASS || 0} PASS → Done · ${counts.FAIL || 0} FAIL + ${counts.PARTIAL || 0} PARTIAL → Bug · ${counts.BLOCKED || 0} BLOCKED (comment only)`;
fs.writeFileSync(R + '/plane-draft.html', `<!doctype html><html><head><meta charset="utf-8"><title>Plane draft r28</title><style>${css}</style></head><body><h1>Plane draft — retest r28 (30 Nov 2026), Mahmoud Mohamed</h1><p>${head}. Nothing below is posted until you approve.</p>${summary}${cards}<div class="card"><h2>Cleanup after posting</h2><ul>${li(cleanup)}</ul></div></body></html>`);
const obs = ['NDC-3275 (Desk): saving the "edge values" record (~600 formula fields) took ~40 s, so the form showed "Request timed out after 30s. Please try again." although it saved.',
  'NDC-3228: a Tickets formula created a moment before is refused as unknown_field for about a minute.', 'NDC-3275: the Edit form still sends in_rollup_summary (the server ignores it).',
  'A teammate\'s active Desk blueprint "test blueprint" (Customer Support, channel = web) and active direct rule "test" (Customer Support, priority = high, order 0) govern Customer Support tickets; tests used phone channel / Medium priority to avoid them. Not changed.',
  'The shared owner session was signed out twice (connection drop ~09:25 UTC, then again ~10:10 UTC — likely another sign-in on the owner account).'];
const sec = ['No passwords or tokens printed; API cards omit tokens.', 'Production (ndc-crm.anyware.software) opened read-only at the user request: API GET only; the browser blocked every write request (only a tenant-discovery POST at sign-in was blocked); nothing was changed.', 'The production password was pasted in the chat; it is kept only in the session scratchpad. Consider changing it.'];
fs.writeFileSync(R + '/report.html', `<!doctype html><html><head><meta charset="utf-8"><title>Retest r28 report</title><style>${css}</style></head><body><h1>Retest r28 — 30 Nov 2026 — Mahmoud Mohamed (CRM + Desk, NDC-Staging)</h1><p>20 tickets: ${head}. Owner account, Edge + API.</p>${summary}${cards}<div class="card"><h2>Observations</h2><ul>${li(obs)}</ul></div><div class="card"><h2>Cleanup — done 30 Nov 2026 (verified zero on CRM and Desk)</h2><ul>${li(cleanup)}</ul><p><b>Result:</b> deleted 17 tickets, 3 Tickets formulas, assignment rule, Tickets blueprint, SLA policy, both accounts, 2 workflow rules, Desk blueprint, both QA RT28 modules (CRM blueprint went with its module, now 404); status QA RT28 Dist removed from the Status field values (42 statuses, as before); Recycle Bin purged (104 Desk + 129 CRM + 1 blueprint item). Direct switch off. Left: an unsubmitted import session in QA FX Matrix (no records imported). Saved sign-in states and production credentials deleted.</p></div><div class="card"><h2>Security notes</h2><ul>${li(sec)}</ul></div></body></html>`);
console.log('ok', head);
