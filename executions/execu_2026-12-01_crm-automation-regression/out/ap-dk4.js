const D = { 'x-app-key': 'desk' }; const T = '88e8ea44-1658-4df3-9930-d0902b91073d'; const SA = JSON.parse(fs.readFileSync(RUN + '/out/state-AP.json', 'utf8'));
const c = await api('POST', `/desk/tickets/${SA.desk.ticket}/approvals/${SA.desk.approval}/cancel`, { reason: 'QA REG DK check done' }, D);
const u = await api('PATCH', `/modules/${T}/records/${SA.desk.ticket}`, { data: vals({ status: 'Closed' }) }, D);
const a = arr((await api('GET', '/desk/approvals?list=requested&page_size=20', undefined, D)).j?.data?.approvals).filter(x => JSON.stringify(x).includes('QA REG DK')).map(x => x.status);
ledger('AP lane Desk approval cancelled, ticket closed');
return { cancel: E(c), close: E(u), stillPending: a };
