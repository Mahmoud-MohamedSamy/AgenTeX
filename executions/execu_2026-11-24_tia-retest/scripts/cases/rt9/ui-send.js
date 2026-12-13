const P = '[data-testid="tia-panel"]'; await go('/'); await sleep(6000); if (!(await page.locator(P).count())) { await page.locator('[data-testid="corner-orb-button"]').first().click(); await sleep(2000); }
const nc = page.locator(`${P} button[aria-label="New chat"]`); if (await nc.count()) { await nc.first().click(); await sleep(1500); }
const R = { before: (await page.locator(P).innerText()).replace(/\n+/g, ' / ').slice(0, 400) };
await page.locator(`${P} textarea`).first().fill(process.env.MSG || 'hello'); await page.keyboard.press('Enter'); await sleep(Number(process.env.WAIT || 12000));
R.after = (await page.locator(P).innerText()).replace(/\n+/g, ' / ').slice(-500); R.links = await page.locator(`${P} a`).evaluateAll(a => a.map(x => x.innerText + ' -> ' + x.getAttribute('href')));
await shot(process.env.SHOT || 'RT9-send'); return R;
