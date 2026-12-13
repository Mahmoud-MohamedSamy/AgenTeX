eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const Ua = as('Mahmoud Samy');
const keys = (JSON.stringify((await Ua('GET', '/iam/me/permissions')).j?.data || '').match(/"[a-z_.]+(:[a-z_]+)*"/g) || []).map(s => s.replace(/"/g, '')).filter(k => /blueprint/.test(k)); o.samyBpKeys = keys;
const cr = await Ua('POST', `/modules/${LEADS}/blueprints`, { isActive: false, definition: { name: 'QA REG BP 3406 by user', moduleKey: 'leads', layoutId: L_STD, targetField: 'lead_source', continuous: false, entryCriteria: { op: 'startsWith', field: 'first_name', value: 'QA REG BP 3406 never' }, states: [st('chat', 0, true)], transitions: [] } });
o.create = E(cr).slice(0, 220); if (cr.j?.data?.id) { ledger('blueprint QA REG BP 3406 by user ' + cr.j.data.id + ' (created by Mahmoud Samy, retest)'); SB.bps['QA REG BP 3406 by user'] = { id: cr.j.data.id, M: LEADS }; saveSB(); }
const id01 = SB.bps['QA REG BP 01 Leads screen'].id; const g = (await api('GET', `/modules/${LEADS}/blueprints/${id01}`)).j?.data;
o.toggle = E(await Ua('PUT', `/modules/${LEADS}/blueprints/${id01}`, { isActive: false, definition: g.definition, revision: g.revision })).slice(0, 200);
o.list = (await Ua('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).s;
return o;
