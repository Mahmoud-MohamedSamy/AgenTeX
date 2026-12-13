const R = {};
await go('/settings'); await sleep(4000); await page.locator('a, button', { hasText: /^Billing & Credits$/ }).first().click(); await sleep(5000); R.url = page.url();
R.tabs = (await text()).split('\n').filter(l => /usage|cost|credit/i.test(l)).slice(0, 15);
const u = page.locator('a, button, [role=tab]', { hasText: /^Usage$/ }).first(); R.has = await u.count();
if (R.has) { await u.click(); await sleep(7000); R.usageUrl = page.url(); R.usage = (await text()).split('\n').filter(l => /cost|conversations|credits spent|Tia|No AI|Total spent|agent/i.test(l)).slice(0, 25); await shot('RT9-3310-ai-usage', { fullPage: true }); }
return R;
