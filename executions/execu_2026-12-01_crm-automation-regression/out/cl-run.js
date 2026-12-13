// Phase 5 Desk cleanup - deletes only items named "QA REG DK ..." found in the inventory
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d';
const LOG = RUN + '/out/cleanup-desk.log'; const L = (...a) => fs.appendFileSync(LOG, new Date().toISOString().slice(0, 19) + ' ' + a.join(' ') + '\n');
const inv = JSON.parse(fs.readFileSync(RUN + '/out/cleanup-desk-inventory.json', 'utf8'));
const WS = JSON.parse(fs.readFileSync(RUN + '/out/state-WF.json', 'utf8'));
const c = {}; const inc = (k, ok) => { c[k] = c[k] || { ok: 0, fail: 0 }; c[k][ok ? 'ok' : 'fail']++; };
const left = [];
L('=== Desk cleanup start');
const tickets = inv.tickets.filter(t => /^QA REG DK/.test(t.subj));
// 1 approvals
for (const t of tickets) {
  const r = await dapi('GET', `/desk/tickets/${t.id}/approvals`); const it = arr(r.j?.data?.items || r.j?.data);
  for (const a of it.filter(a => /pending|open|requested/i.test(a.status || ''))) { const x = await dapi('POST', `/desk/tickets/${t.id}/approvals/${a.id}/cancel`, { comment: 'QA REG cleanup' }); L('approval cancel', t.no, a.id, x.s); inc('approvals cancelled', x.s < 300); if (x.s >= 300) left.push('approval ' + a.id + ' ' + E(x)); }
}
// 2 blueprints: revoke tickets, then delete
for (const t of tickets) { const x = await dapi('POST', `/desk/tickets/${t.id}/blueprint/revoke`, {}); if (x.s < 300) { L('bp revoke', t.no, x.s); inc('blueprint revokes', true); } }
for (const b of inv.o.bps) { const x = await dapi('DELETE', `/modules/${T}/blueprints/${b.id}`); L('blueprint delete', b.n, b.id, E(x).slice(0, 120)); inc('blueprints', x.s < 300); if (x.s >= 300) left.push('blueprint ' + b.n + ' ' + E(x).slice(0, 120)); }
// 3 workflow rules + desk assignment rule
for (const r of inv.o.rules) { await dapi('POST', `/workflow/rules/${r.id}/deactivate`); const x = await dapi('DELETE', `/workflow/rules/${r.id}`); L('wf rule delete', r.n, r.id, x.s); inc('workflow rules', x.s < 300); if (x.s >= 300) left.push('rule ' + r.n + ' ' + E(x).slice(0, 100)); }
const ar = await dapi('GET', '/desk/assignment-rules'); const ars = arr(ar.j?.data?.items || ar.j?.data).filter(x => /^QA REG DK/.test(x.name || ''));
L('desk assignment rules found', ar.s, ars.length);
for (const r of ars) { const x = await dapi('DELETE', `/desk/assignment-rules/${r.id}`); L('assignment rule delete', r.name, r.id, x.s); inc('assignment rules', x.s < 300); if (x.s >= 300) left.push('assignment rule ' + r.name + ' ' + E(x).slice(0, 100)); }
// 4 tickets, contacts, tasks, tags
for (const t of tickets) { const x = await dapi('DELETE', `/modules/${T}/records/${t.id}`); L('ticket delete', t.no, t.subj, x.s); inc('tickets', x.s < 300); if (x.s >= 300) left.push('ticket #' + t.no + ' ' + E(x).slice(0, 120)); }
const mods = arr((await dapi('GET', '/modules?limit=50')).j?.data); const CM = mods.find(m => (m.key || m.moduleKey) === 'desk_contacts').id; const TK = mods.find(m => (m.key || m.moduleKey) === 'desk_tasks').id;
for (const x0 of inv.o.contacts) { const x = await dapi('DELETE', `/modules/${CM}/records/${x0.id}`); L('contact delete', x0.f.name, x.s); inc('contacts', x.s < 300); if (x.s >= 300) left.push('contact ' + E(x)); }
for (const x0 of inv.o.tasks) { const x = await dapi('DELETE', `/modules/${TK}/records/${x0.id}`); L('task delete', x0.f.subject, x.s); inc('tasks', x.s < 300); if (x.s >= 300) left.push('task ' + E(x)); }
const tagIds = [WS.desk?.other?.tag].filter(Boolean);
for (const id of tagIds) { const x = await dapi('DELETE', `/desk/tags/${id}?confirm=true`); L('tag delete', id, x.s); inc('tags', x.s < 300 || x.s === 404); if (x.s >= 300 && x.s !== 404) left.push('tag ' + id + ' ' + E(x).slice(0, 100)); }
// verification
let rules = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); rules = rules.concat(a); if (a.length < 100) break; }
const bps = arr((await dapi('GET', `/modules/${T}/blueprints?includeInactive=true`)).j?.data);
const tg = arr((await dapi('GET', '/desk/tags?take=500')).j?.data);
let remT = 0; for (const t of tickets) { const g = await dapi('GET', `/modules/${T}/records/${t.id}`); if (g.s === 200 && !g.j?.data?.is_deleted) remT++; }
const verify = { rulesLeft: rules.filter(x => /^QA REG DK/.test(x.name)).length, bpsLeft: bps.filter(x => /QA REG DK/.test(x.definition?.name || '')).length, tagsLeft: tg.filter(t => /QA REG DK/.test(t.name)).length, ticketsStillOpen: remT };
const bin = await dapi('GET', '/audit/recycle-bin/items?app_key=desk&limit=200'); verify.binNow = arr(bin.j?.data).length;
L('verify', JSON.stringify(verify)); L('=== Desk cleanup end');
return { counts: c, left, verify };
