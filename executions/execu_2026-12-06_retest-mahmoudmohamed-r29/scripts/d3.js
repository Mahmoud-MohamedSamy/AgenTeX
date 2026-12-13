const TK = '88e8ea44-1658-4df3-9930-d0902b91073d', CS = '7e1ac409-58b0-41ab-97e1-0e7d5c8c5158', OWNER = '97be04b6-0a08-4883-aa51-e1650b11cab7'; const t = made.tk; const res = {};
const cf = await api('GET', '/desk/assignment-rules/criteria-fields'); const f = L(cf.j?.data?.fields).find(x => x.key === 'fx_rt28_hi'); res.criteriaField = f ? JSON.stringify(f).slice(0, 300) : 'not offered';
const sw = await api('GET', '/desk/assignment/notification-settings'); const s0 = sw.j?.data; res.switch0 = { direct: s0?.direct_rules_enabled, rr: s0?.round_robin_rules_enabled }; t.switch0 = s0; keep();
if (!s0?.direct_rules_enabled) { const p = await api('PUT', '/desk/assignment/notification-settings', { ...s0, direct_rules_enabled: true }); res.switchOn = E(p).slice(0, 200); led('Desk direct assignment switch ON (restore OFF)'); }
const out = {};
try {
  for (const [k, p] of [['c', 'High'], ['d', 'Low']]) { const x = await api('POST', `/modules/${TK}/records`, { data: data({ subject: 'QA RT28 I8 ' + k, description: 'QA RT28 retest - delete', status: 'Open', department: CS, priority: p, channel: 'web' }) }); if (x.j?.data?.id) { t.tickets.push(x.j.data.id); keep(); led('Desk ticket QA RT28 I8 ' + k + ' ' + x.j.data.id); out[k] = x.j.data.id; } else out[k] = E(x).slice(0, 200); }
  await sleep(12000);
} finally { if (!s0?.direct_rules_enabled) { const p = await api('PUT', '/desk/assignment/notification-settings', { ...(await api('GET', '/desk/assignment/notification-settings')).j.data, direct_rules_enabled: false }); res.switchRestored = E(p).slice(0, 200); led('Desk direct assignment switch restored OFF ' + p.s); } }
for (const [k, id] of Object.entries(out)) { const v = await getRec(TK, id); const a = await api('GET', `/desk/tickets/${id}/activity`); const ev = L(a.j?.data?.items || a.j?.data).filter(e => /assign/.test(JSON.stringify(e))).map(e => JSON.stringify(e).slice(0, 400));
  res[k] = { priority: v.priority, fx_rt28_hi: v.fx_rt28_hi, owner: v.ticket_owner ?? v.owner ?? v.assignee_id ?? null, ownerKeys: Object.keys(v).filter(n => /own|assign/.test(n)), ev }; }
fs.writeFileSync(RUN + '/out/d3.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
