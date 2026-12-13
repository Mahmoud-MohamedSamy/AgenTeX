eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.on = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true }));
const q = arr((await api('GET', `/workflow/reviews/queue?processId=${PL}&take=100`)).j?.data);
RS.held13 = q.map(x => ({ rec: x.recordId, req: x.id, label: x.recordLabel })); saveRS();
o.n = q.length; o.pending = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount;
return o;
