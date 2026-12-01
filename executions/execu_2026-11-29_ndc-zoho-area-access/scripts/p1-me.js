const me = await get('/iam/me'); save('me', me.j);
const mods = await get('/modules'); save('modules', mods.j);
const m = arr(mods.j && mods.j.data !== undefined ? mods.j.data : mods.j);
return { tokKeys: tok.keys, tenant: !!tok.tenant, me: me.s, meKeys: me.j && Object.keys(me.j.data || me.j),
  modules: mods.s, list: m.map(x => [x.apiName || x.api_name || x.key, x.name || x.pluralLabel || x.label, x.recordVisibility || x.record_visibility, x.id].join(' | ')) };
