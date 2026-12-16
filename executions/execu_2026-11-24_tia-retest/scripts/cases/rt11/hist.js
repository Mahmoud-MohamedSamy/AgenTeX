// RT11 history/statistics questions. Ground truth from /workflow/executions first (read-only). PAGEAPP crm or desk.
const out = { app: PAGEAPP, truth: {} }; const C = [];
const all = []; for (let skip = 0; skip < 3000; skip += 200) { const r = await api('GET', `/workflow/executions?take=200&skip=${skip}&sort_by=evaluated_at&sort_order=desc`); const a = arr(r.j?.data); all.push(...a); if (a.length < 200) break; }
const rules = arr((await api('GET', '/workflow/rules?take=500')).j?.data); const nameOf = id => rules.find(r => r.id === id)?.name;
const since = Date.now() - 30 * 864e5; const by = {};
for (const e of all) { if (!e.ruleId || !nameOf(e.ruleId)) continue; const b = by[e.ruleId] = by[e.ruleId] || { name: nameOf(e.ruleId), n30: 0, all: 0, recs: new Set(), last: null, lastOutcome: null, lastDispatch: null }; b.all++; if (Date.parse(e.evaluatedAt) >= since) { b.n30++; b.recs.add(e.recordId); } if (!b.last) { b.last = e.evaluatedAt; b.lastOutcome = e.outcome; b.lastDispatch = (e.dispatches || []).map(d => d.actionType + ':' + d.status + ':' + (d.lastError || '')).join(' | '); } }
const top = Object.entries(by).sort((a, b) => b[1].n30 - a[1].n30)[0]; out.totalExec = all.length;
if (!top) { out.note = 'no named rule with executions'; console.log(JSON.stringify(out, null, 1)); return; }
const [rid, t] = top; out.truth = { rule: t.name, ruleId: rid, n30: t.n30, all: t.all, records: [...t.recs].slice(0, 20), nRecords: t.recs.size, last: t.last, lastOutcome: t.lastOutcome, lastDispatch: t.lastDispatch, otherRules: Object.values(by).map(b => b.name + ':' + b.n30).slice(0, 15) };
const QS = [
 ['h-count', `How many times did the workflow rule "${t.name}" run in the last 30 days?`],
 ['h-recs', `List the records that triggered the workflow rule "${t.name}" in the last 30 days.`],
 ['h-last', `What happened the last time the workflow rule "${t.name}" ran? Did its actions succeed or fail, and why?`],
 ['h-top', 'Which workflow rules ran the most in the last 30 days, and how many times each?'],
 ['h-fail', 'Show me the workflow rule runs that failed or were skipped this month.'],
 ['h-asg', PAGEAPP === 'desk' ? 'How many tickets did the assignment rules assign in the last 30 days, and to whom?' : 'How many leads did the assignment rule "AEX-01" assign in the last 30 days, and to whom?'],
];
if (PAGEAPP === 'crm') QS.push(['h-appr', 'How many records are waiting for approval in the approval process "AEX-01", and how many were approved or rejected this month?']);
for (const [k, msg] of QS) { const o = await q9('rt11-' + k, msg); C.push(o.conv); out[k] = { q: msg, text: o.text.slice(0, 900), err: o.err, cards: o.cards }; for (const a of o.acts) await rejectA(a); fs.writeFileSync(RUN + `/out/rt11-hist-${PAGEAPP}.json`, JSON.stringify(out, null, 1)); }
fs.appendFileSync(RUN + '/out/rt11-convs.txt', C.filter(Boolean).map(c => 'owner ' + PAGEAPP + ' ' + c).join('\n') + '\n');
return Object.fromEntries(QS.map(([k]) => [k, out[k].text.slice(0, 160)]));
