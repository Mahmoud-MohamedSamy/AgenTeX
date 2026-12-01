const rows = credRows(); const emails = new Map(rows.map(r => [r[1].trim().toLowerCase(), r[0]]));
const users = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data);
const nm = id => users.find(x => x.userId === id)?.displayName || id;
return users.map(x => ({ name: x.displayName, credLabel: emails.get((x.email || '').toLowerCase()) || null, status: x.status, profiles: x.profileNames, mgr: x.reportingManagerId ? nm(x.reportingManagerId) : null, owner: x.isOwner, id: x.userId.slice(0, 8) }));
