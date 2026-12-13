const st = JSON.parse(require('fs').readFileSync(process.cwd() + '/out/state-WF.json', 'utf8'));
const L = 'https://staging-crm.taviportal.com/modules/841043e1-c078-41f9-8d6e-dfd61bee45c3/records/';
const OUT = '../plane/';
// mark: put a red outline on the smallest visible element whose text matches re
const mark = async (re, label) => page.evaluate(([src, label]) => {
  const re = new RegExp(src); let best = null;
  for (const el of document.querySelectorAll('body *')) { if (!el.offsetParent) continue; const t = el.innerText || ''; if (re.test(t) && t.length < 400 && (!best || t.length < best.innerText.length)) best = el; }
  if (best) { best.style.outline = '3px solid #e11d48'; best.style.outlineOffset = '3px'; best.scrollIntoView({ block: 'center' }); if (label) { const s = document.createElement('div'); s.textContent = label; s.style.cssText = 'position:absolute;background:#e11d48;color:#fff;font:600 12px sans-serif;padding:2px 6px;border-radius:4px;z-index:99999'; const r = best.getBoundingClientRect(); s.style.left = (r.left + window.scrollX) + 'px'; s.style.top = (r.top + window.scrollY - 22) + 'px'; document.body.appendChild(s); } return t = best.innerText.slice(0, 80); }
  return null; }, [re.source, label]);
const openTimeline = async () => { const tab = page.getByRole('tab', { name: 'Timeline' }); if (await tab.count()) { await tab.first().click(); await page.getByText('Loading activity…').first().waitFor({ state: 'hidden', timeout: 60000 }).catch(() => {}); await sleep(2500); } };
if (false) {
// 1. NDC-3396 record
await page.goto(L + st.shots.leadR1, { waitUntil: 'domcontentloaded' });
await page.getByText('QA REG WF R1 shot').first().waitFor({ timeout: 90000 }); await sleep(3000);
log('act', await mark(/^ACTIVITIES \(0\)$/, 'No task created'));
await shot(OUT + 'NDC-3396-record-activities-0');
await openTimeline();
log('tl', await mark(/^R1 control$|R1 control/, 'Field Update ran'));
log('owner', await mark(/^Lead Owner$/, null));
await shot(OUT + 'NDC-3396-record-timeline', { fullPage: false });
// 2. NDC-3402 chain
await page.goto(L + st.shots.lead35, { waitUntil: 'domcontentloaded' });
await page.getByText('QA REG WF 35 shot').first().waitFor({ timeout: 90000 }); await sleep(3000);
await openTimeline();
log('chain', await mark(/^chainA$|chainA/, 'Rule A ran'));
log('txt', (await text()).replace(/\s+/g, ' ').match(/Recent activity.{0,600}|Show Upcoming.{0,700}/)?.[0]);
await shot(OUT + 'NDC-3402-lead-timeline-rule-B-missing');
}
// 3. NDC-3396 execution history
await page.goto('https://staging-crm.taviportal.com/settings/workflow-executions', { waitUntil: 'domcontentloaded' });
await page.getByText('Execution History').first().waitFor({ timeout: 90000 }); await sleep(5000);
log('filters', await page.locator('select,button,[role=combobox],input').evaluateAll(es => es.filter(e => e.offsetParent).map(e => e.tagName[0] + ':' + (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.name || '').trim().slice(0, 40)).filter(x => !/^B:(GENERAL|Users|Billing|Personal|Company|Signals|Recycle|Plan|SECURITY|Profiles|Report|Permissions|Security|Partner|Your|Org|Audit|Login|CHANNELS|CUSTOM|Modules|Pipelines|Teamspace|Data|Capab|Timeline|Activity|Client|Global|Skills|Email|AUTOMATION|Workflow|Assignment|Actions|Execution|Scoring|PROCESS|Blueprints|Approval|Review|INTEGR|API|Web|AI|Tia|Custom|Google|Referral|CRM|STORAGE|Usage|Buckets|Storage|Customer)/.test(x)).slice(0, 30)));
const rin = page.locator('input[placeholder="Any"]').first();
if (await rin.count()) { await rin.fill('26469e86-390b-4655-a13a-f4089bacee10'); await page.keyboard.press('Enter'); await sleep(4000); }
const row = page.locator('tr', { hasText: 'QA REG WF R1 recheck' }).first();
log('rowFound', await row.count());
if (await row.count()) { await row.evaluate(e => { e.style.outline = '3px solid #e11d48'; e.scrollIntoView({ block: 'center' }); }); await shot(OUT + 'NDC-3396-execution-history-row'); await row.click(); await sleep(3000); log('detail', (await text()).replace(/\s+/g, ' ').match(/(Dispatch|Actions)[^]{0,600}/)?.[0]?.slice(0, 600)); await mark(/OwnerAssignment|Owner Assignment/, null); await mark(/FieldUpdate|Field Update/, null); await shot(OUT + 'NDC-3396-execution-detail'); }
return 'ok';
