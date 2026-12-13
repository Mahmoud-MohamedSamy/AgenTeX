const R = []; const rec = (id, v, n) => { R.push(`${id} ${v}: ${n}`); result(id, v, n); };
let r;

// P4: make a "legacy" completed task: switch the 2 completion rules off, complete it, switch them back on
const LR = arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).find(x => /required to complete/.test(x.name));
const VR = arr((await api('GET', `/modules/${TASKS}/validation-rules`)).j).find(x => /chosen to complete/.test(x.name));
const toggle = async (kind, o, status) => { const b = JSON.parse(JSON.stringify(o)); b.status = status; for (const k of ['id', 'moduleId', 'createdAt', 'createdBy', 'createdByName', 'lastModifiedAt', 'lastModifiedBy', 'lastModifiedByName', 'lastModifiedName', 'definitionError', 'warnings', 'staleTargets']) delete b[k];
  const x = await api('PUT', `/modules/${TASKS}/${kind}/${o.id}`, b); ledger(`${kind} "${o.name}" → ${status}: ${x.s}`); return x; };
r = await mk('P4 legacy completed', { country: 'Egypt', task_category: 'Visits', survey: 'Not selected' }); const id = keep(r);
let a = await toggle('layout-rules', LR, 'disabled'), b = await toggle('validation-rules', VR, 'disabled');
let c = await api('PATCH', `/modules/${TASKS}/records/${id}`, { data: data({ status: 'Completed' }) });
const LR2 = arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).find(x => x.id === LR.id), VR2 = arr((await api('GET', `/modules/${TASKS}/validation-rules`)).j).find(x => x.id === VR.id);
const a2 = await toggle('layout-rules', LR2, 'active'), b2 = await toggle('validation-rules', VR2, 'active');
R.push(`setup: rules off ${a.s}/${b.s} ${a.s >= 300 ? msg(a) : ''}${b.s >= 300 ? msg(b) : ''}; complete without survey/location → ${c.s} ${c.s >= 300 ? msg(c) : ''}; rules back on ${a2.s}/${b2.s}`);
const st = [arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).find(x => x.id === LR.id).status, arr((await api('GET', `/modules/${TASKS}/validation-rules`)).j).find(x => x.id === VR.id).status];
R.push('rule status now: ' + st.join('/'));
if (c.s < 300) {
  r = await api('PATCH', `/modules/${TASKS}/records/${id}`, { data: data({ description: 'QA NDC-TASKS edited later - delete' }) });
  rec('P4', r.s >= 400 ? 'CONFIRMED (bug)' : 'NOT REPRODUCED', `edit description only on a completed task with no survey/location → ${r.s} ${r.s >= 300 ? msg(r) : 'saved'}`);
  fs.writeFileSync(RUN + '/out/p4-response.json', r.t);
  r = await api('PATCH', `/modules/${TASKS}/records/${id}`, { data: data({ priority: 'high' }) });
  R.push(`P4 also: change priority only → ${r.s} ${r.s >= 300 ? msg(r) : 'saved'}`);
  fs.writeFileSync(RUN + '/out/p4-id.txt', id);
}
return R;
