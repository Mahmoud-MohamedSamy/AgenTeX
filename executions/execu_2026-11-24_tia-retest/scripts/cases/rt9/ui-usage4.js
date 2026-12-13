await go('/settings/integrations/ai-credits'); await sleep(5000);
for (let i = 0; i < 20; i++) { const t = await text(); if (t.includes('What your AI costs') && !t.includes('Loading usage')) break; await sleep(3000); }
const t = (await text()).split('\n').filter(l => l.trim()); const i = t.findIndex(l => /What your AI costs/i.test(l));
const el = page.locator('text=What your AI costs').first(); if (await el.count()) { await el.scrollIntoViewIfNeeded(); await sleep(800); await shot('RT9-3310-ai-costs'); }
return { i, lines: t.slice(i, i + 22) };
