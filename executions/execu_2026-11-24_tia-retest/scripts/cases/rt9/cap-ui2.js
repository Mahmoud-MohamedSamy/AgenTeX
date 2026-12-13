// Workspace cap retest (10 Dec) v2: type into Credits per day, check Save enabled, Save, verify, use Tia in a NEW chat, restore 1000.
const R = { net: [], convs: [] }; const ts = () => new Date().toISOString().slice(11, 19);
page.on('request', q => { const u = q.url(); if (/\/api\/v1\//.test(u) && q.method() !== 'GET' && !/telemetry|events|log/.test(u)) R.net.push({ t: ts(), m: q.method(), u: u.replace(/^https:\/\/[^/]+/, ''), body: (q.postData() || '').slice(0, 250) }); });
page.on('response', async r => { const u = r.url(); const m = r.request().method();
  if (/\/agents\/tia\/status/.test(u)) R.net.push({ t: ts(), m: 'GET', u: u.replace(/^https:\/\/[^/]+/, ''), s: r.status(), body: (await r.text().catch(() => '')).slice(0, 250) });
  else if (/\/api\/v1\//.test(u) && m !== 'GET' && !/telemetry|events|log/.test(u)) { const t = await r.text().catch(() => ''); const c = t.match(/"conversation_id":"([0-9a-f-]{36})"/); if (c && !R.convs.includes(c[1])) R.convs.push(c[1]); R.net.push({ t: ts(), s: r.status(), u: u.replace(/^https:\/\/[^/]+/, ''), res: t.replace(/\s+/g, ' ').slice(-350) }); } });
const card = () => page.getByTestId('tia-caps-card'); const save = () => card().getByRole('button', { name: 'Save' });
const open = async () => { await go('/settings/integrations/tia'); await page.waitForFunction(() => /Credits per day/.test(document.body.innerText) && !/Loading/.test(document.body.innerText), null, { timeout: 90000 }); await sleep(1500); };
const setDay = async v => { const inp = card().locator('input').first(); await inp.click(); await page.keyboard.press('Control+A'); await page.keyboard.type(String(v), { delay: 80 }); await sleep(800);
  const en = await save().isEnabled(); R['saveEnabled_' + v] = en; if (en) { await save().click(); await sleep(5000); } return en; };
const ask = async (msg, name) => { if (!(await page.locator('[data-testid="tia-panel"]').isVisible().catch(() => false))) { await page.locator('[data-testid="corner-orb-button"]').click(); await sleep(3000); }
  if (!R.newChat) { await page.locator('[data-testid="tia-panel"] button[aria-label*="New" i], [data-testid="tia-panel"] button[title*="New" i]').first().click().catch(e => R.newChatErr = e.message.slice(0, 80)); R.newChat = true; await sleep(2500); }
  R[name + '_before'] = (await page.locator('[data-testid="tia-panel"]').innerText().catch(() => '')).replace(/\n+/g, ' / ').slice(-300);
  const ta = page.locator('[data-testid="tia-panel"] textarea'); R[name + '_disabled'] = await ta.isDisabled().catch(() => 'n/a');
  if (R[name + '_disabled'] !== true) { await ta.fill(msg); await ta.press('Enter'); await sleep(20000); }
  R[name + '_panel'] = (await page.locator('[data-testid="tia-panel"]').innerText().catch(() => '')).replace(/\n+/g, ' / ').slice(-400); await shot(name); };
await open(); R.before = (await card().innerText()).replace(/\n+/g, ' / ');
let changed = false;
try {
  changed = await setDay(1); await open(); R.afterSet = (await card().innerText()).replace(/\n+/g, ' / '); R.inputAfterSet = await card().locator('input').first().inputValue();
  await page.getByText('Workspace allowance', { exact: true }).scrollIntoViewIfNeeded(); await shot('RT10-cap-card-set-1');
  if (changed) { R.t_set = new Date().toISOString(); await sleep(5000); await ask('hi', 'RT10-cap-t5'); await sleep(60000); await page.reload(); await sleep(4000); R.newChat = true; await ask('hi again', 'RT10-cap-t90'); }
} finally {
  if (changed) { await open(); await setDay(1000); await open(); R.restoredCard = (await card().innerText()).replace(/\n+/g, ' / ').slice(0, 200); await page.getByText('Workspace allowance', { exact: true }).scrollIntoViewIfNeeded(); await shot('RT10-cap-card-restored'); }
}
return R;
