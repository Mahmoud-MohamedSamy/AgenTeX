// read-only ground truth for the "not tested" rows
const T = {}; const g = async p => { try { const r = await api('GET', p); return { s: r.s, j: r.j }; } catch (e) { return { s: 'ERR ' + e.message, j: null }; } };
const tryP = async ps => { for (const p of ps) { const r = await g(p); if (r.s === 200) return { p, d: r.j?.data }; } return { p: ps.join('|'), d: null }; };
T.reports = await tryP(['/reporting/reports?limit=100', '/reporting/reports']); T.reports.n = arr(T.reports.d).length; T.reports.names = arr(T.reports.d).slice(0, 15).map(x => x.name || x.title); T.reports.keys = Object.keys(arr(T.reports.d)[0] || {}); delete T.reports.d;
T.dash = await tryP(['/reporting/dashboards?limit=100', '/reporting/dashboards', '/dashboards?limit=100', '/analytics/dashboards']); T.dash.n = arr(T.dash.d).length; T.dash.names = arr(T.dash.d).slice(0, 15).map(x => x.name || x.title); T.dash.keys = Object.keys(arr(T.dash.d)[0] || {}); delete T.dash.d;
const v = await g(`/modules/${M.leads}/views`); T.views = arr(v.j?.data).slice(0, 30).map(x => [x.id, x.name, x.kind || x.type, x.visibility || x.shared || x.scope]);
T.wq = {}; for (const p of ['/workqueue/queues', '/workqueue/summary', '/workqueue/team', '/workqueue/jobs', '/workqueue/approvals']) { const r = await g(p); T.wq[p] = { s: r.s, v: JSON.stringify(r.j?.data).slice(0, 700) }; }
for (const b of ['overdue', 'today', 'upcoming']) { const r = await g(`/workqueue/activities?bucket=${b}`); T.wq['act-' + b] = { s: r.s, n: arr(r.j?.data).length, total: r.j?.meta?.total ?? r.j?.data?.total, first: arr(r.j?.data).slice(0, 3).map(x => x.subject || x.name || x.title) }; }
const me = (await g('/iam/me')).j?.data || (await g('/iam/users/me')).j?.data; T.me = { id: me?.id || me?.user?.id, name: me?.display_name || me?.name || me?.user?.display_name };
const since = new Date(Date.now() - 7 * 864e5).toISOString(); const ae = await g(`/audit/events?limit=200&actor_id=${T.me.id}&from=${since}`); const evs = arr(ae.j?.data); T.audit7 = { s: ae.s, n: evs.length, total: ae.j?.meta?.total, sample: evs.slice(0, 6).map(e => [e.occurred_at || e.created_at || e.timestamp, e.action || e.event_type, e.entity_type || e.resource_type, (e.summary || e.entity_name || '').slice(0, 60), e.app_key]), keys: Object.keys(evs[0] || {}) };
T.profiles = arr((await g('/iam/profiles')).j?.data).map(x => x.name); T.orgUnits = arr((await g('/iam/org-units')).j?.data).length;
T.bh = JSON.stringify((await g('/iam/tenant/business-hours')).j?.data).slice(0, 500); T.tenant = JSON.stringify((await g('/iam/tenant')).j?.data).slice(0, 600);
T.teamspaces = arr((await g('/teamspaces')).j?.data).map(x => x.name);
const acc = arr((await g(`/modules/${M.accounts}/records?limit=50`)).j?.data); T.accounts = acc.slice(0, 5).map(x => [x.id, x.name || val(x, 'name') || val(x, 'account_name')]);
// a lead assigned by a workflow owner assignment (for explain)
const ex = arr((await g('/workflow/executions?take=200&sort_by=evaluated_at&sort_order=desc')).j?.data).filter(e => (e.dispatches || []).some(d => d.actionType === 'OwnerAssignment' && d.status === 'Succeeded')); T.assigned = ex.slice(0, 3).map(e => [e.moduleId, e.recordId, e.ruleId, e.evaluatedAt]);
const bp = arr((await g(`/modules/${M.deals}/blueprints?includeInactive=true`)).j?.data); T.dealBp = bp.map(b => [b.id, b.name, b.isActive ?? b.is_active ?? b.status]);
fs.writeFileSync(RUN + '/out/rt11-truth.json', JSON.stringify(T, null, 1)); console.log(JSON.stringify(T, null, 1).slice(0, 7000));
