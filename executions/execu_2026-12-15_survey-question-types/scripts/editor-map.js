// node editor-map.js : open the existing draft in the editor, dump all API calls + response bodies to files.
const path = require('path');
const fs = require('fs');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const OUT = __dirname + '/../editor-map';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  let n = 0;
  page.on('response', async r => {
    const u = r.url();
    if (!u.includes('/api/')) return;
    const short = u.replace(/^https:\/\/staging-survey\.taviportal\.com\/api\/v1\//, '').replace(/[?#].*$/, '').replace(/[^a-z0-9_-]+/gi, '_').slice(0, 80);
    const ct = r.headers()['content-type'] || '';
    let body = '';
    try { body = await r.text(); } catch (e) { }
    fs.writeFileSync(`${OUT}/${String(++n).padStart(2, '0')}-${r.status()}-${short}.txt`, r.request().method() + ' ' + u + '\n\n' + body.slice(0, 200000));
  });
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(7000);
  await page.screenshot({ path: OUT + '/00-list.png' });
  // click the Test Survey row
  await page.locator('text=Test Survey').first().click();
  await page.waitForTimeout(10000);
  console.log('url after click:', page.url());
  await page.screenshot({ path: OUT + '/01-editor.png', fullPage: false });
  const body = (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ');
  console.log('body:', body.slice(0, 600));
  console.log('files written to', OUT);
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
