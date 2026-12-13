const D = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430'; const o = {};
const recent = arr((await api('GET', `/modules/${D}/records?page=1&per_page=200`)).j?.data).filter(x => /^(bbdb651d|a79a949c)/.test(x.id));
for (const x of recent) { const f = flat(x.data); o[x.id] = { name: f.name, deal_name: f.deal_name, by: x.created_by_name, src: x.source, keys: Object.entries(f).filter(([k, v]) => typeof v === 'string' && /QA|SOAK/.test(v)).map(([k, v]) => k + '=' + v) }; }
const bin = await api('GET', '/audit/recycle-bin/items?app_key=crm&take=500'); const items = arr(bin.j?.data);
o.binTotal = items.length; o.binQaReg = items.filter(x => /QA REG/.test(JSON.stringify(x).slice(0, 2000))).length; o.binSample = items.slice(0, 2).map(x => short(x, 200));
return o;
