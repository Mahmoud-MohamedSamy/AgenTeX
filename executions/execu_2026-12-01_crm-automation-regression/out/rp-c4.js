const r = await api('GET', '/workflow/executions?take=10'); const it = arr(r.j?.data);
return { s: r.s, newest: it.map(x => `${x.evaluatedAt} ${x.originName || x.ruleId} ${x.outcome} ${x.triggerKind}`).slice(0, 8), meta: short(r.j?.meta, 200) };
