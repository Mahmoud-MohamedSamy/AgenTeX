const o = {}; const act = {}; let cur = '', pages = 0;
while (pages < 12) {
  const r = await api('GET', '/audit/login-history?limit=100' + (cur ? '&cursor=' + encodeURIComponent(cur) : ''));
  const rows = arr(r.j?.data); pages++;
  for (const x of rows) if (x.status === 'active' && new Date(x.expires_at) > new Date()) (act[x.user_name] = act[x.user_name] || []).push(x.login_at.slice(5, 16) + ' ' + (x.user_agent === 'node' ? 'api' : (x.browser || x.user_agent || '').slice(0, 12)));
  cur = r.j?.meta?.next_cursor; if (!cur || !rows.length) break;
  if (rows[rows.length - 1].login_at < '2026-12-04') break;
}
o.pages = pages; o.activeNow = act;
const ou = await api('GET', '/iam/org-units?limit=200'); o.orgUnits = ou.s + ' ' + arr(ou.j?.data).map(x => (x.name) + ':' + (x.id || x.org_unit_id)).join(' ; ').slice(0, 1500);
const pr = await api('GET', '/iam/profiles?app_key=crm'); o.profiles = pr.s + ' ' + arr(pr.j?.data).map(x => x.name + ':' + (x.id || x.profile_id)).join(' ; ').slice(0, 1500);
const us = await api('GET', '/iam/users?app_key=crm&per_page=100&page=1'); const ul = arr(us.j?.data);
o.userKeys = ul[0] ? Object.keys(ul[0]) : short(us.j);
o.users = ul.map(u => [u.display_name || u.name, u.user_id || u.id, u.status, JSON.stringify(u.profile || u.profiles || u.profile_name || u.role || ''), JSON.stringify(u.org_unit || u.org_unit_name || '')].join(' | ').slice(0, 220));
return o;
