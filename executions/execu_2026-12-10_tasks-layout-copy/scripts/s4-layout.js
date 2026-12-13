const pm = JSON.parse(fs.readFileSync(RUN + '/prod/modules.json', 'utf8'));
const sm = arr((await api('GET', '/modules')).j);
const P = rd('prod/tasks-fields.json'); const S = await stgFields(); const sf = {}; S.forEach(f => sf[f.apiName] = f.id);
const map = {}; P.forEach(f => map[f.id] = sf[f.apiName]);
for (const m of pm) { const s = sm.find(x => (x.apiName || x.moduleKey) === m.api); if (s) map[m.id] = s.id; }
const pl = rd('prod/layout-a7e0fb96-4e2e-4599-9238-3a7a3829daa0.json');
const cur = (await api('GET', `/modules/${TASKS}/layouts/${STD}`)).j.data;
if (!fs.existsSync(RUN + '/staging-backup-before/layout-standard-live.json')) fs.writeFileSync(RUN + '/staging-backup-before/layout-standard-live.json', JSON.stringify(cur));
let txt = JSON.stringify(pl.views).replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g, u => map[u] || u);
const views = JSON.parse(txt);
for (const k of Object.keys(views)) { views[k].id = cur.views[k].id; views[k].rowVersion = cur.views[k].rowVersion; delete views[k].updatedAt; delete views[k].updatedBy; }
const left = [...new Set(JSON.stringify(views).match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g))].filter(u => !Object.values(map).includes(u) && !JSON.stringify(cur).includes(u));
log('uuids kept as-is (sections/columns):', left.length);
const body = { ...cur, views, dependencies: [] }; for (const k of ['id', 'displayInHelpCenter', 'helpCenterDisplayName', 'allowNonDepartmentAgents', 'ticketStatuses', 'helpCenter']) delete body[k];
const r = await api('PUT', `/modules/${TASKS}/layouts/${STD}`, body);
ledger(`replaced Tasks Standard layout views with prod copy → ${r.s}`);
log('PUT', r.s, r.s >= 300 ? r.t.slice(0, 800) : '');
const after = (await api('GET', `/modules/${TASKS}/layouts/${STD}`)).j.data;
for (const k of Object.keys(after.views)) { const secs = after.views[k].layout.sections; log(k, secs.length, 'sections,', secs.reduce((n, s) => n + s.columns.reduce((m, c) => m + c.fields.length, 0), 0), 'fields', '| prod', pl.views[k].layout.sections.reduce((n, s) => n + s.columns.reduce((m, c) => m + c.fields.length, 0), 0)); }
log('survey section ids kept:', ['0794004b-94aa-4577-add8-c7ce46e231a5', 'c9c770a6-b3dd-432d-ab17-103822f0cd62'].map(i => JSON.stringify(after).includes(i)));
fs.writeFileSync(RUN + '/staging/layout-standard-after.json', JSON.stringify(after));
