eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = { on: E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true })) }; RS.rejAll = [];
for (const n of ['QA REG RP RR 19 rejall a', 'QA REG RP RR 19 rejall b']) { const L = await mkLead('Mahmoud Samy', n); RS.rejAll.push(L.id); }
saveRS();
for (const id of RS.rejAll) o[id] = await waitFor(async () => (await rstate(id)).req, 90, 3000);
o.pending = (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.pendingRecordCount;
return o;
