await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records'); await sleep(2000); log('home ok'); await page.goto(H + '/settings/modules-and-fields/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/layouts/40c084f2-f062-45d5-ac70-132a7597fac0'); await sleep(9000); log('url ' + page.url().replace(H, ''));
await shot('u15-builder'); log('tabs ' + JSON.stringify((await page.locator('button:visible').allInnerTexts()).map(s => s.trim()).filter(Boolean).slice(0, 30)));
const subj = page.getByText('Subject', { exact: true }).first(); await subj.hover(); await sleep(800); await shot('u15-subject-hover');
const near = subj.locator('xpath=ancestor::*[self::div or self::li][1]');
log('hover buttons ' + JSON.stringify(await near.locator('button').evaluateAll(b => b.map(x => x.getAttribute('aria-label') || x.title || x.innerText))));
await subj.click(); await sleep(2000); await shot('u15-subject-click');
log('after click menu ' + JSON.stringify((await page.locator('[role=menuitem]:visible, [role=dialog]:visible').allInnerTexts()).map(s => s.slice(0, 400))));
