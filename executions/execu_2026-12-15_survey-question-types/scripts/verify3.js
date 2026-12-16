// node verify3.js : ONE session — S3: Blue path, Q6=No -> page2 (Q9 visible + value validations) -> NPS 5 -> End page.
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

async function findText(page, text, afterY = -1) {
  for (let k = 0; k < 8; k++) {
    const found = await page.evaluate(({ t, ay }) => {
      const out = [];
      const walk = (el) => {
        if (el.children.length === 0) {
          const v = (el.textContent || '').trim();
          if (v === t) { const r = el.getBoundingClientRect(); out.push({ x: r.x + r.width / 2, y: r.y + r.height / 2 }); }
        } else for (const c of el.children) walk(c);
      };
      walk(document.body);
      return out.filter(r => r.y > ay);
    }, { t: text, ay: afterY });
    if (found.length) return found[0];
    await page.waitForTimeout(700);
  }
  return null;
}
async function clickText2(page, text, afterY = -1) {
  const p = await findText(page, text, afterY);
  if (!p) throw new Error('text not found: ' + text);
  await page.mouse.click(p.x, p.y);
  return p;
}
async function bodyHas(page, re) { return re.test((await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ')); }
async function clickNext(page) {
  const b = page.locator('button:has-text("Next"), button:has-text("Submit")').last();
  if (await b.count()) { await b.click(); return true; }
  return false;
}
// fill the nth input of given type at/after y
async function fillInput(page, qMarker, index, value) {
  const anchor = (await findText(page, qMarker)) || { y: 0 };
  const done = await page.evaluate(({ m, i, v }) => {
    const inputs = [...document.querySelectorAll('input')].filter(el => {
      const r = el.getBoundingClientRect();
      return r.y > m - 10 && r.width > 40 && ['text', 'number', 'email', 'tel', 'date'].includes(el.type);
    });
    const el = inputs[i];
    if (!el) return false;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }, { m: anchor.y, i: index, v: value });
  console.log(`  fill ${qMarker}[${index}] = ${value}:`, done);
  return done;
}

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);

    // --- page 1: Blue path
    const q1 = await findText(page, 'Q1.');
    await clickText2(page, 'Blue', q1.y); await page.waitForTimeout(1500);
    const q4 = await findText(page, 'Q4.');
    await clickText2(page, 'Choose...', q4.y); await page.waitForTimeout(900);
    const bird = await findText(page, 'Bird', q4.y);
    console.log('S3 Bird option visible (Blue picked, expect true):', !!bird);
    await shot(page, 't01-bird-visible');
    if (bird) { await page.mouse.click(bird.x, bird.y); await page.waitForTimeout(500); }
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    const q3 = await findText(page, 'Q3.');
    await clickText2(page, 'Choose...', q3.y); await page.waitForTimeout(900);
    await clickText2(page, 'Cairo', q3.y); await page.waitForTimeout(500);
    const q6 = await findText(page, 'Q6.');
    await page.locator('text=Q6.').first().scrollIntoViewIfNeeded().catch(() => { });
    await clickText2(page, 'No', (await findText(page, 'Q6.')).y); await page.waitForTimeout(700);
    const q7 = await findText(page, 'Q7.');
    for (const f of ['Apple', 'Banana', 'Orange']) { try { await clickText2(page, f, q7.y); } catch (e) { } await page.waitForTimeout(400); }
    await clickNext(page); await page.waitForTimeout(2500);
    const onP2 = await bodyHas(page, /Text and number|first name/i);
    console.log('S3 reached page 2:', onP2);
    await shot(page, 't02-page2');

    // --- page 2: Q9 visible (Q6=No); validation probes
    const q9 = await findText(page, 'Q9.');
    console.log('S3 Q9 visible (Q6=No, expect true):', !!q9);
    if (q9) { await shot(page, 't03-q9-visible'); }
    // name (valid), age = 12 (invalid probe), email, phone, date, sum
    await fillInput(page, 'Q8.', 0, 'Ali');
    await fillInput(page, 'Q10.', 0, '12');
    await shot(page, 't04-age-invalid');
    await clickNext(page); await page.waitForTimeout(1800);
    const ageErr = await bodyHas(page, /between 18 and 99/i);
    console.log('S3 age 12 blocked with range error (expect true):', ageErr);
    await shot(page, 't05-age-error');
    const stillP2 = await bodyHas(page, /Text and number|first name/i);
    console.log('S3 still on page 2 after invalid age (expect true):', stillP2);
    await fillInput(page, 'Q10.', 0, '25');
    await fillInput(page, 'Q11.', 0, 'test@example.com');
    await fillInput(page, 'Q12.', 0, '+20 100 555 1234');
    await fillInput(page, 'Q13.', 0, '2026-06-15');
    await fillInput(page, 'Q14.', 0, '40');
    await fillInput(page, 'Q14.', 1, '30');
    await fillInput(page, 'Q14.', 2, '30');
    await shot(page, 't06-page2-filled');
    await clickNext(page); await page.waitForTimeout(2500);
    const onP3 = await bodyHas(page, /Rating questions|satisfied|recommend/i);
    console.log('S3 reached page 3:', onP3);
    await shot(page, 't07-page3');

    // --- page 3: NPS = 5 -> End
    const qNps = await findText(page, /How likely/.source ? 'recommend' : 'recommend');
    // click the number 5 under the NPS question
    const nps5 = await page.evaluate(() => {
      const cands = [...document.querySelectorAll('button, [role="radio"], label, span, div')].filter(el => el.children.length === 0 && (el.textContent || '').trim() === '5');
      return cands.map(el => { const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    });
    console.log('NPS "5" click targets:', nps5.length);
    if (nps5.length) { await page.mouse.click(nps5[0].x, nps5[0].y); await page.waitForTimeout(800); }
    await shot(page, 't08-nps5');
    // answer remaining required ratings
    for (const [m, val] of [['satisfied overall', '3'], ['Rate our service', null], ['feel today', null], ['support', '4'], ['easy', '4'], ['slider', null]]) {
      const anchor = await findText(page, m.length > 12 ? m.slice(0, 12) : m).catch(() => null);
    }
    await clickNext(page); await page.waitForTimeout(2500);
    const blocked2 = await bodyHas(page, /requires an answer/i);
    console.log('S3 page3 required blocked (means ratings still required):', blocked2);
    await shot(page, 't09-page3-maybe-blocked');
    console.log('S3 done');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
