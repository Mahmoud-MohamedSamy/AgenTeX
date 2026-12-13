const M = '841043e1-c078-41f9-8d6e-dfd61bee45c3', RT2 = 'c02d84c1-f16a-494b-a123-e01eb2bdb02e', CTRL = '06ea7d6e-0e00-44ab-9a76-87bf1a9d75fd'; const o = {};
const mark = async (re, color = '#e11d48') => page.evaluate(([src, c]) => { const rx = new RegExp(src, 'i'); const all = [...document.querySelectorAll('body *')].filter(e => e.children.length < 4 && rx.test(e.innerText || '') && e.offsetParent); all.sort((a, b) => (a.innerText.length - b.innerText.length)); const n = all.slice(0, 1); n.forEach(e => { e.style.outline = '3px solid ' + c; e.style.outlineOffset = '3px'; e.scrollIntoView({ block: 'center' }); }); return n.length; }, [re, color]);
const shotTo = async n => { await page.screenshot({ path: require('path').resolve('evidence/plane/' + n) }); log('saved ' + n); };
// 1. rt2 overview with Title empty
await page.goto(H + `/modules/${M}/records/${RT2}`, { waitUntil: 'domcontentloaded' }); await page.getByText('Lead Information').first().waitFor({ timeout: 120000 }); await sleep(3000);
const se = page.getByText(/Show \d+ empty fields/).first(); if (await se.count()) { await se.click(); await sleep(1500); }
o.rt2Title = await mark('^\s*TITLE\s*$'); await sleep(500);
await shotTo('NDC-3397-rt2-title-empty.png');
// rt2 timeline
await page.getByText('Timeline', { exact: true }).first().click(); await sleep(6000);
o.rt2Tl = await page.evaluate(() => { let k = 0; [...document.querySelectorAll('body *')].filter(e => e.children.length < 3 && /through Transition/i.test(e.innerText || '') && e.offsetParent).slice(0, 4).forEach(e => { e.style.outline = '3px solid #e11d48'; e.style.outlineOffset = '2px'; k++; }); const f = [...document.querySelectorAll('body *')].find(e => /through Transition/i.test(e.innerText || '') && e.children.length < 3); if (f) f.scrollIntoView({ block: 'center' }); return k; });
await sleep(800); await shotTo('NDC-3397-rt2-timeline.png');
o.rt2TimelineLines = (await text()).split(String.fromCharCode(10)).filter(l => /Transition|Blueprint|Title/i.test(l)).slice(0, 10);
// 2. control lead with Title set
await page.goto(H + `/modules/${M}/records/${CTRL}`, { waitUntil: 'domcontentloaded' }); await page.getByText('Lead Information').first().waitFor({ timeout: 120000 }); await sleep(3000);
o.ctrlTitle = await mark('^\s*QA REG BP19 WF ran\s*$'); await sleep(500);
await shotTo('NDC-3397-ctrl-title-set.png');
await page.getByText('Timeline', { exact: true }).first().click(); await sleep(6000);
o.ctrlTl = await mark('QA REG BP19 WF ran'); await sleep(500); await shotTo('NDC-3397-ctrl-timeline.png');
o.ctrlTimelineLines = (await text()).split(String.fromCharCode(10)).filter(l => /Title|workflow|Description/i.test(l)).slice(0, 8);
return o;
