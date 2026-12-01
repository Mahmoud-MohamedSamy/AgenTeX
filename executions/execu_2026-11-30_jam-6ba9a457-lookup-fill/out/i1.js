const out = {}; const T = ST.TGT; const nm = { [ST.S1]: 'S1', [ST.S2]: 'S2', [ST.S3]: 'S3' };
const pick = o => ['lk_a', 'lk_b', 't_name', 't_city', 't_code', 't_num', 't_email', 't_date', 't_secret'].map(k => k + '=' + (k.startsWith('lk') ? (nm[o[k]] || o[k] || '-') : (o[k] ?? '-'))).join(' ');
const H = ['Name', 'Lookup A', 'Lookup B', 'T Name'], K = ['name', 'lk_a', 'lk_b', 't_name'];
const rows = [['QA LF I01 only A', 'QA LF Src One', '', ''], ['QA LF I02 same agency', 'QA LF Src One', 'QA LF Src One', ''], ['QA LF I03 two agencies', 'QA LF Src One', 'QA LF Src Two', ''],
  ['QA LF I04 file has T Name', 'QA LF Src One', '', 'From file'], ['QA LF I05 empty source', 'QA LF Src Empty', '', ''], ['QA LF I06 no match', 'Nobody QA', '', ''], ['QA LF I06b only B', '', 'QA LF Src Two', '']];
out.import = await imp(T, H, K, rows, 'qa-lf-i1');
for (const r of rows) { const f = await findByName(T, r[0]); out[r[0]] = f.length ? f.map(x => pick(x.v)).join(' || ') : 'NOT CREATED'; }
return out;
