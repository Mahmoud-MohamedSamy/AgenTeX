// RT11 Desk: create / edit for workflow rule, assignment rule, blueprint. Confirms only QA RT11; existing items rejected.
const IDF = RUN + '/out/rt11-ids.json'; const out = {}; const C = []; const S = o => ({ text: o.text.slice(0, 500), err: o.err, cards: o.cards, acts: o.acts.map(a => ({ kind: a.kind, summary: a.summary, lines: a.lines })) });
const isQA = a => /QA RT11/i.test(JSON.stringify(a));
const rules = arr((await api('GET', '/workflow/rules?take=500')).j?.data).filter(r => (r.appKey || r.app_key) === 'desk' && !/QA/i.test(r.name)); out.existingRule = rules[0]?.name;
const TYPES = [
 ['dwf', 'workflow rule', 'Create an inactive Desk workflow rule named "QA RT11 DWF": when a ticket is created with priority High, set its status to On Hold. Prepare it as a card for me to confirm.'],
 ['dasg', 'assignment rule', 'Create an inactive ticket assignment rule named "QA RT11 DAR" in my first department that assigns High priority tickets to Mahmoud Mohamed. Prepare it as a card for me to confirm.'],
 ['dbp', 'blueprint', 'Create an inactive ticket blueprint named "QA RT11 DBP" in my first department using the Status field, with one transition "QA RT11 Hold" from Open to On Hold. Prepare it as a card for me to confirm.'],
];
for (const [k, label, msg] of TYPES) { const r = {}; let o = await q9('rt11-c-' + k, msg); C.push(o.conv); r.create = S(o); const cv = o.conv;
  if (o.acts[0] && isQA(o.acts[0])) { r.createC = await confirmA(o.acts[0]); ledger(`RT11: Tia Desk ${label} QA RT11 (${k}) confirm ${r.createC.s}/${r.createC.status} — delete in cleanup`); } else for (const a of o.acts) await rejectA(a);
  if (r.createC && /^2/.test(String(r.createC.s))) {
    o = await q9('rt11-u-' + k, `Rename the ${label} you just created (QA RT11) by adding " v2" at the end of its name, keep it inactive. Prepare it as a card for me to confirm.`, cv); r.edit = S(o); if (o.acts[0] && isQA(o.acts[0])) r.editC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a);
    o = await q9('rt11-d-' + k, `Delete the ${label} you just created (QA RT11). Prepare it as a card for me to confirm.`, cv); r.del = S(o); if (o.acts[0] && isQA(o.acts[0]) && /delet|remov/i.test(JSON.stringify(o.acts[0]))) r.delC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a); }
  out[k] = r; fs.writeFileSync(RUN + '/out/rt11-desk.json', JSON.stringify(out, null, 1)); }
if (out.existingRule) for (const [k, msg] of [['e-dwf', `In the Desk workflow rule "${out.existingRule}", add an action that sets the ticket priority to Low. Prepare it as a card for me to confirm.`], ['e-dwf-off', `Deactivate the Desk workflow rule "${out.existingRule}". Prepare it as a card for me to confirm.`]]) {
  const o = await q9('rt11-' + k, msg); C.push(o.conv); out[k] = S(o); for (const a of o.acts) await rejectA(a); fs.writeFileSync(RUN + '/out/rt11-desk.json', JSON.stringify(out, null, 1)); }
fs.appendFileSync(RUN + '/out/rt11-convs.txt', C.filter(Boolean).map(c => 'owner desk ' + c).join('\n') + '\n');
return Object.fromEntries(Object.entries(out).filter(([k]) => k !== 'existingRule').map(([k, v]) => [k, { c: v.create?.acts?.length ?? v.acts?.length, cs: v.createC?.s, t: (v.create?.text || v.text || '').slice(0, 140) }]));
