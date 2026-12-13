eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const DK = { 'x-app-key': 'desk' }; const TK = '88e8ea44-1658-4df3-9930-d0902b91073d';
const d = (m, p, b) => api(m, p, b, DK);
const o = {};
const deps = arr((await d('GET', '/desk/departments?limit=200')).j?.data);
o.qaDeps = deps.filter(x => /^QA/.test(x.name)).map(x => x.name + ' ' + x.id.slice(0, 8));
const dep = deps.find(x => x.name === 'QA AO Dept B') || deps.find(x => /^QA AS6 Dept A/.test(x.name));
o.dep = dep?.name; AR.dk = { dep: dep?.id }; saveAR();
const ag = await d('GET', `/desk/departments/${dep.id}/agents`); o.agents = ag.s + ' ' + short(arr(ag.j?.data).map(a => a.display_name || a.name || a.user_id?.slice(0, 8)), 200);
// web forms in Desk
const wf = await d('GET', '/web-forms?app_key=desk&limit=50'); o.deskForms = wf.s + ' ' + short(arr(wf.j?.data).map(f => ({ n: f.name, kind: f.kind, active: f.is_active ?? f.status, share: f.share_url ? 'yes' : 'no', id: f.id.slice(0, 8) })).slice(0, 10), 900);
// 500-vs-400 check with the Desk app key on the shared rule API (Tickets module), deleted at once if saved
o.bad = [];
for (const c of [{ kind: 'IsEmpty', field: 'subject' }, { kind: 'Comparison', field: 'subject', operator: 'IsEmpty', value: { kind: 'null' } }]) {
  const r = await d('POST', '/workflow/assignment-rules', ruleBody(TK, 'QA REG DK bad kind', ['Import'], [entry(c, [U.U])]));
  o.bad.push(r.s + ' ' + (errOf(r) || '').slice(0, 90)); if (r.j?.data?.id) await d('DELETE', '/workflow/assignment-rules/' + r.j.data.id);
}
// same bad body on the Desk assignment-rules API
const r2 = await d('POST', '/desk/assignment-rules', { type: 'direct', name: 'QA REG DK bad op', description: 'QA', is_active: false, execute_on: ['create'], targets: [{ criteria: { conditions: [{ field_key: 'subject', operator: 'no_such_op', value: 'x' }], pattern: null }, coming_to_department_id: dep.id, move_to_department_id: null, assign: { kind: 'agent', user_id: U.U, team_id: null } }] });
o.badDesk = r2.s + ' ' + (errOf(r2) || '').slice(0, 120); if (r2.j?.data?.id) await d('DELETE', '/desk/assignment-rules/' + r2.j.data.id);
return o;
