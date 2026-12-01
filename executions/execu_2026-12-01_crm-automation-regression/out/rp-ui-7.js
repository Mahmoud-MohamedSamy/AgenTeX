eval(require('fs').readFileSync(process.cwd() + '/out/rp-ui-open.js', 'utf8'));
await openNew('QA REG RP probe', 'Leads', 'QA REG Layout RP');
log('cbs', await page.getByRole('checkbox').evaluateAll(es => es.map(e => (e.closest('label')||{}).innerText?.slice(0,30) + '|' + e.checked)));
log('names', await page.getByRole('checkbox').count());
const all = page.getByRole('checkbox'); for (let i = 0; i < await all.count(); i++) log(i, await all.nth(i).getAttribute('aria-label'), (await all.nth(i).evaluate(e => e.labels && e.labels[0] && e.labels[0].textContent)).slice(0, 40));
return 1;
