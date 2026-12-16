// node verify2.js : ONE session — walk Preview scenarios and capture evidence.
// S1: empty required Q1 -> click Next -> expect inline error.
// S2: full page 1 with Q6=Yes -> expect Disqualified page.
// S3: restart, Blue path, Q6=No, page 2 quick, NPS=5 -> expect End page. Also Q9 visible (Q6=No) and Bird option visible (Blue).
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

async function findText(page, text, afterY = -1) {
  for (let k = 0; k < 8; k++) {
    const found = await page.evaluate(({t, ay}) => {
      const out = [];
      const walk = (el) => {
        if (el.children.length === 0) {
          const v = (el.textContent || '').trim();
          const match = t.endsWith('*') ? v.startsWith(t.slice(0, -1)) : v === t;
          if (match) { const r = el.getBoundingClientRect(); if (r.width>0) out.push({ x: r.x + r.width / 2, y: r.y + r.height / 2 }); }
        } else for (const c of el.children) walk(c);
      };
      walk(document.body);
      return out.filter(r => r.y > ay);
    }, {t: text, ay: afterY});
    if (found.length) return found[0];
    await page.waitForTimeout(700);
  }
  return null;
}
async function clickBelow2(page, anchorText, text) {
  for (let k = 0; k < 6; k++) {
    const a = await findText(page, anchorText);
    if (a) { try { return await clickText2(page, text, a.y - 20); } catch (e) {} }
    await page.waitForTimeout(700);
  }
  throw new Error('clickBelow2 failed: ' + anchorText + ' / ' + text);
}
async function clickText2(page, text, afterY = -1) {
  const p = await findText(page, text, afterY);
  if (!p) throw new Error('text not found: ' + text);
  await page.mouse.click(p.x, p.y);
  return p;
}


async function bbClick(page, bb, dx = 0, dy = 0) { await page.mouse.click(bb.x + bb.width / 2 + dx, bb.y + bb.height / 2 + dy); }
async function clickOpt(page, qMarker, label) {
  // click the option labelled `label` that sits below the question marker text
  const anchor = await page.locator(`text=${qMarker}`).first().boundingBox();
  const locs = page.locator(`text=${label}`);
  for (let i = 0; i < await locs.count(); i++) {
    const bb = await locs.nth(i).boundingBox().catch(() => null);
    if (bb && bb.y > anchor.y - 10 && bb.y < anchor.y + 320) { await bbClick(page, bb); return true; }
  }
  return false;
}
async function answerChoice(page, qMarker, labels) {
  for (const l of labels) { const ok = await clickOpt(page, qMarker, l); console.log(`  ${qMarker} -> ${l}:`, ok); await page.waitForTimeout(500); }
}
async function openDropdownUnder(page, qMarker) {
  const anchor = await page.locator(`text=${qMarker}`).first().boundingBox();
  const locs = page.locator('text=Choose...');
  for (let i = 0; i < await locs.count(); i++) {
    const bb = await locs.nth(i).boundingBox().catch(() => null);
    if (bb && bb.y > anchor.y && bb.y < anchor.y + 300) { await bbClick(page, bb); return true; }
  }
  return false;
}
async function pickFromOpen(page, label) {
  const locs = page.locator(`text=${label}`);
  for (let i = await locs.count() - 1; i >= 0; i--) {
    const bb = await locs.nth(i).boundingBox().catch(() => null);
    if (bb) { await bbClick(page, bb); return true; }
  }
  return false;
}
async function bodyHas(page, re) { return re.test((await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ')); }
async function clickNext(page) {
  const b = page.locator('button:has-text("Next"), button:has-text("Submit")').last();
  if (await b.count()) { await b.click(); return true; }
  return false;
}

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    await shot(page, 's00-start');

    // ---- S1: required validation on empty Q1
    await clickNext(page);
    await page.waitForTimeout(1500);
    const blocked = await bodyHas(page, /Pick a colour to continue|requires an answer|answer is required/i);
    console.log('S1 required-error shown:', blocked);
    await shot(page, 's01-required-blocked');

    // ---- S2: answer page 1, Q6 = Yes -> Disqualified
    await page.waitForTimeout(2000);
    await clickBelow2(page, 'Q1.', 'Red'); await page.waitForTimeout(1500);
    await clickBelow2(page, 'Q2.', 'Cheese'); await page.waitForTimeout(800);
    await clickBelow2(page, 'Q3.', 'Choose*'); await page.waitForTimeout(900);
    await shot(page, 's02-q3-open');
    await clickBelow2(page, 'Q3.', 'Cairo'); await page.waitForTimeout(700);
    await clickBelow2(page, 'Q4.', 'Choose*'); await page.waitForTimeout(900);
    await shot(page, 's03-q4-open-red');
    console.log('  Bird visible (expect false):', !!(await findText(page, 'Bird')));
    for (const animal of ['Cat', 'Dog']) {
      const there = await page.evaluate((t) => {
        let found = false;
        const walk = el => { if (el.children.length === 0) { if ((el.textContent||'').trim() === t) found = true; } else for (const c of el.children) walk(c); };
        walk(document.body); return found;
      }, animal);
      if (!there) { await clickBelow2(page, 'Q4.', 'Choose*'); await page.waitForTimeout(900); }
      await clickBelow2(page, 'Q4.', animal);
      await page.waitForTimeout(600);
    }
    await shot(page, 's04-q4-picked');
    await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    // Q5 image (optional question)
    const q5 = await findText(page, 'Q5.');
    if (q5) { await page.mouse.click(q5.x + 120, q5.y + 150); await page.waitForTimeout(600); }
    await clickBelow2(page, 'Q6.', 'Yes'); await page.waitForTimeout(700);
    await shot(page, 's05-q6-yes');
    await clickBelow2(page, 'Q7.', 'Apple'); await page.waitForTimeout(500);
    await clickBelow2(page, 'Q7.', 'Banana'); await page.waitForTimeout(500);
    await clickBelow2(page, 'Q7.', 'Orange'); await page.waitForTimeout(500);
    await shot(page, 's06-ranking-answered');
    await clickNext(page);
    await page.waitForTimeout(2500);
    const disq = await bodyHas(page, /do not meet the criteria|Disqualif/i);
    console.log('S2 disqualified reached:', disq);
    await shot(page, 's07-after-page1');
    console.log('S2 done');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
