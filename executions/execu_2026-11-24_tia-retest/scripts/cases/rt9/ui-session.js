const P = '[data-testid="tia-panel"]'; const R = {};
await go('/'); await sleep(6000); await page.locator('[data-testid="corner-orb-button"]').first().click(); await sleep(2000);
const p2 = await ctx.newPage(); await p2.goto(H + '/', { waitUntil: 'domcontentloaded' }); await p2.waitForTimeout(6000);
await p2.locator('button', { hasText: /^ND$/ }).first().click().catch(() => p2.locator('[aria-label="Open profile"]').first().click()); await p2.waitForTimeout(1500);
const so = p2.locator('button, a, [role=menuitem]', { hasText: /Sign out|Log out|Logout/i }).first(); R.signOutBtn = await so.count(); if (R.signOutBtn) { await so.click(); await p2.waitForTimeout(5000); } R.p2url = p2.url();
await page.bringToFront(); await page.locator(`${P} textarea`).first().fill('hello'); await page.keyboard.press('Enter'); await sleep(10000);
R.after = (await page.locator(P).innerText().catch(() => '')).replace(/\n+/g, ' / ').slice(-300); R.links = await page.locator(`${P} a, ${P} button`).evaluateAll(a => a.map(x => (x.innerText || x.getAttribute('aria-label') || '').trim()).filter(Boolean)); R.url = page.url();
await shot('RT9-3367-session-ended'); return R;
