eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const id = SB.l05a; const o = {};
const mu = await api('POST', `/modules/${LEADS}/records/mass-update`, { record_ids: [id], data: vals({ lead_source: 'web' }) }); o.massUpd = mu.s + ' ' + short(mu.j, 500);
const mu2 = await api('POST', `/modules/${LEADS}/records/mass-update`, { record_ids: [id], field: 'lead_source', value: enc('web') }); o.massUpd2 = mu2.s + ' ' + short(mu2.j, 400);
o.ls = (await rec(LEADS, id)).lead_source;
return o;
