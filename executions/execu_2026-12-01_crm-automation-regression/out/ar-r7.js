eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {}; const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
const all = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data);
AR.P15 = all.find(r => r.name === 'QA REG AR P15 reporting manager')?.id; saveAR(); ledger('assignment rule QA REG AR P15 reporting manager ' + AR.P15 + ' (made on screen)');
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
o.offUI01b = await setActive(AR.UI01b, false); o.offP15 = await setActive(AR.P15, false);
return o;
