const st = JSON.parse(require('fs').readFileSync(process.cwd() + '/out/state-WF.json', 'utf8'));
const CRM = 'https://staging-crm.taviportal.com', DSK = 'https://staging-desk.taviportal.com', OUT = '../plane/';
const L = CRM + '/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/';
const mark = async (re, label) => page.evaluate(([src, label]) => { const re = new RegExp(src); let best = null; for (const el of document.querySelectorAll('body *')) { if (!el.offsetParent) continue; const t = el.innerText || ''; if (re.test(t) && t.length < 300 && (!best || t.length < best.innerText.length)) best = el; } if (best) { best.style.outline = '3px solid #16a34a'; best.style.outlineOffset = '3px'; best.scrollIntoView({ block: 'center' }); if (label) { const s = document.createElement('div'); s.textContent = label; s.style.cssText = 'position:absolute;background:#16a34a;color:#fff;font:600 12px sans-serif;padding:2px 6px;border-radius:4px;z-index:99999'; const r = best.getBoundingClientRect(); s.style.left = (r.left + window.scrollX) + 'px'; s.style.top = (r.top + window.scrollY - 22) + 'px'; document.body.appendChild(s); } return best.innerText.slice(0, 100); } return null; }, [re.source, label]);
const execDetail = async (host, recId, ruleName, file, re, label) => {
  await page.goto(host + '/settings/workflow-executions', { waitUntil: 'domcontentloaded' });
  await page.getByText('Execution History').first().waitFor({ timeout: 90000 }); await sleep(4000);
  const rin = page.locator('input[placeholder="Any"]').first(); await rin.fill(recId); await page.keyboard.press('Enter'); await sleep(5000);
  const row = page.locator('tr', { hasText: ruleName }).first(); log(file + ' row', await row.count());
  if (await row.count()) { await row.click(); await page.getByText(/Dispatched actions/).first().waitFor({ timeout: 30000 }).catch(() => {}); await sleep(2000); log(file, await mark(re, label)); await shot(OUT + file); }
};
// NDC-3396 CRM
await page.goto(L + st.rr['R1 rr'], { waitUntil: 'domcontentloaded' }); await page.getByText('QA REG WF R1 rr').first().waitFor({ timeout: 90000 }); await sleep(3000);
log('act', await mark(/^ACTIVITIES \(\d+\)$/, 'Task created')); await shot(OUT + 'retest-NDC-3396-crm-lead-task-created');
await execDetail(CRM, st.rr['R1 rr'], 'QA REG WF R1 recheck', 'retest-NDC-3396-crm-dispatched-actions', /Dispatched actions \(\d+\)/, 'All actions Succeeded');
// NDC-2510 runtime
await execDetail(CRM, st.rr['22 rr'], 'QA REG WF 22 badstatus', 'retest-NDC-2510-task-failed-with-reason', /RECORD_VALIDATION_FAILED|Failed/, 'Task Failed with reason');
// NDC-3396 Desk + NDC-3401 Desk rows
const da = st.desk.tickets['QA REG DK 1 rr'], db = st.desk.tickets['QA REG DK 5 rr'];
await execDetail(DSK, da, 'QA REG DK 1 actions2', 'retest-NDC-3396-desk-dispatched-actions', /Dispatched actions \(\d+\)/, 'Task, Create Record, Email Succeeded');
await execDetail(DSK, db, 'QA REG DK 1 tags+hook', 'retest-NDC-3396-desk-tags-webhook-dispatched', /Dispatched actions \(\d+\)/, 'Add Tags + Webhook Succeeded');
await page.goto(DSK + '/views/all/tickets/' + db, { waitUntil: 'domcontentloaded' }); await page.getByText('QA REG DK 5 rr').first().waitFor({ timeout: 90000 }); await sleep(4000);
const tx = (await text()).replace(/\s+/g, ' '); const i = tx.indexOf('Tags ('); log('deskTags', tx.slice(i, i + 80));
log('tagmark', await mark(/^Tags \(\d+\)/, null)); await shot(OUT + 'retest-NDC-3396-desk-ticket-tags');
await page.goto(DSK + '/settings/workflow-executions', { waitUntil: 'domcontentloaded' }); await page.getByText('Execution History').first().waitFor({ timeout: 90000 }); await sleep(5000);
log('deskNewest', await mark(/02\/12\/2026/, 'New rows today')); await shot(OUT + 'retest-NDC-3401-desk-execution-history-rows');
await page.goto(CRM + '/settings/workflow-executions', { waitUntil: 'domcontentloaded' }); await page.getByText('Execution History').first().waitFor({ timeout: 90000 }); await sleep(5000);
log('crmNewest', await mark(/02\/12\/2026/, 'New rows today')); await shot(OUT + 'retest-NDC-3401-crm-execution-history-rows');
return 'ok';
