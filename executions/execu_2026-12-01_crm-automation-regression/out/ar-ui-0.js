await go('/settings/automation/assignment-rules'); await sleep(3000);
await shot('ar-ui0-list');
const t = (await text()).slice(0, 2500);
const btns = await page.locator('button').allInnerTexts();
return { url: page.url(), t, btns: btns.filter(Boolean).slice(0, 60) };
