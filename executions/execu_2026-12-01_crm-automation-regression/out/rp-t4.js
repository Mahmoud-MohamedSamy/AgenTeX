eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {}; const d = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data; o.proc = { active: d.isActive, pending: d.pendingRecordCount };
o.recs = [];
for (const h of RS.held13) { const r = await api('GET', `/workflow/reviews/${h.req}`); const st = await rstate(h.rec); o.recs.push(`${h.label} | req ${r.j?.data?.status || E(r).slice(0, 60)} | cycle ${st.status} | ${await locked(h.rec)}`); }
return o;
