eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
await sleep(20000); const o = { active: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive, pending: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount, recs: [] };
for (const h of RS.relSet) { const req = (await api('GET', `/workflow/reviews/${h.req}`)).j?.data?.status; const rs = flat((await api('GET', `/modules/${LEADS}/records/${h.rec}`)).j?.data?.data).__review_state__;
  const e = await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${h.rec}`, { data: vals({ single_line_3: 'QA REG after release' }) });
  o.recs.push(`${h.label} | req ${req} | recState ${rs} | edit ${E(e).slice(0, 60)}`); }
fs.appendFileSync(RUN + '/out/rr-log.jsonl', JSON.stringify({ k: 'RP-20 release', v: o }) + '\n');
return o;
