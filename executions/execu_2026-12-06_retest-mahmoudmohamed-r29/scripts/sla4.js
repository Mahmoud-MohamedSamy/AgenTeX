const TK = '88e8ea44-1658-4df3-9930-d0902b91073d', CS = '7e1ac409-58b0-41ab-97e1-0e7d5c8c5158', OWNER = '97be04b6-0a08-4883-aa51-e1650b11cab7', SN = 'QA RT28 Dist'; const t = made.tk; const res = { steps: [] };
const [A, B, C] = t.tickets.slice(-3); res.ids = { A, B, C };
const statuses = async () => (await api('GET', '/desk/ticket-statuses')).j.data.statuses;
const setType = async ty => { const c = await statuses(); return E(await api('PUT', '/desk/ticket-statuses', { statuses: c.map(s => s.value === SN ? { ...s, type: ty } : s) })).slice(0, 200); };
const wl = async () => (await api('GET', `/desk/agents/${OWNER}/workload`)).j?.data?.departments?.find(d => d.department_id === CS)?.open_tickets;
const slaOf = async id => { const s = (await api('GET', `/desk/tickets/${id}/sla`)).j?.data; return (s?.obligations || []).map(o => `${o.kind}:${o.state}:${o.remaining_seconds ?? '-'}`).join(' '); };
const closedOf = async id => { const v = await getRec(TK, id); const d = (await api('GET', `/desk/tickets/${id}`)).j?.data; return { status: v.status, closed: v.closed_time ?? d?.closed_at ?? d?.closed_time ?? null }; };
const snap = async (label, extra) => { const row = { label, at: new Date().toISOString().slice(11, 19), A: { ...(await closedOf(A)), sla: await slaOf(A) }, Bclosed: (await closedOf(B)).closed, workload: await wl(), ...(extra ? { ctrl: { ...(await closedOf(extra)), sla: await slaOf(extra) } } : {}) }; res.steps.push(row); log(JSON.stringify(row)); };
await snap('on_hold (now)');
res.toOpen = await setType('open'); await sleep(30000); await snap('open +30s'); await sleep(150000); await snap('open +3min');
// control: ticket moved by hand Open -> Closed -> On Hold -> Open (phone channel, same policy)
const x = await api('POST', `/modules/${TK}/records`, { data: data({ subject: 'QA RT28 SLA ctrl', description: 'QA RT28 retest - delete', status: 'Open', department: CS, priority: 'Low', channel: 'phone' }) }); const K = x.j?.data?.id; t.tickets.push(K); keep(); led('Desk ticket QA RT28 SLA ctrl ' + K);
const mv = async st => E(await api('PATCH', `/modules/${TK}/records/${K}`, { data: data({ status: st }) })).slice(0, 150);
await sleep(15000); await snap('ctrl open', K);
res.c1 = await mv('Closed'); await sleep(20000); await snap('ctrl closed +20s', K); await sleep(60000);
res.c2 = await mv('On Hold'); await sleep(20000); await snap('ctrl on hold +20s', K); await sleep(60000);
res.c3 = await mv('Open'); await sleep(30000); await snap('ctrl open +30s', K); await sleep(60000); await snap('ctrl open +90s', K);
fs.writeFileSync(RUN + '/out/sla4.json', JSON.stringify(res, null, 1)); log(res.toOpen, res.c1, res.c2, res.c3);
