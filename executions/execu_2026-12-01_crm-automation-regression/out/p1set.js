const U = 'd23fb4e0', A = '7e5e7c27';
const users = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data);
const u = users.find(x => x.userId.startsWith(U)), a = users.find(x => x.userId.startsWith(A));
ST.users = { O: users.find(x => x.isOwner).userId, A: a.userId, U: u.userId, S: users.find(x => x.displayName === 'mahmoud.mahamed1515').userId, T1: users.find(x => x.displayName === 'test user 1').userId }; saveState();
let r = await api('PATCH', `/iam/users/${u.userId}/reporting-manager`, { reporting_manager_id: a.userId });

const chk = arr((await api('GET', '/iam/users?app_key=crm&limit=200')).j?.data).find(x => x.userId === u.userId);
if (chk.reportingManagerId === a.userId) ledger('Mahmoud Samy reporting manager set to Mahmoud Mohamed (was none) - restore at cleanup');
return { set: E(r), now: chk.reportingManagerId === a.userId };
