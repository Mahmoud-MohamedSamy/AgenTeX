eval(require('fs').readFileSync(process.cwd() + '/out/rp-ui-open.js', 'utf8'));
const o = {};
// RP-02: no field, Done
await openNew('QA REG RP no field', 'Leads', 'QA REG Layout OR');
await pickReviewers(['Mahmoud Mohamed']);
await page.getByRole('button', { name: 'Done' }).click(); await sleep(3000);
let t = await text(); o.rp02 = { url: page.url(), msg: (t.match(/Pick at least one field[^\n]*/) || t.match(/(at least|required|select)[^\n]{0,80}/i) || [''])[0] };
await shot('rp-02-nofield');
// RP-04: second process on the same layout (QA REG Layout RP already used)
await go('/settings/process-management/review-processes/new');
const dlg = page.getByRole('dialog'); await dlg.waitFor({ timeout: 90000 });
await dlg.locator('input[placeholder="e.g. Lead entry review"]').fill('QA REG RP dup layout');
await dlg.getByRole('button', { name: 'Choose Module' }).click(); await sleep(1200); await opt(/^Leads$/).click(); await sleep(3000);
let lays = []; for (let i = 0; i < 6; i++) { await dlg.getByRole('button', { name: 'Choose Layout' }).click().catch(() => {}); await sleep(1500); lays = await page.locator('[role=option]').allInnerTexts(); if (lays.length > 1) break; await page.keyboard.press('Escape'); await sleep(1500); }
o.rp04layouts = lays;
const rpOpt = page.locator('[role=option]').filter({ hasText: 'QA REG Layout RP' });
o.rp04optDisabled = await rpOpt.first().getAttribute('aria-disabled').catch(() => 'n/a');
await rpOpt.first().click().catch(e => o.rp04click = 'click failed'); await sleep(1000);
await shot('rp-04-dialog'); o.rp04dlg = (await dlg.innerText().catch(() => '')).slice(0, 600);
await dlg.getByRole('button', { name: 'Next' }).click().catch(() => o.rp04next = 'next failed'); await sleep(4000);
t = await text(); o.rp04after = { url: page.url(), msg: (t.match(/[^\n]*(already|one review process|exists)[^\n]*/i) || [''])[0] };
if (/\/new/.test(page.url()) && /Entry criteria/.test(t)) { await pickFields(['Email']); await pickReviewers(['Mahmoud Mohamed']); await page.getByRole('button', { name: 'Done' }).click(); await sleep(4000); t = await text(); o.rp04done = { url: page.url(), msg: (t.match(/[^\n]*(already|one review|exists|layout)[^\n]*/i) || [''])[0], tail: t.slice(-300) }; await shot('rp-04-done'); }
return o;
