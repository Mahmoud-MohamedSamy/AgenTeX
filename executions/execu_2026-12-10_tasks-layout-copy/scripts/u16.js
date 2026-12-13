await go('/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records'); await sleep(1500);
await page.goto(H + '/settings/modules-and-fields/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/layouts/40c084f2-f062-45d5-ac70-132a7597fac0'); await sleep(9000);
await page.mouse.move(700, 262); await sleep(600); await page.mouse.click(913, 262); await sleep(1500);
await shot('u16-subject-menu'); const items = (await page.locator('[role=menuitem]:visible, [role=menu]:visible button').allInnerTexts()).map(s => s.trim()); log('menu ' + JSON.stringify(items));
const ep = page.getByText('Edit Properties', { exact: true }).first();
if (await ep.count()) { await ep.click(); await sleep(2500); await shot('u16-subject-props'); log('props dialog ' + (await page.locator('[role=dialog]:visible').allInnerTexts()).join(' | ').replace(/\n+/g, ' / ').slice(0, 1500)); }
const ct = page.locator('[role=menuitem]:visible', { hasText: /type/i }).first(); log('type item ' + await ct.count());
await page.keyboard.press('Escape'); await sleep(500); await page.getByRole('button', { name: 'Cancel', exact: true }).first().click().catch(() => {}); await sleep(1500);
const leave = page.getByRole('button', { name: /Leave|Discard/i }).first(); if (await leave.count()) await leave.click();
