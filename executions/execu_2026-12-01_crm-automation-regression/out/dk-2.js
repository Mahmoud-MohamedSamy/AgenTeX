eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const DEPT = 'bc53682c-7271-4fe0-8c32-99eff3a10bb1'; const CM = '43004ce2';
const dapi = (m, p, b) => api(m, p, b, D);
WS.desk = WS.desk || { rules: {}, tickets: {}, other: {} };
const o = {}; const made = [];
const mods = arr((await dapi('GET', '/modules?limit=50')).j?.data); const CMID = mods.find(m => m.id.startsWith(CM)).id; const TASKS = mods.find(m => (m.key || m.moduleKey) === 'desk_tasks').id;
// teammates' active Desk rules (read only)
let all = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); all = all.concat(a); if (a.length < 100) break; }
o.teamActive = all.filter(x => x.isActive).map(x => x.name + ' depts=' + JSON.stringify(x.departmentIds) + ' crit=' + short(x.criteria, 120));
const guard = p => ({ kind: 'StringMatch', field: 'subject', operator: 'StartsWith', stringValue: p, caseInsensitive: false });
async function rule(key, body) {
  if (WS.desk.rules[key]) { await dapi('POST', `/workflow/rules/${WS.desk.rules[key]}/activate`); return { s: 'reuse', id: WS.desk.rules[key] }; }
  const b = { moduleId: T, appKey: 'desk', mode: 'Recurring', isActive: true, departmentIds: [DEPT], name: 'QA REG DK ' + key, ...body, actions: body.actions.map((a, i) => ({ order: i, delaySeconds: 0, ...a })) };
  const r = await dapi('POST', '/workflow/rules', b); const id = r.j?.data?.id; if (id) { WS.desk.rules[key] = id; saveWS(); ledger('Desk rule QA REG DK ' + key + ' ' + id); }
  return { s: r.s, id, err: errOf(r) };
}
const off = async key => WS.desk.rules[key] && (await dapi('POST', `/workflow/rules/${WS.desk.rules[key]}/deactivate`)).s;
async function ticket(tag, extra) {
  const v = { subject: 'QA REG DK ' + tag, status: 'Open', department: DEPT, email: 'mahmoud.mmohamedsamy+qawf@gmail.com', channel: 'web', priority: 'medium', ...(extra || {}) };
  const r = await dapi('POST', `/modules/${T}/records`, { data: vals(v), layout_id: '1b55c25d-eb27-4046-afd1-b292398b435b' }); const id = r.j?.data?.id;
  if (id) { WS.desk.tickets[tag] = id; saveWS(); ledger('Desk ticket QA REG DK ' + tag + ' ' + id); } return { s: r.s, id, err: errOf(r) };
}
const gt = async id => { const r = await dapi('GET', `/modules/${T}/records/${id}`); const x = flat(r.j?.data?.data); x._s = r.s; return x; };
const exr = async key => arr((await dapi('GET', `/workflow/executions?ruleId=${WS.desk.rules[key]}&take=100`)).j?.data).map(e => ({ at: e.evaluatedAt?.slice(11, 19), out: e.outcome, disp: (e.dispatches || []).map(d => (d.actionType || d.type) + ':' + d.status) }));
try {
  // tag + webhook receiver
  let tagId = WS.desk.other.tag; if (!tagId) { const t = await dapi('POST', '/desk/tags', { name: 'QA REG DK tag', department_id: DEPT }); tagId = t.j?.data?.id; o.tagCreate = E(t).slice(0, 100); if (tagId) { WS.desk.other.tag = tagId; saveWS(); ledger('Desk tag QA REG DK tag ' + tagId); } }
  let hk = null; try { const r = await fetch('https://webhook.site/token', { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: '{}' }); const j = await r.json(); hk = j.uuid; } catch (e) { o.hookErr = e.message; }
  // F-WF-1 on Desk
  o.r0 = await rule('0 control', { trigger: { kind: 'RecordCreated' }, criteria: guard('QA REG DK 0 '), actions: [{ type: 'FieldUpdate', fieldUpdates: { qa_ndc_gl: sv('DK0 fired') } }] });
  o.r1 = await rule('1 actions2', { trigger: { kind: 'RecordCreated' }, criteria: guard('QA REG DK 1 '), actions: [
    { type: 'FieldUpdate', fieldUpdates: { qa_ndc_gl: sv('DK1 fired') } },
    ...(tagId ? [{ type: 'AddTags', tagIds: [tagId], mode: 'append' }] : []),
    { type: 'Task', taskTitle: 'QA REG DK 1 task', taskDueOffsetDays: 1, taskStatus: 'Not Started', taskPriority: 'normal', taskNotifyAssignee: false },
    ...(hk ? [{ type: 'Webhook', url: 'https://webhook.site/' + hk, method: 'POST', bodyTemplate: '{"case":"QA REG DK 1","id":"${recordId}"}', headers: { 'X-QA': 'dk' }, timeoutSeconds: 10 }] : []),
    { type: 'CreateRecord', targetModuleId: CMID, fieldMappings: { name: sv('QA REG DK 1 contact'), last_name: sv('QA REG DK 1 contact') } },
    { type: 'OwnerAssignment', ownerTargetKind: 'SpecificUser', ownerValue: ST.users.O },
    { type: 'Email', emailRecipients: [{ kind: 'User', value: ST.users.A }], emailSubject: 'QA REG DK 1 email', emailBody: '<p>QA REG DK 1</p>' }] });
  // F-WF-3 chain on Desk
  o.r3a = await rule('3 chain A2', { trigger: { kind: 'RecordUpdated' }, criteria: { kind: 'Logical', operator: 'And', operands: [guard('QA REG DK 3 '), { kind: 'Comparison', field: 'priority', operator: 'Equal', value: sv('low') }] }, actions: [{ type: 'FieldUpdate', fieldUpdates: { qa_ndc_gl: sv('chainA') } }] });
  o.r3b = await rule('3 chain B', { trigger: { kind: 'RecordUpdated' }, criteria: { kind: 'Logical', operator: 'And', operands: [guard('QA REG DK 3 '), { kind: 'Comparison', field: 'qa_ndc_gl', operator: 'Equal', value: sv('chainA') }] }, actions: [{ type: 'FieldUpdate', fieldUpdates: { qa_ndc_gl2: sv('chainB') } }] });
  await sleep(15000);
  const t0 = await ticket('0 a'); const t1 = await ticket('1 b'); const t3 = await ticket('3 b');
  await sleep(10000); o.p3 = (await dapi('PATCH', `/modules/${T}/records/${t3.id}`, { data: vals({ priority: 'low' }) })).s;
  await sleep(35000);
  const v0 = await gt(t0.id); o.dk0 = { s: t0.s, gl: v0.qa_ndc_gl || null, exec: await exr('0 control') };
  const v1 = await gt(t1.id); o.dk1 = { s: t1.s, gl: v1.qa_ndc_gl || null, owner: v1.owner === ST.users.O ? 'owner' : v1.owner };
  const tg = await dapi('GET', `/desk/tickets/${t1.id}/tags`); o.dk1tags = tg.s + ' ' + short(arr(tg.j?.data).map(x => x.name || x.tag?.name || x.id), 120);
  o.dk1hook = hk ? arr((await (await fetch(`https://webhook.site/token/${hk}/requests?per_page=10`, { headers: { accept: 'application/json' } })).json()).data).length : 'no receiver';
  const cs = arr((await dapi('GET', `/modules/${CMID}/records?take=100&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => JSON.stringify(x.data).includes('QA REG DK 1 contact')); o.dk1contact = cs.length; cs.forEach(c => { WS.desk.other['contact ' + c.id] = c.id; });
  const ts = arr((await dapi('GET', `/modules/${TASKS}/records?take=100&sort_by=created_at&sort_dir=desc`)).j?.data).filter(x => JSON.stringify(x.data).includes('QA REG DK 1 task')); o.dk1task = ts.length;
  o.dk1exec = await exr('1 actions2');
  const v3 = await gt(t3.id); o.dk3 = { gl: v3.qa_ndc_gl || null, gl2: v3.qa_ndc_gl2 || null }; o.dk3exec = { A: await exr('3 chain A2'), B: await exr('3 chain B') };
  // F-WF-4 duplicate-condition check on Desk (inactive rules)
  const c1 = { kind: 'Comparison', field: 'priority', operator: 'Equal', value: sv('low') }, c2 = { kind: 'Comparison', field: 'priority', operator: 'Equal', value: sv('medium') };
  const mkc = (crit, n) => ({ criteria: crit, actions: [{ type: 'FieldUpdate', order: 0, delaySeconds: 0, fieldUpdates: { qa_ndc_gl: sv('c' + n) } }] });
  if (false) for (const [k, cs2] of [['4 guard first', [mkc({ kind: 'Logical', operator: 'And', operands: [guard('QA REG DK 4 '), c1] }, 1), mkc({ kind: 'Logical', operator: 'And', operands: [guard('QA REG DK 4 '), c2] }, 2)]], ['4 guard last', [mkc({ kind: 'Logical', operator: 'And', operands: [c1, guard('QA REG DK 4 ')] }, 1), mkc({ kind: 'Logical', operator: 'And', operands: [c2, guard('QA REG DK 4 ')] }, 2)]]]) {
    const r = await dapi('POST', '/workflow/rules', { moduleId: T, appKey: 'desk', mode: 'Recurring', isActive: false, departmentIds: [DEPT], name: 'QA REG DK ' + k, trigger: { kind: 'RecordCreated' }, criteria: cs2[0].criteria, actions: cs2[0].actions, conditions: cs2 });
    o['dk4 ' + k] = E(r).slice(0, 170); if (r.j?.data?.id) { WS.desk.rules[k] = r.j.data.id; saveWS(); ledger('Desk rule QA REG DK ' + k + ' (inactive) ' + r.j.data.id); }
  }
} finally {
  for (const k of Object.keys(WS.desk.rules)) await off(k);
  const st = []; for (const id of Object.values(WS.desk.rules)) st.push((await dapi('GET', '/workflow/rules/' + id)).j?.data?.isActive); o.deskRulesActiveAfter = st.filter(Boolean).length;
}
return o;
