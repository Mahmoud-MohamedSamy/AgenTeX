const out = {}; const mods = arr((await api('GET', '/modules')).j?.data);
for (const key of ['leads', 'contacts', 'deals', 'tasks']) { const m = mods.find(x => x.moduleKey === key); if (!m) continue;
  const fl = arr((await api('GET', `/modules/${m.id}/fields`)).j?.data).filter(f => /pick_list|status|radio/.test(f.datatypeKey) && (f.isSystemField || f.isStandardField || !f.isCustomField));
  out['crm ' + key] = fl.map(f => f.fieldName + ':' + f.datatypeKey + (f.datatypeOptions?.default_value ? '(default=' + f.datatypeOptions.default_value + ')' : '')).join(', ').slice(0, 400); }
const dm = arr((await api('GET', '/modules', undefined, { 'x-app-key': 'desk' })).j?.data); const tk = dm.find(x => x.moduleKey === 'desk_tickets');
if (tk) { const fl = arr((await api('GET', `/modules/${tk.id}/fields`, undefined, { 'x-app-key': 'desk' })).j?.data).filter(f => /pick_list|status|radio/.test(f.datatypeKey) && (f.isSystemField || f.isStandardField || !f.isCustomField));
  out['desk tickets'] = fl.map(f => f.fieldName + ':' + f.datatypeKey + (f.datatypeOptions?.default_value ? '(default=' + f.datatypeOptions.default_value + ')' : '')).join(', ').slice(0, 400); }
return out;
