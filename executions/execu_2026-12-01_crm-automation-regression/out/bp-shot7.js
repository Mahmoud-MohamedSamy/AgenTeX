await page.goto(H + '/settings/automation/workflow-rules/41e2fe79-ebc6-400d-9f8e-706e0e50f033', { waitUntil: 'domcontentloaded' });
await page.getByText('This rule will be executed when a record in Leads is edited.').first().waitFor({ timeout: 90000 }); await sleep(2500);
const o = await page.evaluate(() => { const out = {}; const red = e => { e.style.outline = '3px solid #e11d48'; e.style.outlineOffset = '3px'; };
  const leaf = rx => [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && rx.test((e.textContent || '').trim()) && e.offsetParent);
  const w = leaf(/^This rule will be executed when a record in Leads is edited\.$/)[0]; if (w) { red(w); out.when = 1; }
  const c = [...document.querySelectorAll('body *')].filter(e => /Full Name starts with/.test(e.innerText || '') && e.children.length <= 3 && e.offsetParent).sort((a, b) => a.innerText.length - b.innerText.length)[0]; if (c) { red(c); out.cond = 1; }
  const inp = [...document.querySelectorAll('input')].find(i => i.value === 'QA REG BP19 WF ran'); if (inp) { let r = inp.parentElement; for (let i = 0; i < 3 && r && !/Title/.test(r.innerText || ''); i++) r = r.parentElement; red(r || inp); out.action = 1; }
  const s = leaf(/^Inactive$/)[0]; if (s) { s.style.outline = '2px dashed #e11d48'; out.status = 1; }
  return out; });
await sleep(600); await page.screenshot({ path: require('path').resolve('evidence/plane/NDC-3397-wf-rule-settings.png') });
await page.getByRole('button', { name: 'Cancel' }).first().click().catch(() => {}); await sleep(1500);
return o;
