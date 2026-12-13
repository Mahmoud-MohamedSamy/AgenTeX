await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/ba6561cb-6c08-42a8-8e32-db85a518b208');
await page.getByText('QA REG AR UI01b fu imp').first().waitFor({ timeout: 60000 }); await sleep(4000);
for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 900); await sleep(1200); }
await shot('wf6-lead-overview', { fullPage: true });
let t = await text();
const k = t.search(/Open Activities|Activities/);
const inOverview = t.includes('QA REG AR follow-up');
const tabs = await page.locator('[role=tab], main button').allInnerTexts();
let actTab = null;
const at = page.getByRole('tab', { name: /Activit/i });
if (await at.count()) { await at.first().click(); await sleep(4000); await shot('wf6-lead-activities', { fullPage: true }); actTab = (await text()).includes('QA REG AR follow-up'); }
return { inOverview, actSnippet: k >= 0 ? t.slice(k, k + 400).replace(/\n+/g, ' | ') : 'no Activities label', actTab, tabs: tabs.filter(x => x && x.length < 25).slice(0, 25) };
