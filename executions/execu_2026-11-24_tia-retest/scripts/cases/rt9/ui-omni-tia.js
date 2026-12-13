await go('/agents/075044c6-ffea-5c95-a329-ff3416064fbb'); await sleep(9000);
const R = { url: page.url(), buttons: await page.locator('main button, header button').evaluateAll(b => b.map(x => (x.getAttribute('aria-label') || x.innerText || '').trim()).filter(Boolean).slice(0, 30)), tabs: await page.locator('[role=tab]').allInnerTexts() };
await shot('RT9-3261-omni-tia'); return R;
