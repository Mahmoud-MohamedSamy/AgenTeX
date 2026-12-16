// node diag-login.js : one login attempt, capture the /iam/auth/login response status + body.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const USER = 'anyware-staging-owner@anyware.software';
const PW = 'Anyware!1cfaa0fa2de01b6f43A1';

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const page = await (await b.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
  page.on('response', async r => {
    if (/iam\/auth\/(login|tenant-discovery)/.test(r.url())) {
      console.log(r.status(), r.url().split('/api')[1]);
      try { console.log('  body:', (await r.text()).slice(0, 300)); } catch (e) { }
    }
  });
  await page.goto('https://staging-survey.taviportal.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForSelector('input[type="email"], input[type="text"]', { timeout: 45000 });
  await page.fill('input[type="email"], input[type="text"]', USER);
  if (await page.locator('input[type="password"]').count()) {
    await page.fill('input[type="password"]', PW);
  } else {
    await page.locator('button:has-text("Next"), button:has-text("Continue")').first().click();
    await page.waitForSelector('input[type="password"]', { timeout: 25000 });
    await page.fill('input[type="password"]', PW);
  }
  await page.locator('button:has-text("Sign in"), button[type="submit"]').first().click();
  for (let k = 0; k < 40; k++) {
    await page.waitForTimeout(2000);
    const u = page.url();
    if (/staging-survey\.taviportal\.com\/surveys/.test(u)) { console.log('LANDED on /surveys'); break; }
    const body = (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ');
    if (/Sign in failed/.test(body)) { console.log('SIGN IN FAILED (server response above)'); break; }
    const org = page.locator('button:has-text("Anyware")').first();
    if (await org.count()) { try { await org.click({ timeout: 2000 }); console.log('picked Anyware'); } catch (e) { } }
  }
  console.log('final url:', page.url());
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
