const posts = []; page.on('request', r => { if (/assignment-rules/.test(r.url()) && r.method() !== 'GET') posts.push(r.method() + ' ' + (r.postData() || '')); });
const res = {};
await go('/settings/automation/assignment-rules'); await sleep(2500);
await page.getByRole('button', { name: 'Create Assignment Rule' }).click(); await sleep(1500);
await page.getByRole('button', { name: 'Select a module' }).click(); await sleep(1000);
await page.getByRole('option', { name: 'Leads', exact: true }).first().click().catch(async () => { await page.getByText('Leads', { exact: true }).last().click(); });
await page.getByPlaceholder('e.g. Enterprise inbound').fill('QA REG AR P9 shapes');
await page.getByRole('button', { name: 'Next' }).click(); await sleep(3500);
await page.getByRole('button', { name: 'Create Rule Entry' }).click(); await sleep(4000);
await page.getByText('Records matching certain conditions').click(); await sleep(800);
const setRow = async (i, field, op, val) => {
  await page.getByRole('button', { name: '— select field —' }).first().click(); await sleep(1200);
  await page.keyboard.type(field); await sleep(1000);
  await page.getByText(field, { exact: true }).last().click(); await sleep(1000);
  await page.getByRole('button', { name: 'Operator' }).nth(i).click(); await sleep(800);
  await page.getByText(op, { exact: true }).last().click(); await sleep(800);
  if (val) { const inp = page.locator('main input[type=text]:visible').nth(i); if (await inp.count()) await inp.fill(val); }
};
const steps = [['Full Name', 'starts with', 'QA REG AR P9'], ['Last Name', 'ends with', 'Zeta'], ['Last Name', 'does not equal', 'Omega'], ['Email', 'is empty', null], ['Lead Source', 'is one of', null]];
for (let i = 0; i < steps.length; i++) { if (i > 0) { await page.getByRole('button', { name: 'Add condition' }).click(); await sleep(1000); } try { await setRow(i, ...steps[i]); res['row' + i] = 'ok'; } catch (e) { res['row' + i] = String(e.message).slice(0, 80); } }
// value for "is one of" picklist
try { const vb = page.locator('main button:right-of(button[aria-label="Operator"])').nth(4); await vb.click({ timeout: 3000 }); await sleep(800); await page.getByText(/^web$/i).last().click(); await page.getByText(/^chat$/i).last().click().catch(() => {}); await page.keyboard.press('Escape'); res.oneOf = 'picked'; } catch (e) { res.oneOf = 'fail ' + String(e.message).slice(0, 60); }
await shot('ar-ui14-conds');
// target: look at "Users matching certain conditions"
await page.getByText('Users matching certain conditions').click(); await sleep(1500);
await shot('ar-ui14-usercond');
const t = await text(); const k = t.indexOf('Users matching certain conditions'); res.userCond = t.slice(k, k + 600).replace(/\n+/g, ' | ');
const ub = page.getByRole('button', { name: '— select field —' }).last();
try { await ub.click({ timeout: 3000 }); await sleep(1200); const t2 = await page.locator('body').innerText(); res.userFields = t2.slice(t2.lastIndexOf('Save Rule Entry') + 15, t2.lastIndexOf('Save Rule Entry') + 700).replace(/\n+/g, ' | '); await page.keyboard.press('Escape'); } catch (e) { res.userFields = 'none'; }
await page.getByText('Category', { exact: true }).click(); await sleep(800);
await page.getByRole('button', { name: 'Select Users' }).click(); await sleep(1500);
await page.getByPlaceholder('Search users').fill('Mahmoud Samy'); await sleep(1500);
await page.getByText('Mahmoud Samy', { exact: true }).last().click(); await sleep(800); await page.keyboard.press('Escape');
// follow-up task
await page.getByRole('button', { name: 'Add Task' }).click(); await sleep(2000);
await shot('ar-ui14-task');
const t3 = await text(); const k3 = t3.indexOf('Follow-up Task'); res.task = t3.slice(k3, k3 + 900).replace(/\n+/g, ' | ');
const subj = page.locator('main input[type=text]:visible, main textarea:visible').last();
const tin = await page.locator('main input:visible, main textarea:visible, main select:visible').evaluateAll(es => es.map(e => (e.getAttribute('placeholder') || e.getAttribute('aria-label') || e.name || e.type)));
res.taskInputs = tin.slice(-12);
return res;
