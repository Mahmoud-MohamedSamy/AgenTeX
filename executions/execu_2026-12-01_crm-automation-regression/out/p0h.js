const TS = '5ea90671-4df5-4642-939d-49494f8e4d6e';
const fdef = (n, l, d, o) => ({ fieldName: n, labels: { en: l }, datatypeKey: d, required: false, unique: false, ...(o ? { datatypeOptions: o } : {}) });
const o = {};
const mods = arr((await api('GET', '/modules')).j?.data);
let M = (mods.find(m => m.moduleKey === 'qa_reg_custom') || {}).id;
if (!M) { const r = await api('POST', `/teamspaces/${TS}/modules`, { moduleKey: 'qa_reg_custom', labels: { en: 'QA REG Custom' }, pluralForm: 'QA REG Custom', singularForm: 'QA REG Custom record', description: 'CRM automation regression 1 Dec 2026 (delete after)' }); o.create = E(r); M = r.j?.data?.id; if (M) ledger('CRM module QA REG Custom ' + M); }
ST.CUSTOM = M; saveState();
const have = new Set(arr((await api('GET', `/modules/${M}/fields`)).j?.data).map(f => f.fieldName));
for (const d of [fdef('reg_stage', 'Reg Stage', 'pick_list', { allowed_values: ['New', 'Working', 'Done'] }), fdef('reg_city', 'Reg City', 'single_line'), fdef('reg_amount', 'Reg Amount', 'number'), fdef('reg_due', 'Reg Due', 'date'), fdef('reg_email', 'Reg Email', 'email'), fdef('reg_note', 'Reg Note', 'single_line')])
  if (!have.has(d.fieldName)) o['field ' + d.fieldName] = E(await api('POST', `/modules/${M}/fields`, { fields: [d] })).slice(0, 160);
o.fields = arr((await api('GET', `/modules/${M}/fields`)).j?.data).map(f => f.fieldName + ':' + f.datatypeKey).join(' ');
o.layouts = arr((await api('GET', `/modules/${M}/layouts`)).j?.data).map(l => l.id + ' ' + l.name);
// NDC-3388 quick check with the existing QA LF approval process (module QA LF Target, name starts with "QA LF AP2")
const TGT = '9f189148-feb5-4d70-b1e8-5bd8de533d04';
const r = await api('POST', `/modules/${TGT}/records`, { data: vals({ name: 'QA LF AP2 recheck 1 Dec' }) });
const rid = r.j?.data?.id; o.apRec = E(r) + ' ' + rid; if (rid) ledger('record QA LF AP2 recheck 1 Dec ' + rid + ' (QA LF Target)');
await sleep(8000);
const st = await api('GET', `/workflow/approvals/records/${TGT}/${rid}`); o.apState = E(st) + ' ' + short(st.j?.data, 300);
const rec = await api('GET', `/modules/${TGT}/records/${rid}`); o.recFlags = short(Object.fromEntries(Object.entries(rec.j?.data || {}).filter(([k]) => /approv|lock|status/i.test(k))), 300);
return o;
