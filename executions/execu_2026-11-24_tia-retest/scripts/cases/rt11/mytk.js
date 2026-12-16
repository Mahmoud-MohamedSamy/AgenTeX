const me = (await api('GET', '/iam/me')).j?.data; const id = me?.id || me?.user?.id || me?.userId || me?.user_id; console.log('me keys', Object.keys(me || {}).join(','), 'id', id);
const all = []; for (let p = 1; p <= 5; p++) { const a = arr((await api('GET', `/modules/${M.tickets}/records?limit=100&page=${p}`)).j?.data); all.push(...a); if (a.length < 100) break; }
const f = all[0]; console.log('fields', (Array.isArray(f?.data) ? f.data.map(x => x.field) : Object.keys(f || {})).join(',').slice(0, 600));
const mine = all.filter(t => JSON.stringify(t).includes(id)); console.log('tickets containing my id', mine.length, 'of', all.length, mine.slice(0, 6).map(t => [val(t, 'subject'), val(t, 'status')].join(' / ')).join(' | '));
