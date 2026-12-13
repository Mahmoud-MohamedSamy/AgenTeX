eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const C = process.env.CASE, TRIG = process.env.TRIG === '1';
const o = { case: C, trig: TRIG }; o.tog = await only(['ar', 'rp', 'wf', 'ap', 'bp']);
const NL = String.fromCharCode(10); const name = `QA REG OR ${C} import`;
const csv = ['Full Name,Phone,Email,Extra,Lead Source', `${name},${phoneOf(name)},${name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@qa.test,QA REG,chat`].join(NL) + NL;
const fd = new FormData(); fd.append('file', new Blob([csv], { type: 'text/csv' }), C + '.csv');
const up = await api('POST', `/modules/${LEADS}/import`, fd); const sid = up.j?.data?.session_id; o.up = E(up).slice(0, 100);
const opts = { skip_empty: true, replace_empty: null, notify_email: false, assign_to_user_id: null, trigger_automation: TRIG, assignment_rule_id: OS.ar, manual_approval: false, default_tag_ids: [], duplicate_check_module_ids: [] };
o.map = E(await api('PUT', `/modules/${LEADS}/import/${sid}/mapping`, { mode: 'add', match_field_key: null, layout_id: LOR, mapping: [['Full Name', 'first_name'], ['Phone', 'phone'], ['Email', 'email'], ['Extra', 'single_line_3_9'], ['Lead Source', 'lead_source']].map(([h, f]) => ({ header: h, field: f })), options: opts })).slice(0, 200);
await api('POST', `/modules/${LEADS}/import/${sid}/validate`); o.exec = E(await api('POST', `/modules/${LEADS}/import/${sid}/execute`)).slice(0, 100);
let s; for (let i = 0; i < 30; i++) { await sleep(3000); s = (await api('GET', `/modules/${LEADS}/import/${sid}`)).j?.data; if (/complete|fail|error|done/i.test(s?.status || '')) break; }
ledger(`OR import ${C} session ${sid}`); o.sid = sid; o.status = s?.status; o.counts = short(Object.fromEntries(Object.entries(s || {}).filter(([k]) => /count|rows/i.test(k))), 250); o.sessKeys = Object.keys(s || {});
for (const p of [`/modules/${LEADS}/import/${sid}/rows`, `/modules/${LEADS}/import/${sid}/results`, `/modules/${LEADS}/import/${sid}/records`]) { const r = await api('GET', p); if (r.s < 300) { o.rowsPath = p; o.rows = short(r.j?.data, 400); break; } }
let id = null; for (let p = 1; p <= 2 && !id; p++) { const it = arr((await api('GET', `/modules/${LEADS}/records?page=${p}`)).j?.data); const f = it.find(x => flat(x.data).first_name === name); if (f) id = f.id; }
o.listedId = id;
if (id) { OS.recs[C] = id; saveOS(); await sleep(10000); o.snap = await snap(id); }
o.off = await only([]);
fs.appendFileSync(RUN + '/out/or-log.jsonl', JSON.stringify(o) + '\n');
return o;
