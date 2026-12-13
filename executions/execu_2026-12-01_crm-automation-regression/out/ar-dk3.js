eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const DK = { 'x-app-key': 'desk' }; const TK = '88e8ea44-1658-4df3-9930-d0902b91073d';
const d = (m, p, b) => api(m, p, b, DK);
const o = {}; const DEP = AR.dk.dep;
const rule = async (n, active, assign) => {
  const r = await d('POST', '/desk/assignment-rules', { type: 'direct', name: n, description: 'QA REG DK 2 Dec', is_active: active, execute_on: ['create'], targets: [{ criteria: { conditions: [{ field_key: 'subject', operator: 'contains', value: n }], pattern: null }, coming_to_department_id: DEP, move_to_department_id: null, assign }] });
  const id = r.j?.data?.id; if (id) ledger(`desk assignment rule ${n} ${id} (active ${active})`); return { s: r.s, id, err: errOf(r) };
};
AR.dk.rules = AR.dk.rules || {};
for (const [n, act, as] of [['QA REG DK b', false, { kind: 'agent', user_id: U.U, team_id: null }], ['QA REG DK c', true, { kind: 'unassigned', user_id: null, team_id: null }], ['QA REG DK d', true, { kind: 'agent', user_id: U.U, team_id: null }]]) {
  if (!AR.dk.rules[n]) { const r = await rule(n, act, as); o['mk ' + n] = r.s + (r.err ? ' ' + r.err.slice(0, 150) : ''); AR.dk.rules[n] = r.id; saveAR(); }
}
await sleep(30000);
async function dimp(rows, tag, trig) {
  const hdr = ['Subject', 'Department', 'Status', 'Priority', 'Email'], keys = ['subject', 'department', 'status', 'priority', 'email'];
  const fd = new FormData(); fd.append('file', new Blob([[hdr, ...rows].map(r => r.join(',')).join(NL) + NL], { type: 'text/csv' }), tag + '.csv');
  const up = await d('POST', `/modules/${TK}/import`, fd); const sid = up.j?.data?.session_id; if (!sid) return 'upload ' + E(up);
  const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: trig, assignment_rule_id: null, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
  const mp = await d('PUT', `/modules/${TK}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: null, mapping: hdr.map((h, i) => ({ header: h, field: keys[i] })), options: opts });
  if (mp.s >= 300) return 'mapping ' + E(mp);
  const v = await d('POST', `/modules/${TK}/import/${sid}/validate`); const ex = await d('POST', `/modules/${TK}/import/${sid}/execute`);
  let s; for (let i = 0; i < 60; i++) { await sleep(3000); s = await d('GET', `/modules/${TK}/import/${sid}`); if (/complete|fail|error|done|finished/i.test(s.j?.data?.status || '')) break; }
  ledger(`desk import ${tag} session ${sid}`);
  return (s.j?.data?.status) + ' ' + short(Object.fromEntries(Object.entries(s.j?.data || {}).filter(([k]) => /count|errors/i.test(k))), 250) + ' valid=' + short(v.j?.data?.valid ?? v.s);
}
const row = n => [n, 'QA AO Dept B', 'Open', 'Medium', 'qa-reg-dk@example.com'];
o.impOff = await dimp([row('QA REG DK a trigger off')], 'dk-a', false);
o.impOn = await dimp([row('QA REG DK b inactive rule'), row('QA REG DK c unassigned rule'), row('QA REG DK d agent rule'), row('QA REG DK e no rule')], 'dk-bcde', true);
await sleep(60000);
const tk = []; for (let p = 1; p <= 3; p++) { const it = arr((await d('GET', `/modules/${TK}/records?page=${p}`)).j?.data); for (const x of it) { const f = flat(x.data); if (/^QA REG DK /.test(f.subject || '')) tk.push({ s: f.subject, id: x.id.slice(0, 8), owner: f.owner === undefined || f.owner === null ? 'NONE' : who(f.owner), src: x.source }); } if (it.length < 100) break; }
o.tickets = tk; AR.dk.tickets = tk.map(t => t.id); saveAR();
for (const [n, id] of Object.entries(AR.dk.rules)) { const g = await d('GET', '/desk/assignment-rules/' + id); const x = g.j?.data; if (x && x.is_active) { const r = await d('PUT', '/desk/assignment-rules/' + id, { ...x, is_active: false }); o['off ' + n] = r.s; } else o['off ' + n] = 'already off'; }
return o;
