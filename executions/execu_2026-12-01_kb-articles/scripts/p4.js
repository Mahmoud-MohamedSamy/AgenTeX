const o = {};
for (const id of ['19510fdc-91f3-4a7a-8888-153f1318b765', 'e9215eee-a4ff-4750-a7dc-88f8b420c323']) { const r = await api.O('GET', '/desk/departments/' + id); const d = r.j?.data || {}; o[d.name] = Object.fromEntries(Object.entries(d).filter(([k]) => /help|portal|public|visib|enabled|status|active|show/i.test(k))); }
return o;
