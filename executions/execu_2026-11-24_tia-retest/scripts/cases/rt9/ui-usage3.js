await go('/settings'); await sleep(3000); await page.locator('main a, nav a, a, button', { hasText: /^AI Credits$/ }).first().click(); await page.waitForFunction(() => !document.body.innerText.includes("Loading usage"), null, { timeout: 90000 }).catch(() => {}); await sleep(3000);
const R = { url: page.url() }; const t = (await page.locator('main').innerText().catch(() => text())).split('\n').filter(l => l.trim());
const i = t.findIndex(l => /What your AI costs/i.test(l)); R.found = i; R.lines = i >= 0 ? t.slice(i, i + 25) : t.filter(l => /cost|conversation|spent|Tia/i.test(l)).slice(0, 20);
const el = page.locator('text=What your AI costs').first(); if (await el.count()) { await el.scrollIntoViewIfNeeded(); await sleep(800); await shot('RT9-3310-ai-costs'); }
return R;
