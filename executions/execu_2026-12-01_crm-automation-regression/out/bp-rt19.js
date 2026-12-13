eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
const bp = SB.bps['QA REG BP 19'].id, wf = SB['wf_QA REG BP 19 WF title'];
o.bpOn = await bpActive(LEADS, bp, true); o.wfOn = E(await api('POST', '/workflow/rules/' + wf + '/activate'));
const id = (await mk(LEADS, 'QA REG BP 19 rt', { first_name: 'QA REG BP 19 rt', last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, U_)).id; SB.l19rt = id; saveSB(); await sleep(4000);
o.governed = ((await bps(LEADS, id, U_)).d?.states || []).map(s => s.activeStates);
o.t0 = await run(LEADS, id, 't0', { email: 'qa.reg.bp19rt@qa.test' }, U_);
let t; for (let i = 0; i < 8; i++) { await sleep(3000); t = (await rec(LEADS, id)).title; if (t) break; } o.afterRequired = t || null;
o.t1 = await run(LEADS, id, 't1', {}, U_);
await upd(LEADS, id, { title: '' }, U_).catch(() => {});
for (let i = 0; i < 8; i++) { await sleep(3000); t = (await rec(LEADS, id)).title; if (t) break; } o.afterPlainOrCtrl = t || null;
// control on a fresh lead: plain edit
const c = (await mk(LEADS, 'QA REG BP 19 rt ctrl', { first_name: 'QA REG BP 19 rt ctrl', last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, U_)).id; SB.l19rtc = c; saveSB(); await sleep(3000);
await upd(LEADS, c, { description: 'QA REG BP19 rt control' }, U_);
for (let i = 0; i < 8; i++) { await sleep(3000); t = (await rec(LEADS, c)).title; if (t) break; } o.controlEdit = t || null;
o.ls = (await rec(LEADS, id)).lead_source;
o.wfOff = E(await api('POST', '/workflow/rules/' + wf + '/deactivate')); o.bpOff = await bpActive(LEADS, bp, false);
return o;
