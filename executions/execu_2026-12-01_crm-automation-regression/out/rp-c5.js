eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
const sm = (f, v) => ({ kind: 'StringMatch', field: f, operator: 'StartsWith', negate: null, caseInsensitive: null, stringValue: v, value: null, values: null, operands: null });
if (!RS.pDeals) {
  const b = { moduleId: DEALS, layoutId: DRP, name: 'QA REG RP Deals', description: 'regression 1 Dec', criteria: sm('deal_name', 'QA REG RP'), channels: ['web_form', 'excel_import'], isActive: false,
    fields: [{ fieldApiName: 'next_step', datatypeKey: 'single_line', subformFieldPath: null, label: 'next_step' }],
    rules: [{ name: 'Rule 1', criteria: null, reviewers: [{ kind: 'users', values: [U.A] }], strategy: 'broadcast', isFallback: true }],
    notifications: { onSubmission: false, onReviewCompletion: false, onRejection: false }, sla: null, retentionDays: 90, notifyOnAutoDelete: false, adminUserIds: [], allowAdminEdit: false, webhookUrl: null };
  const r = await api('POST', '/workflow/review-processes', b); o.pDeals = E(r).slice(0, 250); RS.pDeals = r.j?.data?.id; saveRS(); if (RS.pDeals) ledger('review process QA REG RP Deals ' + RS.pDeals);
}
if (!RS.pDeals) return o;
o.actD = E(await api('PATCH', `/workflow/review-processes/${RS.pDeals}/active`, { isActive: true }));
const mkDeal = async n => { const r = await as('Mahmoud Samy')('POST', `/modules/${DEALS}/records`, { layout_id: DRP, data: vals({ name: n, deal_name: n, pipeline: '770eb094-a988-44b2-99be-a058f96bc335', stage: 'qualification', amount: 500, next_step: 'QA review' }) }); if (r.j?.data?.id) ledger(`deal ${n} ${r.j.data.id}`); return { s: E(r).slice(0, 150), id: r.j?.data?.id }; };
const dlock = async id => { const r = await api('PATCH', `/modules/${DEALS}/records/${id}`, { data: vals({ description: 'QA REG chk' }) }); return r.s === 422 && /REVIEW_LOCKED/.test(r.t) ? 'LOCKED' : E(r).slice(0, 100); };
const d06 = await mkDeal('QA REG RP 06 deal manual off'); await sleep(3000); o.rp06deal = { ...d06, lock: d06.id && await dlock(d06.id) };
const cur = (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data;
const up = { ...cur, channels: [...cur.channels, 'manual'] }; for (const k of ['id', 'pendingRecordCount', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'legacyApiWarning', 'displayOrder', 'version']) delete up[k];
let r = await api('PUT', `/workflow/review-processes/${RS.pDeals}`, up); if (r.s >= 300) r = await api('PATCH', `/workflow/review-processes/${RS.pDeals}`, up); o.addManual = E(r).slice(0, 250);
o.channelsNow = (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data?.channels;
const d30 = await mkDeal('QA REG RP 30 deal'); await sleep(4000);
o.rp30 = { ...d30, lock: d30.id && await dlock(d30.id), hist: d30.id && short(await hist(d30.id, DEALS), 200), queue: arr((await api('GET', `/workflow/reviews/queue?processId=${RS.pDeals}&take=20`)).j?.data).length };
RS.deals = { d06: d06.id, d30: d30.id }; saveRS();
return o;
