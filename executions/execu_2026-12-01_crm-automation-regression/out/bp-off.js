eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const o = {};
for (const [M] of [[LEADS], [DEALS], [TASKS], [CUSTOM]]) for (const b of arr((await api('GET', `/modules/${M}/blueprints?includeInactive=true`)).j?.data)) if (/^QA REG BP/.test(b.definition.name)) { if (b.isActive) o[b.definition.name] = 'turned off ' + await bpActive(M, b.id, false); else o[b.definition.name] = 'already off'; }
for (const k of Object.keys(SB).filter(k => k.startsWith('wf_'))) { const g = (await api('GET', '/workflow/rules/' + SB[k])).j?.data; if (g?.isActive) o[k] = 'deactivate ' + E(await api('POST', '/workflow/rules/' + SB[k] + '/deactivate')); else o[k] = 'already off'; }
o.vr12 = 'validation rule ' + SB.vr12 + ' on QA REG Custom kept (QA module)';
return o;
