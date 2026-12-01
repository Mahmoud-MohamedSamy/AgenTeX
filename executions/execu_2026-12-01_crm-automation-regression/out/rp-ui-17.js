await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3'); await sleep(3000);
await page.getByRole('link', { name: 'My Reviews' }).or(page.getByRole('button', { name: 'My Reviews' })).first().click(); await sleep(8000);
log('url', page.url()); await shot('rp-05-myreviews-A');
const t = await page.locator('main').innerText().catch(() => text()); log(t.slice(0, 1500).replace(/\n/g, ' | '));
return 1;
