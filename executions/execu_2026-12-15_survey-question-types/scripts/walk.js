// node walk.js : walk the Preview and verify logic + validation with screenshots.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

async function pickRadio(page, label) {
  const loc = page.locator(`label:has-text("${label}")`).first();
  if (await loc.count()) { await loc.click(); return; }
  await page.locator(`text="${label}"`).first().click();
}
async function pickDropdown(page, qtext, option) {
  // find the select near the question text
  const qblock = page.locator('div', { hasText: qtext }).last();
  const sel = page.locator('select').first();
  if (await sel.count()) { try { await sel.selectOption({ label: option }); return; } catch (e) {} }
  // custom dropdown: click then choose
  await page.locator('text=Choose...').first().click();
  await page.waitForTimeout(800);
  await page.locator(`text=${option}`).last().click();
}

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    await shot(page, 'w01-start');

    // --- display logic: Q2 hidden before answering; appears after Red
    const q2Before = await page.locator('text=Q2.').count();
    console.log('Q2 visible before answer:', q2Before);
    await pickRadio(page, 'Red');
    await page.waitForTimeout(1200);
    const q2After = await page.locator('text=Toppings you like').count();
    console.log('Q2 visible after Red:', q2After);
    await shot(page, 'w02-after-red');

    // Q2: pick Cheese; Q4 should NOT show Bird (Red != Blue)
    await pickRadio(page, 'Cheese');
    await page.waitForTimeout(800);
    await pickDropdown(page, 'Pick a city', 'Cairo');
    await page.waitForTimeout(800);
    // Q4 multi dropdown
    await shot(page, 'w03-before-q4');
    await page.locator('text=Animals you like').locator('..').locator('text=Choose...').first().click().catch(() => page.locator('text=Choose...').nth(1).click());
    await page.waitForTimeout(1000);
    await shot(page, 'w04-q4-open');
    const birdVisible = await page.locator('text=Bird').count();
    console.log('Bird option offered (Red picked, expect 0):', birdVisible);
    // close dropdown
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
