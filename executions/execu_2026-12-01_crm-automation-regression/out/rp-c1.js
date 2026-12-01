eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.on = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true }));
// RP-F1 recheck
const F1 = await mkLead('Mahmoud Samy', 'QA REG RP F1 recheck'); await sleep(10000);
const q = arr((await api('GET', `/workflow/reviews/queue?processId=${PL}&take=50`)).j?.data);
o.f1 = { id: F1.id, lock: await locked(F1.id), st: await rstate(F1.id), queue: q.length, pending: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount };
// RP-F2 recheck
const F2 = await mkLead('Mahmoud Samy', 'QA REG XQ F2 plain'); const b = await locked(F2.id);
await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${F2.id}`, { data: vals({ first_name: 'QA REG RP F2 renamed' }) }); await sleep(3000);
o.f2 = { id: F2.id, before: b, after: await locked(F2.id) };
// RP-25
o.wfOn = E(await api('POST', `/workflow/rules/${RS.wf25}/activate`, {}));
const P = await mkLead('Mahmoud Samy', 'QA REG XP 25 parent b'); RS.leads.r25pb = P.id; RS.leads.f1 = F1.id; RS.leads.f2 = F2.id; saveRS();
const ex = await waitFor(async () => { const r = arr((await api('GET', `/workflow/executions?ruleId=${RS.wf25}&take=20`)).j?.data); return r.length ? r : null; }, 90, 5000);
o.exec = (ex || []).map(x => short(x, 400));
o.childListed = await findLead('QA REG RP 25 child');
o.wfOff = E(await api('POST', `/workflow/rules/${RS.wf25}/deactivate`, {}));
return o;
