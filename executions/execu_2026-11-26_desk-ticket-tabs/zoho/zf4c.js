eval(require('fs').readFileSync(require('path').join(process.cwd(), 'zlib.js'), 'utf8'));
const z = JSON.parse(require('fs').readFileSync('zticket.json', 'utf8'));
await page.goto('https://desk.zoho.com/agent/techegysolutions/tech/tickets/details/' + z.id, { waitUntil: 'domcontentloaded', timeout: 120000 }).catch(() => {}); await page.locator("[data-id=timerValue]").first().waitFor({ timeout: 120000 }).catch(() => {}); await sleep(5000); await notNow();
const tv = page.locator('[data-id="timerValue"]').first();
out.t0 = await tv.innerText().catch(() => ''); out.status0 = JSON.parse((await api('GET', B + 'tickets/' + z.id)).t).status;
await page.getByText("Close Ticket", { exact: true }).last().click({ timeout: 90000 });
for (const w of [3000, 5000, 8000]) { await sleep(w); out['header+' + w] = await tv.innerText().catch(() => ''); await shot('zf4c-' + w); }
const tm = await api('GET', B + 'tickets/' + z.id + '/timer'); out.timerApi = tm.s + ' ' + tm.t.slice(0, 150);
out.visibleText = (await body()).match(/.{0,200}(timer|Time Entry|Submit|Discard|log).{0,300}/i)?.[0];
