const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1050 } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  const file = path.resolve('docs/zoho-survey/zoho-survey-execution-tracker.html').split(path.sep).join('/');
  await page.goto('file:///' + file, { waitUntil: 'networkidle' });
  const rowCount = await page.locator('#rows tr').count();
  const stats = (await page.locator('.stat').allTextContents()).map(s => s.replace(/\s+/g, ' ').trim());
  const audit = await page.locator('#rows tr').evaluateAll(trs => {
    let missingPlane = 0, missingKb = 0, badUrls = 0;
    const tickets = {};
    for (const tr of trs) {
      const plane = tr.querySelector('.ref-plane, .ref-none');
      if (!plane) missingPlane++;
      const kbs = [...tr.querySelectorAll('.ref-kb')];
      if (!kbs.length) missingKb++;
      for (const a of kbs) if (!a.href.startsWith('https://help.zoho.com/portal/en/kb/survey/')) badUrls++;
      const t = tr.querySelector('.ref-plane')?.textContent.trim().replace(' ↗', '');
      if (t) tickets[t] = (tickets[t] || 0) + 1;
    }
    return { missingPlane, missingKb, badUrls, tickets };
  });
  await page.locator('tr[data-id="SL-01"] select').selectOption('Pass');
  await page.locator('tr[data-id="SL-01"] textarea').fill('Full-suite persistence check.');
  await page.waitForTimeout(500);
  await page.reload({ waitUntil: 'networkidle' });
  const persisted = await page.locator('tr[data-id="SL-01"]').locator('select').inputValue();
  await page.locator('.stat.Pass').click();
  const passFiltered = await page.locator('#rows tr').count();
  await page.locator('.stat.all').click();
  await page.evaluate(() => localStorage.removeItem('tavi-survey-tracker-v1'));
  await page.reload({ waitUntil: 'networkidle' });
  await page.screenshot({ path: 'executions/execu_2026-12-14_survey-explore/screenshots/tracker-full-preview.png', fullPage: false });
  console.log(JSON.stringify({ errors, rowCount, stats, audit, persisted, passFiltered }, null, 2));
  await browser.close();
})();
