async page => {
  const QTEXT = "__Q__";
  const out = {};
  const ce = page.locator('[contenteditable=true]:visible').first();
  await ce.click(); await page.keyboard.press('Control+A'); await page.keyboard.type(QTEXT); await page.waitForTimeout(300);
  const tas = page.locator('textarea:visible'); const n = await tas.count(); out.ta = [];
  for (let i = 0; i < n; i++) {
    const t = tas.nth(i); const nm = await t.evaluate(e => e.name + '|' + e.placeholder);
    const cur = await t.inputValue(); out.ta.push(nm + (cur ? ' (had value)' : ''));
    if (!cur) {
      let v = 'Option A\nOption B\nOption C';
      if (/row/i.test(nm)) v = 'Row 1 Service\nRow 2 Price\nRow 3 Speed';
      else if (/col/i.test(nm)) v = 'Column 1\nColumn 2\nColumn 3';
      await t.fill(v);
    }
  }
  await page.waitForTimeout(300);
  await page.mouse.click(1375, 968); await page.waitForTimeout(3500);
  out.drawerOpen = (await page.locator('[contenteditable=true]:visible').count()) > 0;
  if (out.drawerOpen) out.err = (await page.locator('body').innerText()).split('\n').filter(l => /required|please|enter|must|atleast|at least|invalid/i.test(l)).slice(0, 4);
  return out;
}
