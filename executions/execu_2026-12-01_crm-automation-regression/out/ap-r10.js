eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {}; const R = SA.records;
const O = api;
// AP-20 delegate A -> O, O approves
let id = R.ap04_10pm, s = await st(LEADS, id); o.ap20_inst = String(s.instanceId).slice(0, 8) + ' ' + s.state;
o.ap20_cands = short(arr((await A('GET', `/workflow/approvals/${s.instanceId}/delegate-candidates`)).j?.data).map(x => x.displayName || x.name).slice(0, 5), 150);
o.ap20_delegate = E(await act(A, s.instanceId, 'delegate', { toUserId: UID.O, comment: 'QA REG AP 20 please take this' }));
let s2 = await st(LEADS, id); o.ap20_after = { approvers: s2.currentApprovers, hist: short(s2.history.slice(-1), 300) };
o.ap20_Aapprove = E(await act(A, s.instanceId, 'approve', { comment: 'A after delegating' }));
o.ap20_Oapprove = E(await act(O, s.instanceId, 'approve', { comment: 'O approves as delegate' })); o.ap20_status = (await rec(LEADS, id)).approval_status;
// AP-21 admin takeover approve on ap04_recheck, takeover reject on ap04_2dec
id = R.ap04_recheck; s = await st(LEADS, id); o.ap21_inst = String(s.instanceId).slice(0, 8) + ' ' + s.state + ' canTakeover(O) ' + s.canTakeover;
o.ap21_takeApprove = E(await act(O, s.instanceId, 'takeover/approve', { comment: 'QA REG AP 21 admin override' })); s2 = await st(LEADS, id); o.ap21 = { status: (await rec(LEADS, id)).approval_status, last: short(s2.history.slice(-1), 250) };
id = R.ap04_2dec; s = await st(LEADS, id); o.ap21_takeReject = E(await act(O, s.instanceId, 'takeover/reject', { comment: 'QA REG AP 21 admin reject' })); o.ap21b = (await rec(LEADS, id)).approval_status;
o.ap21_UtakeTry = E(await act(U, (await st(LEADS, R.ap13_editonly)).instanceId, 'takeover/approve', { comment: 'U not admin' }));
// AP-22 status reset by owner on approved r05, and by U
id = R['2dec_ap05']; o.ap22_U = E(await U('POST', `/workflow/approvals/records/${LEADS}/${id}/status-reset`, { reason: 'U try' }));
o.ap22_O = E(await O('POST', `/workflow/approvals/records/${LEADS}/${id}/status-reset`, { reason: 'QA REG AP 22 reset' })); await sleep(4000); o.ap22_after = (await rec(LEADS, id)).approval_status + ' / ' + (await st(LEADS, id)).state;
// AP-25 + AP-31 + AP-32: processes DEALS/TASKS are inactive; their pending records are still approvable?
for (const [k, mod, who] of [['ap31_deal', DEALS, A], ['ap32_task', TASKS, A]]) { id = R[k]; s = await st(mod, id); o[k + '_before'] = s.state + ' approvers ' + JSON.stringify(s.currentApprovers); o[k + '_approve'] = E(await act(who, s.instanceId, 'approve', { comment: 'QA REG AP ' + k })); o[k + '_after'] = (await rec(mod, id)).approval_status; }
o.processesActive = { DEALS: (await getP(SA.DEALS)).isActive, TASKS: (await getP(SA.TASKS)).isActive };
// AP-29 notifications for A
for (const p of ['/notifications?limit=10', '/notifications/me?limit=10', '/iam/notifications?limit=10']) { const r = await A('GET', p); if (r.s < 300) { o.ap29 = p + ' ' + short(arr(r.j?.data?.items || r.j?.data).filter(x => /approv/i.test(JSON.stringify(x))).slice(0, 4).map(x => (x.createdAt || x.created_at) + ' ' + (x.title || x.message || x.body)), 600); break; } else o['ap29_' + p] = r.s; }
return o;
