eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const a = await api('GET', '/workflow/rules'); const f = await api('GET', `/modules/${MOD.leads}/fields`);
return { rules: a.s + ' n=' + arr(a.j?.data).length, fields: f.s + ' n=' + arr(f.j?.data).length };
