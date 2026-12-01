eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const q = await api('GET', '/workflow/reviews/queue?take=100'); const it = arr(q.j?.data);
const o = { n: it.length, keys: Object.keys(it[0] || {}), dates: it.map(x => (x.submittedAt || x.createdAt || x.submitted_at) + ' ' + x.processName + ' ' + x.status).sort().slice(-8) };
// owner creates a matching lead too
const L = await mkLead('ndc-staging-owner', 'QA REG RP 05 owner api'); await sleep(4000); o.owner = { id: L.id, st: await rstate(L.id) };
RS.leads.r05own = L.id; saveRS();
return o;
