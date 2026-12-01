// Distinct agency owners -> profile / org unit / isOwner (counts only, no names).
const L = n => { const j = JSON.parse(fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-11-29_ndc-zoho-area-access/out/prod/' + n + '.json', 'utf8')); return j && j.data !== undefined ? j.data : j; };
const U = L('users'), O = L('orgunitsAll'); const ou = {}; O.forEach(o => ou[o.orgUnitId] = o.name + ' [' + o.app_key + ']'); const ui = {}; U.forEach(u => ui[u.userId] = u);
const CK = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-11-29_ndc-zoho-area-access/out/prod/owners-ck.json'; let ck = fs.existsSync(CK) ? JSON.parse(fs.readFileSync(CK, 'utf8')) : { next: 1, cnt: {} }; const cnt = ck.cnt;
for (let p = ck.next; p < 400; p++) { const x = await get(`/modules/30afae33-6713-4131-9e2e-c8b4686cd86a/records?limit=100&page=${p}`); if (x.s !== 200) return { err: x.s }; const d = arr(x.j.data); if (!d.length) break;
  for (const r of d) { const o = (r.data.find(e => e.field === 'owner') || {}).value; const id = o && o.value; cnt[id] = (cnt[id] || 0) + 1; } fs.writeFileSync(CK, JSON.stringify({ next: p + 1, cnt })); if (p % 25 === 0) console.log('page', p, new Date().toTimeString().slice(0, 8)); if (!x.j.meta.more_records) break; }
const rows = Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([id, n]) => { const u = ui[id]; return [n, u ? (u.isOwner ? 'TENANT OWNER' : '') + ' profile=' + JSON.stringify(u.profileNames) + ' ou=' + (ou[u.orgUnitId] || u.orgUnitId) + ' status=' + u.status : 'not a user (' + String(id).slice(0, 8) + ')']; });
save('agency-owners', rows); return { distinct: rows.length, top: rows.slice(0, 15) };

