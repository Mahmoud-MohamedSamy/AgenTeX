const T = '9f189148-feb5-4d70-b1e8-5bd8de533d04';
await go(`/modules/${T}/records/new?layout=231ec35f-875c-4380-83f2-46d4d630d1df`); await page.waitForSelector('text=Lookup A', { timeout: 90000 }); await sleep(2000);
await shot('u3-form', { fullPage: true });
const html = await page.evaluate(() => { const el = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'Lookup A'); let p = el; for (let i = 0; i < 4 && p; i++) p = p.parentElement; return p ? p.outerHTML.slice(0, 2500) : 'none'; });
const html2 = await page.evaluate(() => { const el = [...document.querySelectorAll('*')].find(e => e.childElementCount === 0 && e.textContent.trim() === 'T Name'); let p = el; for (let i = 0; i < 3 && p; i++) p = p.parentElement; return p ? p.outerHTML.slice(0, 1500) : 'none'; });
return { html, html2 };
