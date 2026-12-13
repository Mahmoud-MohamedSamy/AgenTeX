eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const lv0 = (await getP(SA.L1)).rules[0].levels[0];
// AP-09 again: A submits, A is approver
const r9b = SA.records['2dec_ap09b'] || await mkRec(A, LEADS, { first_name: 'QA REG AP 09 self b' }, 'ap09b'); let s = await waitInst(LEADS, r9b, 120);
if (s) { const v = (await A('GET', `/workflow/approvals/records/${LEADS}/${r9b}`)).j?.data; o.ap09b_Aview = { canApprove: v.canApprove, isCurrentApprover: v.isCurrentApprover, isProcessAdmin: v.isProcessAdmin, blocked: v.viewerDecisionBlockedReason, canTakeover: v.canTakeover }; } else o.ap09b = 'no instance in 120s';
// AP-14 + AP-16
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0, afterStageUpdateFields: { type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { lead_source: sv('referral') } } }, { ...lv0, approver: { kind: 'users', values: [UID.S], mode: null }, afterStageUpdateFields: null }]; });
const r14 = await mkRec(U, LEADS, { first_name: 'QA REG AP 14 two levels' }, 'ap14'); s = await waitInst(LEADS, r14, 120);
if (!s) o.ap14 = 'no instance in 120s'; else {
o.ap14_start = { stage: s.currentStage, levels: s.totalLevels, approvers: s.currentApprovers };
o.ap14_Sbefore = E(await act(S, s.instanceId, 'approve', { comment: 'S too early' }));
o.ap14_A = E(await act(A, s.instanceId, 'approve', { comment: 'L1 ok' })); await sleep(8000);
let s2 = await st(LEADS, r14); let f = await rec(LEADS, r14); o.ap14_mid = { stage: s2.currentStage, approvers: s2.currentApprovers, status: f.approval_status, lead_source: f.lead_source };
o.ap14_S = E(await act(S, s.instanceId, 'approve', { comment: 'L2 ok' })); await sleep(8000);
s2 = await st(LEADS, r14); f = await rec(LEADS, r14); o.ap14_end = { state: s2.state, status: f.approval_status, desc: f.description, lead_source: f.lead_source, hist: s2.history.map(h => h.eventKind + '@' + h.levelIndex).join(',') }; }
// AP-15
for (const [tag, ap, extra, v] of [['manager', { kind: 'manager', values: [], mode: null }, {}, { first_name: 'QA REG AP 15 manager' }], ['owner', { kind: 'record_owner', values: [], mode: null }, {}, { first_name: 'QA REG AP 15 owner', owner: UID.S }], ['submgr', { kind: 'users', values: [UID.S], mode: null }, { assignToSubmitterManager: true }, { first_name: 'QA REG AP 15 submgr' }]]) {
  await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0, ...extra, approver: ap }]; });
  const r = await mkRec(U, LEADS, v, 'ap15' + tag); const x = await waitInst(LEADS, r, 120); o['ap15_' + tag] = x ? x.currentApprovers : 'no instance'; if (tag === 'owner') o.ap15_ownerField = (await rec(LEADS, r)).owner; }
await putP(SA.L1, b => { b.rules[0].levels = [{ ...lv0 }]; });
o.names = { A: UID.A.slice(0, 8), S: UID.S.slice(0, 8), U: UID.U.slice(0, 8), O: UID.O.slice(0, 8) };
return o;
