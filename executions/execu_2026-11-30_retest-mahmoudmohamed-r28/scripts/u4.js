const out = {};
// 3228: rule with formula condition shown in the editor
await page.goto(H + '/settings/automation/assignment-rules', { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 40; i++) { await sleep(2000); if (/Direct Assignment/.test(await text())) break; } await sleep(2000);
const row = page.getByText('QA RT28 formula criteria', { exact: true }).first(); out.ruleListed = await row.count();
if (out.ruleListed) { await row.scrollIntoViewIfNeeded(); const card = row.locator('xpath=ancestor::div[.//button][1]'); const btns = card.locator('button'); out.cardBtns = await btns.count(); await btns.nth(out.cardBtns - 2).click(); await sleep(3500); out.dialog = (await page.locator('[role=dialog]').first().innerText().catch(() => text())).replace(/\n+/g, ' | ').slice(0, 1200); await shot('3228-rule-editor'); }
// try opening the field picker of condition 2 and searching the formula
const combos = page.locator('[role=dialog] [role=combobox], [role=dialog] button[aria-haspopup]'); out.combos = await combos.count();
for (let i = 0; i < out.combos; i++) { const t = (await combos.nth(i).innerText().catch(() => '')).trim(); if (/QA RT28|fx_rt28/i.test(t)) { out.condField = t; await combos.nth(i).click(); await sleep(1200); await page.keyboard.type('QA RT28', { delay: 40 }); await sleep(1200); out.pickerOptions = (await page.locator('[role=option], [role=listbox] *').allInnerTexts().catch(() => [])).filter(x => /QA RT28/i.test(x)).slice(0, 10); await shot('3228-field-picker'); await page.keyboard.press('Escape'); break; } }
await page.keyboard.press('Escape'); await sleep(500); const cancel = page.getByRole('button', { name: /^Cancel$/ }).first(); if (await cancel.count()) await cancel.click().catch(() => {});
// 3051: Data Backup page
await page.getByText('Data Backup', { exact: true }).first().click(); for (let i = 0; i < 20; i++) { await sleep(2000); if (/expired|Expired|completed|No backups/i.test(await text())) break; } out.backupUrl = page.url().split('.com')[1];
await sleep(2000); const bt = await text(); out.backupPage = (bt.match(/.{0,120}(expired|Expired|not finished|restore|Restore).{0,160}/g) || []).slice(0, 10); await shot('3051-backup-page');
const exp = page.getByText(/expired/i).first(); if (await exp.count()) { await exp.hover().catch(() => {}); await sleep(800); out.tooltip = (await page.locator('[role=tooltip]').allInnerTexts().catch(() => [])).join(' | '); }
const rb = page.getByRole('button', { name: /Restore/i }); out.restoreButtons = await rb.count(); if (out.restoreButtons) { out.restoreDisabled = await rb.first().isDisabled().catch(() => 'n/a'); await rb.first().hover().catch(() => {}); await sleep(800); out.restoreTip = (await page.locator('[role=tooltip]').allInnerTexts().catch(() => [])).join(' | '); await shot('3051-restore-hover'); }
fs.writeFileSync(RUN + '/out/u4.json', JSON.stringify(out, null, 1)); log(JSON.stringify(out, null, 1));
