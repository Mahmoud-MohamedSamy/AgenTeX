eval(fs.readFileSync(RUN + '/out/aplib.js', 'utf8')); const o = {};
const DL = '377a91b1-c103-4e00-a72e-3423cb7da23f', PIPE = '770eb094-a988-44b2-99be-a058f96bc335';
if (!SA.BP27) { const def = { name: 'QA REG AP BP27', description: 'AP-27 deal approval + blueprint, delete after', moduleKey: 'deals', targetField: 'stage', layoutId: DL, pipelineId: PIPE, entryCriteria: { op: 'startsWith', field: 'deal_name', value: 'QA REG AP 27' },
  states: [{ id: 'qualification', name: 'qualification', position: { x: 80, y: 80 }, isTerminal: false }, { id: 'proposal', name: 'proposal', position: { x: 340, y: 80 }, isTerminal: true }],
  transitions: [{ id: 't_ap27', name: 'QA REG AP 27 go', fromStateId: 'qualification', toStateId: 'proposal', before: {}, during: {}, after: { actions: [] }, color: '#2563eb' }] };
  const r = await api('POST', `/modules/${DEALS}/blueprints`, { definition: def, isActive: true }); o.bp = E(r); SA.BP27 = r.j?.data?.id; if (SA.BP27) ledger('AP 2dec blueprint QA REG AP BP27 ' + SA.BP27); saveSA(); }
o.dealsOn = E(await api('PATCH', `/workflow/approval-processes/${SA.DEALS}/active`, { isActive: true }));
const d = await mkRec(U, DEALS, { deal_name: 'QA REG AP 27 deal', amount: 500, stage: 'qualification', pipeline: PIPE }, 'ap27', DL);
const s = await waitInst(DEALS, d, 150); o.inst = s ? s.instanceId.slice(0, 8) : 'none';
o.bpWhilePending = short((await api('GET', `/modules/${DEALS}/records/${d}/blueprint-state`)).j?.data, 200);
if (s) { o.approve = E(await act(A, s.instanceId, 'approve', { comment: 'AP-27' })); await sleep(10000);
  o.status = (await rec(DEALS, d)).approval_status; o.bpAfter = short((await api('GET', `/modules/${DEALS}/records/${d}/blueprint-state`)).j?.data, 300);
  o.stageEdit = E(await U('PATCH', `/modules/${DEALS}/records/${d}`, { data: vals({ stage: 'proposal' }) })); }
o.dealsOff = E(await api('PATCH', `/workflow/approval-processes/${SA.DEALS}/active`, { isActive: false }));
return o;
