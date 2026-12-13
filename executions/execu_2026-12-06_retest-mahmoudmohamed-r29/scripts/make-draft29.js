// r29: builds plane-draft.json + plane-draft.html + report.html from ev-data.js and the annotated images.
const fs = require('fs'), path = require('path');
const RUN = path.join(__dirname, '..'); const D = require('./ev-data.js');
const ids = JSON.parse(fs.readFileSync(path.join(RUN, 'out/ids.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const META = {
 '3182': { pr: 'urgent', mod: 'CRM', method: 'API + manual browser (Edge). Production was not checked (staging only this round).', name: 'CRM Automation | Workflow rules, assignment rules, actions, approval and review processes show a module ID instead of the module name',
   pre: 'The five production items are not on staging, so the case was rebuilt on staging: module "QA RT29 Orphan" with a workflow rule, assignment rule, action, approval process and review process, then the module was deleted (with cascade; without cascade it is refused with 409).' },
 '3202': { pr: 'high', mod: 'Desk', method: 'API (records API + GET /desk/tickets/{id}/sla)', name: 'SLA | No SLA starts on new tickets: matching SLA policies are ignored when a ticket is created',
   pre: 'Policies used: QA RT26 SLA (QA RT26 VO Dept), QA AO SL40d01ql (QA AO Dept A), QA NDC Priority based SLAs (QA NDC Accounting), and a new QA RT29 SLA (Customer Support).' },
 '3486': { pr: 'medium', mod: 'CRM', method: 'API + manual browser signed in as the group member', name: 'Reports | A report cannot be shared with a group' },
 '3273': { pr: 'medium', mod: 'CRM', method: 'API (test module QA RT29 FX)', name: 'Formula field | The + operator joins text instead of adding numbers (Date + 1 gives "2026-11-241")' },
 '3276': { pr: 'medium', mod: 'CRM', method: 'API + import wizard (Edge)', name: 'Import | A Lookup column cannot be matched by the record name' },
 '3383': { pr: 'medium', mod: 'CRM', method: 'API + layout builder (Edge)', name: 'Import | Two lookups that fill the same fields save a record with data from two different agencies',
   pre: 'Tasks › Standard no longer has the overlap (Related To now has no fill fields), so the check was made on test module QA RT29 FX and on QA LF Target, which still had an overlap saved before the fix.' },
 '3062': { pr: 'medium', mod: 'Desk', method: 'Manual browser (Create Ticket form) + records API', name: 'Layout Rules | A checkbox made mandatory by a layout rule can be saved unticked after it is ticked and unticked' },
 '3385': { pr: 'low', mod: 'CRM + Desk', method: 'API + layout builder + Create form (Edge), CRM and Desk', name: 'Modules and Fields | A pick list that uses a global set has no option to set a default value' },
 '3386': { pr: 'low', mod: 'CRM + Desk', method: 'API + layout builder + Create form (Edge), CRM and Desk', name: 'Modules and Fields | Pick list fields created by the system (with ready-made values) have no option to set a default value, in CRM and Desk',
   post: 'Desk Tickets › Priority was given the default "medium" for this check and set back to no default right after.' },
 '3227': { pr: 'low', mod: 'CRM', method: 'API + layout builder (Edge)', name: 'Formula field | Formulas break silently when a pick-list option is renamed; same-version layout saves are both accepted' },
 '3487': { pr: 'low', mod: 'CRM', method: 'API + manual browser (Edge)', name: 'Sharing Rules | Rule name limit of 120 characters is not shown on the form' },
 '3488': { pr: 'low', mod: 'CRM', method: 'API', name: 'Sharing Rules | Turning off a rule that is already off reports success' },
 '3489': { pr: 'low', mod: 'CRM', method: 'API', name: 'Record Sharing | A record can be shared with its own owner' },
};
const ORDER = ['3182', '3202', '3486', '3273', '3276', '3383', '3062', '3385', '3386', '3227', '3487', '3488', '3489'];
const ACTION = v => v === 'PASS' ? 'Done' : (v === 'FAIL' || v === 'PARTIAL') ? 'Bug' : 'no change';
const envLine = t => D[t].env.replace(' · owner', '').replace('Edge + API (API)', 'API').replace(/ · /g, ', ');
const items = ORDER.map(t => {
  const c = D[t], m = META[t];
  const checked = c.rows.filter(r => r[4] !== 'FAIL').map(r => `${r[1]}: ${r[3]}${r[4] === 'INFO' ? ' (note)' : ''}`);
  const failing = c.rows.filter(r => r[4] === 'FAIL').map(r => `${r[1]}: expected ${r[2]}, actual ${r[3]}`);
  const img = `NDC-${t}-retest-${c.verdict}.png`;
  let txt = `Retest ${c.verdict} — 06 Dec 2026\nEnvironment: ${envLine(t)}; account: ndc-staging-owner (owner)\nMethod: ${m.method}\n`;
  if (m.pre) txt += `${m.pre}\n`;
  txt += `\nChecked:\n` + checked.map(x => '- ' + x).join('\n') + '\n';
  if (failing.length) txt += `\nStill failing:\n` + failing.map(x => '- ' + x).join('\n') + '\n';
  if (m.post) txt += `\n${m.post}\n`;
  txt += `\nEvidence: ${img} (attached)`;
  const html = txt.split('\n\n').map(block => {
    const lines = block.split('\n'); const out = []; let ul = [];
    const flush = () => { if (ul.length) { out.push('<ul>' + ul.map(l => `<li><p>${esc(l)}</p></li>`).join('') + '</ul>'); ul = []; } };
    for (const l of lines) { if (l.startsWith('- ')) ul.push(l.slice(2)); else { flush(); out.push(`<p>${/^(Retest|Checked:|Still failing:)/.test(l) ? '<strong>' + esc(l) + '</strong>' : esc(l)}</p>`); } }
    flush(); return out.join('');
  }).join('');
  return { ticket: 'NDC-' + t, id: ids[t], name: m.name, priority: m.pr, module: m.mod, verdict: c.verdict, action: ACTION(c.verdict), image: img, comment_text: txt, comment_html: html };
});
fs.writeFileSync(path.join(RUN, 'plane-draft.json'), JSON.stringify(items, null, 1));
const VC = { PASS: '#16a34a', FAIL: '#dc2626', PARTIAL: '#d97706', BLOCKED: '#6b7280' };
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(RUN, 'screenshots/annotated', f)).toString('base64');
const cnt = v => items.filter(i => i.verdict === v).length;
const css = `body{font:14px/1.5 "Segoe UI",system-ui,sans-serif;margin:0;background:#f4f5f7;color:#111827}main{max-width:1240px;margin:0 auto;padding:24px}
h1{font-size:22px;margin:0 0 4px}h2{font-size:18px;margin:28px 0 10px}.sub{color:#4b5563;margin-bottom:16px}
table{border-collapse:collapse;width:100%;background:#fff;border:1px solid #d1d5db}th,td{padding:7px 10px;border-top:1px solid #e5e7eb;text-align:left;vertical-align:top}th{background:#f9fafb}
.pill{color:#fff;font-weight:700;font-size:12px;padding:2px 8px;border-radius:10px;white-space:nowrap}.card{background:#fff;border:1px solid #d1d5db;border-radius:8px;padding:16px;margin:16px 0}
pre{white-space:pre-wrap;background:#f9fafb;border:1px solid #e5e7eb;border-radius:6px;padding:12px;font:13px/1.5 Consolas,monospace}img{max-width:100%;border:1px solid #d1d5db;border-radius:6px}
.stats{display:flex;gap:12px;margin:12px 0}.stat{background:#fff;border:1px solid #d1d5db;border-radius:8px;padding:10px 16px;font-size:13px}.stat b{display:block;font-size:22px}`;
const table = `<table><tr><th>#</th><th>Ticket</th><th>Priority</th><th>Module</th><th>Title</th><th>Verdict</th><th>Plane action</th></tr>` +
  items.map((i, n) => `<tr><td>${n + 1}</td><td><b>${i.ticket}</b></td><td>${i.priority}</td><td>${i.module}</td><td>${esc(i.name)}</td><td><span class="pill" style="background:${VC[i.verdict]}">${i.verdict}</span></td><td>→ ${i.action} + comment + image</td></tr>`).join('') + '</table>';
const stats = `<div class="stats"><div class="stat"><b>${items.length}</b>retested</div><div class="stat"><b style="color:#16a34a">${cnt('PASS')}</b>PASS → Done</div><div class="stat"><b style="color:#d97706">${cnt('PARTIAL')}</b>PARTIAL → Bug</div><div class="stat"><b style="color:#dc2626">${cnt('FAIL')}</b>FAIL</div></div>`;
const cleanup = fs.existsSync(path.join(RUN, 'cleanup-plan.md')) ? fs.readFileSync(path.join(RUN, 'cleanup-plan.md'), 'utf8') : '';
const draft = `<!doctype html><html><head><meta charset="utf-8"><title>Plane draft — retest r29 (6 Dec 2026)</title><style>${css}</style></head><body><main>
<h1>Plane draft — retest round 29</h1><div class="sub">Mahmoud Mohamed · NDC · 6 Dec 2026 · 13 tickets (NDC-3382 skipped). Nothing is posted until you approve.</div>${stats}${table}
${items.map(i => `<div class="card"><h2>${i.ticket} — ${esc(i.name)}</h2><p><span class="pill" style="background:${VC[i.verdict]}">${i.verdict}</span> &nbsp; State change: <b>Ready For Test → ${i.action}</b> · Attach: <b>${i.image}</b></p><p><b>Comment (as it will be posted):</b></p><pre>${esc(i.comment_text)}</pre><img src="${b64(i.image)}"></div>`).join('')}
<h2>Cleanup plan (after posting)</h2><pre>${esc(cleanup)}</pre></main></body></html>`;
fs.writeFileSync(path.join(RUN, 'plane-draft.html'), draft);
const obs = fs.existsSync(path.join(RUN, 'observations.md')) ? fs.readFileSync(path.join(RUN, 'observations.md'), 'utf8') : '';
const ledger = fs.readFileSync(path.join(RUN, 'ledger.md'), 'utf8');
const report = `<!doctype html><html><head><meta charset="utf-8"><title>Retest r29 — 6 Dec 2026</title><style>${css}</style></head><body><main>
<h1>Retest round 29 — Ready For Test (Mahmoud Mohamed)</h1><div class="sub">NDC-Staging (staging-crm / staging-desk.taviportal.com) · owner account, one sign-in for the whole round · Edge (headless) + API · 6 Dec 2026</div>${stats}${table}
${items.map(i => `<div class="card"><h2>${i.ticket} — ${esc(i.name)}</h2><p><span class="pill" style="background:${VC[i.verdict]}">${i.verdict}</span> · ${i.priority} · ${i.module}</p><pre>${esc(i.comment_text)}</pre><img src="${b64(i.image)}"></div>`).join('')}
<h2>Observations (not filed)</h2><pre>${esc(obs)}</pre><h2>Data ledger</h2><pre>${esc(ledger)}</pre>
<h2>Security notes</h2><pre>One owner sign-in by API for the whole round; the browser reused that session (no second sign-in). Tokens kept in the session scratchpad only, never printed. Second account (mahmoud.mahamed1515) signed in once by API for NDC-3486.</pre></main></body></html>`;
fs.writeFileSync(path.join(RUN, 'report.html'), report);
console.log('ok', items.map(i => i.ticket + ':' + i.verdict).join(' '));
