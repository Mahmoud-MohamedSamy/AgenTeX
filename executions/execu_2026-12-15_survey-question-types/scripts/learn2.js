// node learn2.js : set Q1 text+required+custom message; add Number question with min/max validation. Capture PUTs.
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
      if (!u.includes('/content') || r.method() !== 'PUT') return;
      const body = r.postData() || '';
      fs.writeFileSync(`${OUT}/put-${String(++n).padStart(2, '0')}.json`, body);
    });
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);

    // --- Q1: text + required + validation message
    const qtext = page.locator('[class*="inspector" i], [class*="panel" i]').locator('textarea, input').first();
    await page.locator('textarea').first().fill('Pick a colour');
    await page.waitForTimeout(1500);
    // Required toggle
    await page.locator('text=Required').first().click();
    await page.waitForTimeout(1500);
    // Validation tab
    await page.locator('button:has-text("Validation")').first().click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: OUT + '/10-validation-tab.png' });
    const msg = page.locator('textarea, input').filter({ hasText: '' }).last();
    // the custom message field: find by label
    const msgBox = page.locator('text=Message when it is left empty').locator('..').locator('textarea, input').first();
    if (await msgBox.count()) { await msgBox.fill('Please pick a colour to continue.'); }
    else {
      // fallback: fill the last textarea in inspector
      const tas = page.locator('textarea');
      await tas.nth(await tas.count() - 1).fill('Please pick a colour to continue.');
    }
    await page.waitForTimeout(12000); // autosave
    await page.screenshot({ path: OUT + '/11-q1-done.png' });

    // --- add Number question
    await page.locator('text=Number').first().click();
    await page.waitForTimeout(3000);
    await page.locator('textarea').first().fill('Your age');
    await page.waitForTimeout(1500);
    await page.locator('button:has-text("Validation")').first().click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: OUT + '/12-number-validation.png' });
    const minBox = page.locator('text=Smallest value').locator('..').locator('input').first();
    const maxBox = page.locator('text=Largest value').locator('..').locator('input').first();
    console.log('minBox:', await minBox.count(), 'maxBox:', await maxBox.count());
    if (await minBox.count()) await minBox.fill('18');
    if (await maxBox.count()) await maxBox.fill('99');
    await page.waitForTimeout(12000);
    await page.screenshot({ path: OUT + '/13-number-done.png' });
    console.log('PUTs captured:', n);
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
