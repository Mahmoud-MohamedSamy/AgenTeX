const want = /Test User 1|QA Team 1|Mahmoud Samy|Customer Experience Specialists 2|mahmoud\.mahamed1515/;
const rows = arr((await api('GET', '/audit/login-history?limit=100')).j?.data);
return rows.filter(x => want.test(x.user_name) && x.login_at >= '2026-12-06T09:30').map(x => [x.user_name, x.login_at.slice(11, 19), x.status, x.logout_at ? 'out ' + x.logout_at.slice(11, 19) : '', x.ip_address, (x.user_agent || '').slice(0, 20)].join(' | '));
