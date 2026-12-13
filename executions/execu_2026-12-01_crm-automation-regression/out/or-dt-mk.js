eval(fs.readFileSync(RUN + '/out/or-dt-h.js', 'utf8'));
const o = {};
for (const n of process.env.NAMES.split(',')) { if (process.env.MOD === 'deals') { const r = await mkRec(DEALS, n, { deal_name: n, name: n, amount: 500, stage: 'qualification', pipeline: D_PIPE }, D_LAY); o[n] = r.id || r.err; } else { const r = await mkRec(TASKS, n, { subject: n, name: n, priority: 'low', status: 'Not Started' }, T_LAY); o[n] = r.id || r.err; } }
return o;
