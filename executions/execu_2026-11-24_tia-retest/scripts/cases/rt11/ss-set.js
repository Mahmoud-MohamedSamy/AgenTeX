// set tia_strong_steps_per_user_daily = V; first run saves the current settings to out/rt11-runtime-before.json (restore with V=restore)
const BF = RUN + '/out/rt11-runtime-before.json'; const c = (await api('GET', '/agents/runtime-settings')).j?.data;
if (!fs.existsSync(BF)) fs.writeFileSync(BF, JSON.stringify(c, null, 1)); const B = JSON.parse(fs.readFileSync(BF, 'utf8'));
const body = { ...B }; delete body.version; delete body.updated_at; body.tia_strong_steps_per_user_daily = process.env.V === 'restore' ? B.tia_strong_steps_per_user_daily : Number(process.env.V); body.expected_version = c.version;
const r = await api('PUT', '/agents/runtime-settings', body); const n = (await api('GET', '/agents/runtime-settings')).j?.data;
const diff = Object.keys(B).filter(k => !['version', 'updated_at', 'tia_strong_steps_per_user_daily'].includes(k) && JSON.stringify(B[k]) !== JSON.stringify(n[k]));
ledger(`RT11: strong steps per user -> ${body.tia_strong_steps_per_user_daily} (${r.s}) other settings changed=${diff.length} — restore to ${B.tia_strong_steps_per_user_daily}`);
console.log(JSON.stringify({ put: r.s, err: r.s >= 300 ? String(r.t).slice(0, 400) : undefined, now: n.tia_strong_steps_per_user_daily, ws: n.tia_strong_steps_per_workspace_daily, otherChanged: diff }, null, 1));
