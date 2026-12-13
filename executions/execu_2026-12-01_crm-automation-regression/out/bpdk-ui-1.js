const o = {};
await page.goto(H + '/settings/automation/blueprints?department=a373cfd1-85e8-495d-af9a-1a003d2a08a3', { waitUntil: 'domcontentloaded' }); await sleep(8000);
o.url = page.url(); o.signin = await page.locator('input[type=password]').count();
if (o.signin) return o;
await page.getByText('QA REG DK 1').first().waitFor({ timeout: 60000 }).catch(() => {});
await shot('BP/dk-list');
o.listHas = await page.getByText('QA REG DK 1').count();
await page.getByText('QA REG DK 1').first().click().catch(() => {}); await sleep(8000);
await shot('BP/dk-designer');
o.designerUrl = page.url();
const pb = page.getByRole('button', { name: /^Publish/ }).first(); o.publishCount = await pb.count();
for (const vp of [[1366, 768], [1600, 900], [1920, 1080]]) { await page.setViewportSize({ width: vp[0], height: vp[1] }); await sleep(1500);
  const b = await pb.boundingBox().catch(() => null);
  o[vp.join('x')] = b ? await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + ' ' + ((e.getAttribute('aria-label') || e.innerText || '') + '').slice(0, 40) : null; }, [b.x + b.width / 2, b.y + b.height / 2]) : 'no publish box';
  await shot('BP/dk-designer-' + vp.join('x')); }
o.tia = await page.getByRole('button', { name: /Ask Tia/ }).count();
return o;
