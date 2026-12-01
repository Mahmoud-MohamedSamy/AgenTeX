const r = await api('GET', '/workflow/executions?page=1');
const m = Object.fromEntries(Object.entries(r.j || {}).filter(([k]) => k !== 'data'));
const r2 = await api('GET', '/workflow/executions?sort_by=evaluated_at&sort_order=desc');
const it = arr(r2.j?.data);
return { meta: short(m, 400), sorted: it.slice(0, 5).map(x => x.evaluatedAt + ' ' + (x.assignmentRuleId ? 'AR' : 'WF') + ' ' + x.outcome) };
