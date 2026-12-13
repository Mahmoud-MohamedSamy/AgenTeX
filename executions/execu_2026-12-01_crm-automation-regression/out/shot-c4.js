eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1';
const o = {}; let rid = WS.desk.rules['0 control2'];
try {
  if (!rid) { const r = await dapi('POST', '/workflow/rules', { moduleId: T, appKey: 'desk', mode: 'Recurring', isActive: true, departmentIds: [DEPT], name: 'QA REG DK 0 control2', trigger: { kind: 'RecordCreated' }, criteria: { kind: 'StringMatch', field: 'subject', operator: 'StartsWith', stringValue: 'QA REG DK 0 vis', caseInsensitive: false }, actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { priority: sv('low') } }] }); o.create = E(r).slice(0, 120); rid = r.j?.data?.id; if (rid) { WS.desk.rules['0 control2'] = rid; saveWS(); ledger('Desk rule QA REG DK 0 control2 ' + rid); } }
  else o.on = (await dapi('POST', `/workflow/rules/${rid}/activate`)).s;
  await sleep(15000);
  const t = await dapi('POST', `/modules/${T}/records`, { data: vals({ subject: 'QA REG DK 0 vis', status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium' }), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' });
  const id = t.j?.data?.id; WS.desk.tickets['0 vis'] = id; saveWS(); ledger('Desk ticket QA REG DK 0 vis ' + id);
  await sleep(25000);
  o.ticket = { id, priority: flat((await dapi('GET', `/modules/${T}/records/${id}`)).j?.data?.data).priority };
  o.execs = arr((await dapi('GET', `/workflow/executions?ruleId=${rid}&take=50`)).j?.data).length;
} finally { if (rid) o.off = (await dapi('POST', `/workflow/rules/${rid}/deactivate`)).s; }
return o;
