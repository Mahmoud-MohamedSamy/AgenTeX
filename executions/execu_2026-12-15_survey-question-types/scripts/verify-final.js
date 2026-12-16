// node verify-final.js : ONE login — (A) editor re-check for Broken-rule badges; (B) S2 with step screenshots.
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
fs.mkdirSync(OUT, { recursive: true });
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

async function findText(page, text, afterY = -1) {
  for (let k = 0; k < 6; k++) {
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
  const a = await findText(page, anchorText);
  if (!a) throw new Error('anchor missing: ' + anchorText);
  return await clickText2(page, text, a.y - 20);
}
async function bodyHas(page, re) { return re.test((await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ')); }
async function clickNext(page) {
  const b = page.locator('button:has-text("Next"), button:has-text("Submit")').last();
  if (await b.count()) { await b.click(); return true; }
  return false;
}
async function pickSingle(page, qMarker, option) {
  // open by clicking the box (via Choose* placeholder), then click option; screenshot each state
  await clickBelow2(page, qMarker, 'Choose*');
  await page.waitForTimeout(1000);
  await shot(page, 'f-' + qMarker.replace(/\W/g, '') + '-open');
  const leaves = await page.evaluate(() => {
    const out = [];
    const walk = el => { if (el.children.length === 0) { const v = (el.textContent || '').trim(); if (v) out.push(v); } else for (const c of el.children) walk(c); };
    walk(document.body); return out;
  });
  console.log('  leaves with option:', leaves.filter(t => t === option || t.includes(option.slice(0, 4))));
  await clickText2(page, option);
  await page.waitForTimeout(700);
}

(async () => {
  await withSession(async ({ page }) => {
    // ---- (A) editor broken-rule check
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    const broken = await bodyHas(page, /Broken rule/i);
    const logicRules = await findText(page, 'Logic rules*');
    console.log('A: editor Broken-rule badge present:', broken, '| logic badge:', logicRules ? 'yes' : 'no');
    await shot(page, 'f0-editor');
    // inspect Q2's logic panel
    const q2c = await findText(page, 'Q2');
    if (q2c) { await page.mouse.click(q2c.x + 200, q2c.y + 40); await page.waitForTimeout(1500); }
    const dl = await findText(page, 'Display Logic');
    if (dl) { await page.mouse.click(dl.x, dl.y); await page.waitForTimeout(1500); }
    await shot(page, 'f0b-q2-logic-panel');
    const panelText = (await page.innerText('body').catch(()=>'')).replace(/s+/g,' ');
    const i = panelText.indexOf('Display Logic');
    console.log('PANEL SNIPPET:', panelText.slice(i, i + 700));

    // ---- (B) S2 with screenshots
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    await clickBelow2(page, 'Q1.', 'Red'); await page.waitForTimeout(1500);
    await clickBelow2(page, 'Q2.', 'Cheese'); await page.waitForTimeout(800);
    await pickSingle(page, 'Q3.', 'Cairo');
    await shot(page, 'f1-q3-done');
    // Q4 multi
    await pickSingle(page, 'Q4.', 'Cat');
    // reopen + Dog
    const dogThere = await findText(page, 'Dog');
    if (!dogThere) await pickSingle(page, 'Q4.', 'Dog');
    await shot(page, 'f2-q4-done');
    const q5 = await findText(page, 'Q5.');
    if (q5) { await page.mouse.click(q5.x + 120, q5.y + 150); await page.waitForTimeout(600); }
    await clickBelow2(page, 'Q6.', 'Yes'); await page.waitForTimeout(800);
    for (const f of ['Apple', 'Banana', 'Orange']) { try { await clickBelow2(page, 'Q7.', f); } catch (e) { console.log('  rank miss', f); } await page.waitForTimeout(500); }
    await shot(page, 'f3-page1-done');
    await clickNext(page); await page.waitForTimeout(2500);
    const disq = await bodyHas(page, /do not meet the criteria|Disqualif/i);
    console.log('B: disqualified reached:', disq);
    await shot(page, 'f4-after-page1');
    console.log('DONE');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
