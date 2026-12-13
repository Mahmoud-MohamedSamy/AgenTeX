await go('/settings/billing?tab=usage'); await sleep(9000);
const t = (await text()).split('\n').filter(l => l.trim()); const i = t.findIndex(l => /What your AI costs|AI usage details|Sales Agent/i.test(l));
const el = page.locator('text=Tia Assistant').first(); if (await el.count()) { await el.scrollIntoViewIfNeeded(); await sleep(800); await shot('RT9-3310-ai-costs'); }
return { around: t.slice(Math.max(0, i - 5), i + 40) };
