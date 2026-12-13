const R = {};
await go('/settings/integrations/tia'); await page.waitForFunction(() => /Tia switch|Tia Assistant/.test(document.body.innerText), null, { timeout: 90000 }).catch(() => {}); await sleep(4000);
const body = await text(); R.lines = body.split('\n').filter(l => /Deploy|Deactivate|Activate|Delete|Versions|Used today|credits used|Credits per day|Strong|switch|admin profiles|Chat with Tia/i.test(l)).slice(0, 30);
R.buttons = await page.locator('main button').evaluateAll(b => b.map(x => (x.getAttribute('aria-label') || x.innerText || '').trim()).filter(Boolean).slice(0, 40));
await shot('RT9-settings-tia', { fullPage: true });
// Edit -> Knowledge Base tab
const edit = page.locator('button', { hasText: /^Edit$/ }).first(); if (await edit.count()) { await edit.click(); await sleep(3000); const kb = page.locator('[role=tab], button', { hasText: /Knowledge Base/ }).first(); if (await kb.count()) { await kb.click(); await sleep(2500); R.kbTab = (await text()).split('\n').filter(l => /upload|agents\.|wizard|knowledge/i.test(l)).slice(0, 12); await shot('RT9-3338-kb-tab'); }
  const disc = page.locator('button', { hasText: /Discard|Cancel|Close/ }).first(); if (await disc.count()) await disc.click().catch(() => {}); }
await go('/settings/billing/ai-usage'); await sleep(6000); R.usageUrl = page.url(); R.usage = (await text()).split('\n').filter(l => /AI cost|conversations|credits spent|Tia|No AI/i.test(l)).slice(0, 20); await shot('RT9-3310-ai-usage', { fullPage: true });
return R;
