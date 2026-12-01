const L = arr((await api('GET', '/workflow/approval-processes?limit=200')).j?.data).find(x => x.name === 'QA REG AP L1');
if (!L) return 'not found';
ST.AP = ST.AP || {}; ST.AP.L1 = L.id; saveState(); ledger('approval process QA REG AP L1 ' + L.id + ' (screen)');
const d = (await api('GET', '/workflow/approval-processes/' + L.id)).j?.data;
return { list: L, detail: short(d, 2500) };
