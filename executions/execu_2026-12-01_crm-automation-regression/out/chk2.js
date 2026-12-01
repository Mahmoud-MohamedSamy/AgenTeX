const o = {};
for (const ep of ['assignment-rules', 'review-processes', 'approval-processes', 'rules', 'actions']) { const r = await api('GET', `/workflow/${ep}?limit=200`); o[ep] = r.s + ' n=' + arr(r.j?.data).length + ' qa=' + arr(r.j?.data).filter(x => /^QA REG /.test(x.name || '')).length; }
const mods = arr((await api('GET', '/modules?limit=200')).j?.data); o.modules = mods.length; o.custom = !!mods.find(m => m.key === 'qa_reg_custom' || m.moduleKey === 'qa_reg_custom');
const L = await api('GET', '/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records?limit=5&sort_by=created_at&sort_dir=desc'); o.leads = L.s + ' ' + short(arr(L.j?.data).map(x => x.created_at || x.createdAt), 200);
const ly = await api('GET', '/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/layouts'); o.leadLayouts = arr(ly.j?.data).filter(l => /QA REG/.test(l.name)).map(l => l.name);
const ex = await api('GET', '/workflow/executions?limit=3'); o.exec = ex.s + ' ' + short(arr(ex.j?.data).map(x => x.evaluatedAt || x.evaluated_at), 200);
return o;
