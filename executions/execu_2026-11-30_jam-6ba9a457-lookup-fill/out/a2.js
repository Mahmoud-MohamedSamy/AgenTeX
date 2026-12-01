const out = {}; const T = ST.TGT;
const all = arr((await api('GET', `/modules/${T}/records?limit=100`)).j?.data).map(x => ({ id: x.id, v: flat(x.data) }));
out.count = all.length; out.names = all.map(x => x.v.name + (x.v.lk_b ? ' [lk_b]' : '') + (x.v.lk_a ? ' [lk_a]' : '')).join(' | ');
const i9 = all.find(x => x.v.name === 'QA LF I09 mismatch'); out.i09 = i9 ? 'present lk_b=' + i9.v.lk_b : 'MISSING';
const i3 = all.find(x => x.v.name === 'QA LF I03 two agencies'); out.i03 = i3 ? 'present lk_b=' + i3.v.lk_b : 'MISSING';
const rb = await api('GET', `/recycle-bin?limit=50`); out.bin = E(rb).slice(0, 80) + ' ' + arr(rb.j?.data).filter(x => JSON.stringify(x).includes('QA LF')).map(x => (x.name || x.display_name || x.record_name || JSON.stringify(x).slice(0, 80))).join(' | ');
return out;
