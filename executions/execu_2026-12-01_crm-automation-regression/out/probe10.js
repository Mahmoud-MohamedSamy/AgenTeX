const q = await api("GET", "/workflow/approvals/queue?limit=50");
const e = await api("GET", "/workflow/executions?limit=20");
return { q: short(q.j, 600), e: short(arr(e.j?.data).slice(0,2), 900), n: arr(e.j?.data).length };
