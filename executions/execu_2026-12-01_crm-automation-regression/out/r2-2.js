eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const off = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: false, pendingAction: 'reject_all' })).slice(0, 160); await sleep(15000); const o = { off, t: new Date().toISOString().slice(11, 19), active: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive, recs: [] };
for (const id of [...RS.rejAll, ...RS.rejAll2]) { const h = await hist(id, LEADS, 'Mahmoud Samy'); const c = (h?.cycles || []).slice(-1)[0]; const rs = flat((await api('GET', `/modules/${LEADS}/records/${id}`)).j?.data?.data).__review_state__;
  const e = await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${id}`, { data: vals({ single_line_3: 'QA REG after rejall' }) });
  o.recs.push(`${id.slice(0, 8)} req ${c?.status} rec ${rs} canResubmit ${h?.viewerCanResubmit} edit ${E(e).slice(0, 60)}`); }
return o;
