// node diag-q4.js : focus only on Q4 multi-dropdown behavior.
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../verify';
const SURVEY = '3dbde4d7-e738-4017-b818-838e3fd85a38';
const BRAND = '1b7b8ed1-8a4f-5862-8939-fdd649e6a42f';
const shot = (p, n) => p.screenshot({ path: `${OUT}/${n}.png` });

async function findText(page, text, afterY = -1) {
  const found = await page.evaluate(({ t, ay }) => {
    const out = [];
    const walk = (el) => {
      if (el.children.length === 0) {
        const v = (el.textContent || '').trim();
        const match = t.endsWith('*') ? v.startsWith(t.slice(0, -1)) : v === t;
        if (match) { const r = el.getBoundingClientRect(); if (r.width > 0) out.push({ x: r.x + r.width / 2, y: r.y + r.height / 2, v }); }
      } else for (const c of el.children) walk(c);
    };
    walk(document.body);
    return out.filter(r => r.y > ay);
  }, { t: text, ay: afterY });
  return found[0] || null;
}
async function clickText2(page, text, afterY = -1) {
  const p = await findText(page, text, afterY);
  if (!p) throw new Error('text not found: ' + text);
  await page.mouse.click(p.x, p.y);
  return p;
}
const leaves = page => page.evaluate(() => {
  const out = [];
  const walk = el => { if (el.children.length === 0) { const v = (el.textContent || '').trim(); if (v) out.push(v); } else for (const c of el.children) walk(c); };
  walk(document.body); return out;
});

(async () => {
  await withSession(async ({ page }) => {
    await page.goto(`https://staging-survey.taviportal.com/editor/${SURVEY}/build?brand=${BRAND}&preview=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(9000);
    const q1 = await findText(page, 'Q1.');
    await clickText2(page, 'Red', q1.y); await page.waitForTimeout(1500);
    const a4 = () => findText(page, 'Q4.');
    const anchor = await a4();
    console.log('Q4 anchor:', anchor);
    await clickText2(page, 'Choose*', anchor.y - 20); await page.waitForTimeout(1000);
    console.log('after open, Dog present:', !!(await findText(page, 'Dog')));
    await shot(page, 'd1-q4-open');
    await clickText2(page, 'Cat', anchor.y - 20); await page.waitForTimeout(1000);
    await shot(page, 'd2-after-cat');
    console.log('after Cat: Dog present:', !!(await findText(page, 'Dog')), '| Choose present:', !!(await findText(page, 'Choose*')));
    console.log('leaves near Q4:', (await leaves(page)).filter(t => /hoose|Cat|Dog|Bird/.test(t)));
    // try clicking the Q4 box by its arrow/chevron instead of text
    const box = await page.evaluate((ay) => {
      const els = [...document.querySelectorAll('div,button,[role="combobox"]')];
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.width > 100 && r.width < 500 && r.height > 30 && r.height < 80 && r.y > ay && r.y < ay + 150) {
          return { x: r.x + r.width - 20, y: r.y + r.height / 2 };
        }
      }
      return null;
    }, anchor.y);
    console.log('box arrow target:', box);
    if (box) { await page.mouse.click(box.x, box.y); await page.waitForTimeout(1000); }
    console.log('after arrow click: Dog present:', !!(await findText(page, 'Dog')));
    await shot(page, 'd3-after-reopen');
    const anchor2 = await a4();
    if (await findText(page, 'Dog')) { await clickText2(page, 'Dog', anchor2.y - 20); await page.waitForTimeout(800); }
    await shot(page, 'd4-final');
    console.log('final Dog picked? leaves:', (await leaves(page)).filter(t => /hoose|Cat|Dog/.test(t)));
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
