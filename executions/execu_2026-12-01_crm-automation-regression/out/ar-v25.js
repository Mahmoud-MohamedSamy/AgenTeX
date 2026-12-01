eval(fs.readFileSync(RUN + '/out/ar-h.js', 'utf8'));
const id = '65e66c19-b900-4aca-b893-d745d4781145'; AR.ids['QA REG AR P2 hit imp'] = id; saveAR(); const r = await api('GET', `/modules/${L}/records/${id}`);
return { id, src: r.j?.data?.source, mod: r.j?.data?.last_modified_at, by: who(r.j?.data?.last_modified_by), fields: flat(r.j?.data?.data) };
