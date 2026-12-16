// node create.js : create survey "QA TAVI QT All Types" via the Create dialog, capturing POST payloads.
const path = require('path');
const fs = require('fs');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const OUT = __dirname + '/../create';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  let n = 0;
  page.on('request', async r => {
    const u = r.url();
    if (!u.includes('/api/') || r.method() === 'GET') return;
    let body = '';
    try { body = r.postData() || ''; } catch (e) { }
    fs.writeFileSync(`${OUT}/req-${++n}-${r.method()}.txt`, r.method() + ' ' + u + '\n\n' + body.slice(0, 100000));
  });
  page.on('response', async r => {
    const u = r.url();
    if (!u.includes('/api/') || r.request().method() === 'GET') return;
    let body = '';
    try { body = await r.text(); } catch (e) { }
    fs.writeFileSync(`${OUT}/res-${r.status()}-${u.replace(/.*\/api\/v1\//, '').replace(/[^a-z0-9_-]+/gi, '_').slice(0, 60)}.txt`, u + '\n\n' + body.slice(0, 100000));
  });
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(7000);
  await page.locator('button:has-text("CREATE SURVEY"), a:has-text("CREATE SURVEY")').first().click();
  await page.waitForTimeout(2500);
  await page.screenshot({ path: OUT + '/01-create-dialog.png' });
  // "Create from scratch" chip opens the name dialog
  await page.locator('button:has-text("Create from scratch")').first().click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: OUT + '/01b-scratch-dialog.png' });
  // scratch tab (default?) — fill survey name
  const nameInput = page.locator('input').first();
  await nameInput.fill('QA TAVI QT All Types');
  await page.screenshot({ path: OUT + '/02-filled.png' });
  await page.locator('button:has-text("Create"), button:has-text("CREATE")').last().click();
  await page.waitForTimeout(9000);
  console.log('url:', page.url());
  console.log('body:', (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ').slice(0, 400));
  await page.screenshot({ path: OUT + '/03-created.png' });
  console.log('done');
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
