const BAD = 'a26a20be-8b90-49cc-9af4-99dde65a4a54'; const res = {};
const mods = arr((await get('/modules')).j?.data); const ids = new Set(mods.map(m => m.id)); res.modules = mods.length;
res.badModule = (await get('/modules/' + BAD)).s;
const lists = { wf: '/workflow/rules?app_key=crm&limit=200', ar: '/workflow/assignment-rules?limit=200', act: '/workflow/actions?limit=200', ap: '/workflow/approval-processes?limit=200', rp: '/workflow/review-processes?limit=200' };
const NAMES = /Send Email to Manager|Assign New Lead|Send Mail|Add New Company|Review Leads Info/;
for (const [k, p] of Object.entries(lists)) { const r = await get(p); const l = arr(r.j?.data); const pick = x => ({ id: x.id, name: x.name, module: x.moduleId || x.module_id || x.module?.id, moduleName: x.moduleName || x.module_name || x.module?.name || x.moduleLabel, active: x.isActive ?? x.is_active ?? x.status, keys: Object.keys(x).filter(z => /module|delet|orphan|status|active/i.test(z)) });
  res[k] = { s: r.s, n: l.length, orphans: l.filter(x => { const m = x.moduleId || x.module_id || x.module?.id; return m && !ids.has(m); }).map(pick), named: l.filter(x => NAMES.test(x.name || '')).map(pick) }; }
save('p3182', res); return res;
