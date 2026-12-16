const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  const calls = [];
  page.on('request', r => { const u = r.url(); if (u.includes('/api/')) calls.push(r.method() + ' ' + u.replace(/^https:\/\/staging-survey\.taviportal\.com/, '')); });
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(8000);
  console.log('--- API calls on /surveys:');
  calls.forEach(c => console.log(c));
  // now open the draft survey's editor: find the row and click it
  const body = (await page.innerText('body')).replace(/\s+/g, ' ');
  console.log('body:', body.slice(0, 500));
  await page.screenshot({ path: __dirname + '/p1-surveys.png' });
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
