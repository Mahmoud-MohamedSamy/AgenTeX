eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const id = SB.l05a; const o = {};
const mu = await api('POST', `/modules/${LEADS}/records/mass-update`, { ids: [id], data: vals({ lead_source: 'web' }) }); o.massUpd = mu.s + ' ' + short(mu.j, 500);
o.runUwithEmail = await run(LEADS, id, 't0', { email: 'qa.reg.bp05@qa.test' }, 'Mahmoud Samy');
o.ls = (await rec(LEADS, id)).lead_source;
return o;
