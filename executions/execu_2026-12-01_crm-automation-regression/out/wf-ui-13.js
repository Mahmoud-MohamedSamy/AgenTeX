const nm = 'QA REG WF 07 inline2';
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3');
await page.locator('th').first().waitFor({ timeout: 90000 }).catch(() => log('no table'));
await sleep(2000);
log('inputs', await page.locator('input').evaluateAll(es => es.filter(e => e.offsetParent).map(e => e.placeholder || e.getAttribute('aria-label') || e.type).slice(0, 12)));
const cands = page.locator('input[placeholder*="Search" i]'); const n = await cands.count();
for (let i = 0; i < n; i++) { const c = cands.nth(i); const box = await c.boundingBox().catch(() => null); if (box && box.x > 260) { await c.fill(nm); await page.keyboard.press('Enter'); log('searchedWith', i); break; } }
await sleep(6000);
const row = page.locator('tr', { hasText: nm }).first();
log('rowCount', await row.count());
const hs = (await page.locator('th').allInnerTexts()).map(x => x.trim()); log('headers', hs.filter(Boolean).slice(0, 14));
await shot('../WF/wf-40-list');
const ci = hs.findIndex(h => /^Lead Status$/i.test(h)); log('companyIdx', ci);
if (ci >= 0 && await row.count()) {
  const cell = row.locator('td').nth(ci); await cell.hover(); await sleep(800);
  log('cellBtns', await cell.locator('button').evaluateAll(es => es.map(e => e.getAttribute('aria-label') || e.innerText)));
  const pen = cell.locator('button'); if (await pen.count()) await pen.first().click(); else await cell.dblclick();
  await sleep(1500);
  const inp = page.locator('xxnone'); log('cellHtml', (await cell.innerHTML()).replace(/class="[^"]*"/g,'').slice(0, 700)); await shot('../WF/wf-40-editor');
const sel = cell.locator('select'); if (await sel.count()) { await sel.first().selectOption({ label: 'Busy' }); await sleep(800); await page.keyboard.press('Enter'); await sleep(4000); log('cellAfterSelect', await cell.innerText()); }
else { const d = page.getByRole('dialog'); await d.getByText('Select', { exact: true }).first().click(); await sleep(1200); log('dlgOpts', (await page.locator('[role=option]:visible').allInnerTexts()).slice(0, 12)); await page.getByRole('option', { name: /^Busy$/ }).first().click(); await sleep(800); await d.getByRole('button', { name: 'Save' }).click(); await sleep(4000); log('cellAfterSave', await cell.innerText()); log('toast', (await page.locator('[data-sonner-toast]').allInnerTexts()).join(' | ').slice(0, 200)); }
  log('opts', (await page.locator('[role=option]:visible, [role=menuitem]:visible, li:visible').allInnerTexts()).slice(0, 15));
const busy = page.locator('[role=option], [role=menuitem], li').filter({ hasText: /^Busy$/ }).first(); if (await busy.count()) { await busy.click(); await sleep(4000); log('cellAfter', await cell.innerText()); }
else if (await inp.count()) { await inp.fill('Busy'); await page.keyboard.press('Enter'); await sleep(4000); log('cellAfter', await cell.innerText()); }
  await shot('../WF/wf-40-inline');
}
return 'ok';
