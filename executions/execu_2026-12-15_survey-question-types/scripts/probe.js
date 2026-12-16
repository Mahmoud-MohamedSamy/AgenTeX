// node probe.js : inspect storage + try authenticated fetch variants.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));

(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(6000);
  const storage = await page.evaluate(() => {
    const ls = {}, ss = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = String(localStorage.getItem(k)).slice(0, 120); }
    for (let i = 0; i < sessionStorage.length; i++) { const k = sessionStorage.key(i); ss[k] = String(sessionStorage.getItem(k)).slice(0, 120); }
    return { ls, ss };
  });
  console.log('localStorage:', JSON.stringify(storage.ls, null, 1));
  console.log('sessionStorage:', JSON.stringify(storage.ss, null, 1));
  // find a request header sample: watch a fetch with Authorization
  const probe = await page.evaluate(async () => {
    const out = [];
    const tokenKeys = Object.keys(localStorage).filter(k => /token|auth|jwt|access/i.test(k));
    for (const k of tokenKeys) {
      const t = localStorage.getItem(k);
      try {
        const r = await fetch('/api/v1/surveys?limit=5', { headers: { authorization: 'Bearer ' + t, accept: 'application/json' } });
        out.push(k + ' -> ' + r.status + ' ' + (await r.text()).slice(0, 200));
      } catch (e) { out.push(k + ' -> ERR ' + e.message); }
    }
    return out;
  });
  probe.forEach(x => console.log(x));
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
