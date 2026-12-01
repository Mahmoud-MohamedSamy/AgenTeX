eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {}; const S = v => ({ kind: 'string', stringValue: v });
const sm = (f, v) => ({ kind: 'StringMatch', field: f, operator: 'StartsWith', negate: null, caseInsensitive: null, stringValue: v, value: null, values: null, operands: null });
// RP-25 workflow Create Record -> child lead on the RP layout (Automation channel is ticked)
if (!RS.wf25) {
  const body = { moduleId: LEADS, appKey: 'crm', layoutId: null, departmentIds: [], name: 'QA REG RP WF create child', description: 'regression 1 Dec', mode: 'Recurring', isActive: false,
    trigger: { kind: 'RecordCreated', fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null }, criteria: sm('first_name', 'QA REG XP 25 parent'),
    actions: [{ type: 'CreateRecord', order: 0, delaySeconds: 0, targetModuleId: LEADS, targetLayoutId: LRP, fieldMappings: { first_name: S('QA REG RP 25 child'), phone: S('01012345625'), single_line_3_9: S('QA REG'), email: S('qa.reg.rp.25.child@qa.test') } }] };
  const r = await api('POST', '/workflow/rules', body); o.wfCreate = E(r).slice(0, 200); RS.wf25 = r.j?.data?.id; saveRS(); if (RS.wf25) ledger('workflow rule QA REG RP WF create child ' + RS.wf25);
}
o.wfAct = E(await api('POST', `/workflow/rules/${RS.wf25}/activate`, {}));
const P = await mkLead('Mahmoud Samy', 'QA REG XP 25 parent'); RS.leads.r25p = P.id; saveRS();
let child = await waitFor(async () => await findLead('QA REG RP 25 child'), 60, 5000);
const ex = await api('GET', `/workflow/executions?recordId=${P.id}`); o.exec = arr(ex.j?.data).map(x => `${x.outcome} ${x.ruleId?.slice(0, 8)}`);
o.rp25 = { parent: P.id, parentLock: await locked(P.id), childListed: child };
o.wfDeact = E(await api('POST', `/workflow/rules/${RS.wf25}/deactivate`, {}));
// Deals review process: channels web_form + excel_import only (Manual off)
if (!RS.pDeals) {
  const b = { moduleId: DEALS, layoutId: DRP, name: 'QA REG RP Deals', description: 'regression 1 Dec', criteria: sm('deal_name', 'QA REG RP'), channels: ['web_form', 'excel_import'], isActive: false,
    fields: [{ fieldApiName: 'next_step', datatypeKey: 'single_line', subformFieldPath: null, label: 'next_step' }],
    rules: [{ name: 'Rule 1', criteria: null, reviewers: [{ kind: 'users', values: [U.A] }], strategy: 'broadcast', isFallback: true }],
    notifications: { onSubmission: false, onReviewCompletion: false, onRejection: false }, sla: null, retentionDays: 90, notifyOnAutoDelete: false, adminUserIds: [], allowAdminEdit: false, webhookUrl: null };
  const r = await api('POST', '/workflow/review-processes', b); o.pDeals = E(r).slice(0, 200); RS.pDeals = r.j?.data?.id; saveRS(); if (RS.pDeals) ledger('review process QA REG RP Deals ' + RS.pDeals);
  o.actD = E(await api('PATCH', `/workflow/review-processes/${RS.pDeals}/active`, { isActive: true }));
}
const mkDeal = async n => { const r = await as('Mahmoud Samy')('POST', `/modules/${DEALS}/records`, { layout_id: DRP, data: vals({ name: n, deal_name: n, pipeline: '770eb094-a988-44b2-99be-a058f96bc335', stage: 'qualification', amount: 500, next_step: 'QA review' }) }); if (r.j?.data?.id) ledger(`deal ${n} ${r.j.data.id}`); return { s: E(r).slice(0, 150), id: r.j?.data?.id }; };
const dlock = async id => { const r = await api('PATCH', `/modules/${DEALS}/records/${id}`, { data: vals({ description: 'QA REG chk' }) }); return r.s === 422 && /REVIEW_LOCKED/.test(r.t) ? 'LOCKED' : E(r).slice(0, 100); };
const d06 = await mkDeal('QA REG RP 06 deal manual off'); await sleep(3000); o.rp06deal = { ...d06, lock: d06.id && await dlock(d06.id) };
// tick Manual and create a matching deal
const cur = (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data;
const up = { ...cur, channels: [...cur.channels, 'manual'] }; for (const k of ['id', 'pendingRecordCount', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'legacyApiWarning']) delete up[k];
let r = await api('PUT', `/workflow/review-processes/${RS.pDeals}`, up); if (r.s >= 300) r = await api('PATCH', `/workflow/review-processes/${RS.pDeals}`, up); o.addManual = E(r).slice(0, 200);
const d30 = await mkDeal('QA REG RP 30 deal'); await sleep(3000); o.rp30 = { ...d30, lock: d30.id && await dlock(d30.id), hist: d30.id && short((await hist(d30.id, DEALS)), 200) };
RS.deals = { d06: d06.id, d30: d30.id }; saveRS();
return o;
