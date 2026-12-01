const pw = require('../../../node_modules/playwright-core');
const URL = 'https://staging-crm.taviportal.com/embed/help/f/hw1.a7a7a7a7000000000000000000000004.W0WEDjlD_sZG6HobUzK6D58WuITvc3S3bilS1fpixp4';
const T = ['How to reset your portal password', 'Turn on two-step verification for your account', 'Fix Wi-Fi and VPN connection problems', 'Download or print your e-ticket and itinerary', "Why didn't I get my booking confirmation email?", 'Clear your browser cache when a page will not load'];
(async () => {
  const b = await pw.chromium.launch({ headless: true, channel: 'msedge' }); const page = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  const home = async () => { await page.goto(URL, { waitUntil: 'networkidle', timeout: 90000 }); await page.waitForTimeout(1500); }; await home();
  await page.getByText('Articles', { exact: true }).click(); await page.waitForTimeout(3000);
  await page.screenshot({ path: 'evidence/w1-articles.png', fullPage: true }); let t = await page.innerText('body'); console.log('ARTICLES TAB:\n' + t.slice(0, 900));
  // open categories if listed
  for (const c of ['IT Help & Troubleshooting', 'Booking Systems & Customer Tech Support']) {
    const l = page.getByText(c, { exact: false }).first(); if (await l.count()) { await l.click(); await page.waitForTimeout(2500); t = await page.innerText('body'); console.log(`\n== ${c}: ` + T.map((x, i) => `#${15 + i} ${t.includes(x) ? 'shown' : '-'}`).join(', ')); await page.screenshot({ path: `evidence/w1-cat-${c.slice(0, 4)}.png`, fullPage: true }); await home(); await page.getByText('Articles', { exact: true }).click(); await page.waitForTimeout(2000); }
    else console.log('category not listed: ' + c);
  }
  // search
  await home(); let box = page.locator('input[type="search"], input[placeholder*="earch" i]').first(); if (!(await box.count())) { await page.getByText('Articles', { exact: true }).click(); await page.waitForTimeout(2000); }
  box = page.locator('input[type="search"], input[placeholder*="earch" i]').first(); console.log('\nsearch box:', await box.count());
  for (const q of ['password', 'two-step', 'vpn', 'e-ticket', 'confirmation', 'cache']) { if (!(await box.count())) break; await box.fill(q); await box.press('Enter'); await page.waitForTimeout(2500); t = await page.innerText('body'); console.log(`search "${q}": ` + T.map((x, i) => t.includes(x) ? '#' + (15 + i) : null).filter(Boolean).join(' ')); if (q === 'e-ticket') await page.screenshot({ path: 'evidence/w2-search.png', fullPage: true }); }
  // open one article
  await box.fill('cache'); await box.press('Enter'); await page.waitForTimeout(2000); await page.getByText(T[5]).first().click(); await page.waitForTimeout(3000);
  t = await page.innerText('body'); await page.screenshot({ path: 'evidence/w3-article.png', fullPage: true });
  console.log('\nARTICLE: has body', t.includes('Ctrl+Shift+Delete'), '| says Tech dept', /Tech\b/.test(t) && t.includes('department'), '| old text', t.includes('Technical Support'), '| feedback', /helpful/i.test(t));
  await b.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
