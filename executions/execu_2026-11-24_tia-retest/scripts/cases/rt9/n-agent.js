const st = (await api('GET', '/agents/tia/status?app=desk')).j?.data; if (!st?.available) return { st };
const me = (await api('GET', '/iam/users/me')).j?.data?.user_id; const tot = async f => (await api('GET', `/modules/${M.tickets}/records?page=1&per_page=1${f ? '&filters=' + encodeURIComponent(JSON.stringify(f)) : ''}`)).j?.meta?.total_count;
const o = { st, all: await tot(), open: await tot([{ field: 'status', operator: 'equals', value: 'Open' }]) }; const C = [];
for (const q of ['How many open tickets do I have?', 'Count the tickets with status Open that I can see']) { const x = await q9('3244-agent', q); C.push(x.conv); o[q] = x.text.slice(0, 250); }
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).map(c => process.env.WHO + ' desk ' + c).join('\n') + '\n'); return o;
