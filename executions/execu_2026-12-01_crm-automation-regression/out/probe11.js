const e = arr((await api("GET", "/workflow/executions?limit=50")).j?.data);
const rows = e.map(x => [x.evaluatedAt, x.origin, x.triggerKind, x.outcome, (x.dispatches||[]).map(d=>d.actionType+":"+d.status).join(",")].join(" | ")).sort().reverse();
const q = arr((await api("GET", "/workflow/approvals/queue?limit=100")).j?.data).map(x=>x.submittedAt).sort().reverse();
return { execNewest: rows.slice(0,12), queueNewest: q.slice(0,5), queueN: q.length };
