eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const A = as('Mahmoud Mohamed'), Us = as('Mahmoud Samy'); const o = {}; const P = (k, v) => { o[k] = v; fs.appendFileSync(RUN + '/out/rr-log.jsonl', JSON.stringify({ k, v }) + '\n'); };
const reasons = arr((await api('GET', '/workflow/review-rejection-reasons')).j?.data); const rid = reasons[0]?.id; P('reasons', reasons.slice(0, 3).map(x => x.id?.slice(0, 8) + ' ' + (x.label || x.labels?.en || x.name)));
const reqOf = async id => (await waitFor(async () => (await rstate(id)).req, 90, 3000));
const edit = async (who, id, f, v) => E(await as(who)('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ [f]: v }) })).slice(0, 100);
// RP-07 approve all fields on live1
const r1 = RS.rr.live1, q1 = await reqOf(r1);
P('RP-07', { req: q1, email: E(await A('POST', `/workflow/reviews/${q1}/fields/email/approve`, {})).slice(0, 120), phone: E(await A('POST', `/workflow/reviews/${q1}/fields/phone/approve`, {})).slice(0, 120) });
await sleep(4000); P('RP-07 after', { st: (await rstate(r1)).status, edit: await edit('Mahmoud Samy', r1, 'single_line_3', 'QA REG after approve'), reviewState: (await (async () => flat((await api('GET', `/modules/${LEADS}/records/${r1}`)).j?.data?.data).__review_state__)()) });
// RP-08 / RP-09 / RP-10
const L2 = await mkLead('Mahmoud Samy', 'QA REG RP RR 08 reject'); RS.rr.r08 = L2.id; saveRS(); const q2 = await reqOf(L2.id);
P('RP-09', E(await A('POST', `/workflow/reviews/${q2}/fields/email/reject`, {})).slice(0, 160));
P('RP-08', { req: q2, rejEmail: E(await A('POST', `/workflow/reviews/${q2}/fields/email/reject`, { reasonId: rid, comment: 'QA REG wrong email' })).slice(0, 140), appPhone: E(await A('POST', `/workflow/reviews/${q2}/fields/phone/approve`, {})).slice(0, 120) });
await sleep(4000); const h2 = await hist(L2.id, LEADS, 'Mahmoud Samy'); P('RP-08 after', { st: (await rstate(L2.id)).status, canResubmit: h2?.viewerCanResubmit, decisions: short(h2?.cycles?.[0]?.decisions, 300) });
P('RP-10 edit', await edit('Mahmoud Samy', L2.id, 'email', 'qa.reg.rp.rr.08.fixed@qa.test'));
P('RP-10 resubmit', E(await Us('POST', `/workflow/reviews/${q2}/resubmit`, {})).slice(0, 160)); await sleep(5000);
const h2b = await hist(L2.id); P('RP-10 after', { cycles: h2b?.cycles?.length, last: h2b?.cycles?.slice(-1)[0]?.status, inQueueA: arr((await A('GET', '/workflow/reviews/me?take=50')).j?.data).some(x => x.recordId === L2.id) });
// RP-12: rejected then edited without resubmit
const L3 = await mkLead('Mahmoud Samy', 'QA REG RP RR 12 reject noresub'); RS.rr.r12 = L3.id; saveRS(); const q3 = await reqOf(L3.id);
await A('POST', `/workflow/reviews/${q3}/reject`, { reasonId: rid, comment: 'QA REG reject record' }); await sleep(4000);
P('RP-12', { afterReject: (await rstate(L3.id)).status, edit: await edit('Mahmoud Samy', L3.id, 'phone', '01099988877'), after: (await sleep(4000), (await rstate(L3.id)).status) });
// RP-16 delegate, RP-17 claim/release
const L4 = await mkLead('Mahmoud Samy', 'QA REG RP RR 16 delegate'); RS.rr.r16 = L4.id; saveRS(); const q4 = await reqOf(L4.id);
P('RP-17 claim', E(await A('POST', `/workflow/reviews/${q4}/claim`, {})).slice(0, 120)); P('RP-17 claimed', short((await api('GET', `/workflow/reviews/${q4}`)).j?.data?.claimedByUserId));
P('RP-17 release', E(await A('POST', `/workflow/reviews/${q4}/release-claim`, {})).slice(0, 120)); P('RP-17 after', short((await api('GET', `/workflow/reviews/${q4}`)).j?.data?.claimedByUserId));
P('RP-16 delegate', E(await A('POST', `/workflow/reviews/${q4}/delegate`, { userId: U.O, toUserId: U.O, comment: 'QA REG delegate' })).slice(0, 160));
await sleep(3000); const d4 = (await api('GET', `/workflow/reviews/${q4}`)).j?.data; P('RP-16 after', { reviewers: d4?.reviewerUserIds, assigned: d4?.assignedReviewerUserId, ownerCan: d4?.viewerCanDecide, events: short((await hist(L4.id))?.cycles?.[0]?.events?.map(e => e.eventKind + ' ' + (e.comment || '')), 300) });
P('RP-16 owner approves', E(await api('POST', `/workflow/reviews/${q4}/approve`, {})).slice(0, 120));
return o;
