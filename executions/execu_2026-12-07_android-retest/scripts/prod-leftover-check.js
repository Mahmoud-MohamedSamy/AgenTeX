// READ-ONLY (GET only after login): find records created or changed on 8 Dec 2026 by the Android test account in NDC prod.
const fs = require('fs');
const BASE = 'https://ndc-crm.anyware.software/api/v1';
const c = JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
let tok, tenant, me;
const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tenant) h['x-tenant-id'] = tenant; if (tok) h.authorization = 'Bearer ' + tok; return h; };
const get = async p => { const r = await fetch(BASE + p, { headers: H(), signal: AbortSignal.timeout(120000) }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} return { s: r.status, j, t }; };
(async () => {
  const l = await fetch(BASE + '/iam/auth/login', { method: 'POST', headers: H(), body: JSON.stringify({ email: c.email, password: c.password, device_label: 'qa-readonly', remember_me: false }) });
  const d = (await l.json()).data; tok = d.access_token; tenant = (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id);
  const m = await get('/iam/me'); me = m.j && m.j.data && (m.j.data.id || (m.j.data.user && m.j.data.user.id)); console.log('me', String(me).slice(0, 8));
  const mods = [].concat((await get('/modules')).j.data || []); console.log('modules', mods.length);
  const probe = await get(`/modules/${mods[0].id}/records?limit=1`); const rec = [].concat(probe.j.data || [])[0];
  console.log('record keys', rec ? Object.keys(rec).filter(k => k !== 'data').join(',') : '-', '| meta', JSON.stringify(probe.j.meta || {}).slice(0, 200));
  const found = [];
  for (const mod of mods) {
    let p = 1, total = 0, stop = false;
    while (!stop && p <= 300) {
      const r = await get(`/modules/${mod.id}/records?limit=100&page=${p}&sort_by=last_modified_at&sort_order=desc`);
      if (r.s !== 200) { console.log('module', JSON.stringify(Object.fromEntries(Object.entries(mod).filter(([k,v])=>typeof v==='string').slice(0,4))), r.s); break; }
      const rows = [].concat(r.j.data || []); total += rows.length; if (p === 1) console.log('mod', mod.label || mod.name || mod.key || mod.api_name, 'total', r.j.meta && r.j.meta.total_count, 'sorted', r.j.meta && r.j.meta.sort_by, 'newest', rows[0] && rows[0].last_modified_at);
      for (const x of rows) {
        const s = JSON.stringify(x); const ts = [x.created_at, x.last_modified_at].filter(Boolean);
        const today = ts.some(t => String(t).startsWith('2026-12-08'));
        const mine = [x.created_by_name, x.last_modified_by_name].includes("Mahmoud Mohamed");
        if ((today && mine) || /QA Android|QA Slow|CfgTest|QA Co Web/i.test(s)) found.push(`${mod.label || mod.name || mod.key || mod.api_name} | ${String(x.id).slice(0, 8)} | created ${x.created_at} | modified ${x.last_modified_at} by ${x.last_modified_by_name}, created by ${x.created_by_name} | by me: ${!!mine}`);
      }
      // records come newest-updated first if sort works; stop once a page is entirely older than today
      if (rows.length < 100 || rows.every(x => String(x.last_modified_at || '') < '2026-12-08')) stop = true; p++;
    }
  }
  console.log('FOUND', found.length); found.forEach(f => console.log(f));
})();
