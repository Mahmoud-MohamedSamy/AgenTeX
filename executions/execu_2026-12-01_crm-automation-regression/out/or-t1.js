eval(fs.readFileSync(RUN + '/out/or-h.js', 'utf8'));
const o = {};
for (const k of ['ar', 'rp', 'wf', 'ap', 'bp']) { o[k + ' on'] = await tog(k, true); }
o.after = await states();
return o;
