eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
return { rpLeads: (await api('GET', `/workflow/review-processes/${PL}`)).j?.data?.isActive, rpDeals: (await api('GET', `/workflow/review-processes/${RS.pDeals}`)).j?.data?.isActive, wf25: (await api('GET', `/workflow/rules/${RS.wf25}`)).j?.data?.isActive };
