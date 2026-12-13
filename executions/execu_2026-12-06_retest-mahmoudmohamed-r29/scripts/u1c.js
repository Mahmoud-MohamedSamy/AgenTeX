const out = { seen: [] };
await page.goto(H + `/settings/modules-and-fields/${made.mod}/layouts/${made.layout}`, { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 40; i++) { await sleep(2000); if (/Basic Information/.test(await text())) break; } await sleep(2500);
const sb = await page.getByText('Formula', { exact: true }).first().boundingBox(); const tb = await page.getByText('Modified By', { exact: true }).first().boundingBox();
await page.mouse.move(sb.x + 20, sb.y + 8); await page.mouse.down(); for (let i = 1; i <= 25; i++) { await page.mouse.move(sb.x + (tb.x + 200 - sb.x) * i / 25, sb.y + (tb.y + 10 - sb.y) * i / 25); await sleep(40); } await sleep(400); await page.mouse.up(); await sleep(2500);
await page.locator('#formula-expression').fill(''); await sleep(500); out.inlineEmpty = await page.locator('#formula-expression').evaluate(e => ({ invalid: e.getAttribute('aria-invalid'), msg: e.parentElement?.innerText?.slice(0, 200) }));
await page.getByRole('button', { name: 'Apply' }).evaluate(b => b.click()); await sleep(800); out.afterApply = (await text()).match(/.{0,60}(expression|needs).{0,100}/gi)?.slice(0, 5) || [];
await page.getByRole('button', { name: 'Save', exact: true }).evaluate(b => b.click());
const seen = new Set(); let shotDone = false;
for (let i = 0; i < 25; i++) { await sleep(300); const t = await page.locator('[data-sonner-toast], li[role=status], [role=alert], [role=status]').allInnerTexts().catch(() => []); for (const x of t) if (x.trim()) { seen.add(x.trim()); if (!shotDone) { await shot('3226-empty-save-toast'); shotDone = true; } } }
out.seen = [...seen]; out.pageMsg = (await text()).match(/.{0,80}(expression|Cannot save|needs).{0,140}/gi)?.slice(0, 6);
fs.writeFileSync(RUN + '/out/u1c.json', JSON.stringify(out, null, 1)); log(JSON.stringify(out, null, 1));
