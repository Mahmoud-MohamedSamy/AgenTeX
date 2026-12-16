const p = await api('GET', '/iam/me/permissions'); const keys = JSON.stringify(p.j?.data); const pick = re => (keys.match(new RegExp('"[^"]*' + re + '[^"]*"', 'gi')) || []).slice(0, 25);
console.log('perm', p.s, keys.length); console.log('workflow', pick('workflow|automation').join(' ')); console.log('users', pick('user|invite|iam').join(' ')); console.log('report', pick('report|dashboard').join(' ')); console.log('audit', pick('audit').join(' '));
const inv = await api('POST', '/iam/users/invite', {}); console.log('invite {} ->', inv.s, String(inv.t).slice(0, 200));
const del = await api('DELETE', '/workflow/rules/00000000-0000-0000-0000-000000000000'); console.log('delete rule bogus ->', del.s, String(del.t).slice(0, 200));
const pu = await api('PATCH', '/workflow/rules/00000000-0000-0000-0000-000000000000', { name: 'x' }); console.log('patch rule bogus ->', pu.s, String(pu.t).slice(0, 160));
