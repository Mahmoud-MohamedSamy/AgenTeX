eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const r05 = SA.records['2dec_ap05'], r06 = SA.records['2dec_ap06'], r09 = SA.records['2dec_ap09'];
await sleep(5000); let f = await rec(LEADS, r05); o.ap05 = { status: f.approval_status, desc: f.description, state: (await st(LEADS, r05)).state, hist: short((await st(LEADS, r05)).history, 300) };
const tasks = arr((await api('GET', `/modules/${TASKS}/records?limit=50&sort_by=created_at&sort_dir=desc`)).j?.data).map(x => ({ id: x.id, v: flat(x.data) })).filter(x => /QA REG AP 17 final task/.test(x.v.subject || ''));
o.ap17_tasks = tasks.map(x => ({ id: x.id.slice(0, 8), owner: x.v.owner || x.v.task_owner, desc: x.v.description, rel: x.v.related_to || x.v.what_id })).slice(0, 3);
// AP-06 reject
const s6 = await st(LEADS, r06); o.ap06_reject = E(await act(A, s6.instanceId, 'reject', { comment: 'QA REG AP 06 rejected: fix the name' })); await sleep(6000);
f = await rec(LEADS, r06); const s6b = await st(LEADS, r06); o.ap06 = { status: f.approval_status, desc: f.description, state: s6b.state, hist: short(s6b.history, 400) };
o.ap06_rejectNoComment = 'see AP-09 record'; 
// AP-07 U edits (name) and resubmits
o.ap07_edit = E(await U('PATCH', `/modules/${LEADS}/records/${r06}`, { data: vals({ first_name: 'QA REG AP 06 reject fixed' }) }));
o.ap07_resubmit = E(await act(U, s6.instanceId, 'resubmit', {})); await sleep(6000);
const s7 = await st(LEADS, r06); o.ap07 = { status: (await rec(LEADS, r06)).approval_status, state: s7.state, inst: String(s7.instanceId).slice(0, 8), sameInst: s7.instanceId === s6.instanceId };
// AP-09 self approve (A submitted, A approver)
const s9 = await st(LEADS, r09); o.ap09_self = E(await act(A, s9.instanceId, 'approve', { comment: 'self' })); o.ap09_status = (await rec(LEADS, r09)).approval_status;
o.ap09_rejectNoComment = E(await act(A, s9.instanceId, 'reject', {}));
// AP-12 edit approved r05
o.ap12_edit = E(await U('PATCH', `/modules/${LEADS}/records/${r05}`, { data: vals({ description: 'edited after approval' }) })); await sleep(6000);
const s12 = await st(LEADS, r05); o.ap12 = { status: (await rec(LEADS, r05)).approval_status, state: s12.state, inst: String(s12.instanceId).slice(0, 8) };
return o;
