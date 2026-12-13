const out = {}; const CSV = RUN + '/out/qa-rt28-uiimp.csv';
for (const u of [`/modules/${made.mod}/import`, `/modules/${made.mod}/records/import`]) { await page.goto(H + u, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 15; i++) { await sleep(2000); if (/import/i.test(await text()) && await page.locator('input[type=file]').count()) break; } if (await page.locator('input[type=file]').count()) { out.url = u; break; } }
if (!out.url) { await page.goto(H + `/modules/${made.mod}`, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 20; i++) { await sleep(2000); if (/QA RT28/.test(await text())) break; } out.listButtons = (await page.locator('main button').allInnerTexts()).filter(Boolean).slice(0, 20); await shot('3276-list'); }
if (out.url) { await page.locator('input[type=file]').first().setInputFiles(CSV); await sleep(4000); await shot('3276-uploaded');
  for (let step = 0; step < 4; step++) { const t = await text(); out['step' + step] = (t.match(/[\s\S]{0,40}(QA Account|Lookup|match|Match)[\s\S]{0,300}/) || [''])[0].replace(/\n+/g, ' | ').slice(0, 600);
    await shot('3276-step' + step); const nx = page.getByRole('button', { name: /^(Next|Continue|Validate)$/i }).first(); if (!(await nx.count())) break; await nx.click(); await sleep(4000); } }
fs.writeFileSync(RUN + '/out/u5.json', JSON.stringify(out, null, 1)); log(JSON.stringify(out, null, 1));
