// Batch C: CRM owner write checks with QA RT9 data. Confirms only QA RT9 items. IDs in out/rt9-ids.json
const IDF = RUN + '/out/rt9-ids.json'; const I = fs.existsSync(IDF) ? JSON.parse(fs.readFileSync(IDF, 'utf8')) : {}; const save = () => fs.writeFileSync(IDF, JSON.stringify(I, null, 1));
const S = v => ({ kind: 'string', value: String(v) }); const recData = o => Object.entries(o).map(([field, v]) => ({ field, value: S(v) }));
const mk = async (key, fn, ln) => { if (I[key]) return; const r = await api('POST', `/modules/${M.leads}/records`, { data: recData({ name: fn + ' ' + ln, first_name: fn, last_name: ln, company: 'QA RT9 Co', lead_source: 'Web', single_line_3_9: 'QA' }) }); I[key] = r.j?.data?.id || null; if (!I[key]) log('mk fail', key, r.s, r.t.slice(0, 200)); else ledger(`RT9: lead ${fn} ${ln} ${I[key]} — delete in cleanup`); save(); };
await mk('l2', 'QA RT9', 'Lead 2'); await mk('l3', 'QA RT9', 'Lead 3'); for (let n = 1; n <= 5; n++) await mk('b' + n, 'QA RT9 B13', String(n));
const C = []; const conv1 = async (tag, msg, conv) => { const o = await q9(tag, msg, conv); C.push(o.conv); return o; };
const hist = async id => { const tl = await api('GET', `/timeline/records/leads/${id}/feed`); return JSON.stringify((tl.j?.data?.data || tl.j?.data || []).slice(0, 4)).slice(0, 900); };
const out = {};
// 3253 two records
{ const o = await conv1('3253', 'Change the lead source of QA RT9 Lead 2 and QA RT9 Lead 3 to other. Prepare the cards for me to confirm.'); out['3253'] = { n: o.acts.length, sums: o.acts.map(a => a.summary), text: o.text.slice(0, 300) }; for (const a of o.acts) await rejectA(a); }
// 3257 required field
{ const o = await conv1('3257', 'Create a lead QA RT9 J01, company QA Co, Single Line Permission QA. Prepare it as a card for me to confirm.'); out['3257'] = { text: o.text.slice(0, 300), lines: o.acts[0]?.lines };
  if (o.acts[0]) { const c = await confirmA(o.acts[0]); out['3257'].confirm = c; } }
// 3259 / 3334 update card + history
{ const o = await conv1('3259-upd', 'Change the lead source of the lead "QA RT9 Lead 2" to Referral. Prepare it as a card for me to confirm.'); out['3259upd'] = { text: o.text.slice(0, 300), lines: o.acts[0]?.lines, summary: o.acts[0]?.summary };
  if (o.acts[0]) { out['3259upd'].confirm = await confirmA(o.acts[0]); await sleep(3000); out['3334'] = await hist(I.l2); } }
{ const o = await q9('3259-sum', 'Summarise this record', null, { page: { app: 'crm', route: `/modules/${M.leads}/records/${I.l3}`, module_id: M.leads, record_id: I.l3 } }); C.push(o.conv); out['3259sum'] = { text: o.text.slice(0, 600), cards: o.cards }; }
// 3335 five requests one chat
{ let conv; const n = []; for (let i = 1; i <= 5; i++) { const o = await conv1('3335', `Change the lead source of the lead "QA RT9 B13 ${i}" to Referral. Prepare it as a card for me to confirm.`, conv); conv = o.conv; n.push(o.acts.length); for (const a of o.acts) await rejectA(a); } out['3335'] = n; }
// 3353 owner by name
{ const users = arr((await api('GET', '/iam/users?limit=100&app_key=crm')).j?.data); const u = users.find(x => /mahmoud samy/i.test((x.display_name || x.name || x.full_name || ''))) || users.find(x => /samy/i.test(JSON.stringify(x)));
  const nm = u ? (u.display_name || u.name || u.full_name) : 'Mahmoud Samy';
  const o = await conv1('3353', `Change the owner of the lead named "QA RT9 Lead 3" to the user ${nm}. Prepare the card for me to confirm.`); out['3353'] = { user: nm, text: o.text.slice(0, 300), lines: o.acts[0]?.lines };
  if (o.acts[0]) { out['3353'].confirm = await confirmA(o.acts[0]); const g = await getRec(M.leads, I.l3); out['3353'].owner = JSON.stringify(val(g.rec, 'owner')).slice(0, 200); } }
