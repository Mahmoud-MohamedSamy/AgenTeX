const LEADS = '841043e1-c078-41f9-8d6e-dfd61bee45c3'; const res = {};
for (const [P, nm, tag] of [[process.env.C, 'QA REG AP 04 screen', 'control'], [process.env.P10, 'QA REG AP 10 locked', 'locked']]) {
  await go(`/modules/${LEADS}/records/${P}`); await page.waitForSelector(`text=${nm}`, { timeout: 120000 }); await sleep(5000);
  res[tag + '_infoBefore'] = (await text()).match(/Lead Information\n[^\n]*\n?[^\n]*/)?.[0];
  await page.locator('button', { hasText: /^Edit$/ }).first().click(); await sleep(5000);
  const t = await text(); res[tag + '_toast'] = /Something went wrong/.test(t); res[tag + '_save'] = await page.locator('button', { hasText: /^Save$/ }).count(); res[tag + '_url'] = page.url().slice(-40);
  res[tag + '_msgs'] = t.match(/[^\n]*(locked|awaiting|cannot be edited|read.only)[^\n]{0,100}/gi)?.slice(0, 4);
  await shot(`AP/ap-10-edit-${tag}`, { fullPage: true });
}
return res;
