await go('/settings/blueprints'); await sleep(3000);
await shot('BP/bp-00-list');
const t = await text(); log(t.slice(0, 1500));
const btns = await page.locator('button').allInnerTexts(); log(btns.filter(Boolean).slice(0, 40).join(' | '));
return page.url();
