eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const id = RS.leads.n13; const r = await api('GET', `/modules/${LEADS}/records/${id}`);
const h = await hist(id);
const tl = await api('GET', `/timeline/records/leads/${id}/feed`);
return { created: r.j?.data?.created_at, modified: r.j?.data?.last_modified_at, name: flat(r.j?.data?.data).first_name, lock: await locked(id), cycle: short(h?.cycles?.[0]?.events?.map(e => e.eventKind + ' ' + e.occurredAt)), tl: tl.s + ' ' + short(arr(tl.j?.data).slice(0, 6).map(x => (x.type || x.kind) + ' ' + (x.summary || x.title || '') + ' ' + (x.occurredAt || x.created_at)), 700) };
