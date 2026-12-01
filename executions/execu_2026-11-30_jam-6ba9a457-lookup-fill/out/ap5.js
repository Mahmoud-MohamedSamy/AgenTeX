const out = {}; const T = ST.TGT; const ap = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data;
const FU = { type: 'FieldUpdate', order: 0, delaySeconds: 0, standaloneActionId: null, fieldUpdates: { lk_a: { kind: 'string', stringValue: ST.S1 } } };
const rule = ap.rules[0]; rule.levels[0].afterStageUpdateFields = FU; rule.finalActions = []; rule.criteria = { ...rule.criteria, stringValue: 'QA LF AP' };
const body = { moduleId: ap.moduleId, name: ap.name, description: ap.description, executeOnCreate: true, executeOnEdit: false, followsPreviousStage: false, isActive: true, priority: ap.priority, admins: ap.admins, rules: [rule], entryGuard: ap.entryGuard };
let r = await api('PUT', `/workflow/approval-processes/${ST.AP}`, body); out.put = E(r).slice(0, 300); if (r.s >= 300) { r = await api('PATCH', `/workflow/approval-processes/${ST.AP}`, body); out.patch = E(r).slice(0, 300); }
const g = (await api('GET', `/workflow/approval-processes/${ST.AP}`)).j?.data; out.stored = 'stageFU=' + !!g.rules[0].levels[0].afterStageUpdateFields + ' final=' + g.rules[0].finalActions.length;
const rec = await mkRec(T, 'QA LF AP api 3', { name: 'QA LF AP api 3' }); ST.APREC2 = rec.id; saveState(); await sleep(8000);
const v = await getRec(T, rec.id); const s = (await api('GET', `/workflow/approvals/records/${T}/${rec.id}`)).j?.data; out.newRecord = 'approval=' + v.approval_status + ' instance=' + (s?.instanceId ? 'yes' : 'no') + ' state=' + s?.state + ' canApprove=' + s?.canApprove;
return out;
