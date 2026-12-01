// READ-ONLY: pages through Agency (GET, fields Owner,Branch,Area) inside the guarded page, maps owner -> role,
// and saves aggregate counts only (no names) to ../out/owner-vs-area.json. Also reads the Cairo group sources.
const http = require('http'), fs = require('fs'), path = require('path');
const S = require('../out/settings.json'), M = require('../out/more.json');
const D = require('../out/deact.json'); const users = [...M['/crm/v2/users?type=ActiveUsers&per_page=200'].users, ...M['/crm/v2/users?type=ActiveUsers&per_page=200&page=2'].users, ...D['/crm/v2/users?type=DeactiveUsers&per_page=200'].users, ...D['/crm/v2/users?type=DeactiveUsers&per_page=200&page=2'].users];
const roleOf = {}; users.forEach(u => roleOf[u.id] = (u.role && u.role.name) || '?');
const code = `async (page) => page.evaluate(async () => {
  const m = document.cookie.match(/crmcsr=([^;]+)/); const org = (location.pathname.match(/org(\\d+)/) || [])[1];
  const h = { 'X-ZCSRF-TOKEN': 'crmcsrfparam=' + (m ? m[1] : ''), 'X-CRM-ORG': org || '' };
  const rows = []; let tok = null, pg = 1, more = true, err = null;
  while (more && pg < 400) {
    const u = '/crm/v3/Agency?fields=Owner,Branch,Area&per_page=200' + (tok ? '&page_token=' + encodeURIComponent(tok) : '&page=' + pg);
    const r = await fetch(u, { method: 'GET', headers: h, credentials: 'include' });
    if (r.status === 204) break; if (r.status !== 200) { err = r.status + ' ' + (await r.text()).slice(0, 200); break; }
    const j = await r.json(); for (const d of j.data) rows.push([d.Owner && d.Owner.id, d.Branch, d.Area]);
    more = j.info.more_records; tok = j.info.next_page_token; pg++; }
  const grp = await fetch('/crm/v3/settings/user_groups/4826698000355785002/sources', { headers: h, credentials: 'include' }).then(r => r.text()).catch(e => String(e));
  return { rows, err, grp }; })`;
const req = http.request({ host: '127.0.0.1', port: 8893, path: '/run', method: 'POST' }, r => { let s = ''; r.on('data', d => s += d); r.on('end', () => {
  const j = JSON.parse(s); if (!j.ok) { console.log('ERR', j.err); return; }
  const { rows, err, grp } = j.out; const agg = {}; const inactive = new Set();
  for (const [o, b, a] of rows) { const role = roleOf[o] || (inactive.add(o), 'inactive/unknown user'); const k = (a || '-None-') + ' || ' + role; agg[k] = (agg[k] || 0) + 1; }
  fs.writeFileSync(path.join(__dirname, '../out/owner-vs-area.json'), JSON.stringify({ total: rows.length, err, agg, inactiveOwners: inactive.size }, null, 1));
  let g = grp; try { const x = JSON.parse(grp); g = JSON.stringify((x.sources || x.user_groups || x).map ? (x.sources || []).map(s => ({ type: s.type, name: s.source && s.source.name, subs: s.subordinates })) : x).slice(0, 600); } catch {}
  console.log('rows', rows.length, 'err', err, 'inactive owners', inactive.size); console.log('CAIRO GROUP', g); }); });
req.setTimeout(590000); req.end(JSON.stringify({ code }));

