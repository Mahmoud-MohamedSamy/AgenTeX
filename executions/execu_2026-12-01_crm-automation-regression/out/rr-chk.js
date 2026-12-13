const me = await api('GET', '/iam/me/profile'); const perms = await api('GET', '/iam/me/permissions');
const pl = arr(perms.j?.data || perms.j);
return { me: me.s + ' ' + short({ name: me.j?.displayName || me.j?.data?.displayName, email: (me.j?.email || me.j?.data?.email || '').replace(/^(.).*@/, '$1***@') }, 150), nperm: pl.length, review: pl.filter(x => /review/.test(typeof x === 'string' ? x : x.key || '')).map(x => typeof x === 'string' ? x : x.key), getRP: E(await api('GET', '/workflow/review-processes?limit=1')).slice(0, 120) };
