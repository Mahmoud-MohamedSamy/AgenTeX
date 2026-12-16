// node api.js <method> <path> [bodyJson] : authenticated API probe against staging-survey.
const path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));

(async () => {
  const [, , method, p, body] = process.argv;
  const b = await chromium.launch({ headless: false, channel: 'msedge', args: ['--disable-http2'] });
  const ctx = await b.newContext({ storageState: __dirname + '/state.json' });
  const base = 'https://staging-survey.taviportal.com';
  try {
    const res = await ctx.request.fetch(base + p, {
      method,
      data: body ? JSON.parse(body) : undefined,
      headers: { 'content-type': 'application/json' },
    });
    const text = await res.text();
    console.log('HTTP', res.status());
    console.log(text.slice(0, 4000));
  } catch (e) { console.error('ERR', e.message.split('\n')[0]); }
  await b.close();
})();
