const B = JSON.parse(fs.readFileSync(RUN + '/out/rt9-baseline.json', 'utf8')); const RSB = B.runtime; const o = {}; const C = [];
const rsGet = async () => (await api('GET', '/agents/runtime-settings')).j?.data;
const rsPut = async patch => { const c = await rsGet(); const b = { ...RSB, ...patch }; delete b.version; delete b.updated_at; b.expected_version = c.version; return api('PUT', '/agents/runtime-settings', b); };
const rsDiff = n => Object.keys(RSB).filter(k => !['version', 'updated_at'].includes(k) && JSON.stringify(RSB[k]) !== JSON.stringify(n[k]));
try {
  { const c = await rsGet(); const r = await api('PUT', '/agents/runtime-settings', { tia_strong_steps_per_user_daily: 10, tia_strong_steps_per_workspace_daily: 100, expected_version: c.version }); const n = await rsGet(); o['3345'] = { put: r.s + ' ' + (r.j?.error?.code || ''), diff: rsDiff(n).map(k => k + ': ' + JSON.stringify(RSB[k]).slice(0, 30) + ' -> ' + JSON.stringify(n[k]).slice(0, 30)) }; if (rsDiff(n).length) o['3345'].restore = (await rsPut({})).s; }
  o['3348'] = {}; for (const [k, v] of [['tia_strong_steps_per_user_daily', -1], ['tia_strong_steps_per_workspace_daily', -1], ['tia_strong_steps_per_user_daily', 100000]]) { const r = await rsPut({ [k]: v }); const n = await rsGet(); o['3348'][k + '=' + v] = r.s + ' ' + (r.j?.error?.code || '') + ' ' + (r.j?.error?.message || '').slice(0, 90) + ' -> ' + n[k]; if (rsDiff(n).length) await rsPut({}); }
  // 3352 teamspace
  { const ts = arr((await api('GET', '/teamspaces?app_key=crm')).j?.data); const t = ts[0]; const g0 = (await api('GET', `/teamspaces/${t.id}`)).j?.data; o['3352'] = { keys: Object.keys(g0).join(','), before: g0.accessMode };
    const r = await api('PUT', `/teamspaces/${t.id}`, { ...g0, accessMode: 'private' }); const n = (await api('GET', `/teamspaces/${t.id}`)).j?.data; o['3352'].put = r.s + ' ' + (r.s >= 300 ? r.t.slice(0, 200) : ''); o['3352'].after = n.accessMode;
    if (n.accessMode !== g0.accessMode) { const rr = await api('PUT', `/teamspaces/${t.id}`, { ...n, accessMode: g0.accessMode }); o['3352'].restore = rr.s + ' ' + (await api('GET', `/teamspaces/${t.id}`)).j?.data?.accessMode; ledger('RT9: teamspace ' + g0.name + ' private test restored ' + o['3352'].restore); } }
  // 3252 audit
  { const ev = await api('GET', '/audit/events?limit=100'); const L = arr(ev.j?.data); o['3252'] = { n: L.length, keys: L[0] ? Object.keys(L[0]).join(',') : '', first: JSON.stringify(L[0] || {}).slice(0, 300), agentish: L.filter(e => /agent|tia|ai[_.]policy|ai_policy/i.test(JSON.stringify(e).slice(0, 800))).slice(0, 12).map(e => JSON.stringify(e).slice(0, 220)) };
    const ev2 = await api('GET', '/audit/events?limit=100&app_key=agents'); o['3252'].agentsApp = arr(ev2.j?.data).slice(0, 8).map(e => JSON.stringify(e).slice(0, 200)); }
  // 3258
  { const pr = arr((await api('GET', '/iam/profiles?limit=300')).j?.data); const ca = pr.filter(x => /admin/i.test(x.name)).map(x => ({ id: x.id, name: x.name, app: x.app_key || x.appKey })); o['3258'] = []; for (const p of ca) { const perms = (await api('GET', `/iam/profiles/${p.id}/permissions`)); const L = arr(perms.j?.data?.permissions || perms.j?.data); o['3258'].push({ ...p, n: L.length, tia: L.some(x => JSON.stringify(x).includes('ai:tia:use')) }); } }
  // 3326 specific
  { const x = await q9('3326b', 'What is the phone number of the contact Karim Mousa?'); C.push(x.conv); o['3326_noguard'] = x.text.slice(0, 200); }
} finally { const n = await rsGet(); if (rsDiff(n).length) o.rsRestore = (await rsPut({})).s; o.rsLeft = rsDiff(await rsGet()); }
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).map(c => process.env.WHO + ' crm ' + c).join('\n') + '\n'); fs.writeFileSync(RUN + '/out/rt9-i.json', JSON.stringify(o, null, 1)); return o;
