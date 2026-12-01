eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const o = {}; const R = async (k, mod, b) => { const r = await mkRule(k, mod, b); o['rule ' + k] = r.s + (r.err ? ' ' + r.err.slice(0, 140) : ''); return r; };
const tg = await api('GET', `/modules/${MOD.leads}/tags`); let tags = arr(tg.j?.data); o.tags = tg.s + ' n=' + tags.length + ' keys=' + Object.keys(tags[0] || {}).join(',');
let tag = tags.find(t => /QA REG WF/.test(t.name));
if (!tag) { const c = await api('POST', `/modules/${MOD.leads}/tags`, { name: 'QA REG WF tag', color: '#3B82F6' }); o.tagCreate = E(c).slice(0, 150); tag = c.j?.data; if (tag?.id) { WS.tag = tag.id; saveWS(); ledger('tag QA REG WF tag ' + tag.id + ' on leads'); } }
if (tag?.id) { await R('26 tags', 'leads', { criteria: G('leads', '26'), actions: [{ type: 'AddTags', tagIds: [tag.id], mode: 'Append' }] }); await R('26r untag', 'leads', { trigger: { kind: 'RecordUpdated' }, criteria: AND(G('leads', '26'), CMP('company', 'Equal', sv('untag'))), actions: [{ type: 'RemoveTags', tagIds: [tag.id] }] }); }
await R('18 addr4', 'leads', { criteria: G('leads', '18a4'), actions: [FU({ 'address.street': 'QA REG St 4', 'address.city': 'Alexandria', 'address.country': 'Egypt' })] });
await R('19 ctrl', 'tasks', { criteria: G('tasks', '19c'), actions: [FU({ description: 'ctrl' })] });
const ro = await api('PUT', '/workflow/rules/reorder', { moduleId: MOD.leads, orderedRuleIds: [WS.rules['37b'], WS.rules['37a']] }); o.reorder = E(ro).slice(0, 150);
await sleep(15000);
const L = {}; const C = async (m, t, x) => { const r = await mk(m, t, x); L[t] = r.id; if (!r.id) o['mk ' + t] = r.s + ' ' + r.err; };
await C('leads', '26'); await C('leads', '18a4'); await C('leads', '37'); await C('leads', '25'); await C('leads', '35');
await C('deals', '44'); await C('tasks', '19c', { due_date: '2026-12-10T10:00:00Z', end_date: '2026-12-20T10:00:00Z' });
await sleep(12000);
const v26 = await get('leads', L['26']); o.tag26 = short(v26.tags ?? v26._raw?.tags ?? Object.keys(v26).filter(k => /tag/i.test(k)), 150);
await upd('leads', L['26'], { company: 'untag' }); await sleep(8000); const v26b = await get('leads', L['26']); o.tag26after = short(v26b.tags ?? v26b._raw?.tags, 150);
const a4 = await get('leads', L['18a4']); o.a4 = short(a4.address, 200);
o.c37 = (await get('leads', L['37'])).rp_2;
const v25 = await get('leads', L['25']); o.own25 = v25.owner === ST.users.A ? 'A' : v25.owner?.slice(0, 8);
await upd('leads', L['35'], { company: 'go35' }); await sleep(10000); const v35 = await get('leads', L['35']); o.c35 = [v35.wf_3 || null, v35.action_2 || null];
await upd('leads', L['35'], { company: 'again' }); await sleep(8000); const v35b = await get('leads', L['35']); o.c35_2ndEdit = v35b.action_2 || null;
const d = await get('deals', L['44']); o.d44 = { next_step: d.next_step || null, deal_name: d.deal_name, layout: d._raw?.created_with_layout_id?.slice(0, 8) };
const t = await get('tasks', L['19c']); o.t19ctrl = { days_between: t.days_between, ttc: t.time_to_close_hours, n: t.number_of_closed_time, desc: t.description };
const ff = arr((await api('GET', `/modules/${MOD.tasks}/fields`)).j?.data).filter(f => f.datatypeKey === 'formula').map(f => f.fieldName + ' = ' + short(f.datatypeOptions?.expression || f.datatypeOptions, 120)); o.formulas = ff;
o.L = L; WS.b5 = L; saveWS();
return o;
