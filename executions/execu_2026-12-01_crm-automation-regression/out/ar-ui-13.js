const posts = []; page.on('request', r => { if (/assignment-rules/.test(r.url()) && r.method() !== 'GET') posts.push(r.method() + ' ' + (r.postData() || '').slice(0, 200)); });
const res = {};
await go('/settings/automation/assignment-rules'); await sleep(2500);
await page.getByRole('button', { name: 'Create Assignment Rule' }).click(); await sleep(1500);
await page.getByRole('button', { name: 'Next' }).evaluate(b => b.click()); await sleep(1500);
res.nextEmpty = (await page.locator('[role=dialog]:visible').last().innerText().catch(() => '')).replace(/\n+/g, ' | ').slice(0, 250);
await shot('ar-ui13-next-empty');
await page.getByRole('button', { name: 'Select a module' }).click(); await sleep(1000);
await page.getByRole('option', { name: 'Leads', exact: true }).first().click().catch(async () => { await page.getByText('Leads', { exact: true }).last().click(); });
await page.getByPlaceholder('e.g. Enterprise inbound').fill('QA REG AR UI05 validation');
await page.getByRole('button', { name: 'Next' }).click(); await sleep(3500);
const save = async (n) => { await page.getByRole('button', { name: 'Save', exact: true }).evaluate(b => b.click()); await sleep(2500); await shot('ar-ui13-' + n); const t = await text(); const k = t.indexOf('Storage Requests'); return page.url().split('/').pop() + ' :: ' + t.slice(k + 16, k + 200).replace(/\n+/g, ' | '); };
for (const ch of ['Web Form', 'API', 'Import']) { const cb = page.getByLabel(ch, { exact: true }); if (await cb.isChecked()) await cb.uncheck(); }
res.noChannelNoEntry = await save('nochannel');
await page.getByLabel('Import', { exact: true }).check();
res.noEntry = await save('noentry');
res.posts = posts;
return res;
