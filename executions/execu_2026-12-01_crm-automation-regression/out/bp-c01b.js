eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
for (const q of ['?limit=200', '?status=all', '?include_inactive=true', '?is_active=false', '?all=true']) { const r = await api('GET', `/modules/${LEADS}/blueprints${q}`); o[q] = r.s + ' ' + arr(r.j?.data).length + ' ' + short(r.j?.meta || r.j?.pagination, 120); }
const g = await api('GET', `/blueprints?module_id=${LEADS}`); o.global = g.s + ' ' + arr(g.j?.data).length;
const g2 = await api('GET', `/blueprints`); o.global2 = g2.s + ' ' + arr(g2.j?.data).length + ' ' + short(arr(g2.j?.data).map(x => x.definition?.name || x.name), 600);
return o;
