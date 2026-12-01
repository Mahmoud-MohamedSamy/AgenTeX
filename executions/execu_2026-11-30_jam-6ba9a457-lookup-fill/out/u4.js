const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04';
await go(`/modules/${T}/records/new?layout=231ec35f-875c-4380-83f2-46d4d630d1df`); await page.waitForSelector('[data-rule-field=lk_a]', { timeout: 90000 }); await sleep(1500);
await page.locator('[data-rule-field=lk_a] button[role=combobox]').click(); await sleep(2500);
await shot('u4-dialog');
const dlg = await page.evaluate(() => { const d = document.querySelector('[role=dialog]'); return d ? d.outerHTML.slice(0, 3000) : 'no dialog'; });
return { dlg };
