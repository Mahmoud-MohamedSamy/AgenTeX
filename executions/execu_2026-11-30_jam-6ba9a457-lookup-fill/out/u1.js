const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04';
await go('/modules/' + T); await sleep(4000); log('url', page.url());
await shot('u1-list');
const btn = page.getByRole('button', { name: /Create/i }).first(); if (await btn.count()) { await btn.click(); await sleep(4000); }
log('url2', page.url()); await shot('u1-create', { fullPage: true });
return { url: page.url(), labels: (await text()).split('\n').filter(s => /Lookup|T |Name/.test(s)).slice(0, 30) };
