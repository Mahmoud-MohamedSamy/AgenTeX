// Z-02 on the new trial portal qaanywarehwa (orgId 950271080). One Edge, three contexts: admin + test user 1 + test user 2 (their open Desk pages keep them online).
// node c_zz2.js <phase>   phase: setup | seq | load | offline | clean
const fs = require('fs'), path = require('path');
const P = 'D:/Software Testing/Automation/Agentex Installation/Agentex Installation';
const { chromium } = require(path.join(P, 'node_modules/playwright-core'));
const RUN = path.resolve(__dirname, '..'), ZD = 'C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b3516140-4abf-42a7-894a-b4372328826f/scratchpad/zhwa';
const ORG = '950271080', D = '1489732000000006907', PORTAL = 'https://desk.zoho.com/agent/qaanywarehwa/anyware-qa/tickets/list/all-cases';
const IDS = path.join(RUN, 'out/zz2-ids.json'); const ids = fs.existsSync(IDS) ? JSON.parse(fs.readFileSync(IDS, 'utf8')) : {};
const saveIds = () => fs.writeFileSync(IDS, JSON.stringify(ids, null, 1));
const KEEP = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const mask = s => String(s).replace(/[\w.+-]+@[\w.-]+\.\w+/g, '<e>');
const ledger = l => fs.appendFileSync(path.join(RUN, 'ledger.md'), `- ${new Date().toISOString().slice(0, 19)} LANE C ZOHO NEW TRIAL Z-02: ${l}\n`);
const result = (id, verdict, note) => fs.appendFileSync(path.join(RUN, 'out/results-C.jsonl'), JSON.stringify({ id, verdict, note, at: new Date().toISOString().slice(0, 19), round: 'z02-new-trial' }) + '\n');
async function open(b, st) {
  const ctx = await b.newContext({ storageState: st, viewport: { width: 1440, height: 900 } }); const page = await ctx.newPage();
  await page.goto(PORTAL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  for (let k = 0; k < 25; k++) { await sleep(3000); if (page.url().includes('/agent/qaanywarehwa') && await page.evaluate(() => /crmcsr=/.test(document.cookie)).catch(() => false)) break; }
  await sleep(4000);
  const Z0 = (m, p, bd) => page.evaluate(async ([m, p, bd, org]) => { const c = (document.cookie.match(/crmcsr=([^;]+)/) || [])[1]; const r = await fetch('/supportapi/zd/qaanywarehwa/api/v1/' + p + (p.includes('?') ? '&' : '?') + 'orgId=' + org, { method: m, headers: { 'X-ZCSRF-TOKEN': 'crmcsrfparam=' + c, 'orgId': org, 'Content-Type': 'application/json' }, body: bd ? JSON.stringify(bd) : undefined }); const t = await r.text(); let j = null; try { j = JSON.parse(t) } catch (e) { } return { s: r.status, j, t: t.slice(0, 1200) } }, [m, p, bd, ORG]);
  const Z = async (m, p, bd) => { for (let i = 0; i < 3; i++) { try { return await Z0(m, p, bd) } catch (e) { await sleep(4000) } } return { s: 0, t: 'fetch failed' } };
  return { ctx, page, Z, url: () => page.url().replace(/[?#].*/, '') };
}
async function mkTickets(A, prefix, n) {
  const out = [];
  const avs = [];
  for (let i = 1; i <= n; i++) {
    for (const p of KEEP) { await p.bringToFront().catch(() => {}); await p.mouse.move(300 + i * 7, 300).catch(() => {}); await sleep(1500); }
    { const av = await A.Z('GET', 'agentAvailability?departmentId=' + D); const nm = Object.fromEntries((ids.agents || []).map(a => [a.id, a.name.replace('QA HWA ', '')])); avs.push((av.j?.data || []).filter(x => x.status === 'ONLINE').map(x => nm[x.agentId]).join('+')); }
    const r = await A.Z('POST', 'tickets', { subject: `${prefix} ${i}`, departmentId: D, contactId: ids.CID, status: 'Open', channel: 'Web' });
    if (r.j?.id) { out.push(r.j.id); ledger(`ticket #${r.j.ticketNumber} "${prefix} ${i}" ${r.j.id}`); (ids.tickets = ids.tickets || []).push(r.j.id); saveIds(); } else out.push('ERR ' + r.s + ' ' + mask(r.t.slice(0, 150)));
    await sleep(12000);
  }
  await sleep(10000);
  const names = Object.fromEntries((ids.agents || []).map(a => [a.id, a.name]));
  const res = [];
  for (const id of out) { if (/^ERR/.test(id)) { res.push(id); continue } const t = await A.Z('GET', 'tickets/' + id); res.push('[online ' + avs[out.indexOf(id)] + '] #' + t.j?.ticketNumber + ' → ' + (names[t.j?.assigneeId] || (t.j?.assigneeId ? t.j.assigneeId : 'Unassigned'))); }
  saveIds(); return res;
}
(async () => {
  const phase = process.argv[2]; const o = { phase };
  const b = await chromium.launch({ headless: false, channel: 'msedge' });
  try {
    const A = await open(b, ZD + '/zadmin-portal.json');
    const ag = (await A.Z('GET', 'agents?limit=50')).j?.data || [];
    ids.agents = ag.map(a => ({ id: a.id, name: a.name, confirmed: a.isConfirmed })); saveIds();
    o.agents = ag.map(a => a.name + ' confirmed=' + a.isConfirmed);
    if (phase === 'clean') {
      for (const id of ids.tickets || []) { }
      const del = ids.tickets?.length ? await A.Z('POST', 'tickets/moveToTrash', { ticketIds: ids.tickets }) : { s: '-' }; o.trash = del.s;
      for (const r of ids.rules || []) { const x = await A.Z('DELETE', 'roundRobinRules/' + r); o['rule_' + r] = x.s; }
      if (ids.CID) { const x = await A.Z('POST', 'contacts/moveToTrash', { contactIds: [ids.CID] }); o.contact = x.s; }
      await sleep(4000); const rb = await A.Z('GET', 'recycleBin?limit=100'); const mine = (rb.j?.data || []).filter(x => /QA HWA/.test(JSON.stringify(x)));
      if (mine.length) { const p = await A.Z('POST', 'recycleBin/delete', { ids: mine.map(x => x.id) }); o.purge = p.s + ' (' + mine.length + ')'; } else o.purge = 'nothing';
      ledger('CLEANUP Z-02: ' + JSON.stringify(o).slice(0, 300)); console.log(mask(JSON.stringify(o, null, 1))); return;
    }
    const U1 = await open(b, ZD + '/zuser1-p.json'), U2 = await open(b, ZD + '/zuser2-p.json');
    o.u1 = U1.url(); o.u2 = U2.url(); KEEP.push(U1.page, U2.page);
    if (phase === 'offline') { KEEP.splice(1, 1); await U2.ctx.close(); o.u2closed = true; await sleep(20000); }
    else { for (let k = 0; k < 18; k++) { const av = await A.Z('GET', 'agentAvailability?departmentId=' + D); if ((av.j?.data || []).filter(x => x.status === 'ONLINE' && x.agentId !== '1489732000000139001').length >= 2) { o.bothOnlineAfter = k * 10 + 's'; break } await sleep(10000) } }
    const av = await A.Z('GET', 'agentAvailability?departmentId=' + D); o.availability = av.s + ' ' + mask(JSON.stringify(av.j?.data || av.t).slice(0, 400));
    if (!ids.CID) { const c = await A.Z('POST', 'contacts', { lastName: 'QA HWA Z02 Contact', email: 'qa.hwa.z02@example.com' }); ids.CID = c.j?.id; saveIds(); if (ids.CID) ledger('contact QA HWA Z02 Contact ' + ids.CID); o.contact = c.s; }
    if (phase === 'setup') { await sleep(1000); console.log(mask(JSON.stringify(o, null, 1))); return; }
    const confirmed = ag.filter(a => a.isConfirmed && /QA HWA Agent/.test(a.name)).map(a => a.id);
    if (confirmed.length < 2) { o.stop = 'agents not confirmed'; console.log(mask(JSON.stringify(o, null, 1))); return; }
    const type = phase === 'load' ? 'LoadBalance' : 'SequentialAssignment';
    const prefix = phase === 'load' ? 'QA HWA RRL' : 'QA HWA RRS';
    { const rl0 = await A.Z('GET', 'roundRobinRules?departmentId=' + D); o.rulesNow = (rl0.j?.data || []).map(x => x.name + ' ' + x.status + ' ' + x.targets?.[0]?.assignmentType + ' agents=' + (x.targets?.[0]?.agentIds || []).map(a => (ids.agents || []).find(g => g.id === a)?.name || a).join('+'));
      const want = phase === 'load' ? 'QA HWA load' : 'QA HWA seq'; const ex = (rl0.j?.data || []).find(x => x.name === want);
      if (ex && ex.status !== 'ACTIVE') { const u = await A.Z('PATCH', 'roundRobinRules/' + (ex.ruleId || ex.id), { status: 'ACTIVE' }); o['activate ' + want] = u.s; }
      if (ex) { const rid = ex.ruleId || ex.id; ids.ruleByPhase = { ...(ids.ruleByPhase || {}), [phase === 'offline' ? 'seq' : phase]: rid }; if (!(ids.rules || []).includes(rid)) (ids.rules = ids.rules || []).push(rid); saveIds(); }
      for (const x of rl0.j?.data || []) if (x.name !== want && x.status === 'ACTIVE') { const u = await A.Z('PATCH', 'roundRobinRules/' + (x.ruleId || x.id), { status: 'INACTIVE' }); o['deactivate ' + x.name] = u.s; } }
    if (!(ids.ruleByPhase || {})[phase === 'offline' ? 'seq' : phase]) {
      const r = await A.Z('POST', 'roundRobinRules', { name: 'QA HWA ' + (phase === 'load' ? 'load' : 'seq'), departmentId: D, executeOn: ['CREATE'], status: 'ACTIVE', targets: [{ criteria: { fieldConditions: [{ fieldModule: 'tickets', fieldName: 'Subject', condition: 'starts with', value: [prefix] }], pattern: '1' }, agentIds: confirmed, assignmentType: type }] });
      o.ruleCreate = r.s + ' ' + mask(r.t.slice(0, 200));
      const rl = await A.Z('GET', 'roundRobinRules?departmentId=' + D); const rule = (rl.j?.data || []).find(x => x.name === 'QA HWA ' + (phase === 'load' ? 'load' : 'seq'));
      if (rule) { const rid = rule.ruleId || rule.id; (ids.rules = ids.rules || []).push(rid); ids.ruleByPhase = { ...(ids.ruleByPhase || {}), [phase]: rid }; saveIds(); ledger('RR rule ' + rule.name + ' ' + rid + ' (' + type + ')'); o.rule = rid; }
      else { o.stop = 'rule not created (API); create it in the form'; console.log(mask(JSON.stringify(o, null, 1))); return; }
    }
    { const rl1 = await A.Z('GET', 'roundRobinRules?departmentId=' + D); o.rulesUsed = (rl1.j?.data || []).map(x => x.name + ' ' + x.status); }
    o.tickets = await mkTickets(A, phase === 'offline' ? 'QA HWA RRS off' : prefix, 4);
    await A.page.screenshot({ path: path.join(RUN, 'evidence/Z/zz2-' + phase + '.png') }).catch(() => {});
    console.log(mask(JSON.stringify(o, null, 1)));
  } catch (e) { console.error('ERR', mask(e.message.split('\n')[0])); } finally { await b.close(); }
})();
