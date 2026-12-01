const o = {};
for (const p of ['/help-widgets', '/desk/help-widgets', '/desk/widgets', '/help-centers/widgets', '/widgets', '/desk/settings/help-widgets', '/help-center/widgets']) { const r = await api.O('GET', p); o[p] = r.s + ' ' + short(r.j?.data, 1500); }
return o;
