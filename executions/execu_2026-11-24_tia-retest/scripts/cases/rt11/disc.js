// RT11 discovery (read-only): automation inventory + execution history baseline
const o = {}; const nm = x => x?.name || x?.title || x?.rule_name;
const wf = arr((await api('GET', '/workflow/rules?take=500')).j?.data);
o.wf = { n: wf.length, sample: wf.slice(0, 400).map(r => [r.id, nm(r), r.moduleId || r.module_id, r.appKey || r.app_key, r.isActive ?? r.is_active ?? r.status]).filter(r => !/^QA/i.test(r[1] || '')).slice(0, 40) };
const ex = await api('GET', '/workflow/executions?take=200&sort_by=evaluated_at&sort_order=desc'); const exs = arr(ex.j?.data);
o.exKeys = Object.keys(exs[0] || {}); o.exTotal = ex.j?.data?.total ?? ex.j?.meta?.total ?? exs.length;
const byRule = {}; for (const e of exs) { const k = e.ruleId || e.rule_id; byRule[k] = byRule[k] || { n: 0, recs: new Set(), name: e.ruleName || e.rule_name, last: e.evaluatedAt || e.evaluated_at || e.createdAt, status: {} }; byRule[k].n++; byRule[k].recs.add(e.recordId || e.record_id); const st = e.status || e.outcome; byRule[k].status[st] = (byRule[k].status[st] || 0) + 1; }
o.exByRule = Object.entries(byRule).map(([k, v]) => [k, v.name || nm(wf.find(r => r.id === k)), v.n, v.recs.size, v.last, JSON.stringify(v.status)]).sort((a, b) => b[2] - a[2]).slice(0, 15);
o.exSample = exs[0];
for (const [k, p] of [['asg', '/workflow/assignment-rules?limit=200'], ['appr', '/workflow/approval-processes?limit=200'], ['rev', '/workflow/review-processes?limit=200'], ['acts', '/workflow/actions?take=200'], ['score', `/scoring-rules?module_id=${M.leads}`], ['bp', `/modules/${M.leads}/blueprints?includeInactive=true`], ['dasg', '/desk/assignment-rules?type=round_robin'], ['scRuns', `/scoring-rules/runs?module_id=${M.leads}`]]) {
  const r = await api('GET', p); const a = arr(r.j?.data); o[k] = { s: r.s, n: a.length, items: a.slice(0, 12).map(x => [x.id, nm(x), x.type || x.actionType || x.kind, x.isActive ?? x.is_active ?? x.active ?? x.status]) }; }
console.log(JSON.stringify(o, null, 1));
