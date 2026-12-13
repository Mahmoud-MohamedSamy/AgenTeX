eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1';
const o = {}; const on = [];
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); all = all.concat(a); if (a.length < 100) break; }
for (const n of ['QA REG DK 3 chain A2', 'QA REG DK 3 chain B']) { const r = all.find(x => x.name === n); o[n] = r ? r.id.slice(0, 8) + ' ' + short(r.criteria, 160) : 'missing'; if (r) WS.desk.rules[n.replace('QA REG DK ', '')] = r.id; }
saveWS();
// tags on the earlier ticket
const b = WS.desk.tickets['QA REG DK 5 rr']; const tg = await dapi('GET', `/desk/tickets/${b}/tags`); o.tagsNow = short(tg.j?.data, 200);
const tv = flat((await dapi('GET', `/modules/${T}/records/${b}`)).j?.data?.data); o.tagsField = tv.tags ?? tv.tag_ids ?? Object.keys(tv).filter(k => /tag/i.test(k));
try {
  for (const k of ['3 chain A2', '3 chain B']) { o['on ' + k] = (await dapi('POST', `/workflow/rules/${WS.desk.rules[k]}/activate`)).s; on.push(k); }
  await sleep(15000);
  const r = await dapi('POST', `/modules/${T}/records`, { data: vals({ subject: 'QA REG DK 3 rr2', status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium' }), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' });
  const c = r.j?.data?.id; WS.desk.tickets['QA REG DK 3 rr2'] = c; saveWS(); ledger('Desk ticket QA REG DK 3 rr2 ' + c);
  await sleep(8000); o.p = (await dapi('PATCH', `/modules/${T}/records/${c}`, { data: vals({ priority: 'low' }) })).s; await sleep(25000);
  const vc = flat((await dapi('GET', `/modules/${T}/records/${c}`)).j?.data?.data); o.chain = { gl: vc.qa_ndc_gl || null, gl2: vc.qa_ndc_gl2 || null };
  for (const k of ['3 chain A2', '3 chain B']) o['exec ' + k] = arr((await dapi('GET', `/workflow/executions?ruleId=${WS.desk.rules[k]}&take=20`)).j?.data).filter(e => e.recordId === c).map(e => e.evaluatedAt.slice(11, 19) + ' ' + e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(','));
  o.ticket = c;
} finally { for (const k of on) o['off ' + k] = (await dapi('POST', `/workflow/rules/${WS.desk.rules[k]}/deactivate`)).s; }
return o;
