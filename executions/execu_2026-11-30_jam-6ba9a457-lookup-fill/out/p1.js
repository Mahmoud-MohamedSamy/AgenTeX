const f = arr((await api('GET', `/modules/${ST.TGT}/fields`)).j?.data).find(x => x.fieldName === 'lk_b');
return E(await api('PUT', `/modules/${ST.TGT}/fields/${f.id}`, { ...f, datatypeOptions: { ...f.datatypeOptions, lookup_auto_fill: [{ source: 'name', target: 't_name' }, { source: 'src_city', target: 't_city' }] } }));
