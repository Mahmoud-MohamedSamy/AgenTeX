// READ-ONLY browser check of NDC-3182 on production. Blocks every non-GET request except sign-in/refresh and read-only POSTs.
const path = require('path'), fs = require('fs');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const RUN = P + '/executions/execu_2026-11-30_retest-mahmoudmohamed-r28';
const SP = 'C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/d9d63004-ada3-44fc-a198-910cbf2958a8/scratchpad';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const H = 'https://ndc-crm.anyware.software'; const c = JSON.parse(fs.readFileSync(SP + '/prod-cred.json', 'utf8'));
const ALLOW = [/\/iam\/auth\/(login|refresh)/, /\/settings\/resolved-batch/, /\/notifications\/realtime-ticket/, /\/files\/[^/]+\/download/];
const out = { blocked: [], pages: {} };
(async () => {
  const b = await chromium.launch({ headless: true, channel: 'msedge' }); const ctx = await b.newContext({ viewport: { width: 1600, height: 900 } }); const page = await ctx.newPage();
  await ctx.route('**/*', r => { const q = r.request(); if (q.method() === 'GET' || q.method() === 'OPTIONS' || !q.url().includes('/api/') || ALLOW.some(a => a.test(q.url()))) return r.continue(); out.blocked.push(q.method() + ' ' + q.url().split('/api/')[1]); return r.abort(); });
  page.setDefaultTimeout(30000); const sleep = ms => page.waitForTimeout(ms); const text = async () => (await page.innerText('body').catch(() => '')).replace(/[ \t]+/g, ' ');
  setTimeout(async () => { console.log('WATCHDOG'); await b.close().catch(() => {}); process.exit(3); }, 420000).unref();
  await page.goto(H + '/', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await page.waitForSelector('input[type=password]', { timeout: 120000 });
  await page.locator('input:not([type=password]):not([type=hidden]):not([type=checkbox])').first().fill(c.email); await page.locator('input[type=password]').first().fill(c.password);
  await page.locator('form button[type=submit]').first().click();
  for (let i = 0; i < 60; i++) { await sleep(1000); if (!(await page.$('input[type=password]'))) break; } await sleep(4000);
  if (await page.$('input[type=password]')) { await page.screenshot({ path: RUN + '/screenshots/raw/prod-signin-fail.png' }); throw new Error('not signed in'); }
  const pages = [['wf', '/settings/automation/workflow-rules', 'Send Email to Manager', '5b33db8e-72dd-4b9d-a6ec-7661f999006c'], ['ar', '/settings/automation/assignment-rules', 'Assign New Lead', '668f556c-e9e6-4b49-ba50-b735d077d3e9'], ['act', '/settings/automation/actions', 'Send Mail', '7bb3ead2-32a4-45a0-9d25-13cae59ddbfa'], ['ap', '/settings/process-management/approval-processes', 'Add New Company', '462b0b79-043a-4658-8e6c-6d46b026fb70'], ['rp', '/settings/process-management/review-processes', 'Review Leads Info', 'a2549385-69b2-4542-9ef2-e2222e1c9f01']];
  for (const [k, u, nm, id] of pages) { const o = out.pages[k] = {};
    for (const [tag, url] of [['list', u], ['item', u + '/' + id]]) {
      await page.goto(H + url, { waitUntil: 'domcontentloaded', timeout: 120000 }); for (let i = 0; i < 40; i++) { await sleep(1500); const t = await text(); if (t.includes(nm) && !/Loading/i.test(t)) break; } await sleep(2500);
      const t = await text(); o[tag] = { rawId: /a26a20be/.test(t), deletedLabel: (t.match(/.{0,60}(deleted module|module (was )?deleted|missing module|module not found|no longer exists).{0,80}/i) || [''])[0], around: (t.match(new RegExp('.{0,120}' + nm.replace(/ /g, '.') + '.{0,200}')) || [''])[0].replace(/\n+/g, ' | ') };
      await page.screenshot({ path: RUN + `/screenshots/raw/prod-3182-${k}-${tag}.png` }); } }
  fs.writeFileSync(RUN + '/out/prod/prod-ui.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
  await b.close();
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
