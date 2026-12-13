eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.on = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true }));
const out = [];
for (const n of ['QA REG RP 20 reject a', 'QA REG RP 20 reject b']) { const t0 = Date.now(); const L = await mkLead('Mahmoud Samy', n);
  const got = await waitFor(async () => { const s = await rstate(L.id); return s.req ? s : null; }, 60, 2000);
  out.push({ n, id: L.id, reqAfterSec: got ? ((Date.now() - t0) / 1000).toFixed(1) : 'none in 60 s', status: got?.status, req: got?.req }); }
o.live = out; RS.rej = out; saveRS();
o.pending = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount;
return o;
