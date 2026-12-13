const N = 'QA REG AR UI01b web rr1032';
const resp = []; page.on('response', r => { if (/web-forms\/public/.test(r.url()) && r.request().method() === 'POST') resp.push(r.status() + ' ' + r.url().split('/').pop().slice(0, 20)); });
await page.goto('https://staging-crm.taviportal.com/embed/feedback/f/fw1.a7a7a7a7000000000000000000000004.wiQhA06WzzmKujdH5wX8bcc64lGNIupEKuFU5Ab8nGM', { waitUntil: 'domcontentloaded' });
await page.getByText('Full Name').first().waitFor({ timeout: 60000 }); await sleep(2000);
const ins = page.locator('input:visible');
const n = await ins.count(); const names = await ins.evaluateAll(es => es.map(e => [e.name, e.type, e.placeholder].join('|')));
// first visible input may be the honeypot: fill by label
await page.getByLabel(/Full Name/).fill(N).catch(async () => { await ins.nth(n - 2).fill(N); });
await page.getByLabel(/Phone/).fill('01077701032').catch(async () => { await ins.nth(n - 1).fill('01077701032'); });
await shot('rr-12-crm-filled');
await page.getByRole('button', { name: 'Send' }).click(); await sleep(8000);
await shot('rr-12-crm-sent');
return { names, after: (await text()).replace(/\s+/g, ' ').slice(0, 200), resp };
