await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/ba6561cb-6c08-42a8-8e32-db85a518b208');
await page.getByText('QA REG AR UI01b fu imp').first().waitFor({ timeout: 60000 }); await sleep(5000);
const t = await text();
const i = t.indexOf('QA REG AR follow-up'); const j = t.indexOf('+ Task');
const loc = page.getByText(/QA REG AR follow-up/).first();
if (await loc.count()) { await loc.scrollIntoViewIfNeeded(); await sleep(800); await shot('wf6-lead-task-visible'); }
return { around: i >= 0 ? t.slice(Math.max(0, i - 300), i + 200).replace(/\n+/g, ' | ') : 'not found', taskBox: j >= 0 ? t.slice(j - 200, j + 300).replace(/\n+/g, ' | ') : '' };
