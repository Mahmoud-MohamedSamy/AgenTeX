eval(fs.readFileSync(RUN + '/out/wf-lib.js', 'utf8'));
const r = await mk('leads', '07 inline2'); await sleep(5000); const v = await get('leads', r.id); return { id: r.id, wf_2: v.wf_2 || null, active07: (await api('GET', '/workflow/rules/' + WS.rules['07 onedit'])).j?.data?.isActive };
