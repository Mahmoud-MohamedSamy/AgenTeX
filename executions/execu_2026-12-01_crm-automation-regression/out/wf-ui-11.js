const st = JSON.parse(require('fs').readFileSync(process.cwd() + '/out/state-WF.json', 'utf8'));
const nm = 'QA REG WF 05 oncreate';
const resp = []; page.on('response', r => { const u = r.url(); if (/workflow\/rules\/[^/]+\/(activate|deactivate)/.test(u)) resp.push(r.request().method() + ' ' + r.status() + ' ' + u.split('/workflow/')[1]); });
await go('/settings/automation/workflow-rules');
const search = page.locator('input[placeholder="Search rules…"]'); await search.waitFor({ timeout: 60000 }); await search.fill(nm); await sleep(2500);
const row = page.locator('tr', { hasText: nm }).first(); log('before', (await row.innerText()).replace(/\s+/g, ' '));
await page.getByRole('button', { name: new RegExp('Actions for ' + nm) }).first().click(); await sleep(800);
await page.getByRole('menuitem', { name: /^Activate/ }).first().click(); await sleep(1500);
log('dialog', (await page.getByRole('dialog').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300));
log('toast', (await page.locator('[role=status],[role=alert],[data-sonner-toast]').allInnerTexts().catch(() => [])).join(' | ').slice(0, 300));
await shot('../WF/wf-02-activate');
const dlg = page.getByRole('dialog'); if (await dlg.count()) { const b = dlg.getByRole('button', { name: /Activate|Confirm|Yes/ }).last(); if (await b.count()) { await b.click(); await sleep(2500); } }
await sleep(2000); log('afterAct', (await row.innerText()).replace(/\s+/g, ' '));
await page.reload(); await search.waitFor({ timeout: 60000 }); await search.fill(nm); await sleep(2500);
log('afterReload', (await page.locator('tr', { hasText: nm }).first().innerText()).replace(/\s+/g, ' '));
await page.getByRole('button', { name: new RegExp('Actions for ' + nm) }).first().click(); await sleep(800);
const m = (await page.locator('[role=menuitem]').allInnerTexts()).map(s => s.trim()); log('menu', m);
if (m.some(x => /Deactivate/.test(x))) { await page.getByRole('menuitem', { name: /Deactivate/ }).first().click(); await sleep(1500); const d2 = page.getByRole('dialog'); if (await d2.count()) { log('deactDialog', (await d2.innerText()).replace(/\s+/g, ' ').slice(0, 200)); const b = d2.getByRole('button', { name: /Deactivate|Confirm|Yes/ }).last(); if (await b.count()) await b.click(); } await sleep(2500); log('afterDeact', (await page.locator('tr', { hasText: nm }).first().innerText()).replace(/\s+/g, ' ')); }
else await page.keyboard.press('Escape');
log('resp', resp);
// WF-43 timeline, longer wait
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + st.recs['leads:05 b']);
await page.getByText('QA REG WF 05 b').first().waitFor({ timeout: 60000 }).catch(() => {}); await sleep(2000);
const tab = page.getByRole('tab', { name: 'Timeline' }); if (await tab.count()) await tab.first().click();
await page.getByText('Loading activity…').first().waitFor({ state: 'hidden', timeout: 60000 }).catch(() => log('still loading'));
await sleep(2000);
const tl = (await text()).replace(/\s+/g, ' '); const i = tl.indexOf('Show Upcoming'); log('timeline', tl.slice(i, i + 1500));
await shot('../WF/wf-43-timeline', { fullPage: true });
return 'ok';
