eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
const prof = arr((await api('GET', '/iam/profiles?app_key=crm')).j?.data);
for (const p of prof.filter(x => ['User', 'Manager', 'Supervisor'].includes(x.name))) o['profile ' + p.name] = arr((await api('GET', `/iam/profiles/${p.profileId}/permissions?app_key=crm`)).j?.data).filter(k => /blueprint/.test(k.permissionKey)).map(k => k.permissionKey + ':' + k.effect);
const M = as('mahmoud.mahamed1515'); o.mgrKeys = (JSON.stringify((await M('GET', '/iam/me/permissions')).j?.data || '').match(/"[a-z_.]+(:[a-z_]+)*"/g) || []).map(s => s.replace(/"/g, '')).filter(k => /blueprint/.test(k));
if (!o.mgrKeys.includes('metadata.blueprint.manage')) { const cr = await M('POST', `/modules/${LEADS}/blueprints`, { isActive: false, definition: { name: 'QA REG BP 3406 by manager', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: { op: 'startsWith', field: 'first_name', value: 'QA REG BP 3406 never' }, states: [st('chat', 0, true)], transitions: [] } });
  o.mgrCreate = E(cr).slice(0, 220); if (cr.j?.data?.id) { ledger('blueprint QA REG BP 3406 by manager ' + cr.j.data.id); SB.bps['QA REG BP 3406 by manager'] = { id: cr.j.data.id, M: LEADS }; saveSB(); } }
return o;
