eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.pl = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data; o.pl = { active: o.pl?.isActive, pending: o.pl?.pendingRecordCount };
for (const [k, id] of [['e04ba5a9', RS.leads.n5s], ['eb8c7f79', RS.leads.n1], ['4fdf9f84', RS.leads.r05s2], ['f4fa5c6e', RS.leads.f2]]) {
  o[k] = { lock: await locked(id), st: (await rstate(id)) };
}
const q = arr((await api('GET', `/workflow/reviews/queue?processId=${PL}&take=100`)).j?.data); o.queue = q.map(x => `${x.recordLabel} ${x.status} ${x.submittedAt}`);
const ex = await api('GET', '/workflow/executions?take=5'); o.newestExec = arr(ex.j?.data).map(x => `${x.evaluatedAt} ${x.triggerKind} ${x.outcome}`);
return o;
