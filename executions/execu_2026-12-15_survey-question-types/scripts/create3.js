// node create3.js : fresh session -> create survey "QA TAVI QT All Types", capture POST payloads.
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
    await page.screenshot({ path: OUT + '/01-create-page.png' });
    await page.locator('button:has-text("Create survey")').first().click();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: OUT + '/02-name-dialog.png' });
    const dlg = page.locator('[role="dialog"]').last();
    await dlg.locator('input').first().fill('QA TAVI QT All Types');
    await page.screenshot({ path: OUT + '/03-name-filled.png' });
    await dlg.locator('button:has-text("Create")').last().click();
    await page.waitForTimeout(10000);
    console.log('url:', page.url());
    console.log('body:', (await page.innerText('body').catch(() => '')).replace(/\s+/g, ' ').slice(0, 300));
    await page.screenshot({ path: OUT + '/04-created.png' });
    console.log('done');
  });
})().catch(e => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
