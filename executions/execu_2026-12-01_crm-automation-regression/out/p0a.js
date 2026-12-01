const rows = credRows();
const u = await api('GET', '/iam/users?app_key=crm&limit=200');
const users = arr(u.j?.data);
const byEmail = e => users.find(x => (x.email || '').toLowerCase() === e.toLowerCase());
const out = rows.map(r => { const x = byEmail(r[1].trim()); return x ? { label: r[0], status: x.status, profile: x.profile?.name || x.profile_name || x.profileName || x.role?.name, role: x.role?.name || x.role_name, mgr: x.reports_to_name || x.manager?.name || x.reportsTo?.name || x.reports_to_user_id || null } : { label: r[0], inCrm: false }; });
return { usersStatus: u.s, n: users.length, sampleKeys: Object.keys(users[0] || {}).slice(0, 40), out };
