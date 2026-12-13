eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const o = {}; const own = r => r ? (r.owner === undefined ? 'EMPTY' : who(r.owner)) : 'NOT FOUND';
const stamp = new Date().toISOString().slice(11, 16).replace(':', '');
try {
  // AR-26: inactive rule (P3, off) chosen in an import
  o.p3state = (await getRule(AR.P3)).isActive;
  let li = leadImp([`QA REG AR P3 rt${stamp} off`]); await imp(L, li.hdr, li.keys, li.rows, 'ar-26-rt', { rule: AR.P3 });
  // switch on P7 (leave unassigned) and UI01b (follow-up task, web form), wait 90 s
  o.onP7 = await setActive(AR.P7, true); o.onUI01b = await setActive(AR.UI01b, true);
  await sleep(95000);
  li = leadImp([`QA REG AR P7 rt${stamp} miss`]); await imp(L, li.hdr, li.keys, li.rows, 'ar-20-rt', { rule: AR.P7 });
  li = leadImp([`QA REG AR UI01b fu rt${stamp}`]); await imp(L, li.hdr, li.keys, li.rows, 'ar-23-rt', { rule: AR.UI01b });
  // AR-12: existing web form, public session + submission
  const f = await api('GET', '/web-forms/' + AR.form); const key = f.j?.data?.embed_key; o.form = f.s + ' key=' + (key ? 'yes' : 'no');
  if (key) {
    const B = 'https://staging-desk.taviportal.com/api/v1/web-forms/public/' + key;
    const g = await fetch(B, { headers: { accept: 'application/json' } }); o.publicGet = g.status;
    const s = await fetch(B + '/session', { method: 'POST', headers: { accept: 'application/json' } }); const sj = await s.json().catch(() => ({})); const tok = sj?.data?.session_token; o.session = s.status + ' ' + JSON.stringify(sj).slice(0, 160);
    if (tok) { const n = `QA REG AR UI01b web rt${stamp}`; const r = await fetch(B + '/submissions', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json', 'X-Web-Form-Session': tok }, body: JSON.stringify({ submission_id: crypto.randomUUID(), values: { first_name: n, phone: phoneOf(n) }, file_ids: [], captcha_token: null, page_origin: null, honeypot: '' }) });
      o.submit = r.status + ' ' + (await r.text()).slice(0, 160); }
    o.shareUrl = f.j?.data?.share_url || f.j?.data?.hosted_url || null;
  }
  await sleep(90000);
  o.ar26 = own((await findByName(L, `QA REG AR P3 rt${stamp} off`))[0]);
  o.ar20 = own((await findByName(L, `QA REG AR P7 rt${stamp} miss`))[0]);
  o.ar23_lead = own((await findByName(L, `QA REG AR UI01b fu rt${stamp}`))[0]);
  const tasks = []; for (let p = 1; p <= 3; p++) { const it = arr((await api('GET', `/modules/${T}/records?page=${p}`)).j?.data); for (const x of it) { const fl = flat(x.data); if (/QA REG AR follow-up/.test(fl.subject || fl.name || '')) tasks.push({ id: x.id.slice(0, 8), s: fl.subject || fl.name, owner: who(fl.owner) }); } if (it.length < 100) break; }
  o.ar23_tasks = tasks;
  const w = (await findByName(L, `QA REG AR UI01b web rt${stamp}`))[0]; o.ar12_lead = w ? own(w) : 'NOT FOUND';
} finally {
  o.offP7 = await setActive(AR.P7, false); o.offUI01b = await setActive(AR.UI01b, false);
  o.stillActive = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data).filter(r => /^QA REG AR/.test(r.name) && r.isActive).map(r => r.name);
}
return o;
