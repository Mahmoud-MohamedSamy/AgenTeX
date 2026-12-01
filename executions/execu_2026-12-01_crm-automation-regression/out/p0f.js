const B = JSON.parse(fs.readFileSync(RUN + '/out/baseline-crm.json', 'utf8'));
const id = k => B.modules.find(m => m.key === k).id;
const o = { mods: Object.fromEntries(['leads', 'deals', 'tasks'].map(k => [k, id(k)])) };
for (const k of ['leads', 'deals', 'tasks']) { const r = await api('GET', `/modules/${id(k)}/layouts`); o[k] = arr(r.j?.data).map(l => `${l.id.slice(0, 8)} ${l.name} ${l.isDefault || l.is_default ? '(default)' : ''} ${l.status || ''}`); }
const p = await api('GET', `/modules/${id('deals')}/pipelines`); o.pipelines = p.s + ' ' + short(arr(p.j?.data).map(x => `${x.id.slice(0, 8)} ${x.name} layout ${String(x.layoutId || x.layout_id).slice(0, 8)} ${x.isDefault ? 'default' : ''}`), 800);
const rp = B['review-processes'].items.map(x => `${x.name} ${B.modules.find(m => m.id === x.moduleId)?.key} layout ${String(x.layoutId).slice(0, 8)} active ${x.isActive}`); o.reviews = rp;
return o;
