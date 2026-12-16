// node walk3.js : scenario 1 (disqualify) with dynamic element positions.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

async function clickText(page, text, nth = 0, dy = 0) {
  const loc = page.locator(`text=${text}`).nth(nth);
  await loc.waitFor({ state: 'visible', timeout: 15000 });
  const bb = await loc.boundingBox();
  if (!bb) throw new Error('no box for ' + text);
  await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2 + dy);
  return bb;
}
async function clickBelow(page, anchorText, text, nth = 0) {
  // click first visible occurrence of `text` below the anchor's y
  const anchor = await page.locator(`text=${anchorText}`).first().boundingBox();
  const locs = page.locator(`text=${text}`);
  const cnt = await locs.count();
  for (let i = 0; i < cnt; i++) {
    const bb = await locs.nth(i).boundingBox().catch(() => null);
    if (bb && (!anchor || bb.y > anchor.y)) { await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return bb; }
  }
  throw new Error('not found below anchor: ' + text);
}

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    await shot(page, 'w20-start');

    await clickBelow(page, 'Q1.', 'Red');
    await page.waitForTimeout(1000);
    await shot(page, 'w21-q2-shown');
    await clickBelow(page, 'Q2.', 'Cheese');
    await page.waitForTimeout(600);

    // Q3 dropdown
    await clickBelow(page, 'Q3.', 'Choose...');
    await page.waitForTimeout(900);
    await shot(page, 'w22-q3-open');
    await clickBelow(page, 'Q3.', 'Cairo');
    await page.waitForTimeout(600);

    // Q4 multi dropdown
    await clickBelow(page, 'Q4.', 'Choose...');
    await page.waitForTimeout(900);
    await shot(page, 'w23-q4-open');
    const bird = await page.locator('text=Bird').count();
    console.log('Bird offered (Red picked, expect 0):', bird);
    await clickBelow(page, 'Q4.', 'Cat');
    await page.waitForTimeout(400);
    // dropdown may stay open for multi
    const dog = page.locator('text=Dog').last();
    if (await dog.count()) { await dog.click().catch(() => { }); await page.waitForTimeout(400); }
    await shot(page, 'w24-q4-picked');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);

    // scroll so Q5..Q7 visible
    await page.locator('text=Q6.').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await shot(page, 'w25-q5-q7');

    // Q5 image choice: click first tile (broken image area)
    const q5 = await page.locator('text=Q5.').first().boundingBox();
    if (q5) await page.mouse.click(q5.x + 90, q5.y + 120);
    await page.waitForTimeout(600);
    console.log('done stage 1');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
