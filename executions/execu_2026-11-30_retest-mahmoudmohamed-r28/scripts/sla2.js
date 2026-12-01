const TK = '88e8ea44-1658-4df3-9930-d0902b91073d', CS = '7e1ac409-58b0-41ab-97e1-0e7d5c8c5158', OWNER = '97be04b6-0a08-4883-aa51-e1650b11cab7', SN = 'QA RT28 Dist'; const t = made.tk; const res = { steps: [] };
const statuses = async () => (await api('GET', '/desk/ticket-statuses')).j.data.statuses;
let cur = await statuses();
if (!cur.find(s => s.value === SN)) { const a = await api('POST', '/desk/blueprints/states', { name: SN, type: 'open' }); res.add = E(a).slice(0, 200); led('Desk ticket status ' + SN + ' (remove with PUT /desk/ticket-statuses)'); }
const setType = async ty => { const c = await statuses(); const p = await api('PUT', '/desk/ticket-statuses', { statuses: c.map(s => s.value === SN ? { ...s, type: ty } : s) }); return E(p).slice(0, 200); };
const mkT = async (subj, owner) => { const x = await api('POST', `/modules/${TK}/records`, { data: data({ subject: subj, description: 'QA RT28 retest - delete', status: SN, department: CS, priority: 'Low', channel: 'phone', ...(owner ? { owner } : {}) }) }); const id = x.j?.data?.id; if (id) { t.tickets.push(id); keep(); led('Desk ticket ' + subj + ' ' + id); } return id || E(x).slice(0, 200); };
const A = await mkT('QA RT28 SLA st2 A'), B = await mkT('QA RT28 st2 B', OWNER), C = await mkT('QA RT28 st2 C', OWNER); res.tickets = { A, B, C };
for (const id of [A, B, C]) { let v = await getRec(TK, id); if (v.status !== SN) { const p = await api('PATCH', `/modules/${TK}/records/${id}`, { data: data({ status: SN }) }); v = await getRec(TK, id); log('patch', id.slice(0,8), E(p).slice(0, 200)); } log('status', id.slice(0,8), v.status); if (v.status !== SN) { log('ABORT not in status'); return; } }
const wl = async () => (await api('GET', `/desk/agents/${OWNER}/workload`)).j?.data?.departments?.find(d => d.department_id === CS)?.open_tickets;
const snap = async label => { const s = (await api('GET', `/desk/tickets/${A}/sla`)).j?.data; const v = await getRec(TK, A); const vb = await getRec(TK, B);
  const ob = (s?.obligations || []).map(o => ({ k: o.kind, st: o.state, rem: o.remaining_seconds, paused: o.paused_at, met: o.met_at }));
  const row = { label, at: new Date().toISOString().slice(11, 19), status: v.status, closedA: v.closed_time ?? v.closed_at ?? null, closedB: vb.closed_time ?? vb.closed_at ?? null, workload: await wl(), sla: s?.state, ob }; res.steps.push(row); log(JSON.stringify(row)); };
await sleep(15000); await snap('start (type open)');
res.toClosed = await setType('closed'); await sleep(20000); await snap('closed +20s'); await sleep(100000); await snap('closed +2min');
res.toHold = await setType('on_hold'); await sleep(20000); await snap('on_hold +20s'); await sleep(100000); await snap('on_hold +2min');
res.toOpen = await setType('open'); await sleep(30000); await snap('open +30s'); await sleep(150000); await snap('open +3min');
fs.writeFileSync(RUN + '/out/sla2.json', JSON.stringify(res, null, 1)); log('types', res.toClosed, res.toHold, res.toOpen);
