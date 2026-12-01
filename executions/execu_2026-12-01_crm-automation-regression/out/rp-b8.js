eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
o.r24now = await locked(RS.leads.r24);
// fresh lead that doesn't match, then rename it on edit so it matches
const L = await mkLead('Mahmoud Samy', 'QA REG XQ 13 plain'); RS.leads.r13 = L.id; saveRS();
o.before = await locked(L.id);
o.rename = E(await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${L.id}`, { data: vals({ first_name: 'QA REG RP 13 renamed' }) }));
await sleep(3000);
o.after = await locked(L.id);
o.hist = (await rstate(L.id)).h;
return o;
