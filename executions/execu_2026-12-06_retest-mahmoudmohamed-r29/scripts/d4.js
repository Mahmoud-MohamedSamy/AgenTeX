const r = await api('GET', '/desk/assignment-rules?type=direct'); const rules = L(r.j?.data?.rules);
log(rules.length); for (const x of rules) log(x.id.slice(0, 8), x.name, x.is_active, x.order ?? x.position ?? x.sort_order, x.version, JSON.stringify(x.targets?.map(t => [t.coming_to_department_id?.slice(0, 8), t.criteria])).slice(0, 300));
const cf = await api('GET', '/desk/assignment-rules/criteria-fields'); log('criteria fields', L(cf.j?.data?.fields).map(f => f.key).join(' '));
