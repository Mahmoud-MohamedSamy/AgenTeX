const out = {}; const T = ST.TGT; const ap = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data;
const other = '7e5e7c27-46e4-4bf6-b021-7bd219d34472'; const rule = ap.rules[0]; rule.levels[0].approver = { kind: 'users', values: [other], mode: null };
const r = await api('PATCH', `/workflow/approval-processes/${ST.AP}`, { moduleId: ap.moduleId, name: ap.name, description: ap.description, executeOnCreate: true, executeOnEdit: false, followsPreviousStage: false, isActive: true, priority: ap.priority, admins: ap.admins, rules: [rule], entryGuard: ap.entryGuard }); out.patch = E(r).slice(0, 200);
const rec = await mkRec(T, 'QA LF AP api 4', { name: 'QA LF AP api 4' }); ST.APREC4 = rec.id; saveState(); await sleep(10000);
const s = (await api('GET', `/workflow/approvals/records/${T}/${rec.id}`)).j?.data; const v = await getRec(T, rec.id);
out.newRecord = 'approval=' + v.approval_status + ' instance=' + (s?.instanceId ? 'yes' : 'no') + ' state=' + s?.state + ' canApprove=' + s?.canApprove + ' canTakeover=' + s?.canTakeover + ' admin=' + s?.isProcessAdmin;
const q = arr((await api('GET', '/workflow/approvals/queue')).j?.data); out.newestInQueue = q.map(x => x.submittedAt).sort().slice(-1)[0];
return out;
