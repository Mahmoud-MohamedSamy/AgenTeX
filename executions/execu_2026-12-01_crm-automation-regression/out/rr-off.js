eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {};
for (const id of [PL, RS.pDeals]) { const d = (await api('GET', `/workflow/review-processes/${id}`)).j?.data; if (d?.isActive) o[id.slice(0, 8)] = E(await api('PATCH', `/workflow/review-processes/${id}/active`, d.pendingRecordCount ? { isActive: false, pendingAction: 'move_to_system' } : { isActive: false })).slice(0, 120); }
if ((await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data?.isActive) o.wf25 = E(await api('POST', `/workflow/rules/${RS.wf25}/deactivate`, {}));
o.final = { rpLeads: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive, rpDeals: (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data?.isActive, wf25: (await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data?.isActive, OR: await states() };
return o;
