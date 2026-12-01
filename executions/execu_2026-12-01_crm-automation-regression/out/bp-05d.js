eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const id = SB.l05a; const o = {};
const sU = await bps(LEADS, id, 'Mahmoud Samy'), sA = await bps(LEADS, id, 'Mahmoud Mohamed'), sO = await bps(LEADS, id);
o.tKeys = Object.keys(sU.d.transitions[0] || {}); o.sample = short(sU.d.transitions[0], 400);
const ids = d => (d.transitions || []).map(t => (t.transitionId || t.id) + (t.canExecute === false || t.allowed === false ? '(no)' : ''));
o.U = ids(sU.d); o.A = ids(sA.d); o.O = ids(sO.d);
return o;
