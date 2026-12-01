eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {}; const U_ = 'Mahmoud Samy';
o.ctrlEdit = await upd(LEADS, SB.l19, { description: 'QA REG BP19 control edit' }, U_);
let t; for (let i = 0; i < 10; i++) { await sleep(3000); t = (await rec(LEADS, SB.l19)).title; if (t) break; }
o.titleAfterControlEdit = t || null;
o.rule = short((await api('GET', '/workflow/rules/' + SB['wf_QA REG BP 19 WF title'])).j?.data && (({ isActive, trigger, criteria, mode }) => ({ isActive, trig: trigger.kind, mode }))((await api('GET', '/workflow/rules/' + SB['wf_QA REG BP 19 WF title'])).j.data), 200);
const ex = await api('GET', `/workflow/executions?limit=10`); o.latestExec = short(arr(ex.j?.data).slice(0, 5).map(e => (e.ruleName || e.ruleId) + ':' + e.triggerKind + ':' + e.outcome + '@' + (e.evaluatedAt || e.createdAt)), 600);
return o;
