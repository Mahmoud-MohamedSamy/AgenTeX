// node bapi.js <method> <path> [bodyJson] : same-origin fetch inside the authenticated app page,
// adding Authorization: Bearer <aw_staging_access_token cookie>.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));

(async () => {
  const [, , method, p, body] = process.argv;
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  const p2 = process.argv[2] || '/api/v1/survey/brands/1b7b8ed1-8a4f-5862-8939-fdd649e6a42f/surveys?view=all&sort=modified&dir=desc&page=1&page_size=20';
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(6000);
  console.log('page:', page.url(), '|', (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ').slice(0, 150));
  const result = await page.evaluate(async ([m, pp, bd]) => {
    const token = document.cookie.split('; ').find(c => c.startsWith('aw_staging_access_token='))?.split('=').slice(1).join('=');
    if (!token) return { status: -2, text: 'no access token cookie; url=' + location.href + ' cookie=' + document.cookie.slice(0, 200) };
    try {
      const res = await fetch(pp, {
        method: m,
        headers: { 'content-type': 'application/json', 'x-app-key': 'survey', authorization: 'Bearer ' + token, accept: 'application/json' },
        body: bd || undefined,
      });
      const text = await res.text();
      return { status: res.status, ct: res.headers.get('content-type'), text };
    } catch (e) { return { status: -1, text: String(e) }; }
  }, [method, p2, body || null]);
  console.log('HTTP', result.status, result.ct || '');
  console.log((result.text || '').slice(0, 10000));
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
