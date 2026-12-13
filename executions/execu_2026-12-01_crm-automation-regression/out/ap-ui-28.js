const res = {}; const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3', DEALS = 'f42cbafd-ab4e-4a6b-a40c-02c1d0ecb430';
const approve = async (path, name, tag) => {
  await page.goto(H + path, { waitUntil: 'commit', timeout: 240000 }); await page.waitForSelector(`text=${name}`, { timeout: 180000 }); await sleep(4000);
  await page.getByText('Respond', { exact: true }).first().click(); await sleep(1500);
  await page.getByText('Approve', { exact: true }).last().click(); await sleep(2500);
  const dlg = page.locator('[role=dialog]').last(); const cm = dlg.locator('textarea').first(); if (await cm.count()) await cm.fill('screen approve ' + tag);
  await dlg.getByRole('button', { name: /^Approve$/ }).last().click(); res[tag + '_at'] = new Date().toISOString(); await sleep(8000);
  const t = await text(); res[tag + '_noReload'] = { badge: t.match(/(Pending approval|Approved)/g)?.slice(0, 2), blueprint: /QA REG AP 27 go|qualification|Blueprint/i.test(t) ? (t.match(/[^\n]*(QA REG AP 27 go|qualification)[^\n]*/gi) || []).slice(0, 3) : 'no blueprint text' };
  await shot(`AP/ap-${tag}-after-approve-noreload`, { fullPage: true });
};
await approve(`/modules/${LEADS}/records/7e21e7a1-e3fe-4d37-98d2-655e59ce58f1`, 'QA REG AP 17 screen', '17');
await approve(`/modules/${DEALS}/records/1ea71542-3da2-43f0-9c1b-8e27df42fd21`, 'QA REG AP 27 deal b', '28');
return res;
