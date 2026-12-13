eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const r14 = SA.records['2dec_ap14']; const s = await st(LEADS, r14);
o.ap14_Sview = short((await S('GET', `/workflow/approvals/records/${LEADS}/${r14}`)).j?.data && (({ canApprove, isCurrentApprover, viewerDecisionBlockedReason }) => ({ canApprove, isCurrentApprover, viewerDecisionBlockedReason }))((await S('GET', `/workflow/approvals/records/${LEADS}/${r14}`)).j.data), 200);
o.ap14_take = E(await act(api, s.instanceId, 'takeover/approve', { comment: 'L2 by admin' })); await sleep(8000);
const f = await rec(LEADS, r14); o.ap14_end = { status: f.approval_status, desc: f.description, hist: (await st(LEADS, r14)).history.map(h => h.eventKind + '@' + h.levelIndex).join(',') };
// AP-17 recheck: two fresh leads
o.a = await mkRec(U, LEADS, { first_name: 'QA REG AP 17 api' }, 'ap17api'); o.b = await mkRec(U, LEADS, { first_name: 'QA REG AP 17 screen' }, 'ap17scr');
for (const k of ['a', 'b']) { const x = await waitInst(LEADS, o[k], 120); o[k + 'inst'] = x ? x.instanceId.slice(0, 8) : 'none'; }
if (o.ainst !== 'none') { o.a_approve = E(await act(A, (await st(LEADS, o.a)).instanceId, 'approve', { comment: 'api approve 17' })); o.a_at = new Date().toISOString(); }
return o;
