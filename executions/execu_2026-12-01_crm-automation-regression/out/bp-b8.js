eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
const id = (await mk(LEADS, 'QA REG BP 19 b', { first_name: 'QA REG BP 19 b', last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat' }, L_STD, U_)).id; SB.l19b = id; saveSB(); await sleep(3000);
o.t0 = await run(LEADS, id, 't0', { email: 'qa.reg.bp19b@qa.test' }, U_);
let t; for (let i = 0; i < 8; i++) { await sleep(3000); t = (await rec(LEADS, id)).title; if (t) break; } o.titleAfterRequiredTransition = t || null;
o.t1 = await run(LEADS, id, 't1', {}, U_);
for (let i = 0; i < 8; i++) { await sleep(3000); t = (await rec(LEADS, id)).title; if (t) break; } o.titleAfterPlainTransition = t || null;
o.ls = (await rec(LEADS, id)).lead_source;
return o;
