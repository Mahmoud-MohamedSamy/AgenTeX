// node learn3.js : carefully set Q1 text + required + custom message; screenshot each step.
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
    // select Q1 in the canvas
    await page.locator('text=Untitled question').first().click();
    await page.waitForTimeout(2000);
    await page.screenshot({ path: OUT + '/20-q1-selected.png' });
    // question text area in the inspector
    const qt = page.locator('text=Question text').locator('..').locator('textarea').first();
    console.log('qtext boxes:', await qt.count());
    await qt.fill('Pick a colour');
    await page.waitForTimeout(1500);
    await page.screenshot({ path: OUT + '/21-q1-text.png' });
    // Required toggle: switch next to "Required" label
    const reqSwitch = page.locator('text=Required').first().locator('..').locator('button, [role="switch"]').first();
    console.log('req switch:', await reqSwitch.count());
    if (await reqSwitch.count()) await reqSwitch.click();
    else await page.locator('text=Required').first().click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: OUT + '/22-q1-required.png' });
    console.log('PUTs so far:', n);
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
