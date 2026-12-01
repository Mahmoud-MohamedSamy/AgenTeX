const out = {}; const T = ST.TGT, S = ST.SRC; const nm = { [ST.S1]: 'S1', [ST.S2]: 'S2', [ST.S3]: 'S3' };
const pick = o => ['lk_a', 't_name', 't_city', 't_code', 't_num'].map(k => k + '=' + (k.startsWith('lk') ? (nm[o[k]] || o[k] || '-') : (o[k] ?? '-'))).join(' ');
// W-01 mass update lk_a on 2 records
const a = await mkRec(T, 'QA LF W01 mass 1', { name: 'QA LF W01 mass 1' }), b = await mkRec(T, 'QA LF W01 mass 2', { name: 'QA LF W01 mass 2' });
let mu; for (const [p, body] of [['/records/mass-update', { record_ids: [a.id, b.id], data: vals({ lk_a: ST.S1 }) }], ['/records/mass-update', { record_ids: [a.id, b.id], field: 'lk_a', value: enc(ST.S1) }]]) { mu = await api('POST', `/modules/${T}${p}`, body); out['W-01 mass update ' + Object.keys(body).join('/')] = E(mu).slice(0, 250); if (mu.s < 300) break; }
await sleep(6000); out['W-01 rec1'] = pick(await getRec(T, a.id)); out['W-01 rec2'] = pick(await getRec(T, b.id));
// W-02 clone: GET a filled record (I01) and see if there is a clone endpoint
const i01 = (await findByName(T, 'QA LF I01 only A'))[0]; ST.I01 = i01?.id; saveState();
const cl = await api('POST', `/modules/${T}/records/${i01.id}/clone`, {}); out['W-02 clone'] = E(cl).slice(0, 200); if (cl.j?.data?.id) { ledger(`record clone ${cl.j.data.id} (module ${T})`); out['W-02 clone rec'] = pick(await getRec(T, cl.j.data.id)); }
// A-01 rename source S1 + change city: does the filled record follow?
const before = pick(await getRec(T, i01.id));
const up = await api('PATCH', `/modules/${S}/records/${ST.S1}`, { data: vals({ name: 'QA LF Src One Renamed', src_city: 'Giza' }) }); out['A-01 edit S1'] = E(up);
await sleep(5000); out['A-01 I01 before'] = before; out['A-01 I01 after'] = pick(await getRec(T, i01.id));
// A-02 delete S2 (bin) and look at a record that points to it
const i6b = (await findByName(T, 'QA LF I06b only B'))[0];
const del = await api('DELETE', `/modules/${S}/records/${ST.S2}`); out['A-02 delete S2'] = E(del).slice(0, 200); await sleep(4000);
const rb = await getRec(T, i6b.id); out['A-02 record with lk_b=S2'] = 's=' + rb._s + ' lk_b=' + (nm[rb.lk_b] || rb.lk_b || '-') + ' t_name=' + rb.t_name + ' t_city=' + rb.t_city;
return out;
