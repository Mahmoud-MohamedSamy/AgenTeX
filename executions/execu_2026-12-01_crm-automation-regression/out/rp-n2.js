eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {}; const S5 = 'e04ba5a9-e6e7-4f0d-94b8-1677ddacefd5'; RS.leads.n5s = S5;
o.rp05screen = { lock: await locked(S5), st: await rstate(S5), histA: E(await as('Mahmoud Mohamed')('GET', `/workflow/reviews/records/${LEADS}/${S5}/history`)).slice(0, 120), meA: arr((await as('Mahmoud Mohamed')('GET', '/workflow/reviews/me?take=50')).j?.data).filter(x => /QA REG/.test(x.recordLabel || '')).length };
// RP-13
const F = await mkLead('Mahmoud Samy', 'QA REG XQ 13 night plain'); const b = await locked(F.id);
await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${F.id}`, { data: vals({ first_name: 'QA REG RP 13 night renamed' }) }); await sleep(3000);
o.rp13 = { id: F.id, before: b, after: await locked(F.id) }; RS.leads.n13 = F.id;
// RP-30 Deals
o.dealsOn = E(await api('PATCH', `/workflow/review-processes/${RS.pDeals}/active`, { isActive: true }));
const n = 'QA REG RP 30 night deal';
const c = await as('Mahmoud Samy')('POST', `/modules/${DEALS}/records`, { layout_id: DRP, data: vals({ name: n, deal_name: n, pipeline: '770eb094-a988-44b2-99be-a058f96bc335', stage: 'qualification', amount: 500, next_step: 'QA review' }) });
const did = c.j?.data?.id; if (did) ledger(`deal ${n} ${did}`); await sleep(8000);
const l = await api('PATCH', `/modules/${DEALS}/records/${did}`, { data: vals({ description: 'QA REG chk' }) });
o.rp30 = { id: did, lock: l.s === 422 && /REVIEW_LOCKED/.test(l.t) ? 'LOCKED' : E(l).slice(0, 80), hist: short(await hist(did, DEALS), 120), queue: arr((await api('GET', `/workflow/reviews/queue?processId=${RS.pDeals}&take=20`)).j?.data).length };
o.dealsOff = E(await api('PATCH', `/workflow/review-processes/${RS.pDeals}/active`, { isActive: false }));
RS.deals.n30 = did;
// RP-25 workflow Create Record
o.wfOn = E(await api('POST', `/workflow/rules/${RS.wf25}/activate`, {}));
const P = await mkLead('ndc-staging-owner', 'QA REG XP 25 parent night', {}, 'bf971461-2edc-45f2-b6e4-6e180aa64288'); RS.leads.n25 = P.id; saveRS();
const ex = await waitFor(async () => { const r = arr((await api('GET', `/workflow/executions?recordId=${P.id}`)).j?.data); return r.length ? r : null; }, 60, 5000);
o.rp25 = { parent: P.id, exec: (ex || []).map(x => `${x.outcome} ${x.errorMessage || ''}`), child: await findLead('QA REG RP 25 child') };
o.wfOff = E(await api('POST', `/workflow/rules/${RS.wf25}/deactivate`, {}));
saveRS();
return o;
