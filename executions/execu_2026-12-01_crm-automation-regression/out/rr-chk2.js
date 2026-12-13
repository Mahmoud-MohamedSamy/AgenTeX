eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const d = (await api('GET', `/workflow/review-processes/${RS.pDeals}`)); const o = { deals: E(d).slice(0, 80), active: d.j?.data?.isActive, pending: d.j?.data?.pendingRecordCount };
o.toggle = E(await api('PATCH', `/workflow/review-processes/${RS.pDeals}/active`, { isActive: true })).slice(0, 160);
o.child = arr((await api('GET', `/workflow/reviews/queue?processId=${PL}&take=100`)).j?.data).filter(x => /25 child/.test(x.recordLabel || '')).map(x => x.recordLabel + ' ' + x.status + ' ' + x.entryChannel);
return o;
