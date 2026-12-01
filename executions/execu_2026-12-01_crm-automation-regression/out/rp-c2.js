eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
for (const k of ['r25p', 'r25pb']) { const r = await api('GET', `/workflow/executions?recordId=${RS.leads[k]}`); o[k] = { s: r.s, n: arr(r.j?.data).length, items: arr(r.j?.data).map(x => short({ rule: x.ruleName || x.ruleId, outcome: x.outcome, trig: x.triggerKind, d: x.dispatches || x.actions }, 400)) }; }
const all = await api('GET', `/workflow/executions?take=30`); o.recent = arr(all.j?.data).filter(x => x.ruleId === RS.wf25 || /QA REG RP/.test(JSON.stringify(x))).map(x => short(x, 300)).slice(0, 5);
o.allKeys = Object.keys(arr(all.j?.data)[0] || {});
const rule = (await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data; o.rule = short({ trig: rule.trigger?.kind, crit: rule.criteria, act: rule.actions?.map(a => a.type + ' ' + a.targetLayoutId) }, 400);
const p = await api('GET', `/modules/${LEADS}/records/${RS.leads.r25pb}`); o.parent = { s: p.s, fn: flat(p.j?.data?.data).first_name, lay: p.j?.data?.created_with_layout_id };
return o;
