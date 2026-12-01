const out = {};
const mods = arr((await api('GET', '/modules')).j?.data);
async function mod(key, label) { let ex = mods.find(m => m.moduleKey === key); if (ex) return ex.id;
  const r = await api('POST', `/teamspaces/${TS}/modules`, { moduleKey: key, labels: { en: label }, pluralForm: label, singularForm: label + ' record', description: 'Lookup fill test 30 Nov 2026 (delete after)' });
  out['create ' + key] = E(r); if (r.s !== 201) throw new Error('module ' + key + ' ' + E(r)); ledger(`CRM module ${label} ${r.j.data.id}`); return r.j.data.id; }
ST.SRC = await mod('qa_lf_src', 'QA LF Source'); ST.TGT = await mod('qa_lf_tgt', 'QA LF Target'); saveState();
async function addFields(M, defs) { const have = new Set(arr((await api('GET', `/modules/${M}/fields`)).j?.data).map(f => f.fieldName));
  for (const d of defs) if (!have.has(d.fieldName)) out['field ' + d.fieldName] = E(await api('POST', `/modules/${M}/fields`, { fields: [d] })).slice(0, 160); }
await addFields(ST.SRC, [fdef('src_code', 'Src Code', 'single_line'), fdef('src_city', 'Src City', 'single_line'), fdef('src_num', 'Src Number', 'number'), fdef('src_date', 'Src Date', 'date'),
  fdef('src_pick', 'Src Pick', 'pick_list', { allowed_values: ['A', 'B', 'C'] }), fdef('src_multi', 'Src Multi', 'multi_select', { allowed_values: ['A', 'B', 'C'] }), fdef('src_email', 'Src Email', 'email'), fdef('src_secret', 'Src Secret', 'single_line')]);
await addFields(ST.TGT, [fdef('lk_a', 'Lookup A', 'lookup', { target_module_id: ST.SRC, related_list_title: 'QA LF Target A' }), fdef('lk_b', 'Lookup B', 'lookup', { target_module_id: ST.SRC, related_list_title: 'QA LF Target B' }),
  fdef('t_name', 'T Name', 'single_line'), fdef('t_city', 'T City', 'single_line'), fdef('t_code', 'T Code', 'single_line'), fdef('t_num', 'T Number', 'number'), fdef('t_text', 'T Text', 'single_line'),
  fdef('t_pick', 'T Pick', 'pick_list', { allowed_values: ['A', 'B'] }), fdef('t_email', 'T Email', 'email'), fdef('t_date', 'T Date', 'date'), fdef('t_secret', 'T Secret', 'single_line'),
  fdef('t_auto', 'T Auto', 'auto_number', { prefix: 'LF-', start_number: 1, padding: 3, increment: 1 })]);
for (const [k, M] of [['src', ST.SRC], ['tgt', ST.TGT]]) out[k + ' fields'] = arr((await api('GET', `/modules/${M}/fields`)).j?.data).map(f => f.fieldName + ':' + f.datatypeKey + (f.isSystemField ? '*' : '')).join(' ');
out.layouts = {}; for (const [k, M] of [['src', ST.SRC], ['tgt', ST.TGT]]) out.layouts[k] = arr((await api('GET', `/modules/${M}/layouts`)).j?.data).map(l => l.id + ' ' + l.name);
return out;
