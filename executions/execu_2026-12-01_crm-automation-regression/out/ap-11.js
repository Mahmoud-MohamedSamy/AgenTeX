const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8'));
const DEALS = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430', TASKS = 'a9d87b62-b704-4c2e-b2d5-1b745d7c2065', DL = '377a91b1-c103-4e00-a72e-3423cb7da23f';
const ST0 = JSON.parse(fs.readFileSync(RUN + '/out/state.json', 'utf8')); const A = ST0.users.A, O = ST0.users.O;
const L1 = (await api('GET', '/workflow/approval-processes/' + SA.L1)).j.data;
const body = (name, mod, field) => ({ name, description: 'CRM regression 1 Dec', moduleId: mod, executeOnCreate: true, executeOnEdit: false, followsPreviousStage: false, isActive: true, admins: L1.admins,
  rules: [{ ...L1.rules[0], criteria: { kind: 'StringMatch', field, operator: 'StartsWith', stringValue: 'QA REG AP' }, levels: [{ ...L1.rules[0].levels[0], waitingFieldAccess: { mode: 'all', fields: [], resetFields: [] } }] }] });
const o = {};
for (const [k, mod, f] of [['DEALS', DEALS, 'deal_name'], ['TASKS', TASKS, 'subject']]) {
  if (!SA[k]) { const r = await api('POST', '/workflow/approval-processes', body('QA REG AP ' + k, mod, f)); o[k + '_create'] = E(r); SA[k] = r.j?.data?.id; if (SA[k]) ledger('approval process QA REG AP ' + k + ' ' + SA[k]); }
}
const U = as('Mahmoud Samy');
const d = await U('POST', `/modules/${DEALS}/records`, { layout_id: DL, data: vals({ deal_name: 'QA REG AP 31 deal', amount: 500 }) }); o.deal = E(d); const did = d.j?.data?.id;
const t = await U('POST', `/modules/${TASKS}/records`, { data: vals({ subject: 'QA REG AP 32 task' }) }); o.task = E(t); const tid = t.j?.data?.id;
await sleep(5000);
if (did) { ledger('AP lane deal QA REG AP 31 deal ' + did); const f = flat((await api('GET', `/modules/${DEALS}/records/${did}`)).j?.data?.data); o.dealStatus = f.approval_status; o.dealState = (await api('GET', `/workflow/approvals/records/${DEALS}/${did}`)).j?.data?.state; o.dealBP = short((await api('GET', `/modules/${DEALS}/records/${did}/blueprint-state`)).j?.data, 120); }
if (tid) { ledger('AP lane task QA REG AP 32 task ' + tid); const f = flat((await api('GET', `/modules/${TASKS}/records/${tid}`)).j?.data?.data); o.taskStatus = f.approval_status; o.taskState = (await api('GET', `/workflow/approvals/records/${TASKS}/${tid}`)).j?.data?.state; }
SA.records.ap31_deal = did; SA.records.ap32_task = tid; fs.writeFileSync(RUN + '/out/state-AP.json', JSON.stringify(SA, null, 1));
return o;
