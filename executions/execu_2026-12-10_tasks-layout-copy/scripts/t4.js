const R = []; const rec = (id, v, n) => { R.push(`${id} ${v}: ${n}`); result(id, v, n); };
const id = fs.readFileSync(RUN + '/out/p4-id.txt', 'utf8').trim();
const LR = arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).find(x => /required to complete/.test(x.name));
const toggle = async (o, status) => { const b = JSON.parse(JSON.stringify(o)); b.status = status; for (const k of ['id', 'moduleId', 'createdAt', 'createdBy', 'createdByName', 'lastModifiedAt', 'lastModifiedBy', 'lastModifiedByName', 'lastModifiedName', 'definitionError', 'warnings', 'staleTargets']) delete b[k];
  const x = await api('PUT', `/modules/${TASKS}/layout-rules/${o.id}`, b); ledger(`layout rule "${o.name}" → ${status}: ${x.s}`); return x; };
await toggle(LR, 'disabled');
let r = await api('PATCH', `/modules/${TASKS}/records/${id}`, { data: data({ description: 'QA NDC-TASKS edited later 2 - delete' }) });
await toggle(arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).find(x => x.id === LR.id), 'active');
rec('P4-validation-rule', r.s >= 400 ? 'CONFIRMED (bug)' : 'NOT AFFECTED', `layout rule off, validation rule "Survey must be chosen" on, edit description only → ${r.s} ${r.s >= 300 ? msg(r) : 'saved'}`);
R.push('layout rule status now: ' + arr((await api('GET', `/modules/${TASKS}/layout-rules`)).j).find(x => x.id === LR.id).status);
// P2: field settings for Subject, and type change
const S = await stgFields(); const sub = S.find(f => f.apiName === 'subject');
R.push('subject field: type ' + sub.datatypeKey + ', config ' + JSON.stringify(sub.config) + ', options ' + JSON.stringify(sub.datatypeOptions) + ', capabilities ' + JSON.stringify(sub.capabilities));
const dt = await api('GET', `/modules/fields/datatypes`); const dts = arr(dt.j); const sl = dts.find(d => (d.key || d.datatypeKey) === 'single_line');
R.push('single_line datatype options: ' + JSON.stringify(sl || dt.s).slice(0, 600));
const b = { ...sub, datatypeKey: 'pick_list', config: { ...sub.config, allowed_values: ['Follow up', 'Send email', 'Call', 'Send quote', 'Demo', 'Webinar', 'Meeting', 'Prepare proposal', 'Get approval', 'Check-in'] } }; delete b.id;
r = await api('PUT', `/modules/${TASKS}/fields/${sub.id}`, b);
rec('P2-type-change', r.s >= 400 ? 'CONFIRMED' : 'NOT REPRODUCED', `change Subject single_line → pick_list → ${r.s} ${r.s >= 300 ? msg(r) : 'CHANGED'}`);
if (r.s < 300) { const back = { ...sub }; delete back.id; const x = await api('PUT', `/modules/${TASKS}/fields/${sub.id}`, back); ledger('subject reverted to single_line: ' + x.s); R.push('reverted ' + x.s); }
return R;
