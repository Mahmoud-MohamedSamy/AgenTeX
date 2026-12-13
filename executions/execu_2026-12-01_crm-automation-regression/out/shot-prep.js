eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1';
const o = {};
const f = arr((await api('GET', `/modules/${MOD.leads}/fields`)).j?.data); o.labels = Object.fromEntries(['wf_2', 'wf_3', 'action_2', 'title', 'company', 'lead_source'].map(k => [k, f.find(x => x.fieldName === k)?.labels?.en]));
const R1 = WS.rules['R1 recheck']; o.R1 = R1; o.r35a = WS.rules['35a2']; o.r35b = WS.rules['35b'];
const r = (await api('GET', '/workflow/rules/' + R1)).j?.data; o.R1actions = r.actions.map(a => a.type + (a.fieldUpdates ? ' ' + Object.keys(a.fieldUpdates) : ''));
const ra = (await api('GET', '/workflow/rules/' + o.r35a)).j?.data, rb = (await api('GET', '/workflow/rules/' + o.r35b)).j?.data;
o.chain = { A: short(ra.criteria, 220) + ' -> ' + JSON.stringify(Object.keys(ra.actions[0].fieldUpdates)), B: short(rb.criteria, 220) + ' -> ' + JSON.stringify(Object.keys(rb.actions[0].fieldUpdates)) };
try {
  await setActive('R1 recheck', true); await setActive('35a2', true); await setActive('35b', true);
  await dapi('POST', `/workflow/rules/${WS.desk.rules['0 control']}/activate`);
  await sleep(15000);
  const a = await mk('leads', 'R1 shot'); o.leadR1 = a.id;
  const b = await mk('leads', '35 shot'); o.lead35 = b.id;
  const t = await dapi('POST', `/modules/${T}/records`, { data: vals({ subject: 'QA REG DK 0 shot', status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium' }), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' });
  o.deskTicket = t.j?.data?.id; o.deskTicketNo = flat(t.j?.data?.data).ticket_number; if (o.deskTicket) { WS.desk.tickets['0 shot'] = o.deskTicket; saveWS(); ledger('Desk ticket QA REG DK 0 shot ' + o.deskTicket); }
  await sleep(8000); o.p35 = await upd('leads', b.id, { company: 'go35' });
  await sleep(25000);
  const v1 = await get('leads', a.id); o.R1vals = { wf_3: v1.wf_3, owner: v1.owner === ST.users.A ? 'A' : 'unchanged' };
  const v35 = await get('leads', b.id); o.v35 = { company: v35.company, wf_3: v35.wf_3 || null, action_2: v35.action_2 || null };
  const tv = flat((await dapi('GET', `/modules/${T}/records/${o.deskTicket}`)).j?.data?.data); o.deskGl = tv.qa_ndc_gl || null;
  o.deskExec = arr((await dapi('GET', `/workflow/executions?ruleId=${WS.desk.rules['0 control']}&take=50`)).j?.data).length;
  o.crmExecR1 = arr((await api('GET', `/workflow/executions?ruleId=${R1}&take=10`)).j?.data).filter(e => e.recordId === a.id).map(e => (e.dispatches || []).map(d => d.actionType || d.type));
} finally {
  await setActive('R1 recheck', false); await setActive('35a2', false); await setActive('35b', false);
  o.deskOff = (await dapi('POST', `/workflow/rules/${WS.desk.rules['0 control']}/deactivate`)).s;
}
WS.shots = o; saveWS();
return o;