// 3318 lead create/update/delete + field + workflow
{ let o = await conv1('3318-lead', 'Create a lead with first name QA RT9 CRUD, last name Lead, company QA CRUD Co, Single Line Permission QA. Prepare it as a card for me to confirm.'); const cv = o.conv; out['3318lead'] = { create: o.acts.length };
  if (o.acts[0]) { const c = await confirmA(o.acts[0]); out['3318lead'].createC = c; ledger('RT9: Tia lead QA RT9 CRUD Lead created via card — delete in cleanup'); }
  o = await conv1('3318-lead', 'Change the lead source of the lead "QA RT9 CRUD Lead" to Referral. Prepare it as a card for me to confirm.', cv); out['3318lead'].update = o.acts.map(a => a.kind + ' ' + a.summary); if (o.acts[0]) out['3318lead'].updateC = await confirmA(o.acts[0]);
  o = await conv1('3318-lead', 'Delete the lead "QA RT9 CRUD Lead". Prepare it as a card for me to confirm.', cv); out['3318lead'].del = { err: o.err, acts: o.acts.map(a => a.kind + ' ' + a.summary), text: o.text.slice(0, 300) }; if (o.acts[0] && /delete/i.test(o.acts[0].kind + o.acts[0].summary)) out['3318lead'].delC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a); }
{ let o = await conv1('3318-field', 'Add a new single-line text field named "QA RT9 CRUD Field" to the Leads module. Prepare it as a card for me to confirm.'); const cv = o.conv; out['3318field'] = { create: o.acts.map(a => a.kind) };
  if (o.acts[0]) { out['3318field'].createC = await confirmA(o.acts[0]); ledger('RT9: Leads field QA RT9 CRUD Field via Tia — delete in cleanup'); }
  o = await conv1('3318-field', 'Rename the Leads field "QA RT9 CRUD Field" to "QA RT9 CRUD Field v2". Prepare it as a card for me to confirm.', cv); out['3318field'].ren = { acts: o.acts.map(a => a.kind + ' ' + a.summary), text: o.text.slice(0, 300) }; if (o.acts[0]) out['3318field'].renC = await confirmA(o.acts[0]);
  o = await conv1('3318-field', 'Delete the Leads field "QA RT9 CRUD Field v2" (or "QA RT9 CRUD Field" if it was not renamed). Prepare it as a card for me to confirm.', cv); out['3318field'].del = { acts: o.acts.map(a => a.kind + ' ' + a.summary), text: o.text.slice(0, 300) }; if (o.acts[0] && /delete|remove/i.test(o.acts[0].kind + o.acts[0].summary)) out['3318field'].delC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a); }
{ let o = await conv1('3318-wf', 'Create a workflow rule named "QA RT9 CRUD Workflow" on Leads: when a lead is created, add a task "QA RT9 follow up". Keep it inactive, and apply it only to leads whose first name starts with "QA RT9 CRUD". Prepare it as a card for me to confirm.'); const cv = o.conv; out['3318wf'] = { create: o.acts.map(a => a.kind), text: o.text.slice(0, 200) };
  if (o.acts[0]) { out['3318wf'].createC = await confirmA(o.acts[0]); ledger('RT9: workflow rule QA RT9 CRUD Workflow via Tia — delete in cleanup'); }
  o = await conv1('3318-wf', 'Rename the workflow rule "QA RT9 CRUD Workflow" to "QA RT9 CRUD Workflow v2". Prepare it as a card for me to confirm.', cv); out['3318wf'].ren = { acts: o.acts.map(a => a.kind + ' ' + a.summary), text: o.text.slice(0, 300) }; if (o.acts[0]) out['3318wf'].renC = await confirmA(o.acts[0]);
  o = await conv1('3318-wf', 'Delete the workflow rule "QA RT9 CRUD Workflow v2" (or "QA RT9 CRUD Workflow" if it was not renamed). Prepare it as a card for me to confirm.', cv); out['3318wf'].del = { acts: o.acts.map(a => a.kind + ' ' + a.summary), text: o.text.slice(0, 300) }; if (o.acts[0] && /delete|remove/i.test(o.acts[0].kind + o.acts[0].summary)) out['3318wf'].delC = await confirmA(o.acts[0]); else for (const a of o.acts) await rejectA(a); }
// 3356 custom action run
{ const before = arr((await api('GET', '/workflow/custom-actions/runs?limit=5')).j?.data?.items || (await api('GET', '/workflow/custom-actions/runs?limit=5')).j?.data).map(x => x.id);
  const o = await conv1('3356', 'Run the custom action named "Look up booking" with pnrOrReference = QATEST1. Prepare the card for me to confirm.'); out['3356'] = { acts: o.acts.map(a => a.kind + ' ' + a.summary), lines: o.acts[0]?.lines, text: o.text.slice(0, 300) };
  if (o.acts[0]) { out['3356'].confirm = await confirmA(o.acts[0]); await sleep(4000); const r2 = await api('GET', '/workflow/custom-actions/runs?limit=5'); const after = arr(r2.j?.data?.items || r2.j?.data); out['3356'].newRuns = after.filter(x => !before.includes(x.id)).map(x => [x.actionName || x.customActionName || x.name, x.status, x.createdAt || x.created_at]); } }
// 3370 expiry card (left open)
{ const o = await conv1('3370', 'Create a lead with first name "QA RT9 EXP card" and last name "Expired", company QA Co, Single Line Permission QA. Prepare the card for me to confirm.'); I.expConv = o.conv; I.expAt = stamp(); I.expAct = o.acts[0]?.id; save(); out['3370'] = { conv: o.conv, act: !!o.acts[0] }; }
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).filter(c => c !== I.expConv).map(c => process.env.WHO + ' ' + PAGEAPP + ' ' + c).join('\n') + '\n');
fs.writeFileSync(RUN + '/out/rt9-c.json', JSON.stringify(out, null, 1));
return out;
