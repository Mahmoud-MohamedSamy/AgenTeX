const M = '841043e1-c078-41f9-8d6e-dfd61bee45c3', RT2 = 'c02d84c1-f16a-494b-a123-e01eb2bdb02e'; const o = {};
await page.goto(H + `/modules/${M}/records/${RT2}`, { waitUntil: 'domcontentloaded' }); await page.getByText('Lead Information').first().waitFor({ timeout: 120000 }); await sleep(2500);
await page.getByRole('button', { name: 'Edit', exact: true }).first().click(); await sleep(4000);
o.url = page.url();
o.found = await page.evaluate(() => { const labs = [...document.querySelectorAll('label, span, div')].filter(e => e.children.length <= 1 && /^\s*Title\s*\*?\s*$/i.test(e.textContent || '') && e.offsetParent); const l = labs[0]; if (!l) return null; let box = l.parentElement; for (let i = 0; i < 3 && box && !box.querySelector('input,textarea'); i++) box = box.parentElement; (box || l).style.outline = '3px solid #e11d48'; (box || l).style.outlineOffset = '3px'; (box || l).scrollIntoView({ block: 'center' }); const inp = box && box.querySelector('input,textarea'); return { n: labs.length, value: inp ? inp.value : '(no input)' }; });
await sleep(800); await page.screenshot({ path: require('path').resolve('evidence/plane/NDC-3397-rt2-title-field.png') });
const cancel = page.getByRole('button', { name: 'Cancel', exact: true }).first(); if (await cancel.count()) { await cancel.click(); await sleep(1500); }
const leave = page.locator('[role=dialog] button').filter({ hasText: /Discard|Leave|Yes/ }); if (await leave.count()) await leave.first().click();
return o;
