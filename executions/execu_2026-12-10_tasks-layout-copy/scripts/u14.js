await go('/dashboards/view/23c7f101-6592-4c07-ba71-963c0af6cbc9');
for (let i = 0; i < 12; i++) { await sleep(5000); if (!(await page.getByText('Running query…').count()) && !(await page.getByText('Running query...').count())) break; }
await shot('u14-dash-loaded', { fullPage: true }); const before = page.url();
log('still running ' + await page.getByText(/Running query/).count() + ', svg ' + await page.locator('svg:visible path').count());
const card = page.locator('div', { has: page.getByText('Leads', { exact: true }) }).filter({ hasText: 'This month' }).last();
const big = card.locator(':text-matches("^[0-9][0-9,.]*$")').first(); log('KPI ' + (await big.count() ? await big.innerText() : 'none'));
if (await big.count()) { await big.click(); await sleep(4000); log('after KPI click → ' + page.url().replace(H, '') + ' changed=' + (page.url() !== before) + ' dialogs=' + await page.locator('[role=dialog]:visible').count()); await shot('u14-after-kpi'); }
if (page.url() !== before) { await page.goto(before); await sleep(15000); }
const chart = page.locator('div', { has: page.getByText('Lead Status', { exact: true }) }).locator('svg path[fill]:not([fill=none]), svg rect[fill]').nth(2);
if (await chart.count()) { await chart.click({ force: true }); await sleep(4000); log('after chart click → ' + page.url().replace(H, '') + ' changed=' + (page.url() !== before) + ' dialogs=' + await page.locator('[role=dialog]:visible').count()); await shot('u14-after-chart'); }
const menu = page.locator('div', { has: page.getByText('Lead Status', { exact: true }) }).locator('button:has(svg.lucide-ellipsis-vertical)').first();
if (await menu.count()) { await menu.click(); await sleep(1000); log('widget menu ' + JSON.stringify(await page.locator('[role=menuitem]:visible').allInnerTexts())); await page.keyboard.press('Escape'); }
