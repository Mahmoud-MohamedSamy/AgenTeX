eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
AR.UI01b = '0efcc5c9-9b1a-4301-a99b-3b56f32fbdf7'; saveAR();
const x = await getRule(AR.UI01b);
const li = leadImp(['QA REG AR UI01b off imp']);
const i = await imp(L, li.hdr, li.keys, li.rows, 'ar-r3-off', { rule: AR.UI01b });
await sleep(8000); const f = await findByName(L, 'QA REG AR UI01b off imp');
return { active: x.isActive, ch: x.allowedChannels, entries: x.entries.length, e2: short(x.entries[1]?.condition, 160), e2to: x.entries[1]?.target.members.map(m => who(m.userId)), imp: i.status + ' ' + i.sum, owner: f.map(r => r.owner === undefined ? 'EMPTY' : who(r.owner)) };
