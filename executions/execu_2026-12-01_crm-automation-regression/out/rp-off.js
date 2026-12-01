eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
for (const id of [PL, RS.pDeals]) { const r = await api('PATCH', `/workflow/review-processes/${id}/active`, { isActive: false }); o[id.slice(0, 8)] = E(r).slice(0, 200); }
o.wf = E(await api('POST', `/workflow/rules/${RS.wf25}/deactivate`, {}));
for (const id of [PL, RS.pDeals]) o['now ' + id.slice(0, 8)] = (await api('GET', `/workflow/review-processes/${id}`)).j?.data?.isActive;
o.wfNow = (await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data?.isActive;
return o;
