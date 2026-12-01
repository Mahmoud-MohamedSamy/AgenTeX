const o = {};
const d = await api.O('GET', '/desk/departments?page_size=100'); o.depts = arr(d.j?.data).map(x => [x.id, x.name, x.is_enabled ?? x.status]);
for (const p of ['/desk/kb/categories', '/desk/kb/category-groups', '/desk/kb/settings', '/desk/kb/articles?page_size=50', '/desk/help-centers', '/desk/help-center', '/desk/help-widgets', '/desk/kb/article-templates']) { const r = await api.O('GET', p); o[p] = r.s + ' ' + short(r.j?.data, 1500); }
return o;
