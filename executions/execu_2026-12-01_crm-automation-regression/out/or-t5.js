eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {};
for (const k of ['OR-04', 'OR-01', 'ctl_ap', 'ctl_rp', 'ctl_wf']) { const R = await rec(OS.recs[k]); o[k] = Object.fromEntries(Object.entries(R.raw).filter(([f]) => /^__|review|approval/i.test(f))); }
return o;
