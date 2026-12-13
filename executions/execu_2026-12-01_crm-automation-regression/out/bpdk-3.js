eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const o = {};
const da = (m, p, b) => api(m, p, b, D);
for (const id of SB.dk.rules) o['rule ' + id.slice(0, 8)] = E(await da('POST', '/workflow/rules/' + id + '/deactivate'));
for (const id of SB.dk.bps) { const g = (await da('GET', `/modules/${T}/blueprints/${id}`)).j?.data; if (g?.isActive) o['bp ' + id.slice(0, 8)] = E(await da('PUT', `/modules/${T}/blueprints/${id}`, { isActive: false, definition: g.definition, revision: g.revision })); else o['bp ' + id.slice(0, 8)] = 'off'; }
// permissions
const keysOf = async who => { const r = await as(who)('GET', '/iam/me/permissions'); return (JSON.stringify(r.j?.data || '').match(/"[a-z_]+(:[a-z_]+)*"/g) || []).map(s => s.replace(/"/g, '')).filter(k => /blueprint/i.test(k)); };
for (const w of ['Mahmoud Mohamed', 'Mahmoud Samy', 'mahmoud.mahamed1515']) o['bpPerms ' + w] = await keysOf(w);
const B = as('Customer Experience Specialists 1');
o['bpPerms CES1 (Desk Admin)'] = await keysOf('Customer Experience Specialists 1');
o.ces1CrmList = (await B('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).s;
const cr = await B('POST', `/modules/${LEADS}/blueprints`, { isActive: false, definition: { name: 'QA REG DK 4 probe by desk admin', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: { op: 'startsWith', field: 'first_name', value: 'QA REG DK 4 never' }, states: [st('chat', 0, true)], transitions: [] } });
o.ces1CrmCreate = E(cr).slice(0, 200); if (cr.j?.data?.id) { ledger('CRM blueprint QA REG DK 4 probe by desk admin ' + cr.j.data.id + ' (created by CES1)'); SB.dk.crmProbe = cr.j.data.id; saveSB(); o.del = E(await api('DELETE', `/modules/${LEADS}/blueprints/${cr.j.data.id}`)); }
const crmUsers = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data).map(u => u.displayName); o.ces1IsCrmUser = crmUsers.some(n => /Customer Experience Specialists 1/.test(n));
return o;
