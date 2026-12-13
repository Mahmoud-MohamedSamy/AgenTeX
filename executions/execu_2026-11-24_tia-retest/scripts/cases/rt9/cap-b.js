// UI while capped: open panel, new chat, screenshot before typing, send hi, screenshot.
const R = {}; await go('/'); await sleep(6000); await page.locator('[data-testid="corner-orb-button"]').click(); await sleep(4000);
await page.getByRole('button', { name: 'New chat' }).first().click().catch(e => R.newErr = e.message.slice(0, 80)); await sleep(3000);
R.before = (await page.locator('[data-testid="tia-panel"]').innerText().catch(() => '')).replace(/\n+/g, ' / ').slice(-400); await shot('RT10-cap-panel-before');
const ta = page.locator('[data-testid="tia-panel"] textarea'); R.disabled = await ta.isDisabled().catch(() => 'n/a');
if (R.disabled !== true) { await ta.fill('hi', { timeout: 10000 }).catch(e => R.fillErr = e.message.slice(0, 80)); await ta.press('Enter').catch(() => {}); await sleep(20000); }
R.after = (await page.locator('[data-testid="tia-panel"]').innerText().catch(() => '')).replace(/\n+/g, ' / ').slice(-400); await shot('RT10-cap-panel-after'); return R;
