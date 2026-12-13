// Workspace cap retest (10 Dec): set "Credits per day" on the Workspace allowance card to 1 (below today's use), Save, use Tia, restore 1000.
const R = { net: [], convs: [] };
page.on('request', q => { const u = q.url(); if (/\/api\/v1\/(ai\/policy|agents\/runtime-settings|agents\/tia\/(status|turn))/.test(u) && q.method() !== 'GET') R.net.push({ t: new Date().toISOString().slice(11, 19), m: q.method(), u: u.replace(/^https:\/\/[^/]+/, ''), body: (q.postData() || '').slice(0, 300) }); });
page.on('response', async r => { const u = r.url(); if (/\/agents\/tia\/status/.test(u)) { R.net.push({ t: new Date().toISOString().slice(11, 19), m: 'GET', u: u.replace(/^https:\/\/[^/]+/, ''), s: r.status(), body: (await r.text().catch(() => '')).slice(0, 300) }); }
  if (/\/agents\/tia\/turn/.test(u) || /\/ai\/policy/.test(u) && r.request().method() !== 'GET') { const t = await r.text().catch(() => ''); const m = t.match(/"conversation_id":"([0-9a-f-]{36})"/); if (m) R.convs.push(m[1]); R.net.push({ t: new Date().toISOString().slice(11, 19), s: r.status(), u: u.replace(/^https:\/\/[^/]+/, ''), res: t.replace(/\s+/g, ' ').slice(-400) }); } });
const card = () => page.getByTestId('tia-caps-card');
const open = async () => { await go('/settings/integrations/tia'); await page.waitForFunction(() => /Credits per day/.test(document.body.innerText) && !/Loading/.test(document.body.innerText), null, { timeout: 90000 }); await sleep(1500); };
const setDay = async v => { const inp = card().locator('input').first(); await inp.fill(String(v)); await card().getByRole('button', { name: 'Save' }).click(); await sleep(4000); };
const ask = async (msg, name) => { const orb = page.locator('[data-testid="corner-orb-button"]'); if (!(await page.locator('[data-testid="tia-panel"]').isVisible().catch(() => false))) { await orb.click(); await sleep(3000); }
  const ta = page.locator('[data-testid="tia-panel"] textarea'); R[name + '_disabled'] = await ta.isDisabled().catch(() => 'n/a'); R[name + '_panelBefore'] = (await page.locator('[data-testid="tia-panel"]').innerText().catch(() => '')).slice(-300);
  if (R[name + '_disabled'] !== true) { await ta.fill(msg); await ta.press('Enter'); await sleep(20000); }
  R[name + '_panel'] = (await page.locator('[data-testid="tia-panel"]').innerText().catch(() => '')).slice(-400); await shot(name); };
await open(); R.before = (await card().innerText()).replace(/\n+/g, ' / ');
try {
  await setDay(1); R.t_set = new Date().toISOString(); await open(); R.afterSet = (await card().innerText()).replace(/\n+/g, ' / ');
  await page.getByText('Workspace allowance', { exact: true }).scrollIntoViewIfNeeded(); await shot('RT10-cap-card-set-1');
  await sleep(5000); await ask('hi', 'RT10-cap-t5');
  await page.reload(); await sleep(60000); await ask('hi again', 'RT10-cap-t90');
} finally {
  await open(); await setDay(1000); await open(); R.restored = (await card().innerText()).replace(/\n+/g, ' / '); await page.getByText('Workspace allowance', { exact: true }).scrollIntoViewIfNeeded(); await shot('RT10-cap-card-restored');
}
return R;
