eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {};
for (const k of ['R1 recheck', '21 task+fu', '27 webhook', '20 email', '29 delayedFU', '12 date', '11 ondelete', '35b', '25 owner']) {
  if (!WS.rules[k]) continue;
  const it = arr((await api('GET', `/workflow/executions?ruleId=${WS.rules[k]}&take=100`)).j?.data).sort((a, b) => a.evaluatedAt < b.evaluatedAt ? 1 : -1);
  o[k] = it.slice(0, 2).map(e => ({ at: e.evaluatedAt?.slice(5, 19), trig: e.triggerKind, out: e.outcome, err: e.errorMessage, disp: (e.dispatches || []).map(d => ({ t: d.actionType || d.type, s: d.status, err: (d.error || d.lastError || d.errorMessage || '').toString().slice(0, 160), due: d.dueAt || d.scheduledFor })) }));
}
return o;
