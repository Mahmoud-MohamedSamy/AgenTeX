await go('/settings/automation/assignment-rules'); await sleep(3000);
await page.getByText('QA REG AR UI01 screen rule', { exact: true }).first().click(); await sleep(5000);
await shot('ar-ui7-reopen', { fullPage: true });
const t = await text(); const k = t.indexOf('Storage Requests');
return { url: page.url(), t: t.slice(k, k + 1400) };
