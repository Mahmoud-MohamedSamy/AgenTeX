const D = { 'x-app-key': 'desk' }; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8'));
const g = await api('GET', `/desk/approvals/${SA.desk.approval}`, undefined, D);
const l = arr((await api('GET', '/desk/approvals?list=requested&page_size=20', undefined, D)).j?.data?.approvals).filter(x => JSON.stringify(x).includes('QA REG DK')).map(x => short(x, 300));
return { detail: E(g) + ' ' + short(g.j?.data?.status || g.j?.data?.approval?.status || g.j?.data, 200), list: l };
