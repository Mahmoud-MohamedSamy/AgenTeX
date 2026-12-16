const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  page.on('request', r => {
    const u = r.url();
    if (u.includes('/api/v1/survey/brands/') && u.includes('/surveys?')) {
      const h = r.headers();
      const redacted = {};
      for (const [k, v] of Object.entries(h)) {
        redacted[k] = (/auth|token|cookie|key/i.test(k) && v.length > 30) ? v.slice(0, 25) + '…' : v;
      }
      console.log('REQUEST', r.method(), u.replace(/^https:\/\/staging-survey\.taviportal\.com/, ''));
      console.log(JSON.stringify(redacted, null, 1));
    }
  });
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(8000);
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
