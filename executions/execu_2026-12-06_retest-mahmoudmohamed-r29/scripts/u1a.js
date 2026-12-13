// CRM layout builder: 3216 spaces, 3222 return type control, 3226 concat(,"a") + empty Save, 3227 aria
const out = {};
await page.goto(H + `/settings/modules-and-fields/${made.mod}/layouts/${made.layout}`, { waitUntil: 'domcontentloaded' });
for (let i = 0; i < 40; i++) { await sleep(2000); if (/Basic Information/.test(await text())) break; } await sleep(2500); await shot('U1-builder-open');
const drop = async (target) => { const sb = await page.getByText('Formula', { exact: true }).first().boundingBox(); const tb = await page.getByText(target, { exact: true }).first().boundingBox();
  await page.mouse.move(sb.x + 20, sb.y + 8); await page.mouse.down(); for (let i = 1; i <= 25; i++) { await page.mouse.move(sb.x + (tb.x + 200 - sb.x) * i / 25, sb.y + (tb.y + 10 - sb.y) * i / 25); await sleep(40); } await sleep(400); await page.mouse.up(); await sleep(2500); };
await drop('Modified By');
const ta = page.locator('#formula-expression'); out.exprBox = await ta.count();
await ta.click(); await page.keyboard.type('concat(qa_text, " ", "High value")', { delay: 40 }); await sleep(600);
out.t3216_typed = await ta.inputValue(); await ta.fill(''); await ta.click(); await page.keyboard.type('a b', { delay: 60 }); out.t3216_ab = await ta.inputValue();
await ta.fill(''); await ta.click(); await page.keyboard.type('concat(qa_text, " ", "High value")', { delay: 40 }); await sleep(500); await shot('3216-typed');
const panel = page.locator('aside, [role=complementary], [data-panel], form').filter({ has: ta }).last();
out.panelText = (await panel.innerText().catch(() => '')).replace(/\n+/g, ' | ').slice(0, 1500);
out.returnTypeControls = await page.evaluate(() => [...document.querySelectorAll('label, [role=combobox], select, button')].map(e => (e.innerText || e.getAttribute('aria-label') || '').trim()).filter(t => /return|result type|type/i.test(t)).slice(0, 15));
await shot('3222-panel');
await ta.fill('concat(,"a")'); await sleep(600); out.t3226_concat = { msg: (await ta.locator('xpath=following-sibling::p[1]').innerText().catch(() => '')).trim(), invalid: await ta.getAttribute('aria-invalid'), describedby: await ta.getAttribute('aria-describedby') }; await shot('3226-concat-empty-arg');
await ta.fill('qa_num # 2'); await sleep(600); out.t3227_aria = await ta.evaluate(e => ({ invalid: e.getAttribute('aria-invalid'), describedby: e.getAttribute('aria-describedby'), target: e.getAttribute('aria-describedby') ? (document.getElementById(e.getAttribute('aria-describedby').split(' ')[0])?.innerText || '(no element)') : null, nextP: e.nextElementSibling?.innerText }));
await shot('3227-aria-error');
await ta.fill(''); await sleep(300); const ap = page.getByRole('button', { name: 'Apply' }); out.applyEnabledEmpty = await ap.isEnabled().catch(() => 'n/a'); out.emptyMsg = (await ta.locator('xpath=following-sibling::p[1]').innerText().catch(() => '')).trim();
if (out.applyEnabledEmpty === true) { await ap.click(); await sleep(1000); }
out.panelAfterApplyEmpty = (await page.locator('body').innerText()).match(/.{0,80}expression.{0,120}/gi)?.slice(0, 6);
await page.getByRole('button', { name: 'Save', exact: true }).click({ force: true }); await sleep(4000); await shot('3226-empty-save');
out.t3226_emptySaveToast = (await page.locator('[data-sonner-toast], li[role=status], [role=alert]').allInnerTexts()).join(' || ').slice(0, 500);
out.t3226_pageMsgs = (await text()).match(/.{0,60}(expression|formula).{0,100}/gi)?.slice(0, 10);
fs.writeFileSync(RUN + '/out/u1a.json', JSON.stringify(out, null, 1)); log(JSON.stringify(out, null, 1));
