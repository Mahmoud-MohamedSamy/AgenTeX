// node walk2.js : scenario 1 - answer page 1, Q6=Yes -> expect Disqualified page.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);

    // Q1 Red, Q2 Cheese
    await page.mouse.click(583, 463); // Red
    await page.waitForTimeout(1000);
    await page.mouse.click(583, 663); // Cheese
    await page.waitForTimeout(800);

    // Q3 dropdown (native select?)
    const isNative = await page.locator('select').count();
    console.log('native selects:', isNative);
    if (isNative) {
      await page.locator('select').first().selectOption({ label: 'Cairo' });
    } else {
      await page.mouse.click(735, 886);
      await page.waitForTimeout(800);
      await shot(page, 'w10-q3-open');
      await page.locator('text=Cairo').last().click();
    }
    await page.waitForTimeout(800);

    // scroll to Q4..Q7
    await page.mouse.wheel(0, 760);
    await page.waitForTimeout(900);
    await shot(page, 'w11-scrolled');

    // Q4 multi dropdown
    await page.mouse.click(735, 356).catch(() => { });
    await page.locator('text=Choose...').first().click().catch(() => page.mouse.click(735, 356));
    await page.waitForTimeout(1000);
    await shot(page, 'w12-q4-open');
    const bird = await page.locator('text=Bird').count();
    console.log('Bird offered (Red picked, expect 0):', bird);
    // pick Cat and Dog from popup
    for (const label of ['Cat', 'Dog']) {
      const el = page.locator(`text=${label}`).last();
      if (await el.count()) await el.click().catch(() => { });
      await page.waitForTimeout(500);
    }
    await shot(page, 'w13-q4-picked');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);

    // Q5 image choice: click first tile if visible, else scroll more
    await page.mouse.wheel(0, 700);
    await page.waitForTimeout(900);
    await shot(page, 'w14-q5-area');
    console.log('done-stage1');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
