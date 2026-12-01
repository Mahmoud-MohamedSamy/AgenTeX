const out = {}; const ap = await api('GET', '/workflow/approval-processes?app_key=crm'); const list = arr(ap.j?.data); out.apStatus = ap.s; out.apCount = list.length;
const withFU = list.find(x => /FieldUpdate|field_update|fieldUpdates/.test(JSON.stringify(x))) || list[0];
if (withFU) { const d = (await api('GET', `/workflow/approval-processes/${withFU.id}`)).j?.data || withFU; out.apKeys = Object.keys(d); out.apSample = JSON.stringify(d).replace(/"[0-9a-f-]{36}"/g, '"<id>"').slice(0, 2500); }
const bps = arr((await api('GET', `/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/blueprints?includeInactive=true`)).j?.data); out.taskBps = bps.length;
const b = bps.find(x => /FieldUpdate/.test(JSON.stringify(x))) || bps[0]; if (b) { const g = (await api('GET', `/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/blueprints/${b.id}`)).j?.data; out.bpKeys = Object.keys(g || {}); out.bpDefKeys = Object.keys(g?.definition || {}); out.bpTr = JSON.stringify(g?.definition?.transitions?.[0]).replace(/"[0-9a-f-]{36}"/g, '"<id>"').slice(0, 1200); out.bpTarget = g?.definition?.targetField + ' ' + g?.definition?.moduleKey; }
return out;
