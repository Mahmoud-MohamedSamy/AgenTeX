eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
for (const q of ['', '?page=2', '?per_page=200', '?limit=200', '?page_size=200', '?offset=50', '?cursor=50', `?moduleId=${MOD.leads}`, `?moduleId=${MOD.leads}&page=2`, '?skip=50&take=100']) {
  const r = await api('GET', '/workflow/rules' + q); const it = arr(r.j?.data);
  o[q || '(none)'] = r.s + ' n=' + it.length + ' first=' + (it[0]?.name || '').slice(0, 20) + ' meta=' + short(r.j?.meta && Object.fromEntries(Object.entries(r.j.meta).filter(([k, v]) => v !== null)), 80);
}
const a = arr((await api('GET', '/workflow/rules')).j?.data); o.ours37in = a.filter(x => /QA REG WF 37/.test(x.name)).length;
o.allNames = a.length; o.leadsInFirst50 = a.filter(x => x.moduleId === MOD.leads).length;
return o;
