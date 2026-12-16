const p = (await api('GET', '/ai/policy')).j?.data; const t = p?.descriptor?.features?.tia;
const o = { version: p?.version, updated: p?.updated_at || p?.updatedAt, updatedBy: p?.updated_by || p?.updatedBy, tia: t, featureKeys: Object.keys(p?.descriptor?.features || {}), featureEnabled: Object.fromEntries(Object.entries(p?.descriptor?.features || {}).map(([k, v]) => [k, v?.enabled])) };
o.statusCrm = (await api('GET', '/agents/tia/status?app=crm')).j; o.statusDesk = (await api('GET', '/agents/tia/status?app=desk')).j;
const h = await api('GET', '/ai/policy/history?limit=5'); o.hist = { s: h.s, items: arr(h.j?.data).slice(0, 5).map(x => [x.version, x.updated_at || x.created_at || x.createdAt, x.updated_by || x.actor || x.created_by, JSON.stringify(x.descriptor?.features?.tia || x.change || '').slice(0, 200)]) };
console.log(JSON.stringify(o, null, 1));
