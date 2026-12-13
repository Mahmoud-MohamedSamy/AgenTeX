const P = '[data-testid="tia-panel"]'; await go('/'); await sleep(6000); await page.locator('[data-testid="corner-orb-button"]').first().click(); await sleep(2500);
await page.locator(`${P} textarea`).first().click(); await page.keyboard.type('abc');
const seq = []; for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); seq.push(await page.evaluate(sel => { const a = document.activeElement; return (document.querySelector(sel)?.contains(a) ? 'in:' : 'OUT:') + (a?.getAttribute('aria-label') || a?.tagName || ''); }, P)); }
await page.keyboard.press('Escape'); await sleep(800); await shot('RT9-3361-firefox');
return { seq, closed: (await page.locator(P).count()) === 0 };
