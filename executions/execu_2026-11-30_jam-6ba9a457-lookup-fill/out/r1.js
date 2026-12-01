const out = {}; const S = ST.SRC, T = ST.TGT;
if (!ST.S1) { for (const [k, v] of [['S1', { name: 'QA LF Src One', src_code: 'C1', src_city: 'Cairo', src_num: 10, src_email: 'one@example.com', src_date: '2026-12-01', src_pick: 'A', src_secret: 'secret-one' }],
  ['S2', { name: 'QA LF Src Two', src_code: 'C2', src_city: 'Tanta', src_num: 20, src_email: 'two@example.com', src_date: '2026-12-02', src_pick: 'C', src_secret: 'secret-two' }],
  ['S3', { name: 'QA LF Src Empty' }]]) { const r = await mkRec(S, 'QA LF ' + k, v); out['mk ' + k] = r.s + (r.err ? ' ' + r.err : ''); ST[k] = r.id; } saveState(); }
const pick = o => ['lk_a', 'lk_b', 't_name', 't_city', 't_code', 't_num', 't_email', 't_date', 't_secret'].map(k => k + '=' + (k.startsWith('lk') ? ({ [ST.S1]: 'S1', [ST.S2]: 'S2', [ST.S3]: 'S3' }[o[k]] || o[k] || '-') : (o[k] ?? '-'))).join(' ');
const mk = async (lab, v) => { const r = await mkRec(T, lab, { name: lab, ...v }); (ST.T ||= {})[lab] = r.id; saveState(); return r.s >= 300 ? 'ERR ' + r.s + ' ' + r.err : pick(await getRec(T, r.id)); };
out['R-01 API create lk_a=S1'] = await mk('QA LF R01', { lk_a: ST.S1 });
out['R-02 API create lk_a=S1 lk_b=S2'] = await mk('QA LF R02', { lk_a: ST.S1, lk_b: ST.S2 });
out['R-03 API create lk_a=S1 + t_name typed'] = await mk('QA LF R03', { lk_a: ST.S1, t_name: 'Typed by user' });
const id = ST.T['QA LF R01'];
const up = async v => { const r = await api('PATCH', `/modules/${T}/records/${id}`, { data: vals(v) }); return r.s >= 300 ? 'ERR ' + E(r) : pick(await getRec(T, id)); };
out['R-04 API update lk_a S1->S2'] = await up({ lk_a: ST.S2 });
out['R-05 API update lk_a -> S3 (empty source)'] = await up({ lk_a: ST.S3 });
out['R-06 API clear lk_a'] = await up({ lk_a: null });
return out;
