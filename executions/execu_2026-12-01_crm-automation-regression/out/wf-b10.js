eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
const act = (i, a) => ({ type: a.type, order: i, delaySeconds: 0, ...a });
const body = { moduleId: MOD.leads, appKey: 'crm', mode: 'Recurring', isActive: true, name: 'QA REG WF 17 multi', trigger: { kind: 'RecordCreated', fieldName: null, fieldNames: null, fieldMatch: null, dateFieldName: null, offsetSeconds: null, offsetMode: null },
  criteria: AND(G('leads', '17'), CMP('lead_source', 'Equal', sv('web'))), actions: [act(0, FU({ wf_3: '17 cond1' }))],
  conditions: [{ criteria: AND(CMP('lead_source', 'Equal', sv('web')), G('leads', '17')), actions: [act(0, FU({ wf_3: '17 cond1' }))] }, { criteria: AND(CMP('lead_source', 'Equal', sv('chat')), G('leads', '17')), actions: [act(0, FU({ wf_3: '17 cond2' }))] }] };
const probe = await api('POST', '/workflow/rules', { ...body, name: 'QA REG WF 17 probe', conditions: [{ criteria: CMP('lead_source', 'Equal', sv('web')), actions: [act(0, FU({ wf_3: 'p1' }))] }, { criteria: CMP('lead_source', 'Equal', sv('chat')), actions: [act(0, FU({ wf_3: 'p2' }))] }] }); o.probeNoGuard = E(probe).slice(0, 200); if (probe.j?.data?.id) { await api('POST', '/workflow/rules/' + probe.j.data.id + '/deactivate'); WS.rules['17 probe'] = probe.j.data.id; saveWS(); ledger('WF rule QA REG WF 17 probe (deactivated at once) ' + probe.j.data.id); }
let r = WS.rules['17 multi'] ? { s: 'reuse', j: { data: { id: WS.rules['17 multi'] } } } : await api('POST', '/workflow/rules', body); o.create = r.s + ' ' + (errOf(r) || '').slice(0, 200);
const id = r.j?.data?.id; if (id && !WS.rules['17 multi']) { WS.rules['17 multi'] = id; saveWS(); ledger('WF rule QA REG WF 17 multi ' + id); }
if (id) { const g = (await api('GET', '/workflow/rules/' + id)).j?.data; o.saved = { conditions: (g.conditions || []).length, actionsTop: (g.actions || []).length, condShape: short(g.conditions?.[1], 200) };
  await sleep(15000);
  const a = await mk('leads', '17 web', { lead_source: 'web' }), b = await mk('leads', '17 chat', { lead_source: 'chat' }), c = await mk('leads', '17 ref', { lead_source: 'referral' });
  await sleep(12000);
  o.result = { web: (await get('leads', a.id)).wf_3 || null, chat: (await get('leads', b.id)).wf_3 || null, referral: (await get('leads', c.id)).wf_3 || null }; }
return o;
