await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records'); await sleep(3000);
await page.getByText('Create Task', { exact: true }).first().click(); await sleep(5000);
await shot('u1-create-form', { fullPage: true });
log('url ' + page.url());
const t = await text(); const i = t.indexOf('Subject');
return t.slice(Math.max(0, i - 400), i + 1800);
