eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};

const r = await mk(LEADS, 'QA REG BP 05 a', { first_name: 'QA REG BP 05 a', last_name: 'Lead', single_line_3_9: 'x', lead_source: 'chat'}, L_STD, 'Mahmoud Samy');
o.create = r; SB.l05a = r.id; saveSB(); await sleep(4000);
const sU = await bps(LEADS, r.id, 'Mahmoud Samy'), sA = await bps(LEADS, r.id, 'Mahmoud Mohamed');
o.stateU = short(sU.d, 1500);
o.stateA_keys = Object.keys(sA.d || {}); o.stateA = short(sA.d?.states?.[0] && Object.fromEntries(Object.entries(sA.d.states[0]).filter(([k]) => !/all(States|Transitions)/.test(k))), 900);
o.recOwner = (await rec(LEADS, r.id)).owner || (await api('GET', `/modules/${LEADS}/records/${r.id}`)).j?.data?.owner_id;
return o;
