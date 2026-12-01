// Aggregate owner org unit vs Geographic Branch for all Agency + Task records. Saves counts only.
const L = n => { const j = JSON.parse(fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/executions/execu_2026-11-29_ndc-zoho-area-access/out/prod/' + n + '.json', 'utf8')); return j && j.data !== undefined ? j.data : j; };
const U = L('users'), O = L('orgunitsAll'); const ou = {}; O.forEach(o => ou[o.orgUnitId] = o.name);
const uinfo = {}; U.forEach(u => uinfo[u.userId] = { ou: ou[u.orgUnitId] || '?', prof: [].concat(u.profileNames || []).map(x => typeof x === 'string' ? x : JSON.stringify(x)).join('+'), st: u.status });
const res = {};
for (const [mod, M, fl] of [['agency', '30afae33-6713-4131-9e2e-c8b4686cd86a', 'agencyFields'], ['tasks', 'aba3d8b1-3e99-48d3-bfb5-687f1e9f947d', 'tasksFields']]) {
  const F = L(fl); const byId = {}; F.forEach(f => { byId[f.id] = f.apiName; byId[f.apiName] = f.apiName; byId[f.fieldName] = f.apiName; });
  const agg = {}, keySeen = {}; let n = 0, first = null;
  for (let p = 1; p < 400; p++) {
    const x = await get(`/modules/${M}/records?limit=100&page=${p}`); if (x.s !== 200) { res[mod + '_err'] = x.s + ' ' + x.t.slice(0, 200); break; }
    const d = arr(x.j.data); if (!d.length) break;
    for (const r of d) { n++; const v = {}; const un = q => q == null ? q : (q.kind === 'array' ? (q.items || []).map(un) : (q.value !== undefined ? un(q.value) : (q.id || q.user_id || q))); for (const e of (Array.isArray(r.data) ? r.data : [])) { v[byId[e.field] || e.field] = un(e.value); if (/owner/.test(e.field) && !keySeen.ok) { keySeen.ok = 1; keySeen.ownerKind = JSON.stringify(e.value).replace(/\x22[^\x22]*@[^\x22]*\x22/g, '<email>').slice(0, 200); } } if (!first) first = Object.keys(r.data || {}).slice(0, 8);
      let ow = v.owner; if (ow && typeof ow === 'object') ow = ow.id || ow.user_id || ow.value; const ui = uinfo[ow] || { ou: ow ? 'unknown user' : 'no owner', prof: '' };
      const br = mod === 'agency' ? (v.branch || '-None-') : (v.branch || '-None-'); const k = br + ' || ' + ui.ou; agg[k] = (agg[k] || 0) + 1; keySeen.owner = typeof v.owner; }
    if (p % 20 === 0) console.log(mod, 'page', p, new Date().toTimeString().slice(0, 8)); if (!x.j.meta.more_records) break;
  }
  res[mod] = { n, ownerKind: keySeen.ownerKind, ownerType: keySeen.owner }; save('agg-' + mod, agg);
}
const pc = {}; U.forEach(u => { const k = (ou[u.orgUnitId] || '?') + ' / ' + ([].concat(u.profileNames || []).map(x => typeof x === 'string' ? x : JSON.stringify(x)).join('+') || '-'); pc[k] = (pc[k] || 0) + 1; }); save('users-by-ou-profile', pc);
return res;



