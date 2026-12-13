// Phase 5 Desk cleanup - inventory only (no writes)
const D = { 'x-app-key': 'desk' }; const dapi = (m, p, b) => api(m, p, b, D);
const T = '88e8ea44-1658-4df3-9930-d0902b91073d';
const o = {};
const mods = arr((await dapi('GET', '/modules?limit=50')).j?.data); const CM = mods.find(m => (m.key || m.moduleKey) === 'desk_contacts').id; const TK = mods.find(m => (m.key || m.moduleKey) === 'desk_tasks').id;
let rules = []; for (let s = 0; s < 1000; s += 100) { const a = arr((await dapi('GET', `/workflow/rules?skip=${s}&take=100`)).j?.data); rules = rules.concat(a); if (a.length < 100) break; }
o.rules = rules.filter(x => /^QA REG DK/.test(x.name)).map(x => ({ id: x.id, n: x.name, active: x.isActive }));
o.otherActive = rules.filter(x => !/^QA REG/.test(x.name) && x.isActive).map(x => x.name);
const ar = await dapi('GET', '/workflow/assignment-rules?limit=200'); o.assignRules = arr(ar.j?.data).filter(x => /QA REG DK/.test(x.name)).map(x => ({ id: x.id, n: x.name, active: x.isActive }));
const dar = await dapi('GET', '/desk/assignment-rules?take=200'); o.deskAssignRules = dar.s + ' ' + JSON.stringify(arr(dar.j?.data).filter(x => /QA REG DK/.test(x.name || '')).map(x => ({ id: x.id, n: x.name, active: x.isActive ?? x.is_active }))).slice(0, 600);
const bp = await dapi('GET', `/modules/${T}/blueprints?includeInactive=true`); o.bps = arr(bp.j?.data).filter(x => /QA REG DK/.test(x.definition?.name || x.name || '')).map(x => ({ id: x.id, n: x.definition?.name, active: x.isActive, inprog: x.in_progress_count }));
const ap = await dapi('GET', '/desk/approvals?take=200'); o.approvalsApi = ap.s; o.pendingApprovals = arr(ap.j?.data).filter(x => /QA REG DK/.test(JSON.stringify(x))).map(x => ({ id: x.id, ticket: x.ticket_id || x.ticketId, status: x.status, subj: (x.ticket_subject || x.subject || x.ticket?.subject || '').slice(0, 40) }));
const tg = await dapi('GET', '/desk/tags?take=500'); o.tags = arr(tg.j?.data).filter(t => /QA REG DK/.test(t.name)).map(t => ({ id: t.id, n: t.name, dept: t.department_id }));
// tickets: newest first, stop when older than 1 Dec
const tickets = [];
for (let s = 0; s < 3000; s += 100) { const r = await dapi('GET', `/modules/${T}/records?take=100&skip=${s}&sort_by=created_at&sort_dir=desc`); const it = arr(r.j?.data); if (!it.length) break; let old = false;
  for (const x of it) { const f = flat(x.data); if (/^QA REG DK/.test(f.subject || '')) tickets.push({ id: x.id, subj: f.subject, dept: f.department, status: f.status, no: f.ticket_number }); if (x.created_at < '2026-12-01') old = true; }
  if (old) break; }
o.tickets = tickets.length; o.ticketList = tickets.map(t => t.no + ' ' + t.subj + ' [' + String(t.dept).slice(0, 8) + '] ' + t.status);
const scan = async (M, re) => { const out = []; for (let s = 0; s < 1000; s += 100) { const r = await dapi('GET', `/modules/${M}/records?take=100&skip=${s}&sort_by=created_at&sort_dir=desc`); const it = arr(r.j?.data); if (!it.length) break; let old = false; for (const x of it) { if (re.test(JSON.stringify(x.data))) out.push({ id: x.id, f: Object.fromEntries(Object.entries(flat(x.data)).filter(([k]) => /name|subject|title/.test(k))) }); if (x.created_at < '2026-12-01') old = true; } if (old) break; } return out; };
o.contacts = await scan(CM, /QA REG DK/); o.tasks = await scan(TK, /QA REG DK/);
const bin = await dapi('GET', '/audit/recycle-bin/items?app_key=desk&limit=200'); o.binBefore = bin.s + ' n=' + arr(bin.j?.data).length;
fs.writeFileSync(RUN + '/out/cleanup-desk-inventory.json', JSON.stringify({ o, tickets }, null, 1));
return o;
