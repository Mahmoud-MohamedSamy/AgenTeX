const st = JSON.parse(require('fs').readFileSync(process.cwd() + '/out/state-WF.json', 'utf8'));
const DH = 'https://staging-desk.taviportal.com'; const OUT = '../plane/';
const tid = st.desk.tickets['0 vis'];
const outline = async (re, label) => page.evaluate(([src, label]) => { const re = new RegExp(src); let best = null; for (const el of document.querySelectorAll('body *')) { if (!el.offsetParent) continue; const t = el.innerText || ''; if (re.test(t) && t.length < 300 && (!best || t.length < best.innerText.length)) best = el; } if (best) { best.style.outline = '3px solid #e11d48'; best.style.outlineOffset = '3px'; best.scrollIntoView({ block: 'center' }); if (label) { const s = document.createElement('div'); s.textContent = label; s.style.cssText = 'position:absolute;background:#e11d48;color:#fff;font:600 12px sans-serif;padding:2px 6px;border-radius:4px;z-index:99999'; const r = best.getBoundingClientRect(); s.style.left = (r.left + window.scrollX) + 'px'; s.style.top = (r.top + window.scrollY - 22) + 'px'; document.body.appendChild(s); } return best.innerText.slice(0, 120); } return null; }, [re.source, label]);
await page.goto(DH + '/views/all/tickets/' + tid, { waitUntil: 'domcontentloaded' });
await page.getByText('QA REG DK 0 vis').first().waitFor({ timeout: 90000 }); await sleep(4000);
for (const n of ['History', 'Activity', 'Timeline']) { const t = page.getByRole('tab', { name: n }); if (await t.count()) { await t.first().click(); await sleep(4000); log('tab', n); break; } }
const tx = (await text()).replace(/\s+/g, ' '); const i = tx.search(/[Pp]riority/); log('hist', i >= 0 ? tx.slice(Math.max(0, i - 300), i + 200) : 'DK0 fired not on page');
log('mark1', await outline(/^Low$|Medium.{0,20}Low|to Low/, 'Rule set Priority = Low'));
await shot(OUT + 'NDC-3401-desk-ticket-field-updated');
await page.goto(DH + '/settings/workflow-executions', { waitUntil: 'domcontentloaded' });
await page.getByText('Execution History').first().waitFor({ timeout: 90000 }); await sleep(5000);
const rin = page.locator('input[placeholder="Any"]').first(); if (await rin.count()) { await rin.fill(tid); await page.keyboard.press('Enter'); await sleep(5000); }
const t2 = (await text()).replace(/\s+/g, ' '); const j = t2.indexOf('Every workflow'); log('exec', t2.slice(j, j + 700));
log('mark2', await outline(/No executions|No results|No rows|Nothing/i, 'No execution row for this ticket'));
await shot(OUT + 'NDC-3401-desk-execution-history-empty');
if (await rin.count()) { await rin.fill(''); await page.keyboard.press('Enter'); await sleep(5000); }
const t3 = (await text()).replace(/\s+/g, ' '); const k = t3.indexOf('When Rule'); log('newest', t3.slice(k, k + 300));
log('mark3', await outline(/30\/11\/2026/, 'Newest Desk row: 30 Nov'));
await shot(OUT + 'NDC-3401-desk-execution-history-newest-30-nov');
return 'ok';
