await page.goto(H + '/settings/data/backup', { waitUntil: 'domcontentloaded' }); for (let i = 0; i < 20; i++) { await sleep(2000); if (/Expired/.test(await text())) break; } await sleep(1500);
const e = page.getByText('Backup expired', { exact: false }).first(); if (await e.count()) { await e.scrollIntoViewIfNeeded(); await sleep(800); await e.hover().catch(() => {}); await sleep(1000); }
const box = await e.boundingBox().catch(() => null); log('box', box); log('tip', await page.locator('[role=tooltip]').allInnerTexts().catch(() => []));
const row = (await text()).match(/.{0,200}Expired.{0,200}/g); log('rows', row); await shot('3051-backup-history');
