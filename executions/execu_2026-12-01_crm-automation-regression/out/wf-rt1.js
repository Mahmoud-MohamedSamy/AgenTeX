eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const on = []; const T0 = new Date().toISOString();
const act = async k => { if (WS.rules[k]) { await setActive(k, true); on.push(k); } };
try {
  o.newestExecBefore = arr((await api('GET', '/workflow/executions?limit=2')).j?.data).map(x => x.evaluatedAt);
  for (const k of ['R1 recheck', '21 task+fu', '35a2', '35b', '11 ondelete', '12 date', '20 email', '27 webhook', '29 delayedFU', '17 multi']) await act(k);
  await sleep(15000);
  // F-WF-1 / WF-21 / WF-25: Task + Owner + CreateRecord
  const r1 = await mk('leads', 'R1 pm'); await sleep(30000);
  const v1 = await get('leads', r1.id); o.R1 = { control: v1.wf_3 || null, ownerA: v1.owner === ST.users.A, custom: (await findRecs('custom', 'QA REG WF R1')).length, exec: (await execs(r1.id)).map(e => e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(',')) };
  // WF-24: CreateRecord owner follows triggering record owner (lead owned by Mahmoud Samy)
  const r24 = await mk('leads', '21', { owner: ST.users.U }); await sleep(25000);
  const cr = (await findRecs('custom', 'QA REG WF 23 custom-from-21')); o.W24 = { created: cr.length, owners: cr.map(x => x.f.owner === ST.users.U ? 'U' : x.f.owner === ST.users.O ? 'O' : x.f.owner) };
  o.W24task = (await tasksFor(null, 'QA REG WF 21')).length;
  // WF-35 chain
  const r35 = await mk('leads', '35'); await sleep(8000); await upd('leads', r35.id, { company: 'go35' }); await sleep(12000);
  const v35 = await get('leads', r35.id); o.W35 = [v35.wf_3 || null, v35.action_2 || null];
  // WF-11 delete -> CreateRecord
  const r11 = await mk('leads', '11 pm'); await sleep(5000); o.W11del = (await api('DELETE', `/modules/${MOD.leads}/records/${r11.id}`)).s; await sleep(20000);
  o.W11 = (await findRecs('custom', 'QA REG WF 11')).length;
  // WF-20 email, WF-27 webhook
  const r20 = await mk('leads', '20 pm'); const r27 = await mk('leads', '27 pm'); await sleep(25000);
  o.W20 = { control: (await get('leads', r20.id)).wf_3 || null, exec: (await execs(r20.id)).map(e => e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(',')) };
  o.W27exec = (await execs(r27.id)).map(e => e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(','));
  try { const w = await fetch('https://webhook.site/token/09588898-2b47-4ed2-b86c-fe8adc919596/requests?sorting=newest&per_page=5', { headers: { accept: 'application/json' } }); const wj = await w.json(); o.W27hook = (wj.data || []).filter(x => x.created_at > T0.replace('T', ' ').slice(0, 19)).map(x => x.created_at + ' ' + String(x.content).slice(0, 80)); } catch (e) { o.W27hook = 'read failed ' + e.message; }
  // WF-17 save check + run
  const G17 = G('leads', '17');
  const p = await api('POST', '/workflow/rules', { moduleId: MOD.leads, appKey: 'crm', mode: 'Recurring', isActive: false, name: 'QA REG WF 17 pm probe', trigger: { kind: 'RecordCreated' }, criteria: AND(G17, CMP('lead_source', 'Equal', sv('web'))), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { wf_3: sv('p') } }], conditions: [{ criteria: AND(G17, CMP('lead_source', 'Equal', sv('web'))), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { wf_3: sv('p1') } }] }, { criteria: AND(G17, CMP('lead_source', 'Equal', sv('chat'))), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { wf_3: sv('p2') } }] }] });
  o.W17save = E(p).slice(0, 160); if (p.j?.data?.id) { WS.rules['17 pm probe'] = p.j.data.id; saveWS(); ledger('WF rule QA REG WF 17 pm probe (inactive) ' + p.j.data.id); }
  const a = await mk('leads', '17 web', { lead_source: 'web' }), b = await mk('leads', '17 chat', { lead_source: 'chat' }), c = await mk('leads', '17 ref', { lead_source: 'referral' }); await sleep(12000);
  o.W17run = { web: (await get('leads', a.id)).wf_3 || null, chat: (await get('leads', b.id)).wf_3 || null, ref: (await get('leads', c.id)).wf_3 || null };
  // WF-22 invalid task status at save
  const q = await api('POST', '/workflow/rules', { moduleId: MOD.leads, appKey: 'crm', mode: 'Recurring', isActive: false, name: 'QA REG WF 22 pm probe', trigger: { kind: 'RecordCreated' }, criteria: G('leads', '22'), actions: [{ type: 'Task', order: 0, delaySeconds: 0, taskTitle: 'QA REG WF 22', taskDueOffsetDays: 1, taskStatus: 'Bogus Status', taskPriority: 'normal', taskNotifyAssignee: false }] });
  o.W22save = E(q).slice(0, 160); if (q.j?.data?.id) { WS.rules['22 pm probe'] = q.j.data.id; saveWS(); ledger('WF rule QA REG WF 22 pm probe (inactive) ' + q.j.data.id); }
  // WF-12 date + WF-29 scheduled + WF-32 deactivate with pending
  const r12 = await mk('leads', '12 pm', { date_time: new Date(Date.now() + 60000).toISOString() });
  const r29 = await mk('leads', '29 pm');
  await sleep(150000);
  o.W12 = (await get('leads', r12.id)).wf_2 || null; o.W29 = (await get('leads', r29.id)).wf_2 || null;
  const au = await api('GET', '/audit/events?app_key=workflow&limit=50'); o.W14audit = arr(au.j?.data).filter(x => JSON.stringify(x).includes(WS.rules['12 date'])).length;
  o.newestExecAfter = arr((await api('GET', '/workflow/executions?limit=3')).j?.data).map(x => x.evaluatedAt);
  o.leads = { r1: r1.id, r24: r24.id, r35: r35.id, r12: r12.id, r29: r29.id, r20: r20.id, r27: r27.id };
} finally {
  for (const k of on) await setActive(k, false);
  o.offAgain = on.length;
}
return o;
