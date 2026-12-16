// node login-owner.js : sign in as anyware-staging-owner, choose "Anyware" (first org), save state.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const user = 'anyware-staging-owner@anyware.software';
const pw = 'Anyware!1cfaa0fa2de01b6f43A1';

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://staging-survey.taviportal.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  const emailSel = 'input[type="email"], input[type="text"]';
  await page.fill(emailSel, user);
  const passCount = await page.locator('input[type="password"]').count();
  if (passCount) {
    await page.fill('input[type="password"]', pw);
  } else {
    await page.locator('button:has-text("Next"), button:has-text("Continue")').first().click();
    await page.waitForSelector('input[type="password"]', { timeout: 20000 });
    await page.fill('input[type="password"]', pw);
  }
  await page.locator('button:has-text("Sign in"), button[type="submit"]').first().click();
  // org picker: click the FIRST org card (Anyware)
  for (let k = 0; k < 30; k++) {
    await page.waitForTimeout(2000);
    if (/staging-survey\.taviportal\.com\/surveys/.test(page.url())) break;
    const cards = page.locator('div[role="dialog"] button, ul[role="listbox"] li, [class*="org"] button, li:has-text("Anyware")');
    const first = page.locator('button:has-text("Anyware"), li:has-text("Anyware"), div:has-text("Anyware")').first();
    if (await first.count()) {
      try { await first.click({ timeout: 2000 }); console.log('clicked first Anyware option'); } catch (e) {}
    }
  }
  await page.waitForURL(/staging-survey\.taviportal\.com\/surveys/, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(6000);
  console.log('url:', page.url());
  console.log('body:', (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ').slice(0, 300));
  await page.screenshot({ path: __dirname + '/logged-in.png' });
  await ctx.storageState({ path: __dirname + '/state.json' });
  console.log('state saved');
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
