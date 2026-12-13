eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const p = async id => E(await api('PATCH', `/modules/${LEADS}/records/${id}`, { data: [] })).slice(0, 120);
return { locked04: await p(OS.recs['OR-04']), free_ctl_ap: await p(OS.recs.ctl_ap), ctl_ap_after: (await api('GET', `/modules/${LEADS}/records/${OS.recs.ctl_ap}`)).j?.data?.row_version };
