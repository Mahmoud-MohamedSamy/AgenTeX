const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04';
await go('/modules/' + T); await page.waitForSelector('text=/Create|records/', { timeout: 90000 }).catch(() => {}); await sleep(3000);
const btns = await page.locator('button').allInnerTexts();
const c = page.locator('button', { hasText: /^Create/ }).first(); let clicked = false; if (await c.count()) { await c.click(); clicked = true; await sleep(6000); }
await shot('u2-create', { fullPage: true });
return { url: page.url(), clicked, btns: btns.filter(Boolean).slice(0, 30), body: (await text()).slice(0, 1500) };
