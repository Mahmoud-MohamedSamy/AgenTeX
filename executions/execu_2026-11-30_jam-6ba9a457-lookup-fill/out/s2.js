const out = {}; const T = ST.TGT;
const cur = (await api('GET', `/workflow/rules/${ST.WF}`)).j?.data; out.wfOn = E(await api('PATCH', `/workflow/rules/${ST.WF}`, { ...cur, isActive: true })).slice(0, 150);
const f = arr((await api('GET', `/modules/${T}/fields`)).j?.data).find(x => x.fieldName === 't_stage');
out.stageDefault = E(await api('PUT', `/modules/${T}/fields/${f.id}`, { ...f, datatypeOptions: { ...f.datatypeOptions, default_value: 'New' } })).slice(0, 150);
// put t_stage on layout views
const L = '231ec35f-875c-4380-83f2-46d4d630d1df'; const d = (await api('GET', `/modules/${T}/layouts/${L}`)).j?.data; const fl = arr((await api('GET', `/modules/${T}/fields`)).j?.data); const g = fl.find(x => x.fieldName === 't_stage');
for (const vk of Object.keys(d.views)) { const col = d.views[vk].layout.sections[0].columns[0]; if (!col.fields.some(x => x.fieldName === 't_stage')) col.fields.push({ id: g.id, apiName: g.apiName, fieldName: g.fieldName, labels: g.labels, datatypeKey: g.datatypeKey, fieldOrder: col.fields.length, config: { ...(g.config || {}), required: false, unique: false, requiredPerLayout: false }, isSystemField: false, isDeletable: true, isSystemManaged: false, datatypeOptions: g.datatypeOptions }); d.views[vk].layout.unusedFieldIds = (d.views[vk].layout.unusedFieldIds || []).filter(x => x !== g.id); }
out.layout = E(await api('PUT', `/modules/${T}/layouts/${L}`, { rowVersion: d.rowVersion, name: d.name, views: d.views, dependencies: d.dependencies || [] })).slice(0, 150);
const ap = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data; out.ap = ap ? 'active=' + ap.isActive + ' onCreate=' + ap.executeOnCreate + ' final=' + JSON.stringify(ap.rules?.[0]?.finalActions).slice(0, 200) : 'missing';
const bp = (await api('GET', `/modules/${T}/blueprints/${ST.BP}`)).j?.data; out.bp = 'active=' + bp?.isActive;
return out;
