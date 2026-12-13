log('purge bp', E(await api('POST', '/audit/recycle-bin/delete', { ids: ['69f39622-a574-4d72-a848-b3872c301387'] })).slice(0, 200));
const SN = 'QA RT28 Dist'; const c = (await api('GET', '/desk/ticket-statuses')).j.data.statuses; const p = await api('PUT', '/desk/ticket-statuses', { statuses: c.filter(s => s.value !== SN) });
log('put', E(p).slice(0, 300), JSON.stringify(p.j?.data?.statuses?.map(s => s.value).filter(v => /RT28/.test(v)) || p.j).slice(0, 300));
await sleep(3000); log('after', ((await api('GET', '/desk/ticket-statuses')).j?.data?.statuses || []).filter(s => /RT28/.test(s.value)).map(s => s.value), 'count', ((await api('GET', '/desk/ticket-statuses')).j?.data?.statuses || []).length);
