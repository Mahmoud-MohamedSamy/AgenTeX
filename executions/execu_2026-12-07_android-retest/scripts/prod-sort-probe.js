// READ-ONLY: find a working sort syntax, then list records modified on 8 Dec in every module.
const fs = require('fs'); const BASE = 'https://ndc-crm.anyware.software/api/v1';
const c = JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
let tok, tenant; const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tenant) h['x-tenant-id'] = tenant; if (tok) h.authorization = 'Bearer ' + tok; return h; };
const get = async p => { const r = await fetch(BASE + p, { headers: H(), signal: AbortSignal.timeout(120000) }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} return { s: r.status, j }; };
(async () => {
  const l = await fetch(BASE + '/iam/auth/login', { method: 'POST', headers: H(), body: JSON.stringify({ email: c.email, password: c.password, device_label: 'qa-readonly', remember_me: false }) });
  const d = (await l.json()).data; tok = d.access_token; tenant = (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id);
  const mods = [].concat((await get('/modules')).j.data || []);
  for (const m of mods) {
    const name = m.apiName || m.moduleKey;
    const p1 = await get(`/modules/${m.id}/records?limit=100`); if (p1.s !== 200) { console.log(name + ": " + p1.s); continue; }
    const total = p1.j.meta.total_count, last = Math.max(1, Math.ceil(total / 100)); let rows = [].concat(p1.j.data || []);
    for (const pg of [last, last - 1].filter(x => x >= 1)) { const r = await get(`/modules/${m.id}/records?limit=100&page=${pg}&sort_by=last_modified_at`); rows = rows.concat(r.j && r.j.data || []); }
    const seen = new Set(); rows = rows.filter(x => !seen.has(x.id) && seen.add(x.id));
    const today = rows.filter(x => String(x.last_modified_at).startsWith("2026-12-08") || String(x.created_at).startsWith("2026-12-08"));
    const mine = today.filter(x => [x.created_by_name, x.last_modified_by_name].includes("Mahmoud Mohamed"));
    console.log(`${name}: total ${total}, touched 8 Dec ${today.length}, by Mahmoud Mohamed ${mine.length}` + today.map(x => `
   ${String(x.id).slice(0, 8)} created ${String(x.created_at).slice(0, 16)} by ${x.created_by_name}, modified ${String(x.last_modified_at).slice(0, 16)} by ${x.last_modified_by_name}`).join(""));
  }
})();
