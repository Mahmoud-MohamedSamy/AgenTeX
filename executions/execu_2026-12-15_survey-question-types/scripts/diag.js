// node diag.js : load /surveys from saved state, report url, body, failed requests.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  const bad = [];
  page.on('response', r => { if (r.status() >= 400) bad.push(r.status() + ' ' + r.url().slice(0, 130)); });
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(8000);
  console.log('url:', page.url());
  console.log('body:', (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ').slice(0, 400));
  console.log('bad responses:'); bad.slice(0, 15).forEach(x => console.log(' ', x));
  // try fetch with explicit error capture
  const probe = await page.evaluate(async () => {
    try { const r = await fetch('/api/v1/surveys?limit=5', { headers: { accept: 'application/json' } }); return r.status + ' ' + (await r.text()).slice(0, 300); }
    catch (e) { return 'FETCH ERR ' + (e && (e.message || e)); }
  });
  console.log('probe:', probe);
  await page.screenshot({ path: __dirname + '/d5-state-load.png' });
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
