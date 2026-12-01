await go('/settings/process-management/review-processes');
await page.getByRole('button', { name: 'Create New Process' }).waitFor({ timeout: 90000 });
await page.getByRole('button', { name: 'Create New Process' }).click(); await sleep(4000);
await shot('rp-01-form');
log((await text()).split('Review Processes\n\nReview Process allows')[1]?.slice(0, 3000) || (await text()).slice(-3000));
const ctl = await page.locator('input, select, textarea, [role=combobox], button').evaluateAll(es => es.filter(e => e.offsetParent).map(e => `${e.tagName}|${e.type||''}|${e.getAttribute('name')||''}|${e.getAttribute('placeholder')||''}|${e.getAttribute('aria-label')||''}|${(e.innerText||'').slice(0,40)}`));
log(ctl.slice(-80));
return page.url();
