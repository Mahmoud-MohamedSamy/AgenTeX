eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.off = E(await api('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: false })).slice(0, 200);
o.final = { pl: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive, deals: (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data?.isActive, wf: (await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data?.isActive };
o.rejLock = await locked(RS.rej[0].id);
return o;
