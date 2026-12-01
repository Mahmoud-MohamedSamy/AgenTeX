eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
// Deals / Tasks / Custom fields & create blueprints
const dealsF = arr((await api('GET', `/modules/${DEALS}/fields?limit=600`)).j?.data); o.dealReq = dealsF.filter(x => x.required).map(x => x.fieldName); o.dealName = dealsF.find(x => x.fieldName === 'deal_name') ? 'deal_name' : dealsF.filter(x => /name/.test(x.fieldName)).map(x => x.fieldName).slice(0, 5);
o.pipeField = dealsF.filter(x => /pipeline/.test(x.fieldName)).map(x => x.fieldName + ':' + x.datatypeKey);
const own = { allowedUserIds: [], allowOwner: true, allowedRoles: [] };
const dd = { name: 'QA REG BP 28 Deals stage', description: 'regression 1 Dec', moduleKey: 'deals', layoutId: D_LAY, pipelineId: D_PIPE, targetField: 'stage', continuous: false, entryCriteria: { op: 'startsWith', field: 'deal_name', value: 'QA REG BP 28' },
  states: [st('qualification', 0), st('needs_analysis', 1), st('closed_won', 2, true)], transitions: [tr('t0', 'QA REG 28 analyse', 'qualification', 'needs_analysis', [setF('description', 'QA REG BP28 after')], own), tr('t1', 'QA REG 28 win', 'needs_analysis', 'closed_won', [], own)] };
const td = { name: 'QA REG BP 29 Tasks priority', description: 'regression 1 Dec', moduleKey: 'tasks', layoutId: (arr((await api('GET', `/modules/${TASKS}/layouts`)).j?.data).find(l => l.name === 'Standard') || {}).id, targetField: 'priority', continuous: false, entryCriteria: { op: 'startsWith', field: 'subject', value: 'QA REG BP 29' },
  states: [st('low', 0), st('normal', 1), st('high', 2, true)], transitions: [tr('t0', 'QA REG 29 raise', 'low', 'normal', [setF('description', 'QA REG BP29 after')], own), tr('t1', 'QA REG 29 high', 'normal', 'high', [], own)] };
const cd = { name: 'QA REG BP 30 Custom stage', description: 'regression 1 Dec', moduleKey: 'qa_reg_custom', layoutId: '76f8e845-1d36-41a2-ae6c-c103c2b75d8b', targetField: 'reg_stage', continuous: false, entryCriteria: { op: 'startsWith', field: 'name', value: 'QA REG BP 30' },
  states: [st('New', 0), st('Working', 1), st('Done', 2, true)], transitions: [tr('t0', 'QA REG 30 work', 'New', 'Working', [setF('reg_note', 'QA REG BP30 after')], own), tr('t1', 'QA REG 30 done', 'Working', 'Done', [], own)] };
for (const [M, d] of [[DEALS, dd], [TASKS, td], [CUSTOM, cd]]) { if (SB.bps?.[d.name]) { o[d.name] = 'exists'; continue; } const c = await bpCreate(M, d, true); o[d.name] = c.id ? c.id.slice(0, 8) + ' on=' + c.on : c.err; }
return o;
