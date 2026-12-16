// node login2.js : sign in to staging-survey.taviportal.com, verbose diagnostics.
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
  const reqs = [];
  page.on('response', r => { const u = r.url(); if (/api|auth|login|token|iam|account/i.test(u)) reqs.push(r.status() + ' ' + u.slice(0, 140)); });
  await page.goto('https://staging-survey.taviportal.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.screenshot({ path: __dirname + '/d1-login-page.png' });
  // dump inputs & buttons
  const inputs = await page.$$eval('input', els => els.map(e => ({ type: e.type, name: e.name, id: e.id, ph: e.placeholder })));
  console.log('inputs:', JSON.stringify(inputs));
  const btns = await page.$$eval('button', els => els.map(e => ({ text: (e.innerText || '').trim().slice(0, 40), type: e.type, disabled: e.disabled })));
  console.log('buttons:', JSON.stringify(btns));

  const emailSel = 'input[type="email"], input[name="email"], input[placeholder*="mail" i], input[type="text"]';
  await page.fill(emailSel, user);
  await page.screenshot({ path: __dirname + '/d2-email-filled.png' });
  const passCount = await page.locator('input[type="password"]').count();
  console.log('password fields on page:', passCount);
  if (passCount) {
    await page.fill('input[type="password"]', pw);
  } else {
    await page.locator('button:has-text("Next"), button:has-text("Continue")').first().click();
    await page.waitForSelector('input[type="password"]', { timeout: 20000 });
    await page.fill('input[type="password"]', pw);
  }
  await page.screenshot({ path: __dirname + '/d3-filled.png' });
  const signBtn = page.locator('button:has-text("Sign in"), button:has-text("Signing in"), button[type="submit"]').first();
  console.log('sign button:', await signBtn.count(), await signBtn.innerText().catch(() => '?'));
  await signBtn.click();
  for (let k = 0; k < 30; k++) {
    await page.waitForTimeout(2000);
    const u = page.url();
    const body = (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ');
    console.log(k, u.replace(/^https:\/\/staging-survey\.taviportal\.com/, ''), '|', body.slice(0, 160));
    if (/staging-survey\.taviportal\.com\/(?!.*(login|auth))/.test(u) && !/Sign in/.test(body)) break;
    const org = page.locator('text=/Anyware/i').first();
    if (await org.count()) { try { await org.click({ timeout: 1500 }); console.log('picked org Anyware'); } catch (e) { } }
  }
  console.log('--- requests:'); reqs.slice(-30).forEach(r => console.log(r));
  await page.screenshot({ path: __dirname + '/d4-after-signin.png' });
  await ctx.storageState({ path: __dirname + '/state.json' });
  console.log('state saved');
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
