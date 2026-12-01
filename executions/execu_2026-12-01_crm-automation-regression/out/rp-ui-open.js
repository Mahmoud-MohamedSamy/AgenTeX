// shared: open the new form for Leads / QA REG Layout RP
async function openNew(name, mod, layout) {
  await go('/settings/process-management/review-processes/new');
  const dlg = page.getByRole('dialog'); await dlg.waitFor({ timeout: 90000 });
  await dlg.locator('input[placeholder="e.g. Lead entry review"]').fill(name);
  await dlg.getByRole('button', { name: 'Choose Module' }).click(); await sleep(1200);
  await page.locator('[role=option], [role=menuitem], [cmdk-item]').filter({ hasText: new RegExp('^' + mod + '$') }).first().click(); await sleep(1500);
  for (let i = 0; i < 8; i++) { await dlg.getByRole('button', { name: 'Choose Layout' }).click().catch(() => {}); await sleep(1500); const o = page.locator('[role=option], [role=menuitem], [cmdk-item]').filter({ hasText: layout }); if (await o.count()) { await o.first().click(); break; } await page.keyboard.press('Escape'); await sleep(2000); }
  await sleep(800); if (!(await dlg.innerText()).includes(layout)) throw new Error('layout not chosen');
  await dlg.getByRole('button', { name: 'Next' }).click(); await page.getByText('Entry criteria').waitFor({ timeout: 60000 }); await sleep(2000);
}
function opt(re) { return page.locator('[role=option], [role=menuitem], [role=menuitemcheckbox], [cmdk-item]').filter({ hasText: re }).first(); }
async function setCond(idx, field, op, value) {
  const fbtn = page.locator('button[aria-label="— select field —"]').nth(idx - 1);
  await fbtn.click(); await sleep(800); await opt(new RegExp('^' + field + '$')).click(); await sleep(800);
  await page.locator('button[aria-label="Operator"]').nth(idx - 1).click(); await sleep(800);
  log('ops', (await page.locator('[role=option]').allInnerTexts()).slice(0, 25));
  await opt(new RegExp('^' + op + '$', 'i')).click(); await sleep(800);
  await page.locator('button[aria-label="Remove condition"]').nth(idx - 1).locator('xpath=preceding-sibling::div[1]//input').fill(value); await sleep(400);
}
async function tick(label, on = true) { const all = page.getByRole('checkbox'); const n = await all.count();
  for (let i = 0; i < n; i++) { const t = await all.nth(i).evaluate(e => (e.labels && e.labels[0] && e.labels[0].textContent || '').trim()); if (t.startsWith(label)) { if ((await all.nth(i).isChecked()) !== on) await all.nth(i).click(); await sleep(300); return; } }
  throw new Error('no checkbox ' + label); }
async function pickFields(list) { await page.getByRole('button', { name: /Clear all fields|field/i }).filter({ hasText: /field/ }).last().click(); await sleep(1000);
  for (const f of list) { await page.locator('label, [role=menuitemcheckbox], [role=option]').filter({ hasText: new RegExp('^' + f + '$') }).first().click(); await sleep(400); }
  await page.keyboard.press('Escape'); await sleep(600); }
async function pickReviewers(names, btn = 'Choose Reviewers', nth = 0) { await page.getByRole('button', { name: btn }).nth(nth).click(); const d = page.getByRole('dialog'); await d.waitFor();
  for (const n of names) { await d.getByPlaceholder('Search').fill(n); await sleep(2000); const cbs = d.getByRole('checkbox'); const k = await cbs.count(); let ok = false;
    for (let i = 0; i < k; i++) { const t = await cbs.nth(i).evaluate(e => { let p = e.parentElement; for (let j = 0; j < 4 && p; j++) { if (p.innerText && p.innerText.trim().length > 3) return p.innerText; p = p.parentElement; } return ''; }); if (t.split(String.fromCharCode(10)).some(x => x.trim() === n)) { await cbs.nth(i).click(); ok = true; break; } }
    if (!ok) throw new Error('reviewer not found ' + n); await sleep(500); }
  await d.getByRole('button', { name: 'Save' }).click(); await sleep(1200); }
