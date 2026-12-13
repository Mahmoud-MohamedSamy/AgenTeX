eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const o = {};
for (const id of SB.dk.bps) o['desk bp ' + id.slice(0, 8)] = (await api('GET', `/modules/${T}/blueprints/${id}`, undefined, D)).j?.data?.isActive;
for (const id of SB.dk.rules) o['desk rule ' + id.slice(0, 8)] = (await api('GET', '/workflow/rules/' + id, undefined, D)).j?.data?.isActive;
const act = []; for (const M of [LEADS, DEALS, TASKS, CUSTOM]) for (const b of arr((await api('GET', `/modules/${M}/blueprints?includeInactive=true`)).j?.data)) if (/^QA REG (BP|DK)/.test(b.definition.name) && b.isActive) act.push(b.definition.name);
o.crmActive = act; o.crmWf = []; for (const k of Object.keys(SB).filter(k => k.startsWith('wf_'))) if ((await api('GET', '/workflow/rules/' + SB[k])).j?.data?.isActive) o.crmWf.push(k);
return o;
