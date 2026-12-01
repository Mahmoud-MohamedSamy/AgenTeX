const pw = require('../../../node_modules/playwright-core'); const http = require('http'); const fs = require('fs'); const path = require('path');
const srv = http.createServer((q, s) => { s.writeHead(200, { 'content-type': 'text/html' }); s.end(fs.readFileSync(path.join(__dirname, '../widget-test/index.html'))); }).listen(8787);
(async () => {
  const b = await pw.chromium.launch({ headless: true, channel: 'msedge' }); const page = await (await b.newContext({ viewport: { width: 1280, height: 860 } })).newPage();
  const errs = []; page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); }); page.on('response', r => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url().slice(0, 140)); });
  for (const url of ['http://localhost:8787/', 'file:///' + path.resolve(__dirname, '../widget-test/index.html').split(path.sep).join('/')]) {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 }); await page.waitForTimeout(5000);
    console.log(url.slice(0, 30), 'status:', await page.textContent('#status'), '| frames:', page.frames().map(f => f.url().slice(0, 70)).filter(u => /taviportal/.test(u)));
    if (url.startsWith('http')) { await page.screenshot({ path: 'evidence/wt-page.png' }); }
  }
  console.log('errors:', errs.slice(0, 10)); await b.close(); srv.close();
})().catch(e => { console.error('ERR', e.message); srv.close(); process.exit(1); });
