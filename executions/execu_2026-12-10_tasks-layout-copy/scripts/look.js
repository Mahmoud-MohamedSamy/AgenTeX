const path = require('path'); const pw = require(path.resolve(__dirname, '../../../node_modules/playwright-core'));
const url = 'file:///' + path.resolve(__dirname, '../report/index.html').split(path.sep).join('/');
(async () => {
  const b = await pw.chromium.launch({ channel: 'msedge' });
  for (const [w, n] of [[1280, 'wide'], [400, 'phone']]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } }); await p.goto(url); await p.waitForTimeout(1500);
    await p.screenshot({ path: path.resolve(__dirname, '../out/look-' + n + '.png') });
    console.log(n, 'scrollWidth', await p.evaluate(() => document.documentElement.scrollWidth));
  }
  await b.close();
})();
