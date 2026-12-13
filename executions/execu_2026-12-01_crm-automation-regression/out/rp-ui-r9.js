const P = require('path').join(process.cwd(), 'evidence', 'plane'); const ID = process.env.REC, SHOT = process.env.SHOT;
const box = async (re) => page.evaluate(src => { const rx = new RegExp(src, 'i'); const els = [...document.querySelectorAll('span,div,p,button,a,h1')].filter(e => rx.test((e.innerText || '').trim()) && (e.innerText || '').trim().length < 160); els.sort((a, b) => a.innerText.length - b.innerText.length); const e = els[0]; if (e) { e.style.outline = '3px solid red'; e.style.outlineOffset = '3px'; } return e ? e.innerText.slice(0, 90) : null; }, re.source);
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + ID); await sleep(10000);
const t = await text(); log((t.match(/[^\n]*(review|Review|Frozen|Unreviewed|unreviewed|Rejected|rejected|Resubmit)[^\n]*/g) || []).slice(0, 12));
log('boxed', await box(/^(Unreviewed — awaiting an admin decision|Rejected|Review rejected|Pending for Review|Needs correction.*)$/), await box(/released|rejected by|Resubmit/), await box(/^QA REG RP/));
await page.screenshot({ path: P + '/' + SHOT }); return 1;
