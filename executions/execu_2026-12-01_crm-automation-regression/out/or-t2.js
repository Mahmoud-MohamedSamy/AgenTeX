eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {}; o.off = await only([]); o.bpOn = await tog('bp', true); o.st = await states(); o.bpOff = await tog('bp', false); o.st2 = await states();
const ids = { ar: 'a3018cf8-fc3f-40ff-a86b-07a0cdb53ab9', rp: '6ddaa1e7-8182-41bf-9baf-67708169a73c', wf: 'bc54bddb-e224-4c9c-adbc-26af3fd86ef4', ap: 'cae517c2-6295-44b2-aa13-1d4f6a371ede', bp0: 'b93dea78-b1cf-4f2f-884b-f76a6c1e4d04' };
OS.recs = { ...(OS.recs || {}), ...Object.fromEntries(Object.entries(ids).map(([k, v]) => ['ctl_' + k, v])) }; saveOS();
for (const [k, id] of Object.entries(ids)) { const R = await rec(id); o['ctl ' + k] = { owner: R.owner, created_by: (await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.created_by?.slice(0, 8), marker: R.desc || null, review: await rv(id), approval: await apv(id), bp: await bpv(id), lock: await lockOf(id) }; }
return o;
