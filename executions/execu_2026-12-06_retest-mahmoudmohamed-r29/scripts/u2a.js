await page.goto(H + `/settings/modules-and-fields/${made.mod}/layouts/${made.layout}`, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 40; i++) { await sleep(2000); if (/Basic Information/.test(await text())) break; } await sleep(2500);
const side = page.locator('aside, nav').filter({ hasText: 'New Fields' }).first();
await side.evaluate(e => { const s = [...e.querySelectorAll('*')].find(x => x.scrollHeight > x.clientHeight + 50); if (s) s.scrollTop = s.scrollHeight; }); await sleep(1000);
log('side', (await side.innerText()).replace(/\n+/g, ' | ').slice(-1200)); await shot('u2a-side');
