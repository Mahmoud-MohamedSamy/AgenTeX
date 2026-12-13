const e = arr((await api('GET', '/workflow/executions?take=50')).j?.data).map(x => x.evaluatedAt + ' ' + x.origin + ' ' + x.outcome).sort().reverse();
const q = arr((await api('GET', '/workflow/approvals/queue?limit=100')).j?.data).map(x => x.submittedAt).sort().reverse();
return { now: new Date().toISOString(), execNewest: e.slice(0, 5), queueNewest: q.slice(0, 2) };
