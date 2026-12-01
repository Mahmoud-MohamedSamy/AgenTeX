// create a lead on screen: env NAME, PHONE, LAYOUT
const NAME = process.env.NAME, PHONE = process.env.PHONE, LAY = process.env.LAYOUT || 'a600034b-e50a-4c60-9b72-ccadabe9df8d';
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/new?layout=' + LAY);
for (let i = 0; i < 20; i++) { if (await page.locator('main input[type=tel]:visible').count()) break; await sleep(2000); }
await sleep(1500);
await page.locator('main input[type=text]:visible').first().fill(NAME);
await page.locator('main input[type=tel]:visible').first().fill(PHONE);
await page.locator('main input[type=email]:visible').first().fill(NAME.toLowerCase().replace(/[^a-z0-9]+/g, '.') + '@qa.test');
await page.getByRole('button', { name: 'Save', exact: true }).click(); for (let i = 0; i < 40; i++) { await sleep(2000); if (!page.url().includes('records/new')) break; } await sleep(4000);
log('url', page.url()); const t = await text(); log(t.slice(0, 200).replace(/\n/g, ' | '), '...', (t.match(/[^\n]*(review|Review|frozen|Frozen|Pending)[^\n]*/g) || []).slice(0, 8));
await shot(process.env.SHOT || 'rp-u-saved');
return page.url();
