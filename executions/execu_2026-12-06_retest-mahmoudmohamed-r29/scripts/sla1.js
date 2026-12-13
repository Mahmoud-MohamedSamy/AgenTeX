const TK = '88e8ea44-1658-4df3-9930-d0902b91073d', CS = '7e1ac409-58b0-41ab-97e1-0e7d5c8c5158'; const t = made.tk; const res = {};
const c = (f, o, v) => ({ field_key: f, operator: o, value: v });
if (!t.sla) { const p = await api('POST', '/desk/sla/policies', { department_id: CS, name: 'QA RT28 SLA', description: 'QA RT28 retest - delete', is_active: true, triggers: { create: true, update: true, field_update: null, customer_reply: false, agent_response: false, private_thread: null, comment: null }, execute_only_with_account: false, resolution_from_created: true,
  targets: [{ name: 't', criteria: { conditions: [c('subject', 'starts_with', 'QA RT28 SLA')], pattern: '1' }, response: { value: 60, unit: 'minutes' }, resolution: { value: 240, unit: 'minutes' }, calendar_mode: 'calendar', business_hours_id: null, first_response_only: true, escalate_on_business_hours: false, escalations: { response: [], resolution: [] } }] });
  res.policy = E(p).slice(0, 400); if (p.j?.data?.id) { t.sla = p.j.data.id; keep(); led('Desk SLA policy QA RT28 SLA ' + t.sla); } }
const x = await api('POST', `/modules/${TK}/records`, { data: data({ subject: 'QA RT28 SLA probe', description: 'QA RT28 retest - delete', status: 'Open', department: CS, priority: 'Low', channel: 'web' }) });
const id = x.j?.data?.id; if (id) { t.tickets.push(id); keep(); led('Desk ticket QA RT28 SLA probe ' + id); }
for (const w of [15, 45]) { await sleep(w * 1000 - (w === 45 ? 15000 : 0)); const s = await api('GET', `/desk/tickets/${id}/sla`); res['sla_' + w + 's'] = JSON.stringify(s.j?.data).slice(0, 700); }
fs.writeFileSync(RUN + '/out/sla1.json', JSON.stringify(res, null, 1)); log(JSON.stringify(res, null, 1));
