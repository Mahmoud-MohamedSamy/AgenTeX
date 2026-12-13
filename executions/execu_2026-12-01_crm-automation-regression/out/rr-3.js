eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const A = as('Mahmoud Mohamed'); const o = {}; const P = (k, v) => { o[k] = v; fs.appendFileSync(RUN + '/out/rr-log.jsonl', JSON.stringify({ k, v }) + '\n'); };
const reqOf = async (id, m = LEADS) => (await waitFor(async () => { const h = await hist(id, m); const c = (h?.cycles || []).slice(-1)[0]; return c?.requestId; }, 90, 3000));
// RP-09 reject without a reason
const L9 = await mkLead('Mahmoud Samy', 'QA REG RP RR 09 noreason'); RS.rr.r09 = L9.id; saveRS(); const q9 = await reqOf(L9.id);
P('RP-09', { field: E(await A('POST', `/workflow/reviews/${q9}/fields/email/reject`, { comment: 'no reason given' })).slice(0, 200), record: E(await A('POST', `/workflow/reviews/${q9}/reject`, { comment: 'no reason given' })).slice(0, 200), st: (await rstate(L9.id)).status });
// RP-13 / NDC-3399
const F = await mkLead('Mahmoud Samy', 'QA REG XQ RR 13 plain'); RS.rr.r13 = F.id; saveRS(); const b = await locked(F.id);
await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${F.id}`, { data: vals({ first_name: 'QA REG RP RR 13 renamed' }) }); await sleep(20000);
P('RP-13', { before: b, after: await locked(F.id), st: (await rstate(F.id)).status, events: short((await hist(F.id))?.cycles?.[0]?.events?.map(e => e.eventKind + ' ' + e.occurredAt), 200) });
// RP-24 API source api
const L24 = await mkLead('Mahmoud Samy', 'QA REG RP RR 24 api', {}, LRP, { source: 'api' }); RS.rr.r24 = L24.id; saveRS(); await sleep(25000);
P('RP-24', { st: (await rstate(L24.id)).status || 'none', reviewState: flat((await api('GET', `/modules/${LEADS}/records/${L24.id}`)).j?.data?.data).__review_state__ || 'none' });
// RP-25 workflow Create Record → child held
P('RP-25 wfOn', E(await api('POST', `/workflow/rules/${RS.wf25}/activate`, {})));
const Pp = await mkLead('Mahmoud Samy', 'QA REG XP 25 parent rr'); RS.rr.r25p = Pp.id; saveRS();
const ex = await waitFor(async () => { const r = arr((await api('GET', `/workflow/executions?recordId=${Pp.id}`)).j?.data); return r.length ? r : null; }, 90, 5000);
const q = arr((await api('GET', `/workflow/reviews/queue?processId=${PL}&take=100`)).j?.data).filter(x => /QA REG RP 25 child/.test(x.recordLabel || '')).map(x => `${x.recordLabel} ${x.status} ${x.entryChannel} ${x.submittedAt}`);
P('RP-25', { exec: (ex || []).map(x => `${x.outcome} ${x.errorMessage || ''} ${short(x.dispatches, 200)}`), childInQueue: q });
P('RP-25 wfOff', E(await api('POST', `/workflow/rules/${RS.wf25}/deactivate`, {})));
// RP-30 Deals
P('RP-30 on', E(await api('PATCH', `/workflow/review-processes/${RS.pDeals}/active`, { isActive: true })));
const n = 'QA REG RP RR 30 deal'; const c = await as('Mahmoud Samy')('POST', `/modules/${DEALS}/records`, { layout_id: DRP, data: vals({ name: n, deal_name: n, pipeline: '770eb094-a988-44b2-99be-a058f96bc335', stage: 'qualification', amount: 500, next_step: 'QA review' }) });
const did = c.j?.data?.id; RS.rr.d30 = did; saveRS(); const qd = await reqOf(did, DEALS);
P('RP-30', { id: did, req: qd, approve: qd ? E(await A('POST', `/workflow/reviews/${qd}/fields/next_step/approve`, {})).slice(0, 120) : null });
await sleep(4000); P('RP-30 after', { st: (await hist(did, DEALS))?.cycles?.[0]?.status, edit: E(await api('PATCH', `/modules/${DEALS}/records/${did}`, { data: vals({ description: 'QA REG after' }) })).slice(0, 80) });
// RP-21 delete a process holding a record (Deals)
const n2 = 'QA REG RP RR 21 deal held'; const c2 = await as('Mahmoud Samy')('POST', `/modules/${DEALS}/records`, { layout_id: DRP, data: vals({ name: n2, deal_name: n2, pipeline: '770eb094-a988-44b2-99be-a058f96bc335', stage: 'qualification', amount: 500, next_step: 'QA review' }) });
RS.rr.d21 = c2.j?.data?.id; saveRS(); await reqOf(RS.rr.d21, DEALS);
P('RP-21', { pending: (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data?.pendingRecordCount, del: E(await api('DELETE', `/workflow/review-processes/${RS.pDeals}`)).slice(0, 200), stillThere: (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).s });
return o;
