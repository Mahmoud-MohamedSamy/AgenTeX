eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
const r24 = await rec(LEADS, SB.l24), s24 = (await bps(LEADS, SB.l24)).d?.states?.[0]; o.l24 = { ls: r24.lead_source, desc: r24.description, pend: s24?.autoTransitionPending, at: s24?.autoTransitionAt, now: new Date().toISOString() };
const r25 = await rec(LEADS, SB.l25), s25 = (await bps(LEADS, SB.l25)).d?.states?.[0]; o.l25 = { desc: r25.description, slaDue: s25?.slaDueAt, esc: s25?.escalation_due_at };
const n = await as(U_)('GET', '/notifications?limit=10'); o.notifU = arr(n.j?.data).slice(0, 4).map(x => x.title + ' @' + x.createdAt);
// deals / tasks / custom records
const d = await mk(DEALS, 'QA REG BP 28 deal', { deal_name: 'QA REG BP 28 deal', name: 'QA REG BP 28 deal', stage: 'qualification', amount: 500, pipeline: D_PIPE }, D_LAY, U_); o.deal = d.id || d.err;
const t = await mk(TASKS, 'QA REG BP 29 task', { subject: 'QA REG BP 29 task', name: 'QA REG BP 29 task', priority: 'low', status: 'Not Started' }, null, U_); o.task = t.id || t.err;
const c = await mk(CUSTOM, 'QA REG BP 30 rec', { name: 'QA REG BP 30 rec', reg_stage: 'New' }, null, U_); o.custom = c.id || c.err;
SB.d28 = d.id; SB.t29 = t.id; SB.c30 = c.id; saveSB(); await sleep(4000);
for (const [k, M, id, tid] of [['deal', DEALS, d.id, 't0'], ['task', TASKS, t.id, 't0'], ['custom', CUSTOM, c.id, 't0']]) {
  if (!id) continue; const s = (await bps(M, id, U_)).d; o[k + 'State'] = (s?.states || []).map(x => x.blueprintName + ':' + x.activeStates);
  o[k + 'Run'] = await run(M, id, tid, {}, U_); await sleep(2000); const r = await rec(M, id); o[k + 'After'] = { stage: r.stage, priority: r.priority, reg_stage: r.reg_stage, desc: r.description, note: r.reg_note, pipeline: r.pipeline };
}
return o;
