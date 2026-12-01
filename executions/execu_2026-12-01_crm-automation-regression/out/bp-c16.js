eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const fl = arr((await api('GET', `/modules/${CUSTOM}/fields?limit=200`)).j?.data).map(f => f.fieldName);
const vr = arr((await api('GET', `/modules/${CUSTOM}/validation-rules`)).j?.data).map(v => v.name + ':' + v.id);
const bpl = arr((await api('GET', `/modules/${CUSTOM}/blueprints?includeInactive=true`)).j?.data).map(b => b.definition.name + ':' + b.isActive);
return { reg_fx: fl.includes('reg_fx'), vr, bpl, SBvr: SB.vr12 || null };
