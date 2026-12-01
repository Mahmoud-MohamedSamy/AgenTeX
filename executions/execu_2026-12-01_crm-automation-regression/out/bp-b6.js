eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
const T0 = kind => ({ kind, fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null });
const own = { allowedUserIds: [], allowOwner: true, allowedRoles: [] };
const base = (n, p) => ({ name: n, description: 'regression 1 Dec', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: { op: 'startsWith', field: 'first_name', value: p }, states: [st('chat', 0), st('web', 1), st('referral', 2, true)],
  transitions: [tr('t0', n.replace('QA REG BP', 'QA REG') + ' go', 'chat', 'web', [setF('description', n + ' after')], own, { requiredFields: [{ name: 'email', datatype: { key: 'email' }, required: true }] }), tr('t1', n.replace('QA REG BP', 'QA REG') + ' end', 'web', 'referral', [], own)] });
for (const n of ['QA REG BP 19', 'QA REG BP 20']) if (!SB.bps?.[n]) { const c = await bpCreate(LEADS, base(n, n), true); o[n] = c.id ? 'ok ' + c.on : c.err; }
const wf = async (name, p, fu) => { if (SB['wf_' + name]) return 'exists'; const r = await api('POST', '/workflow/rules', { moduleId: LEADS, appKey: 'crm', layoutId: null, departmentIds: [], name, description: 'BP regression 1 Dec', mode: 'Recurring', isActive: true, trigger: T0('RecordUpdated'),
  criteria: { kind: 'StringMatch', field: 'first_name', operator: 'StartsWith', stringValue: p, caseInsensitive: false }, actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: fu }] });
  if (r.j?.data?.id) { SB['wf_' + name] = r.j.data.id; saveSB(); ledger('CRM workflow rule ' + name + ' ' + r.j.data.id); const g = (await api('GET', '/workflow/rules/' + r.j.data.id)).j?.data; return 'created active=' + g?.isActive; } return E(r); };
o.wf19 = await wf('QA REG BP 19 WF title', 'QA REG BP 19', { title: { kind: 'string', stringValue: 'QA REG BP19 WF ran' } });
o.wf20 = await wf('QA REG BP 20 WF send back', 'QA REG BP 20', { lead_source: { kind: 'string', stringValue: 'chat' } });
const mkL = async n => (await mk(LEADS, n, { first_name: n, last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, U_)).id;
SB.l19 = await mkL('QA REG BP 19 a'); SB.l20 = await mkL('QA REG BP 20 a'); saveSB(); await sleep(4000);
o.run19 = await run(LEADS, SB.l19, 't0', { email: 'qa.reg.bp19@qa.test' }, U_);
o.run20 = await run(LEADS, SB.l20, 't0', { email: 'qa.reg.bp20@qa.test' }, U_);
await sleep(15000);
const r19 = await rec(LEADS, SB.l19), r20 = await rec(LEADS, SB.l20);
o.r19 = { ls: r19.lead_source, title: r19.title, desc: r19.description };
o.r20 = { ls: r20.lead_source, desc: r20.description, bp: (await bps(LEADS, SB.l20, U_)).d?.states?.[0]?.activeStates, offered: ((await bps(LEADS, SB.l20, U_)).d?.transitions || []).map(t => t.transitionName) };
const ex = await api('GET', `/workflow/executions?recordId=${SB.l20}&limit=20`); o.ex20 = short(arr(ex.j?.data).map(e => (e.ruleName || e.ruleId) + ':' + e.triggerKind + ':' + e.outcome + ':' + (e.message || e.error || '')), 600);
const ex19 = await api('GET', `/workflow/executions?recordId=${SB.l19}&limit=20`); o.ex19 = short(arr(ex19.j?.data).map(e => (e.ruleName || e.ruleId) + ':' + e.triggerKind + ':' + e.outcome), 400);
return o;
