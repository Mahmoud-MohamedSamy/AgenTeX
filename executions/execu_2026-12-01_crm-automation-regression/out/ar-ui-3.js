await go('/settings/automation/assignment-rules/new?moduleId=841043e1-c078-41f9-8d6e-dfd61bee45c3'); await sleep(3000);
await page.getByPlaceholder('e.g. Enterprise inbound').fill('QA REG AR UI01 screen rule').catch(() => {});
await page.getByRole('button', { name: 'Create Rule Entry' }).click(); await sleep(6000);
await page.getByText('Loading…').first().waitFor({ state: 'hidden', timeout: 20000 }).catch(() => {});
await shot('ar-ui3-entry');
const t = await text(); const s = t.indexOf('Storage Requests');
const inputs = await page.locator('main input, main select, main textarea, main [role=combobox], main [role=checkbox], main [role=switch], main [role=radio]').evaluateAll(es => es.map(e => (e.tagName + '|' + (e.getAttribute('placeholder') || '') + '|' + (e.getAttribute('aria-label') || '') + '|' + (e.type || '') + '|' + (e.closest('label')?.innerText || '').slice(0, 40))));
const btns = (await page.locator('main button:visible').allInnerTexts()).map(s => s.trim()).filter(Boolean);
return { url: page.url(), t: t.slice(s > 0 ? s : 0, (s > 0 ? s : 0) + 3000), inputs, btns };
