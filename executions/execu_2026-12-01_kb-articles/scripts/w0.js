const pw = require('../../../node_modules/playwright-core'); const fs = require('fs');
const URL = 'https://staging-crm.taviportal.com/embed/help/f/hw1.a7a7a7a7000000000000000000000004.W0WEDjlD_sZG6HobUzK6D58WuITvc3S3bilS1fpixp4';
(async () => {
  const b = await pw.chromium.launch({ headless: true, channel: 'msedge' }); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const page = await ctx.newPage();
  const api = []; page.on('response', r => { if (/\/api\//.test(r.url())) api.push(r.status() + ' ' + r.request().method() + ' ' + r.url().replace(/hw1\.[^/?]+/, 'KEY').replace(/hc1\.[^/?]+/, 'HC').slice(0, 160)); });
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 90000 }); await page.waitForTimeout(3000);
  await page.screenshot({ path: 'evidence/w0-home.png', fullPage: true });
  console.log((await page.innerText('body')).slice(0, 1500)); console.log('--- API'); console.log(api.join('\n'));
  await b.close();
})().catch(e => { console.error('ERR', e.message); process.exit(1); });
