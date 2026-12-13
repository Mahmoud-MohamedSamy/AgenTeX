const mods = arr((await api('GET', '/modules?app_key=crm&limit=200')).j?.data); const c = mods.find(m => m.apiName === 'contacts'); const a = mods.find(m => m.apiName === 'accounts');
const g = (await api('GET', `/modules/${c.id}/records/82f84d53-25ef-4157-8cd8-e1677fe7ed09`)).j?.data;
const ev = arr((await api('GET', '/audit/events?limit=200')).j?.data).filter(e => /82f84d53|4afcbfb3|1ac8df3d/.test(JSON.stringify(e))).map(e => [e.occurred_at.slice(11, 19), e.app_key, e.action, e.source_channel, e.actor_label, e.target_id?.slice(0, 8)]);
const ac = arr((await api('GET', `/modules/${a.id}/records?page=1&per_page=20&filters=${encodeURIComponent(JSON.stringify([{ field: 'name', operator: 'contains', value: 'QA RT9' }]))}`)).j?.data).map(x => x.id + ' ' + (x.created_at || '').slice(11, 19));
return { cmod: c.appKey, created: g?.created_at || g?.createdAt, src: JSON.stringify(g).match(/"(source|created_via|origin)[^,]{0,60}/g), ev, crmAccounts: ac };
