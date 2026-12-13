eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1';
const o = {}; let rid = null;
try {
  let hk = null; for (let i = 0; i < 3 && !hk; i++) { try { const r = await fetch('https://webhook.site/token', { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: '{}' }); const j = await r.json(); hk = j.uuid || null; o.hookStatus = r.status; } catch (e) { o.hookErr = e.message; } }
  o.hk = !!hk; o.tag = WS.desk.other.tag;
  const body = { moduleId: T, appKey: 'desk', mode: 'Recurring', isActive: true, departmentIds: [DEPT], name: 'QA REG DK 1 tags+hook', trigger: { kind: 'RecordCreated' }, criteria: { kind: 'StringMatch', field: 'subject', operator: 'StartsWith', stringValue: 'QA REG DK 5 ', caseInsensitive: false },
    actions: [{ type: 'FieldUpdate', fieldUpdates: { qa_ndc_gl: sv('DK5 fired') } }, { type: 'AddTags', tagIds: [WS.desk.other.tag], mode: 'append' }, ...(hk ? [{ type: 'Webhook', url: 'https://webhook.site/' + hk, method: 'POST', bodyTemplate: '{"case":"QA REG DK 5","id":"${recordId}"}', headers: { 'X-QA': 'dk' }, timeoutSeconds: 10 }] : []), { type: 'OwnerAssignment', ownerTargetKind: 'SpecificUser', ownerValue: ST.users.O }].map((a, i) => ({ order: i, delaySeconds: 0, ...a })) };
  const r = await dapi('POST', '/workflow/rules', body); o.rule = E(r).slice(0, 160); rid = r.j?.data?.id;
  if (rid) { WS.desk.rules['1 tags+hook'] = rid; saveWS(); ledger('Desk rule QA REG DK 1 tags+hook ' + rid); }
  o.savedActions = rid ? (await dapi('GET', '/workflow/rules/' + rid)).j?.data?.actions?.map(a => a.type) : null;
  await sleep(15000);
  const v = { subject: 'QA REG DK 5 a', status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium' };
  const t = await dapi('POST', `/modules/${T}/records`, { data: vals(v), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' }); const tid = t.j?.data?.id; if (tid) { WS.desk.tickets['5 a'] = tid; saveWS(); ledger('Desk ticket QA REG DK 5 a ' + tid); }
  await sleep(40000);
  const tv = flat((await dapi('GET', `/modules/${T}/records/${tid}`)).j?.data?.data);
  o.ticket = { gl: tv.qa_ndc_gl || null, owner: tv.owner === ST.users.O ? 'owner' : (tv.owner || null) };
  o.tags = arr((await dapi('GET', `/desk/tickets/${tid}/tags`)).j?.data?.tags).map(x => x.name || x.id);
  o.hookReqs = hk ? arr((await (await fetch(`https://webhook.site/token/${hk}/requests?per_page=10`, { headers: { accept: 'application/json' } })).json()).data).length : 'no receiver';
  o.exec = rid ? arr((await dapi('GET', `/workflow/executions?ruleId=${rid}&take=50`)).j?.data).map(e => e.evaluatedAt + ' ' + e.outcome + ' ' + (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status).join(',')) : null;
  // AR-23 analogue on Desk is out of reach (Desk assignment rules differ); F-WF-5 Desk answer
  o.deskRulesDefault = arr((await dapi('GET', '/workflow/rules')).j?.data).length;
} finally { if (rid) o.off = (await dapi('POST', `/workflow/rules/${rid}/deactivate`)).s; }
return o;
