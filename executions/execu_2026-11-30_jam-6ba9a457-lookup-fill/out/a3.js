const out = {}; const items = []; let cur = '';
for (let i = 0; i < 6; i++) { const r = await api('GET', `/audit/recycle-bin/items?app_key=crm&limit=100${cur}`); if (i === 0) out.status = r.s; const d = arr(r.j?.data); items.push(...d); const n = r.j?.meta?.next_cursor; if (!n) break; cur = '&cursor=' + encodeURIComponent(n); }
const mine = items.filter(x => JSON.stringify(x).includes('QA LF'));
out.keys = items[0] ? Object.keys(items[0]) : []; out.mine = mine.map(x => short({ id: x.id, name: x.display_name || x.name || x.record_name, module: x.module_key || x.module_id || x.entity_type, group: x.deletion_group_id || x.group_id, reason: x.reason || x.deleted_reason || x.cascade || x.source }, 260));
return out;
