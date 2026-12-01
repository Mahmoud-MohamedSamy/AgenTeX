eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const f = arr((await api('GET', `/modules/${L}/fields`)).j?.data).find(x => x.fieldName === 'lead_source');
const one = await getRule(AR.P2);
return { ls: short(f.datatypeOptions, 600), ruleKeys: Object.keys(one), entryKeys: Object.keys(one.entries[0]), fut: one.entries[0].followUpTask };
