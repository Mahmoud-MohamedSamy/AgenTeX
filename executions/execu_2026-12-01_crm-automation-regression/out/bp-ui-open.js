// shared: open a new blueprint designer. vars: NAME, MOD, LAYOUT, FIELD
await go('/settings/blueprints'); await sleep(4000);
await page.getByRole('button', { name: 'New blueprint' }).click(); await sleep(2000);
var dlg = page.locator('[role=dialog]:has-text("Create new Blueprint")').first();
await dlg.locator('input').first().fill(NAME);
var pick = async (i, label) => { for (let k = 0; k < 25; k++) { const opts = await dlg.locator('select').nth(i).locator('option').allInnerTexts(); const m = opts.find(o => o.trim() === label); if (m) { await dlg.locator('select').nth(i).selectOption({ label: m }); return m; } await sleep(700); } throw new Error('no option ' + label + ' in select ' + i); };
await pick(0, MOD); await sleep(1500); await pick(1, LAYOUT); await sleep(1500); await pick(2, FIELD);
await dlg.getByRole('button', { name: 'Next' }).click(); await page.waitForURL(/\/blueprints\/.+\/new/, { timeout: 30000 }); await sleep(3000);
