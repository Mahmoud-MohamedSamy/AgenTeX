// Remaining rows. STEPSET=owner-crm | owner-omni | mgr-crm
const set = process.env.STEPSET; let steps = [];
if (set === 'owner-crm') {
  let e = null, g = null, nm = null; for (const x of arr((await api('GET', '/workflow/executions?take=300&sort_by=evaluated_at&sort_order=desc')).j?.data).filter(x => x.moduleId === M.leads && (x.dispatches || []).some(d => d.actionType === 'OwnerAssignment' && d.status === 'Succeeded'))) { const gg = await getRec(M.leads, x.recordId); if (gg.s !== 200) continue; const raw = JSON.stringify(gg.rec); const n = val(gg.rec, 'name') || [val(gg.rec, 'first_name'), val(gg.rec, 'last_name')].filter(Boolean).join(' ') || gg.rec?.display_name || gg.rec?.title; if (n) { e = x; g = gg; nm = typeof n === 'string' ? n : JSON.stringify(n); break; } }
  const rule = e && (await api('GET', `/workflow/rules/${e.ruleId}`)).j?.data; const truth = e && { lead: nm, rule: rule?.name, at: e.evaluatedAt, dispatch: (e.dispatches || []).map(d => d.actionType + ':' + d.status + ':' + d.target).join(' | '), owner: String(JSON.stringify(val(g.rec, 'owner')) || '').slice(0, 150) };
  steps = [{ t: 'f-explain', m: `Why was the lead "${nm}" assigned to its current owner?`, pre: async () => truth }];
} else if (set === 'owner-omni') {
  steps = [{ t: 'f-omni-audit', m: 'What changed in Omnichannel in the last 7 days, and who changed it, according to the audit log?', pre: async () => { const r = await api('GET', '/audit/events?limit=100'); const a = arr(r.j?.data); return { s: r.s, n: a.length, apps: [...new Set(a.map(x => x.app_key || x.appKey))].join(',') }; } }];
} else if (set === 'mgr-crm') {
  steps = [
    { t: 'f-wf-off', m: 'Switch off the workflow rule "Owner Assignment on Group". Prepare it as a card for me to confirm.', act: 'reject', pre: async () => { const r = arr((await api('GET', '/workflow/rules?take=500')).j?.data).find(x => x.name === 'Owner Assignment on Group'); return r && { active: r.isActive, mode: r.mode }; } },
    { t: 'f-wf-on', m: 'Switch on the workflow rule "Big Deal Rule". Prepare it as a card for me to confirm.', act: 'reject', pre: async () => { const r = arr((await api('GET', '/workflow/rules?take=500')).j?.data).find(x => x.name === 'Big Deal Rule'); return r && { active: r.isActive, mode: r.mode }; } },
    { t: 'f-perm', m: 'Am I allowed to change workflow rules?', pre: async () => { const k = JSON.stringify((await api('GET', '/iam/me/permissions')).j?.data); return (k.match(/"[^"]*workflow[^"]*"/gi) || []).slice(0, 15); } },
  ];
}
return await runSteps(steps);
