const M = made.mod; const g = await api('GET', `/modules/${M}/layouts/${made.layout}`); const d = g.j?.data; log(Object.keys(d || {}).join(' '), 'version', d?.version, d?.rowVersion, d?.updatedAt || d?.updated_at);
fs.writeFileSync(RUN + '/out/layout-crm.json', JSON.stringify(d, null, 1));
