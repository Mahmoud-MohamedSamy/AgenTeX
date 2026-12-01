// 3217: workflow FieldUpdate and blueprint transition -> formula fx_wf = qa_num * 2
const M = made.mod, LID = made.layout, isDesk = !!process.env.DESK, APPK = isDesk ? 'desk' : 'crm'; const res = {};
const fl = L((await api('GET', `/modules/${M}/fields`)).j?.data);
if (!fl.find(f => f.fieldName === 'qa_status')) res.statusField = E(await api('POST', `/modules/${M}/fields`, { fields: [fdef('qa_status', 'QA Status', 'status', { allowed_values: ['Open', 'Closed'] })] })).slice(0, 200);
const mk = async (name, v) => { const r = await api('POST', `/modules/${M}/records`, { layout_id: LID, data: data({ name, ...v }) }); if (r.j?.data?.id) { (made.recs ||= []).push(r.j.data.id); keep(); } return r.j?.data?.id; };
// workflow
const T = kind => ({ kind, fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null });
const guard = p => ({ kind: 'StringMatch', field: 'name', operator: 'StartsWith', stringValue: p, caseInsensitive: false });
const w = await api('POST', '/workflow/rules', { moduleId: M, appKey: APPK, layoutId: null, departmentIds: [], name: 'QA RT28 WF set num', description: 'QA RT28 retest - delete', mode: 'Recurring', isActive: true, trigger: T('RecordCreated'), criteria: guard('QA RT28 WF'), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { qa_num: { kind: 'int', intValue: 7 } } }] });
res.wf = E(w).slice(0, 300); if (w.j?.data?.id) { (made.wf ||= []).push(w.j.data.id); keep(); led(APPK + ' workflow rule QA RT28 WF ' + w.j.data.id); }
if (w.s < 300) { const id = await mk('QA RT28 WF rec', { qa_num: 1 }); let v; for (let i = 0; i < 10; i++) { await sleep(3000); v = await getRec(M, id); if (v.qa_num === 7) break; } await sleep(4000); v = await getRec(M, id); res.wfRec = { id, qa_num: v.qa_num, fx_wf: v.fx_wf, fx_dbl: v.fx_dbl }; }
// deactivate WF so it does not touch later records
if (w.j?.data?.id) { const g = await api('GET', '/workflow/rules/' + w.j.data.id); const d = g.j?.data; if (d) res.wfOff = E(await api('PUT', '/workflow/rules/' + d.id, { ...d, isActive: false })).slice(0, 150); }
// blueprint
const ST = id => ({ id, name: id, position: { x: 0, y: 0 } });
const def = { name: 'QA RT28 BP', description: 'QA RT28 retest - delete', moduleKey: isDesk ? 'qa_rt28_fxd' : 'qa_rt28_fx', targetField: 'qa_status', ...(isDesk ? { departmentId: '7e1ac409-58b0-41ab-97e1-0e7d5c8c5158' } : {}), entryCriteria: { op: 'contains', field: 'name', value: 'QA RT28 BP' },
  states: [ST('Open'), ST('Closed')], transitions: [{ id: 't1', name: 'QA close', fromStateId: 'Open', toStateId: 'Closed', before: {}, during: { requiredFields: [{ name: 'qa_num', required: true, datatype: { key: 'number' } }], checklist: [] }, after: { actions: [] } }] };
const b = await api('POST', `/modules/${M}/blueprints`, { definition: def, isActive: true }); res.bp = E(b).slice(0, 400);
if (b.j?.data?.id) { (made.bps ||= []).push(b.j.data.id); keep(); led(APPK + ' blueprint QA RT28 BP ' + b.j.data.id); }
const id = await mk('QA RT28 BP rec', { qa_status: 'Open', qa_num: 1 }); let st;
for (let i = 0; i < 8; i++) { await sleep(2500); st = await api('GET', `/modules/${M}/records/${id}/blueprint-state`); if (JSON.stringify(st.j?.data || '').includes('Open')) break; }
res.bpState = JSON.stringify(st.j?.data).slice(0, 200);
const x = await api('POST', `/modules/${M}/records/${id}/blueprint-transitions/t1`, { qa_num: 7 }); res.bpExec = E(x).slice(0, 300);
await sleep(4000); const v = await getRec(M, id); res.bpRec = { id, qa_status: v.qa_status, qa_num: v.qa_num, fx_wf: v.fx_wf, fx_dbl: v.fx_dbl };
fs.writeFileSync(RUN + '/out/b3-' + APPK + '.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
