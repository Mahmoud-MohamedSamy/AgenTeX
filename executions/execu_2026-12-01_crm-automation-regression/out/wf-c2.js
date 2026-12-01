eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const r = await api('GET', '/workflow/rules/' + WS.rules['05 oncreate']); return { isActive: r.j?.data?.isActive };
