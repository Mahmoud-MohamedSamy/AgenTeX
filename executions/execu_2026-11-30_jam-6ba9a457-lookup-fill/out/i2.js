const out = {}; const T = ST.TGT; const nm = { [ST.S1]: 'S1', [ST.S2]: 'S2', [ST.S3]: 'S3' };
const pick = o => ['lk_a', 'lk_b', 't_name', 't_city', 't_code', 't_num', 't_text', 't_pick', 't_date', 'created_at', 'modified_by', 't_auto'].map(k => k + '=' + (k.startsWith('lk') ? (nm[o[k]] || o[k] || '-') : (typeof o[k] === 'object' && o[k] ? JSON.stringify(o[k]).slice(0, 40) : (o[k] ?? '-')))).join(' ');
// I-07 update mode: R03 has t_name typed by user and lk_a=S1
for (const mode of ['update', 'add_or_update', 'upsert']) {
  const r = await imp(T, ['Name', 'Lookup A'], ['name', 'lk_a'], [['QA LF R03', 'QA LF Src Two']], 'qa-lf-i07-' + mode, { mode, match: 'name' });
  out['I-07 mode ' + mode] = short(r, 400); if (r.sid && !r.mapping) break; }
out['I-07 R03 after update'] = (await findByName(T, 'QA LF R03')).map(x => pick(x.v)).join(' || ');
// I-08 skip_empty off: update I04 (t_name 'From file') with lk_a=S2 and empty T Name cell
const r8 = await imp(T, ['Name', 'Lookup A', 'T Name'], ['name', 'lk_a', 't_name'], [['QA LF I04 file has T Name', 'QA LF Src Two', '']], 'qa-lf-i08', { mode: ST.UPMODE || 'update', match: 'name', skip_empty: false });
out['I-08 skip_empty=false import'] = short(r8, 300); out['I-08 I04 after'] = (await findByName(T, 'QA LF I04 file has T Name')).map(x => pick(x.v)).join(' || ');
// I-09 type mismatch fills on lk_b
const f = arr((await api('GET', `/modules/${T}/fields`)).j?.data).find(x => x.fieldName === 'lk_b');
const pf = await api('PUT', `/modules/${T}/fields/${f.id}`, { ...f, datatypeOptions: { ...f.datatypeOptions, lookup_auto_fill: [{ source: 'src_city', target: 't_num' }, { source: 'src_pick', target: 't_pick' }, { source: 'src_date', target: 't_text' }, { source: 'created_at', target: 'created_at' }, { source: 'created_by', target: 'modified_by' }, { source: 'src_code', target: 't_auto' }] } }); out['I-09 set lk_b mismatched fill'] = E(pf);
const r9 = await imp(T, ['Name', 'Lookup B'], ['name', 'lk_b'], [['QA LF I09 mismatch', 'QA LF Src Two']], 'qa-lf-i09');
out['I-09 import'] = short(r9, 400); out['I-09 record'] = (await findByName(T, 'QA LF I09 mismatch')).map(x => pick(x.v)).join(' || ');
const s2 = await getRec(ST.SRC, ST.S2); out['S2 source'] = 'city=' + s2.src_city + ' pick=' + s2.src_pick + ' date=' + s2.src_date + ' created_at=' + s2.created_at + ' code=' + s2.src_code;
return out;
