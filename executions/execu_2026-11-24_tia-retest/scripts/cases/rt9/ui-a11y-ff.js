const P = '[data-testid="tia-panel"]', L = '[data-testid="corner-orb-button"]'; const R = {};
await go('/'); await sleep(6000);
const lb = page.locator(L).first(); R.launcherBefore = await lb.evaluate(e => ({ label: e.getAttribute('aria-label') || e.innerText, expanded: e.getAttribute('aria-expanded'), controls: e.getAttribute('aria-controls') })).catch(e => String(e).slice(0, 80));
await lb.click(); await sleep(2500); await shot("RT9-3361-ff-panel-open"); if (!(await page.locator(P).count())) R.panelTestids = await page.evaluate(() => [...document.querySelectorAll("[data-testid]")].map(e => e.dataset.testid).filter(t => /tia|corner|panel|chat/i.test(t)));
R.launcherAfter = await lb.evaluate(e => ({ expanded: e.getAttribute('aria-expanded'), controls: e.getAttribute('aria-controls') })).catch(e => 'launcher hidden: ' + String(e).slice(0, 60));
R.panel = await page.locator(P).first().evaluate(p => ({ role: p.getAttribute('role'), modal: p.getAttribute('aria-modal'), live: [...p.querySelectorAll('[aria-live],[role=log],[role=status]')].map(x => (x.getAttribute('role') || '') + '/' + (x.getAttribute('aria-live') || '')), lists: [...p.querySelectorAll('[role=list],[role=log],ul,ol')].length }));
R.pageLive = await page.evaluate(() => [...document.querySelectorAll('[aria-live],[role=log],[role=status]')].map(x => (x.getAttribute('role') || '') + '/' + (x.getAttribute('aria-live') || '') + '/' + (x.id || x.className || '').toString().slice(0, 30)));
await page.locator(`${P} textarea`).first().click(); await page.keyboard.type('abc');
const seq = []; for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); seq.push(await page.evaluate(sel => { const a = document.activeElement; return (document.querySelector(sel)?.contains(a) ? 'in:' : 'OUT:') + (a?.getAttribute('aria-label') || a?.innerText?.slice(0, 15) || a?.tagName || ''); }, P)); }
R.tabSeq = seq; await page.keyboard.press('Escape'); await sleep(1000); R.panelAfterEsc = await page.locator(P).count(); R.focusAfterEsc = await page.evaluate(() => document.activeElement?.getAttribute('aria-label') || document.activeElement?.tagName);
await shot('RT9-3361-ff-after-esc');
return R;
