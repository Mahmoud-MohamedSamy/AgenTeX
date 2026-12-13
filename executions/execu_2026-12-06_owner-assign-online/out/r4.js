const o = {};
const ul = [];
for (let p = 1; p < 6; p++) { const us = await api('GET', `/iam/users?app_key=crm&per_page=100&page=${p}`); const a = arr(us.j?.data); ul.push(...a); if (a.length < 100) break; }
const ou = arr((await api('GET', '/iam/org-units?limit=200')).j?.data);
o.ouKeys = ou[0] ? Object.keys(ou[0]) : null;
const ouName = id => (ou.find(x => Object.values(x).includes(id)) || {}).name;
o.users = ul.filter(u => u.status === 'active').map(u => [u.displayName, u.userId.slice(0, 8), JSON.stringify(u.profileNames), ouName(u.orgUnitId)].join(' | '));
o.hr = ou.filter(x => x.name === 'HR');
const lr = await api('GET', `/modules/${L}/records?page=1&per_page=25&sort_by=created_at&sort_dir=desc`);
o.leads = arr(lr.j?.data).map(r => { const f = flat(r.data); return f.first_name + ' -> ' + (ul.find(u => u.userId === f.owner)?.displayName || f.owner) + ' @' + r.created_at.slice(11, 19); }).filter(s => /testtesttest/.test(s));
return o;
