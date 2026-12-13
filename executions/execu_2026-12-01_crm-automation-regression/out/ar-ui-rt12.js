const N = 'QA REG AR UI01b web rt2';
await page.goto('https://staging-crm.taviportal.com/embed/feedback/f/fw1.a7a7a7a7000000000000000000000004.wiQhA06WzzmKujdH5wX8bcc64lGNIupEKuFU5Ab8nGM', { waitUntil: 'domcontentloaded' });
await sleep(8000);
await shot('ar-12-form');
const t1 = (await text()).slice(0, 500);
const inputs = await page.locator('input:visible, textarea:visible').evaluateAll(es => es.map(e => [e.name, e.type, e.placeholder, e.getAttribute('aria-label')].join('|')));
const ins = page.locator('input:visible');
if (await ins.count() >= 2) { await ins.nth(0).fill(N); await ins.nth(1).fill('01077700012'); }
const btn = page.getByRole('button', { name: /submit|send/i }).first();
let sub = 'no button'; if (await btn.count()) { await btn.click(); await sleep(6000); sub = (await text()).slice(0, 300); }
await shot('ar-12-after-submit');
return { t1, inputs, sub };
