const o = {};
for (const l of ['Mahmoud Mohamed', 'mahmoud.mahamed1515', 'Mahmoud Samy']) {
  try { const a = as(l); const me = await a('GET', '/iam/users/me'); const d = me.j?.data || {};
    const sw = await a('GET', '/workflow/rules?limit=1'); const ld = await a('GET', '/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records?limit=1');
    o[l] = { me: me.s, name: d.displayName || d.display_name, wfRules: sw.s, leads: ld.s }; }
  catch (e) { o[l] = String(e.message).slice(0, 120); if (/RATE_LIMITED/.test(e.message)) break; }
}
return o;
