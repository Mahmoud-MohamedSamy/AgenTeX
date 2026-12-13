// 3182 read-only: do automation items point to a module that does not exist? (staging CRM)
const BAD = 'a26a20be-8b90-49cc-9af4-99dde65a4a54'; const res = {};
const mods = L((await api('GET', '/modules')).j?.data); const ids = new Set(mods.map(m => m.id)); res.modules = mods.length;
res.badModule = E(await api('GET', '/modules/' + BAD)).slice(0, 120);
const lists = { wf: '/workflow/rules?app_key=crm&limit=200', ar: '/workflow/assignment-rules?limit=200', act: '/workflow/actions?limit=200', ap: '/workflow/approval-processes?limit=200', rp: '/workflow/review-processes?limit=200' };
for (const [k, p] of Object.entries(lists)) { const r = await api('GET', p); const l = L(r.j?.data); res[k] = { s: r.s, n: l.length, orphans: l.filter(x => { const m = x.moduleId || x.module_id || x.module?.id; return m && !ids.has(m); }).map(x => ({ id: x.id, name: x.name, module: x.moduleId || x.module_id || x.module?.id, moduleName: x.moduleName || x.module_name || x.module?.name, active: x.isActive ?? x.is_active })) , named: l.filter(x => /Send Email to Manager|Assign New Lead|Send Mail|Add New Company|Review Leads Info/.test(x.name || '')).map(x => ({ id: x.id, name: x.name, module: x.moduleId || x.module_id || x.module?.id })) }; }
fs.writeFileSync(RUN + '/out/m3182.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
