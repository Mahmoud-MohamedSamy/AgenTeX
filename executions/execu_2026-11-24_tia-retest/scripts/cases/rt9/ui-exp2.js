const P = '[data-testid="tia-panel"]'; const R = {};
await go('/'); await sleep(6000); if (!(await page.locator(P).count())) { await page.locator('[data-testid="corner-orb-button"]').first().click(); await sleep(2000); }
await page.locator(`${P} button[aria-label="Past chats"]`).first().click(); await sleep(3000);
const s = page.locator(`${P} input`).first(); R.hasSearch = await s.count(); if (R.hasSearch) { await s.fill('EXP card'); await sleep(2500); }
R.items = (await page.locator(P).innerText()).split('\n').slice(0, 25);
await shot('RT9-3340-past-chats');
const item = page.locator(`${P} button, ${P} [role=button], ${P} li, ${P} [role=option]`).filter({ hasText: /Create a lead with first name/ }).filter({ visible: true }).first(); R.found = await item.count();
if (R.found) { await item.click({ force: true }); await sleep(4000); R.chat = (await page.locator(P).first().innerText()).replace(/\n+/g, ' / ').slice(-400); R.confirm = await page.locator(`${P} button`, { hasText: /^Confirm$/ }).count(); await shot('RT9-3370-expired'); }
return R;
