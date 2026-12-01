eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
const ids = d => (d?.transitions || []).map(t => t.transitionId + (t.parentTransitionId ? '<' + t.parentTransitionId : ''));
const mkL = async (n, src = 'chat') => { const r = await mk(LEADS, n, { first_name: n, last_name: 'Lead', single_line_3_9: 'x', lead_source: src }, L_STD, U_); return r.id; };
SB.l06 = await mkL('QA REG BX 06 nomatch'); SB.l13 = await mkL('QA REG BP 13 a'); SB.l23 = await mkL('QA REG BP 23 a'); SB.l24 = await mkL('QA REG BP 24 a'); SB.l25 = await mkL('QA REG BP 25 a'); SB.l27 = await mkL('QA REG BP 27 a'); saveSB();
SB.t24created = Date.now(); saveSB();
await sleep(5000);
o.l06 = short((await bps(LEADS, SB.l06, U_)).d, 120);
o.l27 = (await bps(LEADS, SB.l27, U_)).d?.states?.map(s => s.blueprintName);
o.l23 = ids((await bps(LEADS, SB.l23, U_)).d);
const s24 = (await bps(LEADS, SB.l24, U_)).d?.states?.[0]; o.l24 = { pend: s24?.autoTransitionPending, at: s24?.autoTransitionAt || s24?.auto_due_at };
const s25 = (await bps(LEADS, SB.l25, U_)).d?.states?.[0]; o.l25 = { sla: s25?.slaDueAt, esc: s25?.escalation_due_at };
// BP-13 note
o.n13_noNote = await run(LEADS, SB.l13, 't0', {}, U_);
o.n13_note = await run(LEADS, SB.l13, 't0', { __note: 'QA REG BP13 note' }, U_);
o.n13_noAttach = await run(LEADS, SB.l13, 't1', {}, U_);
o.l13ls = (await rec(LEADS, SB.l13)).lead_source;
// BP-23 parallel: run branch A only
const off1 = (await bps(LEADS, SB.l23, U_)).d?.transitions || [];
const a = off1.find(t => /part A/.test(t.transitionName)), b = off1.find(t => /part B/.test(t.transitionName));
o.p23ids = off1.map(t => t.transitionId + ':' + t.transitionName);
if (a) o.p23a = await run(LEADS, SB.l23, a.transitionId, {}, U_);
o.p23afterA = (await rec(LEADS, SB.l23)).lead_source;
const off2 = (await bps(LEADS, SB.l23, U_)).d?.transitions || []; const b2 = off2.find(t => /part B/.test(t.transitionName));
o.p23offeredAfterA = off2.map(t => t.transitionName + ' done=' + t.subCompleted);
if (b2) o.p23b = await run(LEADS, SB.l23, b2.transitionId, {}, U_);
await sleep(3000); const r23 = await rec(LEADS, SB.l23); o.p23end = { ls: r23.lead_source, desc: r23.description };
return o;
