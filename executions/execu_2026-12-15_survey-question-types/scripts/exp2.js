const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(7000);
  const r = await page.evaluate(async () => {
    const t = document.cookie.split('; ').find(c => c.startsWith('aw_staging_access_token='))?.split('=').slice(1).join('=');
    const out = [];
    async function tf(label, url, init = {}) {
      try {
        const res = await fetch(url, { ...init, headers: { 'x-app-key': 'survey', authorization: 'Bearer ' + t, accept: 'application/json', ...(init.headers || {}) } });
        const hs = {}; res.headers.forEach((v, k) => hs[k] = v);
        const txt = await res.text();
        out.push(label + ': status=' + res.status + ' type=' + res.type + ' url=' + res.url + ' ct=' + (hs['content-type'] || '') + ' loc=' + (hs['location'] || '') + ' body=' + txt.slice(0, 120).replace(/\n/g, ' '));
      } catch (e) { out.push(label + ': ERR ' + e.message); }
    }
    await tf('noq', '/api/v1/survey/brands/1b7b8ed1-8a4f-5862-8939-fdd649e6a42f/surveys');
    await tf('q', '/api/v1/survey/brands/1b7b8ed1-8a4f-5862-8939-fdd649e6a42f/surveys?view=all');
    await tf('counts', '/api/v1/survey/brands/1b7b8ed1-8a4f-5862-8939-fdd649e6a42f/surveys/counts');
    await tf('tags', '/api/v1/survey/brands/1b7b8ed1-8a4f-5862-8939-fdd649e6a42f/tags');
    return out;
  });
  r.forEach(x => console.log(x));
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
