const id = require('fs').readFileSync(require('path').resolve('out/p4-id.txt'), 'utf8').trim();
await go(`/modules/a9d87b62-b704-4c2e-b2d5-1b745d7c2065/records/${id}`); await sleep(6000);
await shot('u5-record'); await shot('u5-record-full', { fullPage: true });
const t = await text();
log('empty-fields lines: ' + JSON.stringify(t.split('\n').filter(l => /empty field/i.test(l))));
log('buttons: ' + JSON.stringify((await page.locator('button:visible').allInnerTexts()).map(x => x.trim()).filter(Boolean).slice(0, 40)));
return t.slice(0, 1500);
