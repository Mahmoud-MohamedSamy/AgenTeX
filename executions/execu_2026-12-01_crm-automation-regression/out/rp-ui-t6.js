const P = require('path').join(process.cwd(), 'evidence', 'plane'); const ID = process.env.REC, SHOT = process.env.SHOT;
const box = async (re) => page.evaluate(src => { const rx = new RegExp(src); const els = [...document.querySelectorAll('span,div,p,button,a,h1,h2,h3')].filter(e => rx.test((e.innerText || '').trim()) && (e.innerText || '').trim().length < 140); els.sort((a, b) => a.innerText.length - b.innerText.length); const e = els[0]; if (e) { e.style.outline = '3px solid red'; e.style.outlineOffset = '3px'; } return e ? e.innerText.slice(0, 80) : null; }, re.source);
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + ID); await sleep(9000);
const t = await text(); log((t.match(/[^\n]*(review|Review|Frozen|Unreviewed|unreviewed|Reject|Approve|Locked|locked)[^\n]*/g) || []).slice(0, 15));
log('boxed', await box(/^(Unreviewed|Pending for Review|Rejected|Review rejected|Rejected for review|Review Rejected)$/i), await box(/^Frozen while under review/), await box(/^QA REG RP/), await box(/^The review process was deactivated/), await box(/rejected|Resubmit/i));
await page.screenshot({ path: P + '/' + SHOT }); log('shot');
return 1;
