await go('/sales-agent?tab=settings'); await page.getByText('Ready to send?').first().waitFor({timeout:120000}).catch(()=>log('no readiness')); await sleep(4000);
log(await page.locator('main button, [role=main] button, button').evaluateAll(a=>a.map(b=>(b.innerText||b.getAttribute('aria-label')||'').trim().slice(0,40)).filter(Boolean)));
