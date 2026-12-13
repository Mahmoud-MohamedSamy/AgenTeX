const P = require('path').join(process.cwd(), 'evidence', 'plane'); const ID = process.env.REC;
const box = async (re) => page.evaluate(src => { const rx = new RegExp(src); const els = [...document.querySelectorAll('span,div,p,button,a,h1,li')].filter(e => rx.test((e.innerText || '').trim()) && (e.innerText || '').trim().length < 160); els.sort((a, b) => a.innerText.length - b.innerText.length); const e = els[0]; if (e) { e.style.outline = '3px solid red'; e.style.outlineOffset = '3px'; } return e ? e.innerText.slice(0, 100) : null; }, re.source);
await go('/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/' + ID); await sleep(8000);
await page.getByText('Timeline', { exact: true }).first().click(); await sleep(6000);
log(await box(/^Full Name was updated from QA REG XQ RR 13 plain/), await box(/submitted for review/));
await page.screenshot({ path: P + '/retest-NDC-3399-timeline-rename.png' }); log('shot'); return 1;
