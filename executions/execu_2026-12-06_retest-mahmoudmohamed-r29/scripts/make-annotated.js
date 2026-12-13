// Builds annotated evidence specs for r28 from the API cards (+ UI screenshots) and renders them with annotate.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const S = path.join(__dirname, 'specs');
const BOX = JSON.parse(fs.readFileSync(path.join(S, 'card-boxes.json'), 'utf8'));
const CARD = t => JSON.parse(fs.readFileSync(path.join(S, 'card-' + t + '.json'), 'utf8'));
const CRM = 'staging-crm.taviportal.com · NDC-Staging · owner · Edge + API', DESK = 'staging-desk.taviportal.com · NDC-Staging · owner · Edge + API', BOTH = 'staging-crm + staging-desk.taviportal.com · NDC-Staging · owner · API (+ Edge)';
const T = {
 '3182': { title: 'CRM Automation | items show a module ID instead of the module name', verdict: 'FAIL', env: 'ndc-crm.anyware.software (PRODUCTION) · owner · read-only (GET only, writes blocked) · Edge + API',
   exp: ['—', 'Module name, or "Deleted module" and not Active', 'same', 'same', 'same', 'same', 'Name or "Deleted module" shown', '—'],
   ui: [{ img: 'prod-3182-ar-list.png', caption: 'Production › Assignment Rules list: Module column shows the ID', crop: [292, 176, 1104, 104], boxes: [{ b: [530, 236, 805, 266], n: 'A', kind: 'FAIL' }] },
        { img: 'prod-3182-wf-item.png', caption: 'Production › Workflow rule "Send Email to Manager": header and WHEN sentence show the ID', crop: [240, 60, 1040, 270], boxes: [{ b: [285, 114, 530, 136], n: 'B', kind: 'FAIL' }, { b: [385, 282, 1045, 308], n: 'C', kind: 'FAIL' }] }] },
 '3217': { title: 'Formula field | recalculated after workflow rules and blueprint transitions', verdict: 'PASS', env: BOTH,
   exp: ['qa_num 7 · formula 14', 'Closed · 7 · formula 14', 'qa_num 7 · formula 14', 'On Hold · High · formula true'] },
 '3218': { title: 'Formula field | a field used in a formula cannot be deleted silently', verdict: 'PASS', env: BOTH,
   exp: ['Usage lists the formula', 'Delete blocked or warns that QA FX K4 uses it', 'Formula still valid', 'Same on Desk'] },
 '3219': { title: 'Formula field | existing records follow an expression change / a new formula', verdict: 'PASS', env: BOTH,
   exp: ['8', '—', '—', '12 and 20', '12 and 20', 'Same on Desk'] },
 '3220': { title: 'Formula field | lookup, user and department give names', verdict: 'PASS', env: BOTH,
   exp: ['"QA RT28 Acc"', "user's name", 'department name', 'same on Desk'] },
 '3221': { title: 'Formula field | multi-select, multi-select lookup, address, location are read', verdict: 'PASS', env: BOTH,
   exp: ['"A; C" (readable)', 'account name', 'address text', 'readable location', 'same on Desk'] },
 '3222': { title: 'Formula field | return type enforced and chosen in the builder', verdict: 'PASS', env: BOTH,
   exp: ['Mismatch refused on save', 'Refused or empty', 'Builder lets the admin choose and saves it', 'same on Desk'],
   ui: [{ img: '3222-panel.png', caption: 'Layout builder › Formula › ADVANCED: new RETURN TYPE control (Not set / Text / Number / True-false / Date)', crop: [1140, 120, 460, 300], boxes: [{ b: [1160, 160, 1580, 200], n: 'A' }] }] },
 '3223': { title: 'Formula field | Created Time and Created By filled on create', verdict: 'PASS', env: BOTH, exp: ['—', 'Both filled on create', 'same on Desk'] },
 '3224': { title: 'Formula field | text() of a date-time uses organisation time', verdict: 'PASS', env: BOTH, exp: ['23 Nov-style local time (Cairo 23:30)', 'unchanged (control)', 'same on Desk'] },
 '3225': { title: 'Formula field | min() skips an empty field like avg()', verdict: 'PASS', env: BOTH, exp: ['—', '4', '3', '4', 'same on Desk'] },
 '3273': { title: 'Formula field | + on a non-number field', verdict: 'FAIL', env: BOTH,
   exp: ['Refused on save (Zoho: "The datatype of param is invalid…")', 'Refused, or not joined text', 'Refused, or the day added (2026-12-01)', '—', '5'] },
 '3274': { title: 'Formula field | User field filled by its default value is read', verdict: 'PASS', env: BOTH, exp: ['"set", isblank false, len > 0', 'same', 'same on Desk'] },
 '3276': { title: 'Import | Lookup column matched by the record name', verdict: 'FAIL', env: CRM,
   exp: ['—', 'Records created and linked', 'No error for existing names', 'Rows import'],
   ui: [{ img: '3276-review.png', caption: 'Import › Review (QA FX Matrix, In Lookup = "Anyware Software" / "QA RT28 Acc")', crop: [416, 170, 770, 670], boxes: [{ b: [430, 500, 640, 528], n: 'A', kind: 'FAIL' }, { b: [430, 790, 1180, 822], n: 'B', kind: 'FAIL' }] }] },
 '3136': { title: 'Ticket Statuses | status type change now moves SLA, closed time and workload', verdict: 'PASS', env: DESK,
   exp: ['SLA running', 'Closed: SLA stops (met), closed time set, workload down', 'On Hold: SLA paused at once', 'Open: SLA resumes', 'Same as moved tickets', 'SLA starts on create'] },
 '3228': { title: 'Formula field | Desk assignment rules accept formula fields in conditions', verdict: 'PASS', env: DESK,
   exp: ['Rule saves', 'Rule saves', 'Matching ticket assigned, other not', '—'],
   ui: [{ img: '3228-field-picker.png', caption: 'Edit Direct Assignment rule: field picker offers the Ticket formulas; condition 2 = QA RT28 fx_rt28_med is Yes', crop: [960, 440, 640, 300], boxes: [{ b: [1032, 560, 1283, 668], n: 'A' }, { b: [1030, 676, 1500, 710], n: 'B' }] }] },
 '3051': { title: 'Data Backup | an expired backup gives the expired reason', verdict: 'PASS', env: DESK, exp: ['expired · restorable false · BACKUP_EXPIRED', 'Shown as expired'] },
 '3226': { title: 'Formula field | layout builder messages for broken formulas', verdict: 'PASS', env: CRM, noCard: true,
   rows: [[1, 'Type concat(,"a") in the Expression box', 'Marked invalid while typing', 'Missing argument before \',\' at position 7. (aria-invalid true)', 'PASS'],
          [2, 'Empty expression', '"A formula field needs an expression before the layout can be saved."', 'Same text under the box; Save → "Cannot save. Fix these formulas first: Formula 2 needs an expression"', 'PASS'],
          [3, 'Two broken formulas (qa_num # 2, (qa_num) → Save', 'Both named, readable', 'Cannot save. Fix these formulas first: Formula 2: Missing a closing ")".; Formula: Unexpected character \'#\' at position 7.', 'PASS']],
   ui: [{ img: '3226-concat-empty-arg.png', caption: '1 · concat(,"a") flagged while typing', crop: [1140, 250, 460, 150], boxes: [{ b: [1155, 368, 1390, 390], n: 1 }] },
        { img: '3226-empty-save-toast.png', caption: '2 · Save with an empty formula', crop: [540, 820, 520, 70], boxes: [{ b: [560, 836, 1040, 876], n: 2 }] },
        { img: '3226-two-broken-save.png', caption: '3 · Save with two broken formulas: both named', crop: [395, 820, 810, 70], boxes: [{ b: [405, 836, 1194, 876], n: 3 }], full: true }] },
 '3227': { title: 'Formula field | pick-list rename, same-version layout saves, aria link', verdict: 'PARTIAL', env: CRM,
   exp: ['200', 'Second save gets a conflict', 'Warning, or formula updated to the new text', 'Formula follows the rename'],
   extra: [[5, 'Expression box in error (qa_num # 2)', 'aria-describedby points to the message', 'aria-describedby="formula-expression-error" → "Unexpected character \'#\' at position 7."', 'PASS']],
   ui: [{ img: '3227-aria-error.png', caption: '5 · Expression box with an error; the message is linked (aria-describedby)', crop: [1140, 250, 460, 150], boxes: [{ b: [1160, 276, 1580, 364], n: 5 }, { b: [1155, 368, 1370, 390], n: 5 }] }] },
 '3275': { title: 'Modules and Fields | a record with a Rollup Summary field can be edited', verdict: 'PASS', env: BOTH,
   exp: ['Record saved', 'Rollup not sent (or ignored)', 'Record saved', '—'],
   ui: [{ img: '3275-crm-wait-after-save.png', caption: 'CRM: record after Save (Last modified 30/11/2026)', crop: [290, 80, 1280, 210], boxes: [{ b: [1300, 205, 1545, 250], n: 'A' }] },
        { img: '3275-desk-wait-after-reload.png', caption: 'Desk: record after Save + reload (Modified time 30/11/2026 11:04 AM)', crop: [418, 100, 1030, 260], boxes: [{ b: [940, 310, 1080, 352], n: 'B' }] }] }
};
const tone = { ok: 'PASS', bad: 'FAIL', info: 'INFO' };
for (const [t, d] of Object.entries(T)) {
  const panels = [], rows = [];
  if (!d.noCard) {
    const c = CARD(t), bx = BOX[t] || []; const h = Math.min(900, (bx.length ? bx[bx.length - 1][3] : 860) + 24);
    panels.push({ img: 'card-' + t + '.png', caption: 'Requests and responses (tokens omitted)', crop: [0, 0, 1600, h], full: true, boxes: bx.map((b, i) => ({ b: [b[0] - 4, b[1] - 3, b[2] + 4, b[3] + 3], n: i + 1, kind: c.rows[i][3] === 'bad' ? 'FAIL' : undefined })) });
    c.rows.forEach((r, i) => rows.push([i + 1, r[0] + ' — ' + r[1].replace(/\n/g, ' · '), (d.exp || [])[i] || '—', r[2].replace(/\n/g, ' · '), (d.res || [])[i] || tone[r[3]]]));
  }
  for (const u of d.ui || []) panels.push(u);
  for (const r of d.rows || []) rows.push(r); for (const r of d.extra || []) rows.push(r);
  const spec = { out: `NDC-${t}-retest-${d.verdict}.png`, ticket: 'NDC-' + t, title: d.title, verdict: d.verdict, date: '30 Nov 2026', env: d.env, panels, rows };
  const f = path.join(S, 'NDC-' + t + '.json'); fs.writeFileSync(f, JSON.stringify(spec, null, 1));
  execFileSync('node', [path.join(__dirname, 'annotate.js'), f], { stdio: 'ignore' });
}
console.log('built', Object.keys(T).length, fs.readdirSync(path.join(__dirname, '..', 'screenshots', 'annotated')).length, 'files');
