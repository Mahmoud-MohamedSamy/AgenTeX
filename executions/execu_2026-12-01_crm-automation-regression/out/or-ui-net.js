const urls = []; page.on('response', async r => { const u = r.url(); if (/api\/v1/.test(u) && !/\.js|locales/.test(u)) { let b = ''; if (/review|lock|approval|blueprint|state/i.test(u)) b = (await r.text().catch(() => '')).slice(0, 300); urls.push(r.status() + ' ' + u.replace(/^.*api\/v1/, '') + (b ? ' => ' + b : '')); } });
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + process.env.REC); await sleep(10000);
log((await text()).match(/Pending for Review|Frozen while under review|Pending approval/g));
return urls.filter(u => /review|lock|approval|blueprint|state|status/i.test(u));
