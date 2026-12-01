eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
const r = await mk('leads', '05 b'); o.rec = r.s;
await sleep(45000);
const v = await get('leads', r.id); o.desc = v.description || null;
const a = await get('leads', WS.recs['leads:05 a']); o.descA = a.description || null;
for (const app of ['crm', 'desk']) { const e = await api('GET', '/workflow/executions?limit=5', undefined, { 'x-app-key': app }); o['newest_' + app] = arr(e.j?.data).slice(0, 3).map(x => x.evaluatedAt + ' ' + x.outcome + ' ' + x.triggerKind); }
const e2 = await api('GET', '/workflow/executions?limit=5&app_key=desk', undefined, { 'x-app-key': 'desk' }); o.desk2 = arr(e2.j?.data).slice(0, 3).map(x => x.evaluatedAt + ' ' + x.moduleId?.slice(0, 8));
const au = await api('GET', '/audit/events?app_key=workflow&limit=5'); o.audit = au.s + ' ' + short(arr(au.j?.data).slice(0, 3).map(x => (x.occurredAt || x.createdAt || x.at) + ' ' + (x.action || x.eventType)), 300);
return o;
