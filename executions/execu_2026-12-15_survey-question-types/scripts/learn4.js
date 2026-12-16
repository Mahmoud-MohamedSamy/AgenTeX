// node learn4.js : custom required message; Number Q with min/max; Display Logic; Answer Display Logic; page skip rule.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../learn';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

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
    console.log("step: click Q1"); console.log("body:", (await page.innerText("body").catch(()=>"")).replace(/s+/g," ").slice(0,300)); await page.screenshot({path: require("path").join(__dirname, "../learn/40-before-q1-click.png")}); await page.mouse.click(887, 443); console.log("ok: Q1 clicked");
    await page.waitForTimeout(2000);

    // 1) custom required message (field appears under Required toggle)
    console.log("step: msg"); const msg = page.locator('text=Custom error message').locator('..').locator('input, textarea').first();
    console.log('msg field:', await msg.count());
    if (await msg.count()) await msg.fill('Please pick a colour to continue.');
    await page.waitForTimeout(13000);
    await shot(page, '30-msg');

    // 2) add Number question with min/max
    console.log("step: number"); await page.locator("button:has-text(\"Number\")").first().click().catch(() => page.locator("text=Number").first().click()); console.log("ok: number added");
    await page.waitForTimeout(3000);
    await page.locator('text=Question text').locator('..').locator('textarea').first().fill('Your age');
    await page.waitForTimeout(1200);
    console.log("step: validation tab"); await page.locator("button:has-text(\"Validation\")").first().click(); console.log("ok: validation tab");
    await page.waitForTimeout(1500);
    await shot(page, '31-number-validation');
    for (const [label, val] of [['Smallest value', '18'], ['Largest value', '99']]) {
      const box = page.locator(`text=${label}`).locator('..').locator('input').first();
      console.log(label, await box.count());
      if (await box.count()) await box.fill(val);
    }
    await page.waitForTimeout(13000);
    await shot(page, '32-number-done');

    // 3) Display logic: add choice_many Q3 shown only if Q1 = Option 2
    await page.locator('button:has-text("Multiple Choice (Many Answers)")').first().click().catch(() => page.locator('text=Multiple Choice (Many Answers)').first().click());
    await page.waitForTimeout(3000);
    await page.locator('text=Question text').locator('..').locator('textarea').first().fill('Toppings you like');
    await page.waitForTimeout(1200);
    await page.locator('button:has-text("Display Logic")').first().click();
    await page.waitForTimeout(1500);
    await shot(page, '33-display-logic');
    console.log('PUTs so far:', n);
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
