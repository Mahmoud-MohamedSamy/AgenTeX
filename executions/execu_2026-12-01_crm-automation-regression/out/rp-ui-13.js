await go('/crm/leads'); await sleep(4000); log('url', page.url());
let t = await text(); log(t.slice(0, 600));
const b = page.getByRole('button', { name: /Create Lead|New Lead|Create/ }).first(); log('create btn', await b.count(), await b.innerText().catch(() => ''));
await shot('rp-u-leads');
return 1;
