eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const u = as('Mahmoud Samy');
const g = await u('GET', '/workflow/assignment-rules?limit=5');
const p = await u('POST', '/workflow/assignment-rules', ruleBody(L, 'QA REG AR U31 by user', ['Import'], [entry(sw('first_name', 'QA REG AR U31'), [U.U])]));
if (p.j?.data?.id) { ledger('assignment rule created by U (AR-31) ' + p.j.data.id); await api('DELETE', '/workflow/assignment-rules/' + p.j.data.id); }
const pa = await u('PATCH', '/workflow/assignment-rules/' + AR.P8, { isActive: false });
const d = await u('DELETE', '/workflow/assignment-rules/' + AR.P8);
return { get: g.s + ' n=' + arr(g.j?.data).length, post: E(p).slice(0, 160), patch: E(pa).slice(0, 160), del: E(d).slice(0, 160) };
