const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
(async () => {
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json', viewport: { width: 1600, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('https://staging-survey.taviportal.com/surveys', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(6000);
  const r = await page.evaluate(async () => {
    const out = [];
    const t = document.cookie.split('; ').find(c => c.startsWith('aw_staging_access_token='))?.split('=').slice(1).join('=');
    out.push('token cookie: ' + (t ? t.slice(0, 20) + '...' : 'NONE'));
    async function tryFetch(label, init) {
      try { const res = await fetch('/api/v1/surveys?limit=3', init); out.push(label + ': ' + res.status + ' ' + (await res.text()).slice(0, 150)); }
      catch (e) { out.push(label + ': ERR ' + e.name + ' | ' + e.message + ' | ' + (e.stack || '').split('\n')[0]); }
    }
    await tryFetch('plain', {});
    await tryFetch('withAuth', { headers: { authorization: 'Bearer ' + t } });
    await tryFetch('withAuthCT', { headers: { authorization: 'Bearer ' + t, 'content-type': 'application/json' } });
    return out;
  });
  r.forEach(x => console.log(x));
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
