eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = { now: new Date().toISOString(), active: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive, pending: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount };
for (const id of RS.rejAll) { const s = await rstate(id); o[id.slice(0, 8)] = { req: s.req || null, st: s.status, rs: flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data).__review_state__, created: (await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.created_at }; }
o.exec = arr((await api('GET', '/workflow/executions?take=3')).j?.data).map(x => x.evaluatedAt + ' ' + x.triggerKind);
return o;
