eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const lv0 = (await getP(SA.L1)).rules[0].levels[0];
// AP-08
const r8 = SA.records['2dec_ap08']; let s = await waitInst(LEADS, r8, 60); if (!s) return { stalled: 'ap08 still no instance' };
const s9u = await st(LEADS, SA.records['2dec_ap09u']); o.ap09u = s9u.instanceId ? { inst: s9u.instanceId.slice(0,8), canApprove: s9u.canApprove, blocked: s9u.viewerDecisionBlockedReason } : 'none';
if (s9u.instanceId) { const u9 = await U('GET', `/workflow/approvals/records/${LEADS}/${SA.records['2dec_ap09u']}`); o.ap09u_U = { canApprove: u9.j?.data?.canApprove, blocked: u9.j?.data?.viewerDecisionBlockedReason }; o.ap09u_try = E(await act(U, s9u.instanceId, 'approve', { comment: 'self U' })); }
o.ap08_rej = E(await act(A, s.instanceId, 'reject', { comment: 'QA REG AP 08 reject' })); await sleep(4000);
o.ap08_edit = E(await U('PATCH', `/modules/${LEADS}/records/${r8}`, { data: vals({ first_name: 'QA REGX 08 nomatch' }) }));
const rs = await act(U, s.instanceId, 'resubmit', {}); o.ap08_resubmit = E(rs) + ' ' + short(rs.j?.data || rs.j, 250); await sleep(5000);
o.ap08_after = { status: (await rec(LEADS, r8)).approval_status, state: (await st(LEADS, r8)).state };
// AP-14 + AP-16: two levels (A then S), stage update after level 1
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0, afterStageUpdateFields: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { lead_source: sv('Advertisement') } }] }, { ...lv0, approver: { kind: 'users', values: [UID.S], mode: null }, afterStageUpdateFields: null }]; });
const r14 = await mkRec(U, LEADS, { first_name: 'QA REG AP 14 two levels' }, 'ap14'); s = await waitInst(LEADS, r14);
o.ap14_start = { stage: s.currentStage, total: s.totalLevels + '/' + s.totalStages, approvers: s.currentApprovers };
o.ap14_Sbefore = E(await act(S, s.instanceId, 'approve', { comment: 'S too early' }));
o.ap14_A = E(await act(A, s.instanceId, 'approve', { comment: 'L1 ok' })); await sleep(6000);
let s2 = await st(LEADS, r14); let f = await rec(LEADS, r14); o.ap14_mid = { stage: s2.currentStage, approvers: s2.currentApprovers, status: f.approval_status, lead_source: f.lead_source };
o.ap14_S = E(await act(S, s.instanceId, 'approve', { comment: 'L2 ok' })); await sleep(6000);
s2 = await st(LEADS, r14); f = await rec(LEADS, r14); o.ap14_end = { state: s2.state, status: f.approval_status, desc: f.description, lead_source: f.lead_source, hist: s2.history.map(h => h.eventKind + '@' + h.levelIndex).join(',') };
// AP-15 approver types: manager (U's manager = A), record_owner (owner S)
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0, approver: { kind: 'manager', values: [], mode: null } }]; });
const r15a = await mkRec(U, LEADS, { first_name: 'QA REG AP 15 manager' }, 'ap15m'); s = await waitInst(LEADS, r15a); o.ap15_manager = s ? s.currentApprovers : 'no inst';
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0, approver: { kind: 'record_owner', values: [], mode: null } }]; });
const r15b = await mkRec(U, LEADS, { first_name: 'QA REG AP 15 owner', owner: UID.S }, 'ap15o'); s = await waitInst(LEADS, r15b); o.ap15_owner = s ? s.currentApprovers : 'no inst'; o.ap15_ownerField = (await rec(LEADS, r15b)).owner;
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0, assignToSubmitterManager: true, approver: { kind: 'users', values: [UID.S], mode: null } }]; });
const r15c = await mkRec(U, LEADS, { first_name: 'QA REG AP 15 submgr' }, 'ap15s'); s = await waitInst(LEADS, r15c); o.ap15_submitterMgrToggle = s ? s.currentApprovers : 'no inst';
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0 }]; });
return o;
