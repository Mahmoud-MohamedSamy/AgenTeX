const o = {};
await page.goto(H + '/settings/blueprints', { waitUntil: 'domcontentloaded' }); await page.getByText('QA REG BP 05 Leads runtime').first().waitFor({ timeout: 60000 }).catch(() => {}); await sleep(2000);
o.url = page.url(); const t = await text();
o.denied = /(permission|not allowed|access denied|don't have access|403)/i.test(t); o.hasNew = await page.getByRole('button', { name: 'New blueprint' }).count(); o.rows = (t.match(/QA REG BP/g) || []).length;
o.switches = await page.locator('tr [role=switch]').count();
o.snippet = t.slice(0, 400);
await shot('BP/bp-36-user-settings', { fullPage: false });
return o;
