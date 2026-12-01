const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04'; const res = {};
await page.goto(H + `/modules/${T}`, { waitUntil: 'domcontentloaded' }); await page.waitForSelector('tr.dt-row', { timeout: 120000 }); await sleep(3000);
for (const n of ['QA LF WF screen', 'QA LF BP screen']) { const c = page.locator(`input[aria-label="Select ${n}"]`); res['select ' + n] = await c.count(); if (await c.count()) await c.first().check(); }
await sleep(1500); await shot('u11-selected');
res.toolbar = (await page.locator('button').allInnerTexts()).filter(Boolean).filter(t => /update|edit|delete|more|action/i.test(t)).slice(0, 15);
return res;
