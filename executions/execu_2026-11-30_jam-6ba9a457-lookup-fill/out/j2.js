const out = {}; const T = ST.TGT; const GS = '7c86226b-f3ae-4ce4-a8eb-c383336ef86f';
const tries = [['j2_gs_default', 'J2 Global Set Default', 'pick_list', { allowed_values: ['black', 'blue', 'brown', 'green', 'orange', 'pink', 'purple', 'red', 'yellow'], global_set_id: GS, default_value: 'purple' }],
  ['j2_status_default', 'J2 Status Default', 'status', { allowed_values: ['No Answer', 'Busy', 'Interested'], default_value: 'Busy' }]];
for (const [n, l, d, o] of tries) { const r = await api('POST', `/modules/${T}/fields`, { fields: [fdef(n, l, d, o)] }); out['create ' + n] = E(r).slice(0, 250); }
const fl = arr((await api('GET', `/modules/${T}/fields`)).j?.data);
for (const n of ['j2_gs_default', 'j2_status_default']) { const f = fl.find(x => x.fieldName === n); out['stored ' + n] = f ? 'default=' + (f.datatypeOptions?.default_value ?? f.config?.default_value ?? '(none)') + ' gs=' + (f.datatypeOptions?.global_set_name || '-') : 'not created'; }
const rec = await mkRec(T, 'QA LF J2 default check', { name: 'QA LF J2 default check' }); const v = await getRec(T, rec.id); out['new record values'] = 'j2_gs_default=' + (v.j2_gs_default ?? '-') + ' j2_status_default=' + (v.j2_status_default ?? '-');
return out;
