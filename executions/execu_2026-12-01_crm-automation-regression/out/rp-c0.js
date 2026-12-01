eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.proc = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive;
o.wf = (await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data?.isActive;
o.child = await findLead('QA REG RP 25 child');
o.parentExec = arr((await api('GET', `/workflow/executions?recordId=${RS.leads.r25p}`)).j?.data).map(x => `${x.outcome} ${String(x.ruleId).slice(0, 8)}`);
return o;
