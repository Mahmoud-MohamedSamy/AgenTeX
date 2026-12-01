const TK = '88e8ea44-1658-4df3-9930-d0902b91073d', SN = 'QA RT28 Dist'; const t = made.tk;
const statuses = async () => (await api('GET', '/desk/ticket-statuses')).j.data.statuses;
const c = await statuses(); log('type now', c.find(s => s.value === SN)?.type);
log('reset open', E(await api('PUT', '/desk/ticket-statuses', { statuses: c.map(s => s.value === SN ? { ...s, type: 'open' } : s) })).slice(0, 200));
const ids = t.tickets.slice(-3); made.tk.st = ids; keep();
for (const id of ids) { const p = await api('PATCH', `/modules/${TK}/records/${id}`, { data: data({ status: SN }) }); const v = await getRec(TK, id); log(id.slice(0, 8), v.subject, E(p).slice(0, 250), '->', v.status, 'owner', v.owner); }
