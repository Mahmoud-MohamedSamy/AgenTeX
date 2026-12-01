const st = JSON.parse(require('fs').readFileSync(process.cwd() + '/out/state-WF.json', 'utf8'));
const lead = st.recs['leads:08'];
const api = [];
page.on('response', r => { const u = r.url(); if (/activit|task/i.test(u) && /api/.test(u)) api.push(r.status() + ' ' + u.replace(/https:\/\/[^/]+/, '').slice(0, 160)); });
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + lead);
await page.getByText('QA REG WF 08', { exact: false }).first().waitFor({ timeout: 60000 }).catch(() => {});
await sleep(5000);
for (const n of ['Open Activities', 'Activities', 'Tasks']) { const l = page.getByText(n, { exact: true }).first(); if (await l.count()) { await l.scrollIntoViewIfNeeded().catch(() => {}); } }
await sleep(3000);
const t = (await text()).replace(/\s+/g, ' ');
const i = t.search(/Open Activities|Activities/); log('act', t.slice(i, i + 900));
log('api', api.slice(0, 15));
await shot('../WF/wf-08-lead', { fullPage: true });
return 'ok';
