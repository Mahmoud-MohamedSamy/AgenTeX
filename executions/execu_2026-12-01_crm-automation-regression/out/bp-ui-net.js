const reqs = []; page.on('request', r => { if (/blueprint/i.test(r.url())) reqs.push(r.method() + ' ' + r.url().replace(/^https:\/\/[^/]+/, '') + ' ' + JSON.stringify(r.headers()['x-app-key'] || '')); });
await go('/settings/blueprints'); await sleep(5000);
log('has row ' + await page.getByText('QA REG BP 01 Leads screen').count()); await page.getByRole('link', { name: 'QA REG BP 01 Leads screen' }).first().click({ timeout: 15000 }).catch(e => log('click fail')); await sleep(5000);
log('url ' + page.url());
log(reqs.join('\n'));
return 1;
