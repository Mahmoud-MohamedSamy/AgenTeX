const out = {}; const W = () => fs.writeFileSync(RUN + '/out/u1b.json', JSON.stringify(out, null, 1));
const open = async () => { await page.goto(H + `/settings/modules-and-fields/${made.mod}/layouts/${made.layout}`, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 40; i++) { await sleep(2000); if (/Basic Information/.test(await text())) break; } await sleep(2500);
  await page.addStyleTag({ content: 'button[class*="fixed"], [class*="fixed"][class*="bottom"]{pointer-events:none!important;opacity:.3!important}' }).catch(() => {}); };
const drop = async (target) => { const sb = await page.getByText('Formula', { exact: true }).first().boundingBox(); const tb = await page.getByText(target, { exact: true }).first().boundingBox();
  await page.mouse.move(sb.x + 20, sb.y + 8); await page.mouse.down(); for (let i = 1; i <= 25; i++) { await page.mouse.move(sb.x + (tb.x + 200 - sb.x) * i / 25, sb.y + (tb.y + 10 - sb.y) * i / 25); await sleep(40); } await sleep(400); await page.mouse.up(); await sleep(2500); };
const apply = async () => { await page.getByRole('button', { name: 'Apply' }).evaluate(b => b.click()); await sleep(1200); };
const save = async () => { await page.getByRole('button', { name: 'Save', exact: true }).evaluate(b => b.click()); await sleep(4500); return (await page.locator('[data-sonner-toast], li[role=status], [role=alert]').allInnerTexts()).join(' || ').slice(0, 600); };
await open(); await drop('Modified By'); const ta = page.locator('#formula-expression');
out.returnOptions = await page.locator('select').filter({ has: page.locator('option', { hasText: /Not set/ }) }).first().evaluate(s => [...s.options].map(o => o.value + '=' + o.text)).catch(e => 'n/a ' + e.message);
await ta.fill('qa_num # 2'); await sleep(600);
out.aria = await ta.evaluate(e => { const d = e.getAttribute('aria-describedby'); return { invalid: e.getAttribute('aria-invalid'), describedby: d, describedText: d ? d.split(' ').map(i => document.getElementById(i)?.innerText || '(missing #' + i + ')').join(' / ') : null }; }); W();
await ta.fill(''); await sleep(500); out.emptyInline = (await page.locator('aside, [role=dialog], body').last().innerText()).match(/.{0,40}(expression|required|needs).{0,120}/gi)?.slice(0, 6);
out.applyDisabledWhenEmpty = await page.getByRole('button', { name: 'Apply' }).isDisabled(); await apply(); await shot('3226-empty-apply');
out.emptySaveToast = await save(); await shot('3226-empty-save'); out.emptyAfterSave = (await text()).match(/.{0,60}(expression).{0,120}/gi)?.slice(0, 6); W();
// two broken formulas
await open(); await drop('Modified By'); await page.locator('#formula-expression').fill('qa_num # 2'); await apply();
await drop('Created By'); await page.locator('#formula-expression').fill('(qa_num'); await apply();
out.twoBrokenToast = await save(); await shot('3226-two-broken-save'); out.twoBrokenPage = (await text()).match(/.{0,80}(position|Unexpected|Missing|formula).{0,140}/gi)?.slice(0, 8); W();
// real save with typed spaces + return type
await open(); await drop('Modified By'); const t2 = page.locator('#formula-expression'); await t2.click(); await page.keyboard.type('concat(qa_text, " ", "High value")', { delay: 30 });
const sel = page.locator('select').filter({ has: page.locator('option', { hasText: /Not set/ }) }).first(); const opts = await sel.evaluate(s => [...s.options].map(o => o.value)); const pick = opts.find(v => /text|string/i.test(v)); if (pick) await sel.selectOption(pick); out.pickedReturn = pick;
// label
await page.getByRole('tab', { name: /GENERAL/i }).click().catch(() => {}); await sleep(600); const lab = page.locator('input').filter({ hasNot: page.locator('[type=checkbox]') }).first(); out.labelBefore = await lab.inputValue().catch(() => ''); await lab.fill('QA RT28 UI Spaces').catch(() => {});
await apply(); out.realSaveToast = await save(); await shot('3216-saved'); W();
log(JSON.stringify(out, null, 1));
