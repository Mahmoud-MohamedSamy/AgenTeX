const SN = 'QA RT28 Dist', OWNER = '97be04b6-0a08-4883-aa51-e1650b11cab7', CS = '7e1ac409-58b0-41ab-97e1-0e7d5c8c5158'; const [A, B] = made.tk.tickets.slice(-4, -2); const res = {};
const statuses = async () => (await api('GET', '/desk/ticket-statuses')).j.data.statuses;
const setType = async ty => { const c = await statuses(); return (await api('PUT', '/desk/ticket-statuses', { statuses: c.map(s => s.value === SN ? { ...s, type: ty } : s) })).s; };
const rd = async () => ({ A: (await api('GET', `/desk/tickets/${A}`)).j?.data?.closed_at ?? null, B: (await api('GET', `/desk/tickets/${B}`)).j?.data?.closed_at ?? null, wl: (await api('GET', `/desk/agents/${OWNER}/workload`)).j?.data?.departments?.find(d => d.department_id === CS)?.open_tickets, slaA: ((await api('GET', `/desk/tickets/${A}/sla`)).j?.data?.obligations || []).map(o => o.kind + ':' + o.state).join(' ') });
res.before = await rd(); res.t1 = await setType('closed'); await sleep(20000); res.closed = await rd();
res.t2 = await setType('open'); await sleep(20000); res.reopened = await rd(); res.finalType = (await statuses()).find(s => s.value === SN).type;
fs.writeFileSync(RUN + '/out/sla5.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
