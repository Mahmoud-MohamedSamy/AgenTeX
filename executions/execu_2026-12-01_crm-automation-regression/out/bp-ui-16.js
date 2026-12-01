const M = '841043e1-c078-41f9-8d6e-dfd61bee45c3', id = 'c47385e9-1c27-401c-a55b-70e4d0286013';
await page.goto(H + `/modules/${M}/records/${id}`, { waitUntil: 'domcontentloaded' });
await page.getByText('CURRENT STATE').first().waitFor({ timeout: 120000 }); await sleep(3000);
await shot('BP/bp-07-reloaded', { fullPage: false });
return { state: ((await text()).match(/CURRENT STATE[\s\S]{0,120}/) || [''])[0], email: ((await text()).match(/Email\n[^\n]+/) || [''])[0] };
