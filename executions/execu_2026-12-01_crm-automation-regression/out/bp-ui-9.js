const o = {};
for (const vp of [[1600, 900], [1920, 1080], [1366, 768]]) {
  await page.setViewportSize({ width: vp[0], height: vp[1] });
  await go('/settings/blueprints'); await page.getByText('QA REG BP 01 Leads screen').first().waitFor({ timeout: 60000 });
  await page.getByText('QA REG BP 01 Leads screen').first().click();
  await page.getByText('QA REG go referral').first().waitFor({ timeout: 45000 }).catch(() => {});
  await sleep(1500);
  const pb = page.getByRole('button', { name: 'Publish' }); const b = await pb.boundingBox();
  const top = b ? await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? (e.tagName + ' ' + (e.getAttribute('aria-label') || e.innerText || e.className).toString().slice(0, 60)) : null; }, [b.x + b.width / 2, b.y + b.height / 2]) : null;
  const tryClick = await pb.click({ timeout: 4000, trial: true }).then(() => 'clickable').catch(e => 'blocked');
  o[vp.join('x')] = { box: b, topElement: top, trial: tryClick };
  await shot('BP/rt3-tia-' + vp.join('x'));
}
return o;
