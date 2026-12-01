eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const g = await api('GET', `/modules/${LEADS}/blueprints/558cbedc-9716-4593-bc9a-ba1d36f301d6`);
const all = arr((await api('GET', `/modules/${LEADS}/blueprints?includeInactive=true`)).j?.data).map(x => x.definition.name);
return { bp03: E(g).slice(0, 150), names: all.filter(n => /QA REG/.test(n)) };
