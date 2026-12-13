eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
for (const p of ['/iam/profiles?app_key=crm', '/iam/profiles']) { const r = await api('GET', p); o[p] = r.s; if (r.s === 200) { const u = arr(r.j?.data).find(x => x.name === 'User'); o.userProfile = u && { id: u.id, keys: Object.keys(u) }; if (u) { const d = await api('GET', '/iam/profiles/' + u.id + '?app_key=crm'); const t = JSON.stringify(d.j?.data || {}); o.bpPerms = (t.match(/"[^"]*(blueprint|workflow|automation|setup|settings)[^"]*"\s*:\s*[^,}]+/gi) || []).slice(0, 30); o.detailS = d.s; } break; } }
const me = await as('Mahmoud Samy')('GET', '/iam/me/permissions'); o.mePerms = me.s + ' ' + short((JSON.stringify(me.j?.data || '').match(/[a-z:_]*(blueprint|workflow)[a-z:_]*/gi) || []).slice(0, 20), 600);
return o;
