const o = {}; const C = []; const d = await api('GET', '/reporting/dashboards?limit=50'); o.dash = arr(d.j?.data?.items || d.j?.data).map(x => x.name).slice(0, 6);
let x = await q9('3336-dash', 'Summarise the first dashboard I have.'); C.push(x.conv); o.sum = x.text.slice(0, 300);
x = await q9('3336-counts', 'How many leads are there in CRM, and how many open tickets in Desk?'); C.push(x.conv); o.counts = x.text.slice(0, 300);
fs.appendFileSync(RUN + '/out/rt9-convs.txt', C.filter(Boolean).map(c => process.env.WHO + ' analytics ' + c).join('\n') + '\n'); return o;
