const u = as('mahmoud.mahamed1515');
const me = (await u('GET', '/iam/me')).j.data;
const fp = await api('GET', `/modules/${TASKS}/field-permissions`);
return { profiles_by_app: me.profiles_by_app, profile_details: JSON.stringify(me.profile_details).slice(0, 400), fp: fp.s + ' ' + fp.t.slice(0, 200) };
