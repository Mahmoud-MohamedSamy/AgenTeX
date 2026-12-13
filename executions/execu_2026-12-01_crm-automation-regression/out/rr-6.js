eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const q = arr((await api('GET', `/workflow/reviews/queue?processId=${PL}&take=100`)).j?.data).filter(x => /pending|escalated|in_review/.test(x.status));
RS.relSet = q.map(x => ({ rec: x.recordId, req: x.id, label: x.recordLabel, st: x.status })); saveRS();
return { pending: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount, held: RS.relSet.map(x => x.label + ' ' + x.st) };
