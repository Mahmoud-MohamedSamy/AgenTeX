eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const all = arr((await api('GET', '/workflow/assignment-rules?limit=200')).j?.data);
const x = all.find(r => r.name === 'QA REG AR UI01 screen rule');
if (x) { AR.UI01 = x.id; saveAR(); ledger('assignment rule QA REG AR UI01 screen rule ' + x.id + ' (made on screen)'); }
return x ? { id: x.id, active: x.isActive, ch: x.allowedChannels, fb: x.fallback, entries: x.entries.map(e => ({ c: short(e.condition, 200), to: e.target.members.map(m => who(m.userId)) })) } : 'NOT FOUND';
