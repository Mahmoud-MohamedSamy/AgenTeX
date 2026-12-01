const st = JSON.parse(require('fs').readFileSync(process.cwd() + '/out/state-WF.json', 'utf8'));
await go('/settings/automation/workflow-rules');
const search = page.locator('input[placeholder="Search rules…"]'); await search.waitFor({ timeout: 60000 });
await search.fill('QA REG WF 13 before'); await sleep(2500);
const row = page.locator('tr', { hasText: 'QA REG WF 13 before' }).first();
log('row', (await row.innerText()).replace(/\s+/g, ' '));
await page.getByRole('button', { name: /Actions for QA REG WF 13 before/ }).first().click(); await sleep(1000);
const menu = (await page.locator('[role=menuitem],[role=menu] button').allInnerTexts()).map(s => s.trim()); log('menu', menu);
await shot('../WF/wf-02-menu');
await page.getByRole('menuitem', { name: /^Activate/ }).first().click(); await sleep(2500);
log('afterAct', (await row.innerText()).replace(/\s+/g, ' '));
await page.getByRole('button', { name: /Actions for QA REG WF 13 before/ }).first().click(); await sleep(800);
log('menu2', (await page.locator('[role=menuitem]').allInnerTexts()).map(s => s.trim()));
await page.getByRole('menuitem', { name: /Deactivate/ }).first().click(); await sleep(2500);
log('afterDeact', (await row.innerText()).replace(/\s+/g, ' '));
// edit: open and check trigger label
await page.getByRole('button', { name: /Actions for QA REG WF 13 before/ }).first().click(); await sleep(800);
await page.getByRole('menuitem', { name: /^Edit/ }).first().click(); await sleep(5000);
log('editPage', page.url(), (await text()).replace(/\s+/g, ' ').match(/This rule will be executed[^.]{0,160}/)?.[0]);
await shot('../WF/wf-13-edit');
// delete
await go('/settings/automation/workflow-rules'); await search.waitFor({ timeout: 60000 }); await search.fill('QA REG WF 13 before'); await sleep(2500);
await page.getByRole('button', { name: /Actions for QA REG WF 13 before/ }).first().click(); await sleep(800);
await page.getByRole('menuitem', { name: /Delete/ }).first().click(); await sleep(1200);
log('delDialog', (await page.getByRole('dialog').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 200));
await page.getByRole('dialog').getByRole('button', { name: /Delete/ }).last().click(); await sleep(3000);
log('afterDelete', await page.locator('tr', { hasText: 'QA REG WF 13 before' }).count());
// WF-43 timeline of lead 05 b
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + st.recs['leads:05 b']);
await page.getByText('QA REG WF 05 b').first().waitFor({ timeout: 60000 }).catch(() => {}); await sleep(3000);
const tab = page.getByRole('tab', { name: 'Timeline' }); if (await tab.count()) { await tab.first().click(); await sleep(4000); }
const tl = (await text()).replace(/\s+/g, ' '); const i = tl.indexOf('Timeline'); log('timeline', tl.slice(i, i + 1500));
await shot('../WF/wf-43-timeline', { fullPage: true });
return 'ok';
