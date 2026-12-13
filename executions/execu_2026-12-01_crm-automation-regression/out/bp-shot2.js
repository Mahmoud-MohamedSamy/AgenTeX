const M = '841043e1-c078-41f9-8d6e-dfd61bee45c3', RT2 = 'c02d84c1-f16a-494b-a123-e01eb2bdb02e', CTRL = '06ea7d6e-0e00-44ab-9a76-87bf1a9d75fd'; const o = {};
const shotTo = async n => { await page.screenshot({ path: require('path').resolve('evidence/plane/' + n) }); log('saved ' + n); };
const findTitle = async () => page.evaluate(() => { const labs = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /^\s*title\s*$/i.test(e.textContent || '') && e.offsetParent); if (!labs.length) return 0; const l = labs[labs.length - 1]; const box = l.parentElement; box.style.outline = '3px solid #e11d48'; box.style.outlineOffset = '3px'; box.scrollIntoView({ block: 'center' }); return labs.length; });
for (const [id, name] of [[RT2, 'rt2'], [CTRL, 'ctrl']]) {
  await page.goto(H + `/modules/${M}/records/${id}`, { waitUntil: 'domcontentloaded' }); await page.getByText('Lead Information').first().waitFor({ timeout: 120000 }); await sleep(3000);
  const se = page.getByText(/Show \d+ empty fields/).first(); if (await se.count()) { await se.click(); await sleep(1200); }
  if (!(await findTitle())) { await page.getByText('Lead Details', { exact: true }).first().click().catch(() => {}); await sleep(1500); }
  o[name + 'TitleLabels'] = await findTitle();
  o[name + 'TitleValue'] = await page.evaluate(() => { const labs = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /^\s*title\s*$/i.test(e.textContent || '') && e.offsetParent); const l = labs[labs.length - 1]; return l ? (l.parentElement.innerText || '').replace(/\n/g, ' | ').slice(0, 80) : null; });
  await page.evaluate(n => { const h = [...document.querySelectorAll('h1,h2,h3,div,span')].filter(e => e.children.length === 0 && (e.textContent || '').trim() === n); if (h[0]) { h[0].style.outline = '3px dashed #e11d48'; h[0].style.outlineOffset = '4px'; } }, name === 'rt2' ? 'QA REG BP 19 rt2 Lead' : 'QA REG BP19 WF ran'); await findTitle();
  await sleep(600); await shotTo(`NDC-3397-${name}-title-field.png`);
}
return o;
