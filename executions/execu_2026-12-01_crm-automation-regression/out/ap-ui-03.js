const res = {}; const ID = 'b423d58e-cb7f-48f3-91cc-7c15e18f9d5a';
await go('/settings/process-management/approval-processes'); await sleep(4000);
await shot('AP/ap-03-list', { fullPage: true });
const t = await text(); const i = t.indexOf('QA REG AP L1'); res.listRow = t.slice(Math.max(0, i - 200), i + 250);
await page.getByText('QA REG AP L1', { exact: true }).first().click(); await sleep(5000);
res.url = page.url(); res.edit = (await text()).slice((await text()).indexOf('Approval Process'), (await text()).indexOf('Approval Process') + 1500);
await shot('AP/ap-03-open', { fullPage: true });
return res;
