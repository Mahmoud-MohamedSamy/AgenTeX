eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
for (const w of ['Mahmoud Mohamed', 'ndc-staging-owner']) { const r = await as(w)('GET', '/workflow/reviews/me?take=100'); o['me ' + w] = { s: r.s, items: arr(r.j?.data).map(x => `${x.recordLabel} ${x.status} ${x.submittedAt}`).slice(0, 10), raw: arr(r.j?.data).length ? '' : short(r.j, 200) }; }
for (const k of ['r05s2', 'r05api']) { const h = await as('Mahmoud Mohamed')('GET', `/workflow/reviews/records/${LEADS}/${RS.leads[k]}/history`); o['histA ' + k] = short(h.j, 300); }
const ana = await api('GET', `/workflow/review-processes/${PL}`); o.pending = ana.j?.data?.pendingRecordCount;
return o;
