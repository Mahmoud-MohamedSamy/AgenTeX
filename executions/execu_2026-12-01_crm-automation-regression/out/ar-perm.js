const a = await api('GET', '/workflow/assignment-rules?limit=1');
const p2 = await api('GET', '/iam/auth/me');
const d = p2.j?.data || {};
return { ar: a.s, me: p2.s, keys: Object.keys(d), perms: Array.isArray(d.permissions) ? d.permissions.length + ' has view=' + d.permissions.includes('workflow:rule:view') : short(d.permissions, 200), app: d.app_key || d.appKey || d.currentApp, profiles: short(d.profiles || d.profileNames, 200) };
