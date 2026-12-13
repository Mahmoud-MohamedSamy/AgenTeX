eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {}; const d = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data; o.proc = { active: d.isActive, pending: d.pendingRecordCount };
o.recs = [];
for (const r of RS.rej) { const s = await rstate(r.id); const rq = s.req ? (await api('GET', `/workflow/reviews/${s.req}`)).j?.data?.status : null;
  o.recs.push({ n: r.n, cycle: s.status, req: rq, events: short((await hist(r.id))?.cycles?.[0]?.events?.map(e => e.eventKind + '>' + e.statusAfter), 200), ownerEdit: E(await api('PATCH', `/modules/${LEADS}/records/${r.id}`, { data: vals({ single_line_3_9: 'QA REG rej' }) })).slice(0, 120), userCanResubmit: (await as('Mahmoud Samy')('GET', `/workflow/reviews/records/${LEADS}/${r.id}/history`)).j?.data?.viewerCanResubmit, userEdit: E(await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${r.id}`, { data: vals({ single_line_3_9: 'QA REG rej U' }) })).slice(0, 120) }); }
return o;
