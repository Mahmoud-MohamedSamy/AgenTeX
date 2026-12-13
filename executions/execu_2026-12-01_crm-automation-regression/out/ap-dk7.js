const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const o = { items: [] };
const bl = arr((await api('GET', `/modules/${T}/blueprints`, undefined, D)).j?.data);
for (const b of bl) for (const t of b.definition?.transitions || []) for (const it of (t.during?.deskItems || [])) if (it.kind === 'approval' && o.items.length < 6) o.items.push(b.definition.name + ' :: ' + short(it, 300));
const rules = arr((await api('GET', '/workflow/rules?limit=200&app_key=desk', undefined, D)).j?.data).filter(x => /^QA REG DK/.test(x.name));
o.dkRules = rules.map(x => x.id.slice(0, 8) + ' ' + x.name + ' active ' + x.isActive + ' actions ' + (x.actions || []).map(a => a.type).join('+') + ' crit ' + short(x.criteria, 120));
return o;
