const out = {};
async function setFill(fname, fill) { const f = arr((await api('GET', `/modules/${ST.TGT}/fields`)).j?.data).find(x => x.fieldName === fname);
  const r = await api('PUT', `/modules/${ST.TGT}/fields/${f.id}`, { ...f, datatypeOptions: { ...f.datatypeOptions, lookup_auto_fill: fill } });
  const g = arr((await api('GET', `/modules/${ST.TGT}/fields`)).j?.data).find(x => x.fieldName === fname);
  return E(r).slice(0, 220) + ' | stored=' + (g.datatypeOptions?.lookup_auto_fill || []).map(x => x.source + '>' + x.target).join(','); }
const base = [{ source: 'name', target: 't_name' }, { source: 'src_city', target: 't_city' }, { source: 'src_code', target: 't_code' }];
out['E-01 dup target in one lookup'] = await setFill('lk_a', [...base, { source: 'src_secret', target: 't_name' }]);
out['E-02 overlap across lookups (lk_b)'] = await setFill('lk_b', [{ source: 'name', target: 't_name' }, { source: 'src_city', target: 't_city' }]);
out['E-03a text->number'] = await setFill('lk_a', [...base, { source: 'src_city', target: 't_num' }]);
out['E-03b date->text'] = await setFill('lk_a', [...base, { source: 'src_date', target: 't_text' }]);
out['E-03c multi->pick'] = await setFill('lk_a', [...base, { source: 'src_multi', target: 't_pick' }]);
out['E-03d pick(A,B,C)->pick(A,B)'] = await setFill('lk_a', [...base, { source: 'src_pick', target: 't_pick' }]);
out['E-04a created_at'] = await setFill('lk_a', [...base, { source: 'created_at', target: 'created_at' }]);
out['E-04b modified_by'] = await setFill('lk_a', [...base, { source: 'created_by', target: 'modified_by' }]);
out['E-04c auto number'] = await setFill('lk_a', [...base, { source: 'src_code', target: 't_auto' }]);
out['E-05a no such target'] = await setFill('lk_a', [...base, { source: 'src_code', target: 'no_such_field' }]);
out['E-05b no such source'] = await setFill('lk_a', [...base, { source: 'no_such_src', target: 't_text' }]);
out['E-06 target = other lookup'] = await setFill('lk_a', [...base, { source: 'name', target: 'lk_b' }]);
out['E-06b target = itself'] = await setFill('lk_a', [...base, { source: 'name', target: 'lk_a' }]);
// working config for the record tests
out.final_a = await setFill('lk_a', [...base, { source: 'src_num', target: 't_num' }, { source: 'src_email', target: 't_email' }, { source: 'src_date', target: 't_date' }, { source: 'src_secret', target: 't_secret' }]);
return out;
