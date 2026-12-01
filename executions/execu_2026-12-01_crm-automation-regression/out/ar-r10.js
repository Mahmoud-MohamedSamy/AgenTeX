eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {}; const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
// AR-32 distribution per import
const by = {}; const empties = [];
for (let p = 1; p <= 8; p++) { const it = arr((await api('GET', `/modules/${L}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/^QA REG AR P6 bulk /.test(f.first_name || '')) { const k = String(f.__import_id || 'none').slice(0, 8); by[k] = by[k] || {}; const w = f.owner === undefined ? 'EMPTY' : who(f.owner); by[k][w] = (by[k][w] || 0) + 1; if (w === 'EMPTY') empties.push(f.first_name + ' ' + x.id.slice(0, 8) + ' imp ' + k); } } if (it.length < 100) break; }
o.bulkByImport = by; o.empties = empties;
// AR-15 is empty probe
const tryE = [{ kind: 'Comparison', field: 'email', operator: 'IsEmpty', value: { kind: 'string', stringValue: '' } }, { kind: 'Comparison', field: 'email', operator: 'IsEmpty', value: { kind: 'null' } }, { kind: 'Comparison', field: 'email', operator: 'Empty', value: { kind: 'string', stringValue: '' } }];
o.emptyShapes = [];
for (const c of tryE) { const r = await api('POST', '/workflow/assignment-rules', ruleBody(L, 'QA REG AR P16 is empty', ['Import'], [entry(and(sw('first_name', 'QA REG AR P16 '), c), [U.U])], { kind: 'DefaultUser', userId: U.A, poolCriteria: null })); o.emptyShapes.push(r.s + ' ' + (errOf(r) || '').slice(0, 100)); if (r.j?.data?.id) { AR.P16 = r.j.data.id; saveAR(); ledger('assignment rule QA REG AR P16 is empty ' + AR.P16); break; } }
if (AR.P16) { o.onP16 = await setActive(AR.P16, true); }
// AR-12 web form again with the Standard layout; AR-23 rerun through the same rule (entry 1 has the follow-up task)
const B0 = JSON.parse(fs.readFileSync(RUN + '/out/baseline-crm.json', 'utf8'));
const ls = arr((await api('GET', `/modules/${L}/layouts`)).j?.data); const std = ls.find(l => l.id.startsWith('bf971461'));
o.onUI01b = await setActive(AR.UI01b, true); await sleep(30000);
const body = { kind: 'advanced_form', name: 'QA REG AR web form', department_id: null, layout_id: std.id, module_id: L, app_key: 'crm',
  definition: { version: 2, language: 'en', success_message: 'ok', fields: [{ key: 'first_name' }, { key: 'phone' }, { key: 'single_line_3_9' }], attachments: { enabled: false, screenshot_enabled: false }, captcha_enabled: false, launcher: null, allowed_origins: [], redirect_url: null,
    owner: { mode: 'assignment_rule', user_id: null, assignment_rule_id: AR.UI01b, notify_owner: false, notify_email: false, notify_user_ids: [] }, share_link_enabled: true } };
const c = await api('POST', '/web-forms', body); o.form = E(c).slice(0, 200); const fid = c.j?.data?.id, key = c.j?.data?.embed_key;
if (fid) { AR.form = fid; saveAR(); ledger('web form QA REG AR web form ' + fid); }
if (key) {
  const B = 'https://staging-desk.taviportal.com/api/v1/web-forms/public/' + key;
  const s = await fetch(B + '/session', { method: 'POST', headers: { accept: 'application/json' } }); const sj = await s.json().catch(() => ({})); const tok = sj?.data?.session_token; o.session = s.status;
  if (tok) { const n = 'QA REG AR UI01b web'; const r = await fetch(B + '/submissions', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json', 'X-Web-Form-Session': tok }, body: JSON.stringify({ submission_id: crypto.randomUUID(), values: { first_name: n, phone: phoneOf(n), single_line_3_9: 'QA REG' }, file_ids: [], captcha_token: null, page_origin: null, honeypot: '' }) });
    o.submit = r.status + ' ' + (await r.text()).slice(0, 160); }
}
if (AR.P16) { const ek = ['first_name', 'phone', 'single_line_3_9', 'email']; o.imp16e = (await imp(L, ek.map(k => 'H_' + k), ek, [['QA REG AR P16 empty', phoneOf('QA REG AR P16 empty'), 'QA REG', ''], ['QA REG AR P16 filled', phoneOf('QA REG AR P16 filled'), 'QA REG', 'p16@example.com']], 'ar-15e', { rule: AR.P16 })).status; }
const li = leadImp(['QA REG AR UI01b fu imp3']); await imp(L, li.hdr, li.keys, li.rows, 'ar-23c', { rule: AR.UI01b });
await sleep(20000);
const w = (await findByName(L, 'QA REG AR UI01b web'))[0]; o.web = own(w) + ' src=' + (w ? (await rec(L, w.id)).src : '-'); if (w) AR.ids.web = w.id;
o.fu2 = own((await findByName(L, 'QA REG AR UI01b fu imp3'))[0]);
const tasks = []; for (let p = 1; p <= 3; p++) { const it = arr((await api('GET', `/modules/${T}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/QA REG AR follow-up/.test(f.subject || f.name || '')) tasks.push({ id: x.id, s: f.subject || f.name, owner: who(f.owner) }); } if (it.length < 100) break; }
o.fu_tasks = tasks;
o.offUI01b = await setActive(AR.UI01b, false); if (AR.P16) { o.p16empty = own((await findByName(L, 'QA REG AR P16 empty'))[0]); o.p16filled = own((await findByName(L, 'QA REG AR P16 filled'))[0]); o.offP16 = await setActive(AR.P16, false); }
const fuOld = (await findByName(L, 'QA REG AR UI01b fu imp2'))[0]; o.fu2_owner = own(fuOld);
const act = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data).filter(r => /^QA REG AR/.test(r.name) && r.isActive).map(r => r.name); o.stillActive = act;
const ex = arr((await api('GET', '/workflow/executions?sort_by=evaluated_at&sort_order=desc')).j?.data);
o.execNewest = ex.slice(0, 2).map(x => x.evaluatedAt + ' ' + (x.assignmentRuleId ? 'AR' : 'WF') + ' ' + x.originName + ' ' + x.outcome);
o.execForWebLead = w ? (await exRows(w.id)).length : 'n/a';
saveAR();
return o;
