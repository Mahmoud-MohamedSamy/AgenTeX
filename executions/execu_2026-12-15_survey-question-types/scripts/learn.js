// node learn.js : open the new survey's editor, add one question via UI, capture all non-GET API traffic.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../learn';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';

(async () => {
  await withSession(async ({ page }) => {
    let n = 0;
    page.on('request', r => {
      const u = r.url();
      if (!u.includes('/api/') || r.method() === 'GET') return;
      if (/settings\/resolved|auth\/refresh|auth\/login/.test(u)) return;
      const body = r.postData() || '';
      fs.writeFileSync(`${OUT}/${String(++n).padStart(2, '0')}-req-${r.method()}-${u.replace(/.*\/api\/v1\//, '').replace(/[^a-z0-9_-]+/gi, '_').slice(0, 55)}.txt`, r.method() + ' ' + u + '\n\n' + body.slice(0, 300000));
    });
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    await page.screenshot({ path: OUT + '/00-editor.png' });
    // click "Multiple Choice (One Answer)" in the palette
    await page.locator('text=Multiple Choice (One Answer)').first().click();
    await page.waitForTimeout(12000); // autosave debounce
    await page.screenshot({ path: OUT + '/01-after-add.png' });
    console.log('captured', n, 'requests');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
