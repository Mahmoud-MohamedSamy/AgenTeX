eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {}; const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
const all = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data);
AR.P15 = all.find(r => r.name === 'QA REG AR P15 reporting manager')?.id; saveAR();
o.onP15 = await setActive(AR.P15, true); o.onP6 = await setActive(AR.P6, true);
await sleep(30000);
// AR-16 import
let li = leadImp(['QA REG AR P15 rm1']); o.imp16 = (await imp(L, li.hdr, li.keys, li.rows, 'ar-16', { rule: AR.P15 })).status;
// AR-12 web form with owner = assignment rule UI01b (WebForm channel)
o.onUI01b = await setActive(AR.UI01b, true); await sleep(30000);
const body = { kind: 'advanced_form', name: 'QA REG AR web form', department_id: null, module_id: L, app_key: 'crm',
  definition: { version: 2, language: 'en', success_message: 'ok', fields: [{ key: 'first_name' }, { key: 'phone' }, { key: 'single_line_3_9' }], attachments: { enabled: false, screenshot_enabled: false }, captcha_enabled: false, launcher: null, allowed_origins: [], redirect_url: null,
    owner: { mode: 'assignment_rule', user_id: null, assignment_rule_id: AR.UI01b, notify_owner: false, notify_email: false, notify_user_ids: [] }, share_link_enabled: true } };
const c = await api('POST', '/web-forms', body); o.form = E(c).slice(0, 200); const fid = c.j?.data?.id, key = c.j?.data?.embed_key;
if (fid) { AR.form = fid; saveAR(); ledger('web form QA REG AR web form ' + fid); }
if (key) {
  const B = 'https://staging-desk.taviportal.com/api/v1/web-forms/public/' + key;
  const s = await fetch(B + '/session', { method: 'POST', headers: { accept: 'application/json' } }); const sj = await s.json().catch(() => ({})); const tok = sj?.data?.session_token; o.session = s.status;
  if (tok) { const n = 'QA REG AR UI01b web'; const r = await fetch(B + '/submissions', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json', 'X-Web-Form-Session': tok }, body: JSON.stringify({ submission_id: crypto.randomUUID(), values: { first_name: n, phone: phoneOf(n), single_line_3_9: 'QA REG' }, file_ids: [], captcha_token: null, page_origin: null, honeypot: '' }) });
    o.submit = r.status + ' ' + (await r.text()).slice(0, 200); }
}
await sleep(15000);
o.rm1 = own((await findByName(L, 'QA REG AR P15 rm1'))[0]);
const w = (await findByName(L, 'QA REG AR UI01b web'))[0]; o.web = own(w) + ' src=' + (w ? (await rec(L, w.id)).src : '-');
// AR-32 200 leads round robin P6
const n32 = Array.from({ length: 200 }, (_, i) => 'QA REG AR P6 bulk ' + String(i + 1).padStart(3, '0'));
const lb = leadImp(n32); const ib = await imp(L, lb.hdr, lb.keys, lb.rows, 'ar-32', { rule: AR.P6 }); o.imp32 = ib.status + ' ' + ib.sum;
await sleep(15000);
const cnt = {}; let found = 0; for (let p = 1; p <= 8; p++) { const it = arr((await api('GET', `/modules/${L}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/^QA REG AR P6 bulk /.test(f.first_name || '')) { found++; const w = f.owner === undefined ? 'EMPTY' : who(f.owner); cnt[w] = (cnt[w] || 0) + 1; } } if (it.length < 100) break; }
o.bulk = { found, cnt };
// everything off
const allNow = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data).filter(r => /^QA REG AR/.test(r.name) && r.isActive);
o.off = {}; for (const r of allNow) o.off[r.name] = await setActive(r.id, false);
// executions log recheck
const ex = arr((await api('GET', '/workflow/executions?sort_by=evaluated_at&sort_order=desc')).j?.data);
o.execNewest = ex.slice(0, 3).map(x => x.evaluatedAt + ' ' + (x.assignmentRuleId ? 'AR' : 'WF') + ' ' + x.outcome);
const wl = (await findByName(L, 'QA REG AR UI01b web'))[0]; o.execForWebLead = wl ? (await exRows(wl.id)).length : 'n/a';
return o;
