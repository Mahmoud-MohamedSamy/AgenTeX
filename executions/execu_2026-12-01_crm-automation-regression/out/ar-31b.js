const u = as('Mahmoud Samy');
const p = await u('GET', '/iam/me/permissions?app_key=crm'); const d = p.j?.data;
const list = Array.isArray(d) ? d : (d?.permissions || d?.items || []);
return { s: p.s, n: list.length, wf: list.filter(x => /workflow/.test(typeof x === 'string' ? x : JSON.stringify(x))).slice(0, 20), shape: short(d, 200) };
