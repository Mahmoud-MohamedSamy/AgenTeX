eval(fs.readFileSync(RUN + '/out/rp-h.js', 'utf8').replace(/^const /gm, 'var '));
const o = {};
// RP-26 convert a held lead
o.rp26U = E(await as('Mahmoud Samy')('POST', `/modules/${LEADS}/records/${RS.leads.r05s2}/convert`, {})).slice(0, 200);
o.rp26O = E(await api('POST', `/modules/${LEADS}/records/${RS.leads.r05api}/convert`, {})).slice(0, 200);
// RP-13 edit a matching, not-held lead (created while the process was off) now that it is on
o.rp13 = [E(await as('Mahmoud Samy')('PATCH', `/modules/${LEADS}/records/${RS.leads.r03}`, { data: vals({ email: 'qa.reg.rp.03.edit@qa.test' }) })), await locked(RS.leads.r03)];
// RP-15 the User profile and review endpoints
const Uapi = as('Mahmoud Samy');
o.rp15 = { queue: E(await Uapi('GET', '/workflow/reviews/queue?take=5')).slice(0, 120), me: E(await Uapi('GET', '/workflow/reviews/me?take=5')).slice(0, 120),
  approveFake: E(await Uapi('POST', '/workflow/reviews/00000000-0000-0000-0000-000000000000/approve', {})).slice(0, 160),
  listProc: E(await Uapi('GET', '/workflow/review-processes')).slice(0, 120), patchProc: E(await Uapi('PATCH', `/workflow/review-processes/${PL}/active`, { isActive: true })).slice(0, 160) };
// RP-22 / RP-23 imports into the RP layout
const hdr = ['Full Name', 'Phone', 'Email', 'Extra'], keys = ['first_name', 'phone', 'email', 'single_line_3_9'];
const n22 = 'QA REG RP 22 import on', n23 = 'QA REG RP 23 import off';
o.imp22 = await imp(LEADS, hdr, keys, [[n22, phoneOf(n22), 'qa.reg.rp.22@qa.test', 'QA REG']], 'rp22', { trigger: true, layout: LRP });
o.imp23 = await imp(LEADS, hdr, keys, [[n23, phoneOf(n23), 'qa.reg.rp.23@qa.test', 'QA REG']], 'rp23', { trigger: false, layout: LRP });
await sleep(4000);
for (const [k, n] of [['r22', n22], ['r23', n23]]) { const id = await findLead(n); RS.leads[k] = id; o[k] = { id, listed: !!id }; if (id) o[k].lock = await locked(id); }
saveRS();
return o;
