const R = {};
await go('/settings/integrations/tia'); await page.waitForFunction(() => /Workspace allowance/.test(document.body.innerText) && !/Loading/.test(document.body.innerText), null, { timeout: 90000 }).catch(() => R.stillLoading = true); await sleep(2000);
const card = page.locator('section, div').filter({ hasText: /^Workspace allowance/ }).first();
R.allow = (await text()).split('\n').filter(l => l.trim()).slice(0, 200).join(' / ').match(/Workspace allowance.{0,900}/)?.[0];
await page.locator('text=Workspace allowance').first().scrollIntoViewIfNeeded(); await shot('RT9-3309-allowance');
await go('/settings/billing'); await sleep(5000); R.billingLinks = await page.locator('main a, main button, main [role=tab]').evaluateAll(b => b.map(x => (x.innerText || '').trim()).filter(Boolean).slice(0, 30));
const u = page.locator('a, button, [role=tab]', { hasText: /AI Usage/ }).first(); if (await u.count()) { await u.click(); await sleep(6000); R.usageUrl = page.url(); R.usage = (await text()).split('\n').filter(l => /cost|conversations|credits spent|Tia|No AI|Total spent/i.test(l)).slice(0, 20); await shot('RT9-3310-ai-usage', { fullPage: true }); }
return R;
