const M = made.mod; const fl = L((await api('GET', `/modules/${M}/fields`)).j?.data);
for (const f of fl.filter(f => f.datatypeKey === 'formula' && !/^fx_/.test(f.fieldName))) log(f.fieldName, f.labels?.en, JSON.stringify(f.datatypeOptions), f.createdAt || f.created_at || '');
const lay = await api('GET', `/modules/${M}/layouts/${made.layout}`); log('layout', lay.s, (JSON.stringify(lay.j?.data).match(/"(field_?[Nn]ame|fieldKey|field)":"[^"]+"/g) || []).slice(0, 40).join(' '));
