await page.goto(H + '/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records/new', { waitUntil: 'domcontentloaded' }); await page.locator('select:visible').first().waitFor({ timeout: 90000 }); await sleep(2000);
await page.locator('select:visible').first().selectOption({ label: 'QA REG Layout OR' }); await sleep(3000);
const subj = page.getByLabel(/^Subject/).first(); if (await subj.count()) await subj.fill(process.env.SUBJ); else await page.locator('input:visible').first().fill(process.env.SUBJ);
const pr = page.getByLabel(/^Priority/).first(); log('priority control ' + await pr.count());
if (await pr.count()) { const tag = await pr.evaluate(e => e.tagName); if (tag === 'SELECT') await pr.selectOption({ label: 'Low' }); else { await pr.click(); await sleep(800); await page.getByRole('option', { name: 'Low' }).first().click().catch(() => {}); } }
await shot('BP/or-20-form');
const resp = []; page.on("response", async r => { if (r.request().method() === "POST" && r.url().includes("/records")) resp.push(r.status() + " " + (await r.text().catch(() => "")).slice(0, 300)); });
await page.getByRole("button", { name: "Save", exact: true }).first().click(); for (let i = 0; i < 20 && page.url().endsWith("/new"); i++) await sleep(3000); log("resp " + resp.join(" || "));
log("errors " + (await text()).split(String.fromCharCode(10)).filter(l => /required|error|invalid|failed|could not/i.test(l)).slice(0, 6).join(" | "));
await shot('BP/or-20-saved');
log('page ' + (await text()).split('\n').filter(l => /Pending|approval|review|Governed|blueprint|CURRENT STATE|Locked/i.test(l)).slice(0, 10).join(' | '));
return page.url();
