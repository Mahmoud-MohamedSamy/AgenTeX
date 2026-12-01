eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const R = async (k, mod, b) => { const r = await mkRule(k, mod, b); o['rule ' + k] = r.s + (r.err ? ' ' + r.err.slice(0, 160) : ''); return r; };
// reorder with full id list
const all = arr((await api('GET', `/workflow/rules?limit=200`)).j?.data).filter(x => x.moduleId === MOD.leads).sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
const ids = all.map(x => x.id); const ia = ids.indexOf(WS.rules['37a']), ib = ids.indexOf(WS.rules['37b']); o.pos37before = [ia, ib];
if (ia >= 0 && ib >= 0) { [ids[ia], ids[ib]] = [ids[ib], ids[ia]]; const ro = await api('PUT', '/workflow/rules/reorder', { moduleId: MOD.leads, orderedRuleIds: ids }); o.reorder = E(ro).slice(0, 150); }
// NDC-2510: invalid task status at save
await R('22 badstatus', 'leads', { criteria: G('leads', '22'), actions: [TASK('QA REG WF 22 task', { taskStatus: 'Bogus Status' })] });
// NDC-3052: create record missing required fields (deals needs deal_name + name)
await R('23 missing req', 'leads', { criteria: G('leads', '23'), actions: [{ type: 'CreateRecord', targetModuleId: MOD.deals, targetLayoutId: ST.layouts.deals_RP, fieldMappings: { next_step: sv('QA REG WF 23') } }] });
// scheduled actions
await R('29 delayedFU', 'leads', { criteria: G('leads', '29'), actions: [FU({ wf_2: 'WF29 delayed' }, { delaySeconds: 120 })] });
await R('30 cancel', 'leads', { criteria: AND(G('leads', '30'), CMP('lead_source', 'Equal', sv('web'))), actions: [FU({ wf_2: 'WF30 should not run' }, { delaySeconds: 120 })] });
// date trigger "before" config + repeat
await R('13 before', 'leads', { mode: 'OneTime', trigger: { kind: 'DateFieldRelative', dateFieldName: 'date_time', offsetSeconds: -86400, offsetMode: 'wall_clock' }, criteria: G('leads', '13'), actions: [FU({ wf_2: 'WF13' })] });
// saved action used by 2 rules
const sa = WS.actions['33'] ? { s: 'reuse', j: { data: { id: WS.actions['33'] } } } : await api('POST', '/workflow/actions', { moduleId: MOD.leads, appKey: 'crm', type: 'FieldUpdate', name: 'QA REG WF 33 saved FU', isActive: true, action: { type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { action_2: sv('WF33 saved v1') } } });
o.savedAction = (sa.s==='reuse'?'reuse':E(sa)).slice(0, 150); const said = sa.j?.data?.id; if (said) { WS.actions['33'] = said; saveWS(); ledger('WF saved action QA REG WF 33 saved FU ' + said); }
if (said) { await R('33a', 'leads', { criteria: G('leads', '33a'), actions: [{ type: 'FieldUpdate', standaloneActionId: said }] }); await R('33b', 'leads', { criteria: G('leads', '33b'), actions: [{ type: 'FieldUpdate', standaloneActionId: said }] }); }
// WF-04 API validation: no actions / empty name
const v1 = await api('POST', '/workflow/rules', { moduleId: MOD.leads, appKey: 'crm', mode: 'Recurring', name: 'QA REG WF 04 noact', trigger: { kind: 'RecordCreated' }, criteria: G('leads', '04'), actions: [] }); o.noActions = E(v1).slice(0, 160); if (v1.j?.data?.id) { WS.rules['04 noact'] = v1.j.data.id; saveWS(); }
const v2 = await api('POST', '/workflow/rules', { moduleId: MOD.leads, appKey: 'crm', mode: 'Recurring', name: '', trigger: { kind: 'RecordCreated' }, criteria: G('leads', '04'), actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { wf_2: sv('x') } }] }); o.noName = E(v2).slice(0, 160); if (v2.j?.data?.id) { WS.rules['04 noname'] = v2.j.data.id; saveWS(); }
await sleep(15000);
const L = {}; const C = async (m, t, x) => { const r = await mk(m, t, x); L[t] = r.id; if (!r.id) o['mk ' + t] = r.s + ' ' + r.err; };
await C('leads', '37'); await C('leads', '25'); await C('leads', '35'); await C('leads', '29'); await C('leads', '30', { lead_source: 'web' }); await C('leads', '33a'); await C('leads', '33b'); await C('leads', '22'); await C('leads', '23');
await C('leads', '13', { date_time: new Date(Date.now() + 86400000 + 120000).toISOString() });
await sleep(10000);
o.c37 = (await get('leads', L['37'])).rp_2;
await upd('leads', L['30'], { lead_source: 'chat' });
o.c29_10s = (await get('leads', L['29'])).wf_2 || null;
o.c33 = [(await get('leads', L['33a'])).action_2 || null, (await get('leads', L['33b'])).action_2 || null];
await upd('leads', L['35'], { company: 'go35' }); await sleep(12000); const v35 = await get('leads', L['35']); o.c35 = [v35.wf_3 || null, v35.action_2 || null];
// edit saved action, then new records
if (said) { const ea = await api('PUT', '/workflow/actions/' + said, { moduleId: MOD.leads, appKey: 'crm', type: 'FieldUpdate', name: 'QA REG WF 33 saved FU', isActive: true, action: { type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { action_2: sv('WF33 saved v2') } } }); o.editSaved = E(ea).slice(0, 120); }
await sleep(8000); await C('leads', '33a'); await C('leads', '33b'); await sleep(10000);
o.c33v2 = [(await get('leads', L['33a'])).action_2 || null, (await get('leads', L['33b'])).action_2 || null];
await sleep(120000);
o.c29_150s = (await get('leads', L['29'])).wf_2 || null; o.c30 = (await get('leads', L['30'])).wf_2 || null;
const v25 = await get('leads', L['25']); o.own25_3min = v25.owner === ST.users.A ? 'A' : v25.owner?.slice(0, 8);
o.custom23 = (await findRecs('deals', 'QA REG')).length;
o.L = L; WS.b6 = L; saveWS();
return o;
