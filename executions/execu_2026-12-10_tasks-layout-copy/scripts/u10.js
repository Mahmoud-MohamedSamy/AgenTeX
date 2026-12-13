await go('/settings'); await sleep(4000);
const links = await page.locator('a:visible').evaluateAll(a => a.map(x => x.innerText.trim() + ' ' + x.getAttribute('href')).filter(s => /profile|permission|dashboard/i.test(s)));
log('settings links ' + JSON.stringify(links));
const pl = links.find(s => /profile/i.test(s)); if (pl) { await go(pl.split(' ').pop()); await sleep(4000); await shot('u10-profiles');
  await page.getByText('Manager', { exact: true }).first().click().catch(() => {}); await sleep(4000); await shot('u10-manager-profile', { fullPage: true });
  const t = await text(); log('profile page lines: ' + JSON.stringify(t.split('\n').filter(l => /task|delete|import|export|recycle|create|edit|view/i.test(l)).slice(0, 40))); }
await go('/dashboards'); await sleep(4000); await shot('u10-dashboards'); log('dash text ' + (await text()).slice(300, 1200).replace(/\n+/g, ' | '));
