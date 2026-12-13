eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {}; o.on = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true }));
const t0 = Date.now(); const L = await mkLead('Mahmoud Samy', 'QA REG RP RR live 1'); RS.rr = { live1: L.id }; saveRS();
const got = await waitFor(async () => { const s = await rstate(L.id); return s.req ? s : null; }, 120, 3000);
o.live = { id: L.id, sec: got ? ((Date.now() - t0) / 1000).toFixed(0) : 'none in 120 s', status: got?.status, req: got?.req };
o.queueA = arr((await as('Mahmoud Mohamed')('GET', '/workflow/reviews/me?take=50')).j?.data).filter(x => /QA REG RP RR/.test(x.recordLabel || '')).map(x => x.recordLabel + ' ' + x.status);
o.exec = arr((await api('GET', '/workflow/executions?take=2')).j?.data).map(x => x.evaluatedAt + ' ' + x.triggerKind);
return o;
