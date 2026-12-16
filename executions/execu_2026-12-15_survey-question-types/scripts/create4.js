// node create4.js : fresh session -> create survey "QA TAVI QT All Types" via scratch card, capture POST.
const path = require('path');
const fs = require('fs');
const { withSession } = require('./withSession');
const OUT = __dirname + '/../create';
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  await withSession(async ({ page }) => {
    page.on('request', r => {
      const u = r.url();
      if (!u.includes('/api/') || r.method() === 'GET') return;
      if (/settings\/resolved|auth\/refresh|auth\/login/.test(u)) return;
      let body = '';
      try { body = r.postData() || ''; } catch (e) { }
      fs.writeFileSync(`${OUT}/req-${r.method()}-${u.replace(/.*\/api\/v1\//, '').replace(/[^a-z0-9_-]+/gi, '_').slice(0, 60)}.txt`, r.method() + ' ' + u + '\n\n' + body.slice(0, 100000));
    });
    page.on('response', async r => {
      const u = r.url();
      if (!u.includes('/api/') || r.request().method() === 'GET') return;
      if (/settings\/resolved|auth\/refresh|auth\/login/.test(u)) return;
      let body = '';
      try { body = await r.text(); } catch (e) { }
      fs.writeFileSync(`${OUT}/res-${r.status()}-${u.replace(/.*\/api\/v1\//, '').replace(/[^a-z0-9_-]+/gi, '_').slice(0, 60)}.txt`, u + '\n\n' + body.slice(0, 100000));
    });
    await page.locator('button:has-text("CREATE SURVEY")').first().click();
    await page.waitForTimeout(3500);
    // make sure we are on the "CREATE NEW SURVEY" tab (cards), not the AI tab
    const onCards = await page.locator('text=Create from scratch').count();
    console.log('cards visible:', onCards);
    if (!(await page.locator('text=Create from scratch').first().isVisible().catch(() => false))) {
      await page.locator('div[role="tab"]:has-text("CREATE NEW SURVEY"), button:has-text("CREATE NEW SURVEY")').first().click();
      await page.waitForTimeout(2000);
    }
    await page.screenshot({ path: OUT + '/01-create-page.png' });
    // click the first card's "Create survey" button by position (from screenshot: 415,475 @1600x900)
    await page.mouse.click(415, 475);
    await page.waitForTimeout(2500);
    await page.screenshot({ path: OUT + '/02-name-dialog.png' });
    const dlg = page.locator('[role="dialog"]').last();
    const nInputs = await dlg.locator('input').count();
    console.log('dialog inputs:', nInputs);
    await dlg.locator('input').first().fill('QA TAVI QT All Types');
    await page.screenshot({ path: OUT + '/03-name-filled.png' });
    await dlg.locator('button:has-text("Create")').last().click();
    await page.waitForTimeout(10000);
    console.log('url:', page.url());
    await page.screenshot({ path: OUT + '/04-created.png' });
    console.log('done');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
