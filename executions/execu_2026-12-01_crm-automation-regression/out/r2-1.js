eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const T = () => new Date().toISOString().slice(11, 19); const o = { t: T() };
o.on = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true }));
o.old = {}; for (const id of RS.rejAll) o.old[id.slice(0, 8)] = (await rstate(id)).req || 'none';
const fresh = []; for (const n of ['QA REG RP R2 19 rejall a', 'QA REG RP R2 19 rejall b']) fresh.push((await mkLead('Mahmoud Samy', n)).id);
RS.rejAll2 = fresh; saveRS(); o.created = T();
for (const id of fresh) o[id.slice(0, 8)] = await waitFor(async () => (await rstate(id)).req, 100, 3000);
o.tReq = T(); o.pending = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount;
return o;
