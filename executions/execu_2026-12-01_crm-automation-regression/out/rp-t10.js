eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = { now: new Date().toISOString() };
for (const r of RS.rej) { const s = await rstate(r.id); o[r.n] = { lock: await locked(r.id), req: s.req || null, status: s.status, created: (await api('GET', `/modules/${LEADS}/records/${r.id}`)).j?.data?.created_at }; }
o.pending = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount;
o.newestExec = arr((await api('GET', '/workflow/executions?take=3')).j?.data).map(x => `${x.evaluatedAt} ${x.triggerKind}`);
return o;
