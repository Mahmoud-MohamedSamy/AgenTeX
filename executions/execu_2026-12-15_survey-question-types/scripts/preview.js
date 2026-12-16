// node preview.js : open the editor, verify rendering, then walk Preview scenarios with screenshots.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

(async () => {
  await withSession(async ({ b, ctx, page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(10000);
    await shot(page, 'v01-editor-p1');

    // how many pages does the editor show?
    const tabs = await page.locator('button:has-text("Page"), [class*="page-tab" i]').count();
    console.log('page-ish tabs:', tabs);

    // open Preview (top-right button)
    const [popup] = await Promise.all([
      ctx.waitForEvent('page', { timeout: 8000 }).catch(() => null),
      page.locator('button:has-text("Preview")').first().click(),
    ]);
    const pv = popup || page;
    await pv.waitForTimeout(6000);
    console.log('preview url:', pv.url());
    await shot(pv, 'v02-preview-open');
    console.log('preview body:', (await pv.innerText('body').catch(() => '')).replace(/\s+/g, ' ').slice(0, 400));
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
