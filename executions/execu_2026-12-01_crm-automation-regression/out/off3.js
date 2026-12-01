const rp = arr((await api('GET', '/workflow/review-processes?limit=200')).j?.data);
const o = [];
for (const x of rp.filter(x => /^QA REG /.test(x.name))) { if (x.isActive) { const r = await api('PATCH', `/workflow/review-processes/${x.id}/active`, { isActive: false }); o.push(x.name + ' off ' + E(r)); } else o.push(x.name + ' already off'); }
return o;
