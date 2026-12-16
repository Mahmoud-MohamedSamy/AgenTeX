// node login.js : sign in to staging-survey.taviportal.com (Anyware org), save storage state. Prints no secret.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const fs = require('fs');
const creds = fs.readFileSync(P + '/docs/Credentials/TAVI Desk Credentials.csv', 'utf8').split(/\r?\n/);
const row = creds.find(l => l.startsWith('ndc-staging-owner,'));
const [, user, pw] = row.split(',');
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type() === 'error') console.log('[console.error]', m.text().slice(0, 200)); });
  await page.goto('https://staging-survey.taviportal.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  console.log('landing:', page.url());
  // login form
  try {
    await page.waitForSelector('input[type="email"], input[name="email"], input[type="text"]', { timeout: 20000 });
  } catch (e) { console.log('no email field, url=', page.url()); }
  const emailSel = await page.$('input[type="email"]') ? 'input[type="email"]' : 'input[type="text"]';
  await page.fill(emailSel, user);
  // find password field / next button
  const pass = page.locator('input[type="password"]');
  if (await pass.count()) { await pass.first().fill(pw); } else {
    const next = page.locator('button:has-text("Next"), button:has-text("Continue"), button[type="submit"]').first();
    await next.click();
    await page.waitForSelector('input[type="password"]', { timeout: 20000 });
    await page.fill('input[type="password"]', pw);
  }
  await page.locator('button[type="submit"], button:has-text("Sign in"), button:has-text("Log in"), button:has-text("Login")').first().click().catch(async () => {
    await page.keyboard.press('Enter');
  });
  // org picker?
  for (let k = 0; k < 40; k++) {
    await page.waitForTimeout(1000);
    const u = page.url();
    if (/staging-survey\.taviportal\.com\/(?!login|auth)/.test(u)) break;
    const org = page.locator('text=/Anyware/i').first();
    if (await org.count()) { try { await org.click({ timeout: 1500 }); console.log('picked org Anyware'); } catch (e) {} }
    const body = (await page.innerText('body').catch(() => ''));
    if (/incorrect|invalid|refused/i.test(body)) { console.log('LOGIN REFUSED'); await b.close(); process.exit(2); }
  }
  console.log('after login:', page.url());
  await page.waitForTimeout(5000);
  console.log('title:', await page.title());
  console.log(((await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ')).slice(0, 500));
  const out = __dirname + '/state.json';
  await ctx.storageState({ path: out });
  await page.screenshot({ path: __dirname + '/01-logged-in.png' });
  console.log('state saved to', out);
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
