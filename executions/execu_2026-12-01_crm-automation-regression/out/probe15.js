const e = arr((await api('GET', '/workflow/executions?take=5')).j?.data).map(x => x.evaluatedAt).sort().reverse();
return (e[0] || '') > '2026-12-01T21:24' ? 'LIVE ' + e[0] : 'STALLED ' + e[0];
