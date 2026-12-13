eval(fs.readFileSync(RUN + '/out/bp-h.js', 'utf8'));
const SD = JSON.parse(fs.readFileSync(RUN + '/out/state-OR-dt.json', 'utf8')); const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d';
const act = [];
for (const M of [LEADS, DEALS, TASKS, CUSTOM]) for (const b of arr((await api('GET', `/modules/${M}/blueprints?includeInactive=true`)).j?.data)) if (/^QA REG (BP|DK|OR)/.test(b.definition.name) && b.isActive) act.push('bp ' + b.definition.name);
for (const k of Object.keys(SB).filter(k => k.startsWith('wf_'))) if ((await api('GET', '/workflow/rules/' + SB[k])).j?.data?.isActive) act.push(k);
for (const id of SB.dk.bps) if ((await api('GET', `/modules/${T}/blueprints/${id}`, undefined, D)).j?.data?.isActive) act.push('desk bp ' + id.slice(0, 8));
for (const id of SB.dk.rules) if ((await api('GET', '/workflow/rules/' + id, undefined, D)).j?.data?.isActive) act.push('desk rule ' + id.slice(0, 8));
for (const [k, it] of Object.entries(SD.items)) { let a; if (it.kind === 'workflow') a = (await api('GET', '/workflow/rules/' + it.id)).j?.data?.isActive; else if (it.kind === 'approval') a = (await api('GET', '/workflow/approval-processes/' + it.id)).j?.data?.isActive; else if (it.kind === 'review') a = (await api('GET', '/workflow/review-processes/' + it.id)).j?.data?.isActive; else { const M = it.kind.split(':')[1]; a = (await api('GET', `/modules/${M}/blueprints/${it.id}`)).j?.data?.isActive; } if (a) act.push(k); }
return { stillActive: act };
