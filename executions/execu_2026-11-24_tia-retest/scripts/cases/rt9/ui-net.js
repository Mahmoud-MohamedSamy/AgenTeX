const P = '[data-testid="tia-panel"]'; const R = {};
await go('/'); await sleep(6000); await page.locator('[data-testid="corner-orb-button"]').first().click(); await sleep(2000);
const nb = page.locator(`${P} button[aria-label="New chat"]`); if (await nb.count()) { await nb.first().click(); await sleep(1500); }
const ta = page.locator(`${P} textarea`).first(); await ta.fill('How many leads, contacts, deals and accounts are there? Give each number.'); await ta.press('Enter');
await sleep(1500); R.kill = await (await fetch('http://127.0.0.1:8898/kill?ms=6000')).text(); await sleep(9000);
R.panel = (await page.locator(P).innerText()).replace(/\n+/g, ' / ').slice(-350); await shot('RT9-3368-net-cut');
const tr = page.locator(`${P} button`, { hasText: /Try again/ }); R.tryAgain = await tr.count(); if (R.tryAgain) { await tr.first().click(); await sleep(15000); R.afterRetry = (await page.locator(P).innerText()).replace(/\n+/g, ' / ').slice(-300); }
return R;
