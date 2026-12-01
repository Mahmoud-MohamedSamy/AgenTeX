const s = await api('GET', `/modules/${ST.TGT}/import/83a380f3-14e9-436e-abdf-024f1c854516`); const d = s.j?.data || {};
const c = await api('GET', `/modules/${ST.TGT}/records?limit=1`);
return { status: d.status, created: d.created_count, errors: d.error_count, started: d.started_at, completed: d.completed_at, now: new Date().toISOString(), moduleTotal: c.j?.meta?.total_count };
