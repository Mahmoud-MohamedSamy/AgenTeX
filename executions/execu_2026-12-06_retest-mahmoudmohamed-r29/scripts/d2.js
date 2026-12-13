const TK = '88e8ea44-1658-4df3-9930-d0902b91073d'; const t = made.tk;
for (const id of t.tickets) { const v = await getRec(TK, id); log(v.subject, Object.fromEntries(Object.entries(v).filter(([k]) => /owner|assign|agent|team|department/.test(k)))); }
const r = await api('GET', '/desk/assignment-rules/' + t.rules[0]); log('rule', E(r), JSON.stringify(r.j?.data).slice(0, 900));
for (const p of ['/desk/assignment-rules/' + t.rules[0] + '/history', '/desk/assignment-rules/' + t.rules[0] + '/executions', '/desk/assignment-rules/logs?rule_id=' + t.rules[0]]) { const h = await api('GET', p); log(p, E(h).slice(0,200), JSON.stringify(h.j?.data).slice(0, 700)); }
const s = await api('GET', '/desk/settings/assignment'); log('settings', E(s).slice(0,100), JSON.stringify(s.j?.data).slice(0, 400));
