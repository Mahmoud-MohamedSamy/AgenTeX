// node verify-all.js : ONE login — S2 finish (Q4 picks, Q6=Yes -> Disqualified), Restart, S3 (Blue, page2 validations, NPS=5 -> End).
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
          const match = t.endsWith('*') ? v.startsWith(t.slice(0, -1)) : v === t;
          if (match) { const r = el.getBoundingClientRect(); if (r.width > 0) out.push({ x: r.x + r.width / 2, y: r.y + r.height / 2 }); }
        } else for (const c of el.children) walk(c);
      };
      walk(document.body);
      return out.filter(r => r.y > ay);
    }, { t: text, ay: afterY });
    if (found.length) return found[0];
    await page.waitForTimeout(600);
  }
  return null;
}
async function clickText2(page, text, afterY = -1) {
  const p = await findText(page, text, afterY);
  if (!p) throw new Error('text not found: ' + text);
  await page.mouse.click(p.x, p.y);
  return p;
}
async function clickBelow2(page, anchorText, text) {
  for (let k = 0; k < 6; k++) {
    const a = await findText(page, anchorText);
    if (a) { try { return await clickText2(page, text, a.y - 20); } catch (e) { } }
    await page.waitForTimeout(600);
  }
  throw new Error('clickBelow2 failed: ' + anchorText + ' / ' + text);
}
// click the combobox rectangle below an anchor (right edge = arrow)
async function clickBoxBelow(page, anchorText) {
  for (let k = 0; k < 6; k++) {
    const a = await findText(page, anchorText);
    if (!a) { await page.waitForTimeout(600); continue; }
    const box = await page.evaluate((ay) => {
      const els = [...document.querySelectorAll('div,button,[role="combobox"]')];
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.width > 100 && r.width < 520 && r.height > 30 && r.height < 90 && r.y > ay && r.y < ay + 160) {
          return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
        }
      }
      return null;
    }, a.y);
    if (box) { await page.mouse.click(box.x, box.y); return; }
    await page.waitForTimeout(600);
  }
  throw new Error('clickBoxBelow failed: ' + anchorText);
}
async function bodyHas(page, re) { return re.test((await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ')); }
async function clickNext(page) {
  const b = page.locator('button:has-text("Next"), button:has-text("Submit")').last();
  if (await b.count()) { await b.click(); return true; }
  return false;
}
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
async function restart(page) {
  const b = page.locator('button:has-text("Restart")').first();
  if (await b.count()) { await b.click(); await page.waitForTimeout(2500); }
}
async function pickMulti(page, qMarker, options) {
  await clickBoxBelow(page, qMarker);
  await page.waitForTimeout(900);
  for (const o of options) {
    if (!(await findText(page, o))) { await clickBoxBelow(page, qMarker); await page.waitForTimeout(900); }
    await clickBelow2(page, qMarker, o);
    await page.waitForTimeout(600);
  }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
}

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);

    // ---------- S2: page 1 with Q6=Yes -> Disqualified
    await clickBelow2(page, 'Q1.', 'Red'); await page.waitForTimeout(1500);
    await clickBelow2(page, 'Q2.', 'Cheese'); await page.waitForTimeout(800);
    await clickBoxBelow(page, 'Q3.'); await page.waitForTimeout(900);
    await clickBelow2(page, 'Q3.', 'Cairo'); await page.waitForTimeout(700);
    await pickMulti(page, 'Q4.', ['Cat', 'Dog']);
    await shot(page, 's04-q4-picked');
    const q5 = await findText(page, 'Q5.');
    if (q5) { await page.mouse.click(q5.x + 120, q5.y + 150); await page.waitForTimeout(600); }
    await clickBelow2(page, 'Q6.', 'Yes'); await page.waitForTimeout(800);
    await shot(page, 's05-q6-yes');
    for (const f of ['Apple', 'Banana', 'Orange']) { try { await clickBelow2(page, 'Q7.', f); } catch (e) { console.log('  rank miss', f); } await page.waitForTimeout(500); }
    await shot(page, 's06-ranking');
    await clickNext(page); await page.waitForTimeout(2500);
    const disq = await bodyHas(page, /do not meet the criteria|Disqualif/i);
    console.log('S2 disqualified reached:', disq);
    await shot(page, 's07-disqualified');

    // ---------- S3: restart, Blue path, Q6=No -> page 2 validations -> NPS 5 -> End
    await restart(page);
    await clickBelow2(page, 'Q1.', 'Blue'); await page.waitForTimeout(1500);
    await clickBoxBelow(page, 'Q4.'); await page.waitForTimeout(1000);
    const bird = await findText(page, 'Bird');
    console.log('S3 Bird visible (Blue, expect true):', !!bird);
    await shot(page, 't01-bird-visible');
    if (bird) { const b = await findText(page, 'Bird'); if (b) { await page.mouse.click(b.x, b.y); await page.waitForTimeout(600); } }
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    await clickBoxBelow(page, 'Q3.'); await page.waitForTimeout(900);
    await clickBelow2(page, 'Q3.', 'Cairo'); await page.waitForTimeout(600);
    await clickBelow2(page, 'Q6.', 'No'); await page.waitForTimeout(800);
    for (const f of ['Apple', 'Banana', 'Orange']) { try { await clickBelow2(page, 'Q7.', f); } catch (e) { } await page.waitForTimeout(400); }
    await clickNext(page); await page.waitForTimeout(2500);
    console.log('S3 reached page 2:', await bodyHas(page, /first name/i));
    const q9 = await findText(page, 'Q9.');
    console.log('S3 Q9 visible (Q6=No, expect true):', !!q9);
    if (q9) await shot(page, 't02-q9-visible');
    // validation probes
    await fillInput(page, 'Q8.', 0, 'Ali');
    await fillInput(page, 'Q10.', 0, '12');
    await clickNext(page); await page.waitForTimeout(1800);
    const ageErr = await bodyHas(page, /between 18 and 99/i);
    console.log('S3 age 12 blocked with range message (expect true):', ageErr);
    await shot(page, 't03-age-error');
    console.log('S3 still on page 2:', await bodyHas(page, /first name/i));
    await fillInput(page, 'Q10.', 0, '25');
    await fillInput(page, 'Q11.', 0, 'test@example.com');
    await fillInput(page, 'Q12.', 0, '+20 100 555 1234');
    await fillInput(page, 'Q13.', 0, '2026-06-15');
    await fillInput(page, 'Q14.', 0, '40');
    await fillInput(page, 'Q14.', 1, '30');
    await fillInput(page, 'Q14.', 2, '30');
    await shot(page, 't04-page2-filled');
    await clickNext(page); await page.waitForTimeout(2500);
    console.log('S3 reached page 3:', await bodyHas(page, /recommend/i));
    await shot(page, 't05-page3');
    // answer ratings: click option 5 for NPS and 3/4s for others by clicking number chips under each question
    async function clickNumBelow(marker, num) {
      const a = await findText(page, marker);
      if (!a) return false;
      const targets = await page.evaluate(({ ay, n }) => {
        const out = [];
        const walk = el => {
          if (el.children.length === 0) {
            if ((el.textContent || '').trim() === String(n)) { const r = el.getBoundingClientRect(); if (r.width) out.push({ x: r.x + r.width / 2, y: r.y + r.height / 2 }); }
          } else for (const c of el.children) walk(c);
        };
        walk(document.body);
        return out.filter(r => r.y > ay - 20 && r.y < ay + 220);
      }, { ay: a.y, n: num });
      if (targets.length) { await page.mouse.click(targets[0].x, targets[0].y); return true; }
      return false;
    }
    for (const [m, n] of [['satisfied overall', 3], ['Rate our service', 3], ['feel today', 3], ['recommend', 5], ['support', 4], ['easy', 4]]) {
      const ok = await clickNumBelow(m, n); console.log(`  rating ${m}=${n}:`, ok); await page.waitForTimeout(500);
    }
    // slider: try clicking middle of slider track
    const sl = await page.evaluate(() => {
      const el = document.querySelector('input[type="range"]');
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: r.x + r.width * 0.5, y: r.y + r.height / 2 };
    });
    if (sl) { await page.mouse.click(sl.x, sl.y); console.log('  slider clicked'); }
    await shot(page, 't06-page3-answered');
    await clickNext(page); await page.waitForTimeout(2500);
    const ended = await bodyHas(page, /Thank you|recorded/i) && !(await bodyHas(page, /requires an answer/i));
    console.log('S3 END page reached after NPS 5 (expect true):', ended);
    await shot(page, 't07-final');
    console.log('ALL DONE');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
