eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
o.before = (await rec(LEADS, SB.l20)).lead_source;
o.edit = await upd(LEADS, SB.l20, { description: 'QA REG BP20 trigger edit' }, U_);
await sleep(15000);
const r = await rec(LEADS, SB.l20); const s = (await bps(LEADS, SB.l20, U_)).d;
o.after = { ls: r.lead_source, bpState: s?.states?.[0]?.activeStates, offered: (s?.transitions || []).map(t => t.transitionName) };
const ex = await api('GET', `/workflow/executions?recordId=${SB.l20}&limit=10`); o.exec = short(arr(ex.j?.data).map(e => e.triggerKind + ':' + e.outcome + ':' + short(e.actionResults || e.results || e.message, 200)), 600);
return o;
