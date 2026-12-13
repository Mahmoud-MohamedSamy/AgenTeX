const r = await api('GET', '/desk/ticket-statuses'); const s = r.j?.data?.statuses; fs.writeFileSync(RUN + '/out/statuses-baseline.json', JSON.stringify(r.j?.data, null, 1));
log(E(r), s.length, JSON.stringify(s.slice(0, 3)), Object.keys(r.j?.data || {}));
log(s.map(x => x.value + ':' + (x.type || x.kind || x.status_type)).join(' | '));
const w = await api('GET', '/desk/agents/97be04b6-0a08-4883-aa51-e1650b11cab7/workload'); log('workload', E(w).slice(0,80), JSON.stringify(w.j?.data).slice(0, 400));
