const pw = require('../../../node_modules/playwright-core'); const http = require('http'); const fs = require('fs'); const path = require('path');
const srv = http.createServer((q, s) => { s.writeHead(200, { 'content-type': 'text/html' }); s.end(fs.readFileSync(path.join(__dirname, '../widget-test/index.html'))); }).listen(8787);
(async () => {
  const b = await pw.chromium.launch({ headless: true, channel: 'msedge' }); const page = await (await b.newContext({ viewport: { width: 1280, height: 860 } })).newPage();
  await page.goto('http://localhost:8787/', { waitUntil: 'networkidle' }); await page.waitForTimeout(4000);
  console.log('added:', await page.evaluate(() => [...document.body.children].filter(e => !['HEADER', 'MAIN', 'SCRIPT'].includes(e.tagName)).map(e => e.tagName + '#' + e.id + '.' + e.className + ' shadow=' + !!e.shadowRoot)));
  await page.mouse.click(1230, 811); await page.waitForTimeout(5000);
  console.log('frames:', page.frames().map(f => f.url().replace(/hw1\.[^/?#]+/, 'KEY').slice(0, 90)).filter(u => /taviportal/.test(u)));
  console.log('status:', await page.textContent('#status')); await page.screenshot({ path: 'evidence/wt-open.png' });
  await b.close(); srv.close();
})().catch(e => { console.error('ERR', e.message); srv.close(); process.exit(1); });
