eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const R = async (k, mod, b) => { const r = await mkRule(k, mod, b); o['rule ' + k] = r.s + (r.err ? ' ' + r.err.slice(0, 140) : ''); return r; };
// operator shape probes for empty / in-list
const probes = { IsEmpty: { kind: 'Comparison', field: 'company', operator: 'IsEmpty', value: sv('') }, IsNullKind: { kind: 'IsNull', field: 'company' }, EmptyKind: { kind: 'IsEmpty', field: 'company' }, Equal_empty: CMP('company', 'Equal', { kind: 'null' }) };
for (const [k, c] of Object.entries(probes)) { const r = await api('POST', '/workflow/rules/evaluate', { moduleId: MOD.leads, criteria: c, data: vals({ company: '' }) }); o['probe ' + k] = E(r).slice(0, 120); }
for (const op of ['AnyOf', 'IsOneOf', 'OneOf', 'InList', 'ContainsAnyOf']) { const r = await R('15f ' + op, 'leads', { criteria: AND(G('leads', '15f'), CMP('pick_list', op, { kind: 'list', listValue: [sv('option 1'), sv('option 3')] })), actions: [FU({ wf_3: '15f' })] }); if (r.id) { o.inOp = op; break; } }
// address shapes
await R('18 addr2', 'leads', { criteria: G('leads', '18a2'), actions: [FU({ address: sv(JSON.stringify({ street: 'QA REG St 2', city: 'Cairo', country: 'Egypt' })) })] });
await R('18 addr3', 'leads', { criteria: G('leads', '18a3'), actions: [FU({ city: 'Giza QA', street: 'QA REG St 3' })] });
// chain (A on edit sets wf_3=chainA when company equals go35; B on edit sets action_2 when wf_3 = chainA)
await R('35a2', 'leads', { trigger: { kind: 'RecordUpdated' }, criteria: AND(G('leads', '35'), CMP('company', 'Equal', sv('go35'))), actions: [FU({ wf_3: 'chainA' })] });
// owner assignment variants
await R('25b user', 'leads', { criteria: G('leads', '25b'), actions: [{ type: 'OwnerAssignment', ownerTargetKind: 'User', ownerValue: ST.users.A }] });
// tags
const tg = await api('GET', '/tags?limit=50'); const tags = arr(tg.j?.data); o.tags = tg.s + ' n=' + tags.length;
let tag = tags.find(t => /QA REG/.test(t.name));
if (!tag) { const c = await api('POST', '/tags', { name: 'QA REG WF tag' }); o.tagCreate = E(c); tag = c.j?.data; if (tag?.id) { WS.tag = tag.id; saveWS(); ledger('tag QA REG WF tag ' + tag.id); } }
if (tag?.id) await R('26 tags', 'leads', { criteria: G('leads', '26'), actions: [{ type: 'AddTags', tagIds: [tag.id], mode: 'append' }] });
// deals, tasks, custom
await R('44 deals', 'deals', { criteria: G('deals', '44'), actions: [FU({ next_step: 'WF44 deals' })] });
await R('44 tasks', 'tasks', { criteria: G('tasks', '44'), actions: [FU({ description: 'WF44 tasks' })] });
await R('45 custom', 'custom', { criteria: G('custom', '45'), actions: [FU({ reg_note: 'WF45 custom', reg_stage: 'Working' })] });
await R('19 formula', 'tasks', { criteria: G('tasks', '19'), actions: [FU({ end_date: sv('2026-12-20T10:00:00Z') })] });
await sleep(15000);
const L = {}; const C = async (m, t, x) => { const r = await mk(m, t, x); L[t] = r.id; if (!r.id) o['mk ' + t] = r.s + ' ' + r.err; };
await C('leads', '15f o1', { pick_list: 'option 1' }); await C('leads', '15f o2', { pick_list: 'option 2' });
await C('leads', '18a2'); await C('leads', '18a3'); await C('leads', '35'); await C('leads', '25b'); await C('leads', '26');
await C('deals', '44'); await C('tasks', '44', { due_date: '2026-12-10T10:00:00Z' }); await C('custom', '45'); await C('tasks', '19', { due_date: '2026-12-10T10:00:00Z' });
await sleep(12000);
o.m15f = [(await get('leads', L['15f o1'])).wf_3 || null, (await get('leads', L['15f o2'])).wf_3 || null];
o.a2 = short((await get('leads', L['18a2'])).address, 150); const a3 = await get('leads', L['18a3']); o.a3 = [a3.city, a3.street];
await upd('leads', L['35'], { company: 'go35' }); await sleep(10000); const v35 = await get('leads', L['35']); o.c35 = [v35.wf_3 || null, v35.action_2 || null];
const v25 = await get('leads', L['25b']); o.own25b = v25.owner === ST.users.A ? 'A' : v25.owner?.slice(0, 8);
o.tags26 = short((await get('leads', L['26'])).tags ?? (await get('leads', L['26']))._raw?.tags, 150);
o.d44 = (await get('deals', L['44'])).next_step || null; o.t44 = (await get('tasks', L['44'])).description || null;
const c45 = await get('custom', L['45']); o.c45 = [c45.reg_note || null, c45.reg_stage || null];
const t19 = await get('tasks', L['19']); o.t19 = { end: t19.end_date, days_between: t19.days_between, time_to_close: t19.time_to_close_hours, n: t19.number_of_closed_time };
// WF-37 reorder: put 37b before 37a, then a new record
const ro = await api('POST', '/workflow/rules/reorder', { moduleId: MOD.leads, ruleIds: [WS.rules['37b'], WS.rules['37a']] }); o.reorder = E(ro).slice(0, 150);
await sleep(8000); await C('leads', '37'); await sleep(10000); o.c37after = (await get('leads', L['37'])).rp_2;
const p = arr((await api('GET', '/workflow/rules?limit=200')).j?.data).filter(x => /QA REG WF 37/.test(x.name)).map(x => x.name + ':' + x.position); o.pos37 = p;
// earlier async items
o.lead12 = (await get('leads', WS.recs['leads:12'])).wf_2 || null;
o.custom21 = (await findRecs('custom', 'QA REG WF 23')).length;
o.L = L; WS.b4 = L; saveWS();
return o;
