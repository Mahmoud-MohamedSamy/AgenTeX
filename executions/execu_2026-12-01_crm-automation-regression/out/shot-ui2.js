const OUT = '../plane/';
const SIDE = /^(B:)?(EN|GENERAL|Users|Billing|Personal|Company|Signals|Recycle|Plan|SECURITY|Profiles|Report|Permissions|Security|Partner|Your|Org|Audit|Login|CHANNELS|CUSTOM|Modules|Pipelines|Teamspace|Data|Capab|Timeline|Activity|Client|Global|Skills|Email T|Email S|AUTOMATION|Workflow|Assignment|Actions|Execution|Scoring|PROCESS|Blueprints|Approval|Review|INTEGR|API|Web|AI|Tia|Custom|Google|Referral|CRM|STORAGE|Usage|Buckets|Storage|Search|Exports|Calendar|Reminders|Received|Known|Help|Open app|Settings|ND|Groups|Customer|Keyboard|\d+)\b/;
const VIS = async () => (await page.locator('button,input,[role=option],label').evaluateAll(es => es.filter(e => e.offsetParent).map(e => (e.tagName[0] + ':' + (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.value || '')).trim().replace(/\s+/g, ' ').slice(0, 40)))).filter(s => !SIDE.test(s.slice(2)) && !/(Set fields|Set the record owner|POST\/PUT|Send an email via|Create a task|Create a record in|Schedule a|Apply tags|Take tags|Give the record|Run one of your|Pick a saved|trigger-category|rule-mode|Run when|Run a fixed|Fires )/.test(s));
await go('/settings/automation/workflow-rules');
await page.evaluate(() => Object.keys(localStorage).filter(k => /^workflow-rule-draft/.test(k)).forEach(k => localStorage.removeItem(k)));
await page.getByRole('button', { name: /New Rule/ }).first().click(); await sleep(2500);
const dlg = page.getByRole('dialog');
await dlg.getByText('Select a module').click(); await sleep(1500);
await page.getByRole('option', { name: /^Leads$/ }).first().click(); await sleep(800);
await dlg.locator('input[placeholder^="e.g. High-Value"]').fill('QA REG WF 17 screen (do not save)');
await dlg.getByRole('button', { name: /Next/ }).click(); await sleep(3000);
const cr = dlg.getByRole('button', { name: 'Create', exact: true }); await cr.first().click(); await sleep(800); await cr.last().click();
await page.getByRole('button', { name: /Save & Activate/ }).first().waitFor({ timeout: 60000 }); await sleep(3000);
// condition 1
await page.getByText('No conditions — actions run on every event').first().click(); await sleep(1200);
await page.getByText('Leads matching certain conditions').first().click({ force: true }); await sleep(1500);
async function setRow(i, field, op, value) {
  await page.getByText('— select field —').first().click(); await sleep(1500);
  await page.getByText(field, { exact: true }).last().click({ force: true }); await sleep(1200);
  if (op) { await page.locator('button:visible', { hasText: /^(equals|is)$/ }).last().click(); await sleep(800); await page.locator('label,[role=option],button', { hasText: new RegExp('^' + op + '$') }).last().click(); await sleep(800); }
  const inp = page.locator(`xpath=(//button[normalize-space()="${field}"])[last()]/following::input[1]`).first();
  if (await inp.count()) { await inp.click(); await inp.fill(value); await sleep(800); }
  log('row' + i, (await VIS()).filter(s => /Full Name|Lead Source|starts|equals|is|I:/.test(s)).slice(0, 12));
}
await setRow(1, 'Full Name', 'starts with', 'QA REG WF 17');
await page.getByRole('button', { name: 'Add condition', exact: true }).first().click(); await sleep(1500);
await setRow(2, 'Lead Source', null, 'web');
async function pickVal(v) {
  await page.getByText('— select value —').last().click(); await sleep(1200);
  log('valOpts', (await page.locator('[role=option]:visible, label:visible').allInnerTexts()).filter(x => /web|chat|referral/i.test(x)).slice(0, 6));
  await page.getByText(v[0].toUpperCase() + v.slice(1), { exact: true }).last().click({ force: true }); await sleep(800);
  await page.keyboard.press('Escape').catch(() => {});
}
await pickVal('web');
async function addFU(val, useLast) {
  log('s-addaction'); await page.locator('button:visible', { hasText: /^Add action$/ }).last().click(); await sleep(1500); log('s-fu');
  log('fuCount', await page.locator('button:visible', { hasText: /^Field Update/ }).count()); const fuB = page.locator('button:visible', { hasText: /^Field Update/ }); await (useLast ? fuB.nth((await fuB.count()) >= 2 ? (await fuB.count()) - 2 : 0) : fuB.first()).click({ force: true }); await sleep(8000);
  log('s-addfield'); await page.locator('button:visible', { hasText: /^Add field$/ }).last().click(); await sleep(3000);
  const eq = page.locator('xpath=//*[normalize-space(text())="="]/following::input[1]'); log('eqCount', await eq.count());
  await eq.last().fill(val); await sleep(600);
}
await addFU('c1');
await page.getByRole('button', { name: 'Add another condition' }).click(); await sleep(2500);
log('afterAnother', (await VIS()).slice(40, 110));
await page.getByText('No conditions — actions run on every event').last().click(); await sleep(1500);
await page.getByText('Leads matching certain conditions').last().click({ force: true }); await sleep(1500);
await setRow(3, 'Full Name', 'starts with', 'QA REG WF 17');
log('addBtns', await page.locator('button:visible').evaluateAll(es => es.map(e => e.getAttribute('aria-label') || '').filter(a => /add/i.test(a)))); await page.getByRole('button', { name: /Add condition/ }).last().click(); await sleep(1500);
await setRow(4, 'Lead Source', null, 'chat');
await pickVal('chat');
await page.locator('button:visible', { hasText: /^Done$/ }).last().click().catch(() => {}); await sleep(1200); await addFU('c2', true);
await page.evaluate(() => { const els = [...document.querySelectorAll('button')].filter(b => /Done/.test(b.innerText) && b.offsetParent); els.forEach(b => b.click()); });
await sleep(1500);
await shot(OUT + 'tmp-17-before-save', { fullPage: true });
const respTxt = []; page.on('response', async r => { if (/\/workflow\/rules$/.test(r.url()) && r.request().method() === 'POST') { respTxt.push(r.status() + ' ' + (await r.text().catch(() => '')).slice(0, 300)); } });
await page.getByRole('button', { name: /Save & Activate/ }).first().click(); await page.getByText(/part of another condition|saved successfully|Fix these/).first().waitFor({ timeout: 45000 }).catch(() => log('no message')); await sleep(1500);
log('resp', respTxt);
log('alerts', (await page.locator('[role=alert]:visible, [data-sonner-toast]:visible, [role=status]:visible').allInnerTexts()).join(' | ').slice(0, 400));
log('url', page.url());
// mark the error
await page.evaluate(() => { let best = null; for (const el of document.querySelectorAll('body *')) { if (!el.offsetParent) continue; const t = el.innerText || ''; if (/part of another condition/.test(t) && t.length < 400 && (!best || t.length < best.innerText.length)) best = el; } if (best) { best.style.outline = '3px solid #e11d48'; best.style.outlineOffset = '3px'; } });
await shot(OUT + 'NDC-3404-editor-duplicate-condition-error');
return 'ok';
