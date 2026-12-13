eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const t0 = Date.now(); const res = {};
for (let i = 0; i < 30; i++) { for (const r of RS.rej) if (!res[r.id]) { const s = await rstate(r.id); if (s.req) res[r.id] = { n: r.n, min: ((Date.now() - t0) / 60000).toFixed(1), req: s.req, status: s.status, enteredAt: (await hist(r.id))?.cycles?.[0]?.enteredAt }; }
  if (Object.keys(res).length === RS.rej.length) break; await sleep(30000); }
return { res, lock: await locked(RS.rej[0].id), pending: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount };
