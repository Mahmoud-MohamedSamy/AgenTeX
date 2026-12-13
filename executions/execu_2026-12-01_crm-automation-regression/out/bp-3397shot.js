const M = '841043e1-c078-41f9-8d6e-dfd61bee45c3', ID = '7c986645-0dc0-4141-8435-52d26db19a03';
await page.goto(H + `/modules/${M}/records/${ID}`, { waitUntil: 'domcontentloaded' }); await page.getByText('Timeline', { exact: true }).first().waitFor({ timeout: 120000 }); await sleep(2000);
await page.getByText('Timeline', { exact: true }).first().click(); await page.getByText('Timeline History').first().waitFor({ timeout: 60000 }); await sleep(4000);
const n = await page.evaluate(() => { let k = 0; [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /^Stage updated from (chat to web|web to referral)$/.test((e.textContent || '').trim()) && e.offsetParent).forEach(l => { l.parentElement.style.outline = '3px solid #e11d48'; l.parentElement.style.outlineOffset = '4px'; k++; }); return k; });
await page.evaluate(() => window.scrollTo(0, 320)); await sleep(800);
await page.screenshot({ path: require('path').resolve('evidence/plane/retest-NDC-3397-crm-timeline.png') });
return n;
