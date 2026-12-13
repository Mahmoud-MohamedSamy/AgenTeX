eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const r8 = SA.records['2dec_ap08']; const s8 = await st(LEADS, r8); const f8 = await rec(LEADS, r8);
o.ap08 = { name: f8.first_name, status: f8.approval_status, state: s8.state, hist: s8.history.map(h => h.eventKind).join(','), inst: String(s8.instanceId).slice(0, 8) };
const r9 = SA.records['2dec_ap09u']; const s9 = await st(LEADS, r9); o.ap09u = { status: (await rec(LEADS, r9)).approval_status, state: s9.state, hist: s9.history.map(h => h.eventKind + ':' + String(h.actorUserId).slice(0, 4)).join(','), approvers: s9.currentApprovers };
const u9 = (await U('GET', `/workflow/approvals/records/${LEADS}/${r9}`)).j?.data; o.ap09u_U = { canApprove: u9?.canApprove, blocked: u9?.viewerDecisionBlockedReason };
return o;
