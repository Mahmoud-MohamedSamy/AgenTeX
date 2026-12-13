const res = {};
for (const p of ['/settings', '/settings/process-management/review-processes', '/settings/process-management/approval-processes']) {
  await page.goto('https://staging-desk.taviportal.com' + p, { waitUntil: 'domcontentloaded' }); await sleep(9000);
  const t = await text(); const i = t.indexOf('PROCESS MANAGEMENT'); res[p] = { url: page.url().replace('https://staging-desk.taviportal.com', ''), menu: i >= 0 ? t.slice(i, i + 160).replace(/\n/g, ' | ') : 'no PROCESS MANAGEMENT', head: t.slice(t.indexOf('Storage Requests') + 0, t.indexOf('Storage Requests') + 200).replace(/\n/g, ' | ') };
  await shot('AP/dk-desk-settings-' + p.split('/').pop(), { fullPage: true });
}
return res;
