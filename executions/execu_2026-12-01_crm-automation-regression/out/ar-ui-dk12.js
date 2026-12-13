const o = {};
const tok = 'fw1.a7a7a7a7000000000000000000000004.fQ_pa7EiH9UYXmzyT9drANidVpX5goeEBGREfrRnf8U';
for (const [k, u] of [['deskFormOnCrmHost', 'https://staging-crm.taviportal.com/embed/feedback/f/' + tok], ['deskFormOnDeskHost', 'https://staging-desk.taviportal.com/embed/feedback/f/' + tok]]) {
  const resp = []; const h = r => { if (/web-forms|feedback|embed/.test(r.url()) && r.request().resourceType() !== 'image') resp.push(r.status() + ' ' + r.url().replace(/https:\/\/[^/]+/, '').slice(0, 90)); };
  page.on('response', h);
  await page.goto(u, { waitUntil: 'domcontentloaded' }).catch(e => resp.push('nav ' + e.message.slice(0, 60))); await sleep(9000);
  await shot('ar-12-dk-' + k);
  o[k] = { text: (await text()).replace(/\s+/g, ' ').slice(0, 200), inputs: await page.locator('input:visible, textarea:visible').count(), resp: resp.slice(0, 8) };
  page.off('response', h);
}
return o;
