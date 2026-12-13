await go('/dashboards'); await sleep(9000); await shot('u13-dash-list');
const rows = await page.locator('tbody tr:visible').allInnerTexts(); log('rows ' + JSON.stringify(rows.map(r => r.replace(/\s+/g, ' ').slice(0, 90)).slice(0, 12)));
const first = page.locator('tbody tr:visible a, tbody tr:visible').first(); await first.click(); await sleep(9000);
log('dash url ' + page.url().replace(H, '')); await shot('u13-dash-open');
const before = page.url();
const w = page.locator('canvas:visible, svg.recharts-surface:visible, [class*=kpi]:visible, [class*=metric]:visible').first();
log('widgets: canvas ' + await page.locator('canvas:visible').count() + ', svg ' + await page.locator('svg.recharts-surface:visible').count());
const num = page.locator('main :text-matches("^[0-9][0-9,]*$")').first(); log('number ' + (await num.count() ? await num.innerText() : 'none'));
if (await num.count()) { await num.click().catch(() => {}); await sleep(4000); log('after number click url ' + page.url().replace(H, '') + ' changed ' + (page.url() !== before)); await shot('u13-after-number-click'); }
const bar = page.locator('svg.recharts-surface:visible path.recharts-rectangle, svg.recharts-surface:visible .recharts-sector').first();
if (await bar.count()) { await page.goto(before); await sleep(8000); await bar.click({ force: true }).catch(() => {}); await sleep(4000); log('after chart click url ' + page.url().replace(H, '') + ' changed ' + (page.url() !== before) + ' dialogs ' + await page.locator('[role=dialog]:visible').count()); await shot('u13-after-chart-click'); }
