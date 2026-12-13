const out = {}; const CSV = RUN + '/out/qa-rt28-uiimp-mx.csv'; const MX = '29d53ef5-1212-4478-81c4-4acd0a2528ee';
await page.goto(H + `/modules/${MX}/import`, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 15; i++) { await sleep(2000); if (await page.locator('input[type=file]').count()) break; }
const so = page.getByRole('button', { name: 'Start over' }); if (await so.count()) { await so.click(); await sleep(3000); }
await page.locator('input[type=file]').first().setInputFiles(CSV); await sleep(4000);
const next = async () => { await page.getByRole('button', { name: /^(Next|Save & next|Save and next)$/ }).first().click(); await sleep(4000); };
await next(); await next(); // -> Map fields
const sels = page.locator('select'); out.nSel = await sels.count(); const accSel = sels.nth(out.nSel - 1); out.allOpts = await accSel.evaluate(s => [...s.options].map(o => o.value + '=' + o.text)); const v = (out.allOpts.find(o => /^in_lookup=/.test(o)) || '').split('=')[0]; out.pickValue = v; if (v) { await accSel.selectOption(v); await sleep(1500); } out.selectedNow = await accSel.evaluate(s => s.options[s.selectedIndex].text);
out.afterMap = (await text()).replace(/\n+/g, ' | ').match(/File column[\s\S]{0,500}/)?.[0]; await shot('3276-mapped');
await next(); out.assign = (await text()).replace(/\n+/g, ' | ').slice(0, 400); await next(); out.review = (await text()).replace(/\n+/g, ' | ').match(/(Review|row|error|match)[\s\S]{0,700}/i)?.[0]; await shot('3276-review');
await page.locator('input[type=checkbox]').last().check().catch(() => {}); await sleep(500); const go = page.getByRole('button', { name: /^(Submit|Import|Start import)$/i }).first(); out.importBtn = await go.count(); if (out.importBtn) { await go.click(); for (let i = 0; i < 30; i++) { await sleep(3000); if (/completed|partially|failed|created/i.test(await text())) break; } }
await sleep(2000); out.result = (await text()).replace(/\n+/g, ' | ').match(/(Result|created|partially|error|match)[\s\S]{0,800}/i)?.[0]; await shot('3276-result');
fs.writeFileSync(RUN + '/out/u5b.json', JSON.stringify(out, null, 1)); log(JSON.stringify(out, null, 1));
