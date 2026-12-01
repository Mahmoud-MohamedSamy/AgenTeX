await go('/settings/automation/assignment-rules'); await sleep(2500);
await page.getByRole('button', { name: 'Create Assignment Rule' }).click(); await sleep(3000);
await shot('ar-ui1-create');
const t = (await text()); const i = t.indexOf('Create Assignment Rule');
const inputs = await page.locator('input, select, textarea, [role=combobox]').evaluateAll(es => es.map(e => (e.tagName + ' ' + (e.getAttribute('name') || '') + ' ' + (e.getAttribute('placeholder') || '') + ' ' + (e.getAttribute('aria-label') || '') + ' ' + (e.type || '')).trim()).filter(Boolean));
const btns = (await page.locator('main button, [role=dialog] button').allInnerTexts()).filter(Boolean);
return { url: page.url(), t: t.slice(Math.max(0, t.indexOf('STORAGE')), Math.max(0, t.indexOf('STORAGE')) + 3000), inputs: inputs.slice(0, 50), btns: btns.slice(0, 60) };
