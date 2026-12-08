// NDC PROD recycle bin: purge ONLY the 5 Android-retest records (exact names, deleted 8 Dec). Usage: node prod-bin-cleanup.js [--go]
const fs = require('fs');
const BASE = 'https://ndc-crm.anyware.software/api/v1';
const NAMES = ['QA Android Lead', 'QA Slow Create', 'QA Android call', 'QA Android Service', 'QA Android task v2'];
const go = process.argv.includes('--go');
const c = JSON.parse(fs.readFileSync('C:/Users/Dell/AppData/Local/Temp/claude/s/313762531880/scratchpad/android/creds.json', 'utf8')).ndc;
let tok, tenant;
const H = () => { const h = { 'content-type': 'application/json', 'x-app-key': 'crm' }; if (tenant) h['x-tenant-id'] = tenant; if (tok) h.authorization = 'Bearer ' + tok; return h; };
const api = async (m, p, b) => { const r = await fetch(BASE + p, { method: m, headers: H(), body: b ? JSON.stringify(b) : undefined, signal: AbortSignal.timeout(120000) }); const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch {} return { s: r.status, j, t }; };
(async () => {
  const l = await api('POST', '/iam/auth/login', { email: c.email, password: c.password, device_label: 'qa-cleanup', remember_me: false });
  if (l.s >= 300) { console.log('login', l.s); return; }
  const d = l.j.data; tok = d.access_token; tenant = (d.tenant && d.tenant.id) || d.tenant_id || (d.user && d.user.tenant_id);
  console.log('login 200');
  const all = []; let cursor = null;
  for (let p = 0; p < 30; p++) {
    const r = await api('GET', `/audit/recycle-bin/items?app_key=crm&limit=100${cursor ? '&cursor=' + encodeURIComponent(cursor) : ''}`);
    if (r.s !== 200) { console.log('list', r.s, r.t.slice(0, 200)); break; }
    const items = [].concat(r.j.data && (r.j.data.items || r.j.data) || []); all.push(...items);
    cursor = r.j.meta && (r.j.meta.next_cursor || r.j.meta.nextCursor); if (!cursor) break;
  }
  console.log('bin items', all.length, 'keys', all[0] ? Object.keys(all[0]).join(',') : '-');
  const nm = i => i.record_label || i.display_name || i.name || i.title || i.record_name || (i.snapshot && (i.snapshot.name || i.snapshot.title)) || '';
  const when = i => i.deleted_at || i.created_at || '';
  const hit = all.filter(i => NAMES.includes(String(nm(i)).trim()) && String(when(i)).startsWith('2026-12-08'));
  const near = all.filter(i => /QA Android|QA Slow/i.test(JSON.stringify(i)) && !hit.includes(i));
  for (const i of hit) console.log('MATCH', nm(i), '|', i.module_label + ' by ' + i.deleted_by_label + ' rec ' + String(i.record_id).slice(0,8), '|', when(i), '|', i.id);
  for (const i of near) console.log('NEAR (not purged)', nm(i), '|', when(i));
  console.log('record 77a69d82 in bin:', all.some(i => JSON.stringify(i).includes('77a69d82')));
  if (!go || !hit.length) return;
  const del = await api('POST', '/audit/recycle-bin/delete', { ids: hit.map(i => i.id) });
  console.log('purge', del.s, del.s >= 300 ? del.t.slice(0, 200) : '');
  const r2 = await api('GET', '/audit/recycle-bin/items?app_key=crm&limit=100');
  const left = [].concat(r2.j && r2.j.data && (r2.j.data.items || r2.j.data) || []).filter(i => hit.some(h => h.id === i.id));
  console.log('left after purge', left.length);
})();
