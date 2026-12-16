// withSession.js : fresh login each run (tokens rotate, so never reuse state.json across scripts).
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const USER = 'anyware-staging-owner@anyware.software';
const PW = 'Anyware!1cfaa0fa2de01b6f43A1';

async function withSession(fn, opts = {}) {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  try {
    const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('https://staging-survey.taviportal.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
    // if we are already on /surveys (session alive), skip login
    if (!/staging-survey\.taviportal\.com\/surveys/.test(page.url())) {
      let attempt = 0, landed = false;
      while (!landed && attempt < 5) {
        attempt++;
        if (attempt > 1) {
          console.log('login retry', attempt);
          await page.waitForTimeout(30000 * (attempt - 1));
          await page.goto('https://staging-survey.taviportal.com/', { waitUntil: 'domcontentloaded', timeout: 90000 });
          await page.waitForTimeout(3000);
        }
        const emailSel = 'input[type="email"], input[type="text"]';
        await page.waitForSelector(emailSel, { timeout: 45000 });
        await page.fill(emailSel, USER);
        if (await page.locator('input[type="password"]').count()) {
          await page.fill('input[type="password"]', PW);
        } else {
          await page.locator('button:has-text("Next"), button:has-text("Continue")').first().click();
          await page.waitForSelector('input[type="password"]', { timeout: 25000 });
          await page.fill('input[type="password"]', PW);
        }
        await page.locator('button:has-text("Sign in"), button[type="submit"]').first().click();
        // org picker -> first option (Anyware); handle MFA / remind screens
        for (let k = 0; k < 45; k++) {
          await page.waitForTimeout(2000);
          const u = page.url();
          if (/staging-survey\.taviportal\.com\/surveys/.test(u)) { landed = true; break; }
          const body = (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ');
          if (/Sign in failed/.test(body)) { console.log('sign-in failed (attempt', attempt + ')'); break; }
          // one-time password / mfa screen? report and stop
          if (/one-time password|verification code|enter the code/i.test(body) && !/Have a one-time password/.test(body)) {
            await page.screenshot({ path: __dirname + '/login-stuck-mfa.png' });
            throw new Error('MFA prompt appeared during login');
          }
          const later = page.locator('button:has-text("Remind me later"), button:has-text("Not now"), button:has-text("Skip")').first();
          if (await later.count()) { try { await later.click({ timeout: 1500 }); } catch (e) { } }
          const orgBtn = page.locator('[role="dialog"] button, [class*="dialog" i] button, [class*="modal" i] button').filter({ hasText: 'Anyware' }).first();
          if (await orgBtn.count()) { try { await orgBtn.click({ timeout: 2000 }); console.log('clicked Anyware org'); } catch (e) { } }
          else {
            const first = page.locator('button:has-text("Anyware")').first();
            if (await first.count()) { try { await first.click({ timeout: 2000 }); console.log('clicked Anyware (fallback)'); } catch (e) { } }
          }
        }
      }
      if (!landed) {
        await page.screenshot({ path: __dirname + '/login-stuck.png' });
        throw new Error('login did not reach /surveys');
      }
    }
    await page.waitForTimeout(4000);
    const result = await fn({ b, ctx, page });
    return result;
  } finally {
    await b.close();
  }
}
module.exports = { withSession };
