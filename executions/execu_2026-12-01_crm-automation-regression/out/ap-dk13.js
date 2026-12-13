eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const da = (m, p, b) => api(m, p, b, D); const o = {}; const t6 = SA.dk2.f6ticket;
const ex = arr((await da('GET', '/workflow/executions?limit=60&app_key=desk')).j?.data).filter(x => JSON.stringify(x).includes(t6));
o.execs = ex.map(x => short({ id: x.id, outcome: x.outcome, at: x.evaluatedAt, actions: (x.actions || []).map(a => a.actionType + ':' + a.status + ':' + (a.lastError || '')) }, 300));
if (ex[0]) { const d = await da('GET', `/workflow/executions/${ex[0].id}`); o.execDetail = short(d.j?.data?.actions || d.j?.data, 600); }
for (const p of [`/desk/tickets/${t6}/activities`, `/desk/tickets/${t6}/tasks`, `/desk/activities?ticket_id=${t6}`, `/desk/activities?entity_id=${t6}`]) { const r = await da('GET', p); o[p.replace(t6, '{t}')] = r.s + ' ' + short(r.j?.data, 250); }
return o;
