await go('/'); await sleep(6000);
return await page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(b => { const r = b.getBoundingClientRect(); return r.top > 780 && r.left > 1400; }).map(b => ({ html: b.outerHTML.slice(0, 300) })));
