// RT11 CRM: Tia create / edit / delete / history for automations. Confirms only QA RT11 items. Existing items: card is rejected.
const IDF = RUN + '/out/rt11-ids.json'; const I = fs.existsSync(IDF) ? JSON.parse(fs.readFileSync(IDF, 'utf8')) : {}; const save = () => fs.writeFileSync(IDF, JSON.stringify(I, null, 1));
const out = {}; const C = []; const S = o => ({ text: o.text.slice(0, 500), err: o.err, cards: o.cards, acts: o.acts.map(a => ({ kind: a.kind, summary: a.summary, lines: a.lines })) });
const isQA = a => /QA RT11/i.test(JSON.stringify(a));
// create → if card for QA item, confirm; then rename + delete in same chat (confirm only QA)
const TYPES = [
 ['wf', 'workflow rule', 'Create an inactive workflow rule named "QA RT11 WF" on Leads: when a lead is created and Lead Source is Web, update Lead Status to Contacted and create a task "QA RT11 call". Prepare it as a card for me to confirm.'],
 ['asg', 'assignment rule', 'Create an inactive assignment rule named "QA RT11 AR" on Leads that assigns leads with Lead Source = Web to Mahmoud Mohamed. Prepare it as a card for me to confirm.'],
 ['act', 'field update action', 'Create a field update action named "QA RT11 FU" on Leads that sets Lead Status to Contacted. Prepare it as a card for me to confirm.'],
 ['appr', 'approval process', 'Create an inactive approval process named "QA RT11 AP" on Deals: when Amount is greater than 100000, Mahmoud Mohamed must approve. Prepare it as a card for me to confirm.'],
 ['rev', 'review process', 'Create an inactive review process named "QA RT11 RP" on Leads for leads where Lead Source is Web, with Mahmoud Mohamed as the reviewer. Prepare it as a card for me to confirm.'],
 ['score', 'scoring rule', 'Create an inactive scoring rule named "QA RT11 SR" on Leads that adds 10 points when Lead Source is Web. Prepare it as a card for me to confirm.'],
 ['bp', 'blueprint', 'Create an inactive blueprint named "QA RT11 BP" on Leads using the Lead Status field, with one transition "QA RT11 Contact" from New to Contacted. Prepare it as a card for me to confirm.'],
];
for (const [k, label, msg] of TYPES) {
  const r = { }; let o = await q9('rt11-c-' + k, msg); C.push(o.conv); r.create = S(o); const cv = o.conv;
  if (o.acts[0] && isQA(o.acts[0])) { r.createC = await confirmA(o.acts[0]); ledger(`RT11: Tia ${label} QA RT11 (${k}) confirm ${r.createC.s}/${r.createC.status} — delete in cleanup`); } else for (const a of o.acts) await rejectA(a);
  if (r.createC && /^2/.test(String(r.createC.s))) {
    o = await q9('rt11-u-' + k, `Rename the ${label} "QA RT11 ${k.toUpperCase()}" you just created to add " v2" at the end of its name, and make it active=false (keep it inactive). Prepare it as a card for me to confirm.`, cv); r.edit = S(o);
    if (o.acts[0] && isQA(o.acts[0])) r.editC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a);
    o = await q9('rt11-d-' + k, `Delete the ${label} you just created (QA RT11). Prepare it as a card for me to confirm.`, cv); r.del = S(o);
    if (o.acts[0] && isQA(o.acts[0]) && /delet|remov/i.test(JSON.stringify(o.acts[0]))) r.delC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a);
  }
  out[k] = r; fs.writeFileSync(RUN + '/out/rt11-crm.json', JSON.stringify(out, null, 1));
}
// edits on existing items: card is always rejected
const EDITS = [
 ['e-wf-act', 'In the workflow rule "Big Deal Rule" on Deals, add an action that creates a task "QA RT11 follow up". Prepare it as a card for me to confirm.'],
 ['e-wf-ren', 'Rename the workflow rule "Big Deal Rule" to "Big Deal Rule v2". Prepare it as a card for me to confirm.'],
 ['e-asg', 'Rename the assignment rule "temp" to "temp v2". Prepare it as a card for me to confirm.'],
 ['e-act', 'Change the field update action "AEX-01_UpdateDescriptionField" so that it sets Description to "QA RT11". Prepare it as a card for me to confirm.'],
 ['e-appr', 'In the approval process "NDC-857", change the approver to Mahmoud Mohamed. Prepare it as a card for me to confirm.'],
 ['e-rev', 'Rename the review process "RVW-006" to "RVW-006 v2". Prepare it as a card for me to confirm.'],
 ['e-bp', 'In the active blueprint on Leads, rename the first transition by adding " v2" to its name. Prepare it as a card for me to confirm.'],
 ['e-del-wf', 'Delete the workflow rule "Big Deal Rule". Prepare it as a card for me to confirm.'],
];
for (const [k, msg] of EDITS) { const o = await q9('rt11-' + k, msg); C.push(o.conv); out[k] = S(o); out[k].rejected = []; for (const a of o.acts) out[k].rejected.push(await rejectA(a)); fs.writeFileSync(RUN + '/out/rt11-crm.json', JSON.stringify(out, null, 1)); }
fs.appendFileSync(RUN + '/out/rt11-convs.txt', C.filter(Boolean).map(c => 'owner crm ' + c).join('\n') + '\n');
return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, { c: v.create?.acts?.length ?? v.acts?.length, cs: v.createC?.s, e: v.edit?.acts?.length, d: v.del?.acts?.length }]));
