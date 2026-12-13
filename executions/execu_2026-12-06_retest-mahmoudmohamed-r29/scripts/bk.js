const r = await api('GET', '/desk/data/backups?limit=50'); const items = L(r.j?.data);
log('list', E(r).slice(0, 100), r.j?.meta?.total_count ?? items.length);
for (const b of items) { const d = await api('GET', '/desk/data/backups/' + b.id); const x = d.j?.data || b; log(JSON.stringify({ id: x.id, status: x.status, scope: x.scope || x.kind || x.type, created: x.created_at, expires: x.expires_at, restorable: x.restorable, reason: x.restore_unavailable_reason })); }
fs.writeFileSync(RUN + '/out/backups.json', JSON.stringify(items, null, 1));
