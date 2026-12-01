eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const r = await rec(LEADS, SB.l05a); const s = await bps(LEADS, SB.l05a, 'Mahmoud Mohamed');
return { ls: r.lead_source, email: r.email, desc: r.description, active: s.d?.states?.[0]?.activeStates };
